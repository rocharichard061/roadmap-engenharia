// Rotas por hash (#/mes/02/semana/03): funcionam como site estático na Vercel,
// com link direto, atualização da página e botão voltar do Android.
import { obterMes, obterSemana } from '../data/roadmap.js'
import { obterProjeto } from '../data/projetos.js'

export const linkInicio = () => '#/'
export const linkMes = (mes) => `#/mes/${mes}`
export const linkSemana = (mes, semana) => `#/mes/${mes}/semana/${semana}`
export const linkProjetos = () => '#/projetos'
export const linkProjeto = (id) => `#/projetos/${id}`

export function lerRota(hash = window.location.hash) {
  const semana = hash.match(/^#\/mes\/(\d{2})\/semana\/(\d{2})\/?$/)
  if (semana && obterSemana(semana[1], semana[2])) {
    return { tela: 'semana', mes: semana[1], semana: semana[2], chave: `semana-${semana[1]}-${semana[2]}`, nivel: 2 }
  }
  const projeto = hash.match(/^#\/projetos\/(\d+)\/?$/)
  if (projeto && obterProjeto(projeto[1])) {
    return { tela: 'projeto', projeto: Number(projeto[1]), chave: `projeto-${Number(projeto[1])}`, nivel: 2 }
  }
  if (/^#\/projetos\/?$/.test(hash)) return { tela: 'projetos', chave: 'projetos', nivel: 1 }
  const mes = hash.match(/^#\/mes\/(\d{2})\/?$/)
  if (mes && obterMes(mes[1])) return { tela: 'mes', mes: mes[1], chave: `mes-${mes[1]}`, nivel: 1 }
  return { tela: 'inicio', chave: 'inicio', nivel: 0 }
}
