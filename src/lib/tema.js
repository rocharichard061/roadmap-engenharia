// Tema visual: "gelo" (padrão) ou "fogo". Guardado no navegador e aplicado
// no <html data-tema> também por um script em index.html, antes do React, para não piscar.

export const CHAVE_TEMA = 'software-engineer-roadmap:tema'
export const TEMAS = ['gelo', 'fogo']
const COR_BARRA = { gelo: '#f6f9fc', fogo: '#1c0f10' }

export function lerTema() {
  try {
    const salvo = window.localStorage.getItem(CHAVE_TEMA)
    return TEMAS.includes(salvo) ? salvo : 'gelo'
  } catch {
    return 'gelo'
  }
}

export function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COR_BARRA[tema])
  try {
    window.localStorage.setItem(CHAVE_TEMA, tema)
  } catch {
    // sem armazenamento: o tema vale só nesta sessão
  }
}
