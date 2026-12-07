// Rotas por hash (#/mes/02/semana/03): funcionam como site estático na Vercel,
// com link direto, atualização da página e botão voltar do Android.
import { obterMes, obterSemana } from '../data/roadmap.js'

export const linkInicio = () => '#/'
export const linkMes = (mes) => `#/mes/${mes}`
export const linkSemana = (mes, semana) => `#/mes/${mes}/semana/${semana}`

export function lerRota(hash = window.location.hash) {
  const semana = hash.match(/^#\/mes\/(\d{2})\/semana\/(\d{2})\/?$/)
  if (semana && obterSemana(semana[1], semana[2])) {
    return { tela: 'semana', mes: semana[1], semana: semana[2], chave: `semana-${semana[1]}-${semana[2]}`, nivel: 2 }
  }
  const mes = hash.match(/^#\/mes\/(\d{2})\/?$/)
  if (mes && obterMes(mes[1])) return { tela: 'mes', mes: mes[1], chave: `mes-${mes[1]}`, nivel: 1 }
  return { tela: 'inicio', chave: 'inicio', nivel: 0 }
}
