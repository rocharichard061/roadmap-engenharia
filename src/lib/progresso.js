// Persistência do progresso: só os IDs dos tópicos concluídos.
// Semana, mês e trilha são sempre calculados a partir desses IDs.
import { IDS_VALIDOS } from '../data/roadmap.js'

export const CHAVE = 'software-engineer-roadmap:progresso:v3'

// Formatos anteriores não são migrados: a v2 usava os mesmos IDs posicionais,
// mas para outro currículo (tópicos ligados ao projeto), e a v1 era o roadmap
// de 6 meses. Reaproveitar esses IDs marcaria tópicos diferentes, então os
// registros antigos ficam intactos no navegador e o progresso recomeça em zero.

function armazenamento() {
  try {
    const teste = '__roadmap_teste__'
    window.localStorage.setItem(teste, '1')
    window.localStorage.removeItem(teste)
    return window.localStorage
  } catch {
    return null
  }
}

function idsValidos(lista) {
  if (!Array.isArray(lista)) return []
  return lista.filter((id) => typeof id === 'string' && IDS_VALIDOS.has(id))
}

/** Lê e valida o progresso salvo. IDs desconhecidos são ignorados. */
export function carregarProgresso() {
  const local = armazenamento()
  if (!local) return { concluidos: new Set(), disponivel: false }
  try {
    const bruto = local.getItem(CHAVE)
    if (bruto) {
      const dados = JSON.parse(bruto)
      return { concluidos: new Set(idsValidos(dados?.concluidos)), disponivel: true }
    }
    return { concluidos: new Set(), disponivel: true }
  } catch {
    return { concluidos: new Set(), disponivel: true }
  }
}

/** Salva o progresso. Devolve false se o navegador recusar a gravação. */
export function salvarProgresso(concluidos) {
  try {
    window.localStorage.setItem(
      CHAVE,
      JSON.stringify({ versao: 2, concluidos: [...concluidos], atualizadoEm: new Date().toISOString() }),
    )
    return true
  } catch {
    return false
  }
}
