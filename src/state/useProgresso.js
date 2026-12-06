// Estado de progresso salvo no localStorage. Fica separado do conteúdo:
// só guarda IDs, então editar textos ou adicionar tópicos não perde nada.
import { useCallback, useEffect, useState } from 'react'

const CHAVE = 'minha-trilha:progresso:v1'

const VAZIO = { concluidos: {}, ultimo: null, visitas: 0 }

function ler() {
  try {
    const bruto = window.localStorage.getItem(CHAVE)
    if (!bruto) return { ...VAZIO, primeiraVisita: true }
    const dados = JSON.parse(bruto)
    return {
      concluidos: dados && typeof dados.concluidos === 'object' && dados.concluidos ? dados.concluidos : {},
      ultimo: typeof dados?.ultimo === 'string' ? dados.ultimo : null,
      visitas: Number(dados?.visitas) || 0,
      primeiraVisita: false,
    }
  } catch {
    return { ...VAZIO, primeiraVisita: true }
  }
}

function gravar(estado) {
  try {
    const { concluidos, ultimo, visitas } = estado
    window.localStorage.setItem(CHAVE, JSON.stringify({ concluidos, ultimo, visitas }))
  } catch {
    // Armazenamento indisponível (modo privado, cota): o app segue funcionando nesta sessão.
  }
}

export function useProgresso() {
  const [estado, setEstado] = useState(() => {
    const inicial = ler()
    return { ...inicial, visitas: inicial.visitas + 1 }
  })

  useEffect(() => {
    gravar(estado)
  }, [estado])

  // Mantém várias abas sincronizadas.
  useEffect(() => {
    const aoMudar = (e) => {
      if (e.key === CHAVE) setEstado((atual) => ({ ...ler(), visitas: atual.visitas, primeiraVisita: atual.primeiraVisita }))
    }
    window.addEventListener('storage', aoMudar)
    return () => window.removeEventListener('storage', aoMudar)
  }, [])

  const definirConcluido = useCallback((id, valor) => {
    setEstado((atual) => {
      const concluidos = { ...atual.concluidos }
      if (valor) concluidos[id] = new Date().toISOString()
      else delete concluidos[id]
      return { ...atual, concluidos }
    })
  }, [])

  const registrarVisita = useCallback((id) => {
    setEstado((atual) => (atual.ultimo === id ? atual : { ...atual, ultimo: id }))
  }, [])

  return { estado, definirConcluido, registrarVisita }
}
