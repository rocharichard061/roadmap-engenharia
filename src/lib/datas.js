// Datas de calendário representadas como "número do dia" (dias desde 1970-01-01 em UTC).
// Assim, fuso horário e horário de verão não deslocam os marcos: 07/12 é sempre 07/12.
import { INICIO, FIM_FERIAS, TOTAL_SEMANAS } from '../data/calendario.js'

const MS_DIA = 86_400_000

export function diaDeTexto(texto) {
  const [a, m, d] = texto.split('-').map(Number)
  return Math.round(Date.UTC(a, m - 1, d) / MS_DIA)
}

/** Dia de hoje no calendário local do navegador. */
export function diaDeHoje(agora = new Date()) {
  return Math.round(Date.UTC(agora.getFullYear(), agora.getMonth(), agora.getDate()) / MS_DIA)
}

const DIA_INICIO = diaDeTexto(INICIO)
const DIA_FIM_FERIAS = diaDeTexto(FIM_FERIAS)

export const inicioDaSemana = (n) => DIA_INICIO + (n - 1) * 7
export const fimDaSemana = (n) => DIA_INICIO + (n - 1) * 7 + 6
export const semanaEhDeFerias = (n) => inicioDaSemana(n) < DIA_FIM_FERIAS

/** Semana da trilha para um dia (0 = antes do início, TOTAL_SEMANAS + 1 = depois do fim). */
export function semanaDoDia(dia) {
  if (dia < DIA_INICIO) return 0
  const n = Math.floor((dia - DIA_INICIO) / 7) + 1
  return Math.min(n, TOTAL_SEMANAS + 1)
}

const MESES_CURTOS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

function partes(dia) {
  const d = new Date(dia * MS_DIA)
  return { a: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate() }
}

/** "07 dez" */
export function formatarCurto(dia) {
  const p = partes(dia)
  return `${String(p.d).padStart(2, '0')} ${MESES_CURTOS[p.m]}`
}

/** "07/12/2026" */
export function formatarNumerico(dia) {
  const p = partes(dia)
  return `${String(p.d).padStart(2, '0')}/${String(p.m + 1).padStart(2, '0')}/${p.a}`
}

/** "seg., 07 de dez. de 2026" via Intl, fixado em UTC para não deslocar o dia. */
export function formatarLongo(dia) {
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    timeZone: 'UTC',
  }).format(new Date(dia * MS_DIA))
}

export function intervaloSemanas([a, b]) {
  return `${formatarCurto(inicioDaSemana(a))} – ${formatarCurto(fimDaSemana(b))}`
}

export function rotuloSemanas([a, b]) {
  if (a === b) return `Semana ${a}`
  if (b === a + 1) return `Semanas ${a} e ${b}`
  return `Semanas ${a}–${b}`
}

export const DIA_DE_INICIO = DIA_INICIO
