// Persistência do progresso: só os IDs dos tópicos concluídos.
// Semana, mês e trilha são sempre calculados a partir desses IDs.
import { IDS_VALIDOS } from '../data/roadmap.js'

export const CHAVE = 'software-engineer-roadmap:progresso:v2'

// Formato anterior (roadmap de 6 meses, chave "minha-trilha:progresso:v1").
// Os tópicos antigos não têm equivalência confiável com os 120 tópicos atuais
// (outro currículo, outra granularidade), então nada é migrado e o registro
// antigo fica intacto no navegador. Se um ID antigo coincidir exatamente com
// um ID atual, ele é aproveitado.
const CHAVE_ANTIGA = 'minha-trilha:progresso:v1'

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

function migrarAntigo(local) {
  try {
    const bruto = local.getItem(CHAVE_ANTIGA)
    if (!bruto) return []
    const dados = JSON.parse(bruto)
    const ids = dados && typeof dados.concluidos === 'object' ? Object.keys(dados.concluidos) : []
    return idsValidos(ids)
  } catch {
    return []
  }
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
    return { concluidos: new Set(migrarAntigo(local)), disponivel: true }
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
