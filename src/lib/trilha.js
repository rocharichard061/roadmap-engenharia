// Seletores puros sobre o conteúdo da trilha. Nada aqui conhece React ou localStorage.
import { MESES } from '../data/trilha/index.js'
import { PERIODOS, RITMOS, DIAS_DE_ESTUDO_POR_SEMANA } from '../data/calendario.js'
import { semanaEhDeFerias } from './datas.js'

export { MESES }

export const contaNoEssencial = (topico) => topico.tipo !== 'opcional'

// Índices construídos uma única vez.
export const BLOCOS = []
export const TOPICOS = []
export const MARCOS = []
const blocoPorId = new Map()
const topicoPorId = new Map()
const mesPorBloco = new Map()

for (const mes of MESES) {
  for (const marco of mes.marcos ?? []) MARCOS.push({ ...marco, mes: mes.numero })
  for (const bloco of mes.blocos) {
    BLOCOS.push(bloco)
    blocoPorId.set(bloco.id, bloco)
    mesPorBloco.set(bloco.id, mes)
    bloco.topicos.forEach((topico, indice) => {
      if (topicoPorId.has(topico.id)) {
        console.warn(`[trilha] id de tópico duplicado: ${topico.id}`)
      }
      const registro = { ...topico, blocoId: bloco.id, mes: mes.numero, indice }
      TOPICOS.push(registro)
      topicoPorId.set(topico.id, registro)
    })
  }
}

// Ordem da sequência principal: semana de início do bloco, depois a ordem no arquivo.
const ORDEM = [...TOPICOS].sort((a, b) => {
  const ba = blocoPorId.get(a.blocoId)
  const bb = blocoPorId.get(b.blocoId)
  return (
    ba.semanas[0] - bb.semanas[0] ||
    BLOCOS.indexOf(ba) - BLOCOS.indexOf(bb) ||
    a.indice - b.indice
  )
})

export const obterBloco = (id) => blocoPorId.get(id)
export const obterTopico = (id) => topicoPorId.get(id)
export const mesDoBloco = (id) => mesPorBloco.get(id)
export const obterMes = (numero) => MESES.find((m) => m.numero === numero)

export function progressoDe(topicos, concluidos) {
  const essenciais = topicos.filter(contaNoEssencial)
  const opcionais = topicos.filter((t) => !contaNoEssencial(t))
  return {
    feitos: essenciais.filter((t) => concluidos[t.id]).length,
    total: essenciais.length,
    opcionaisFeitos: opcionais.filter((t) => concluidos[t.id]).length,
    opcionaisTotal: opcionais.length,
  }
}

export const topicosDoBloco = (blocoId) => TOPICOS.filter((t) => t.blocoId === blocoId)

export function blocosDoMes(numero) {
  return obterMes(numero)?.blocos ?? []
}

export function somaHoras(topicos) {
  return topicos.filter(contaNoEssencial).reduce(
    ([min, max], t) => [min + t.horas[0], max + t.horas[1]],
    [0, 0],
  )
}

export function formatarHoras([min, max]) {
  const f = (n) => (Number.isInteger(n) ? String(n) : String(n).replace('.', ','))
  return min === max ? `${f(min)} h` : `${f(min)}–${f(max)} h`
}

export function capacidadeDoMes(mes) {
  let min = 0
  let max = 0
  for (let s = mes.semanas[0]; s <= mes.semanas[1]; s++) {
    const ritmo = semanaEhDeFerias(s) ? RITMOS.ferias : RITMOS.aulas
    min += ritmo.planejadoSemana[0]
    max += ritmo.planejadoSemana[1]
  }
  return [min, max]
}

export function ritmosDoMes(mes) {
  const ids = new Set()
  for (let s = mes.semanas[0]; s <= mes.semanas[1]; s++) ids.add(semanaEhDeFerias(s) ? 'ferias' : 'aulas')
  return [...ids].map((id) => RITMOS[id])
}

export { DIAS_DE_ESTUDO_POR_SEMANA }

export function periodoDaSemana(semana) {
  if (semana <= 0) return PERIODOS[0]
  return PERIODOS.find((p) => semana >= p.semanas[0] && semana <= p.semanas[1]) ?? PERIODOS[PERIODOS.length - 1]
}

const sobrepoe = (a, b) => a[0] <= b[1] && b[0] <= a[1]

export function blocosDoPeriodo(periodo) {
  return BLOCOS.filter((b) => sobrepoe(b.semanas, periodo.semanas))
}

export function mesDaSemana(semana) {
  if (semana <= 0) return 1
  return (MESES.find((m) => semana >= m.semanas[0] && semana <= m.semanas[1]) ?? MESES[MESES.length - 1]).numero
}

/**
 * Próxima atividade para "Continuar estudo":
 * 1. o último tópico visitado, se ainda estiver pendente;
 * 2. senão, o próximo tópico essencial pendente na sequência principal.
 * Devolve null quando todo o essencial está concluído.
 */
export function proximaAtividade(estado) {
  const { concluidos, ultimo } = estado
  const visitado = ultimo && topicoPorId.get(ultimo)
  if (visitado && !concluidos[visitado.id]) return visitado
  return ORDEM.find((t) => contaNoEssencial(t) && !concluidos[t.id]) ?? null
}

export function proximoOpcionalPendente(concluidos) {
  return ORDEM.find((t) => !contaNoEssencial(t) && !concluidos[t.id]) ?? null
}

/** Vizinhos de um tópico dentro do próprio bloco (para "Anterior" / "Próximo"). */
export function vizinhos(topicoId) {
  const t = topicoPorId.get(topicoId)
  if (!t) return {}
  const lista = topicosDoBloco(t.blocoId)
  return { anterior: lista[t.indice - 1] ?? null, proximo: lista[t.indice + 1] ?? null }
}
