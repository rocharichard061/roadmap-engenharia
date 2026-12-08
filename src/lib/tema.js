// Tema visual: "escuro" (padrão, preto com grade de engenharia) ou "claro" (caderno quadriculado com neve).
// O index.html aplica o tema salvo no <html data-tema> antes do React renderizar,
// para não piscar o tema errado; aqui ficam a leitura, a gravação e a aplicação na troca.

export const CHAVE_TEMA = 'software-engineer-roadmap:tema'
export const TEMAS = ['claro', 'escuro']
const COR_BARRA = { claro: '#fbfcfe', escuro: '#050608' }

export function lerTema() {
  const noDocumento = document.documentElement.dataset.tema
  if (TEMAS.includes(noDocumento)) return noDocumento
  try {
    const salvo = window.localStorage.getItem(CHAVE_TEMA)
    return TEMAS.includes(salvo) ? salvo : 'escuro'
  } catch {
    return 'escuro'
  }
}

export function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COR_BARRA[tema])
  try {
    window.localStorage.setItem(CHAVE_TEMA, tema)
  } catch {
    // armazenamento bloqueado: o tema vale só nesta sessão
  }
}
