import { memo, useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, SEM_MOVIMENTO, prefereMenosMovimento } from '../lib/movimento.js'

// Camada decorativa de neve. Fica fora da árvore de acessibilidade e não recebe toques.
// Duas camadas de profundidade (fundo e frente), cada uma com parallax próprio.
// A paisagem de fundo fica em outra camada (.fundo-inverno) e não se move.
// Estrutura de transformações (cada uma em um elemento diferente):
//   .neve-camada  → parallax ligado à rolagem nativa (y)
//   .floco-queda  → queda contínua (yPercent)
//   .floco-deriva → deriva lateral (x)
//   .floco-cristal → giro lento dos cristais (rotation)

const aleatorio = (min, max) => min + Math.random() * (max - min)
const NO_CELULAR = 12 // 8–12 partículas no celular
const NO_DESKTOP = 18

// Quanto mais perto, maior, mais nítido, mais rápido e com mais parallax.
const PLANOS = [
  { tamanho: [2.5, 4], opacidade: [0.5, 0.7], duracao: [19, 24], deriva: [6, 14], parallax: -24 },
  { tamanho: [4.5, 6.5], opacidade: [0.7, 0.92], duracao: [14, 18], deriva: [12, 24], parallax: -60 },
]

// Metade ao fundo (pontos pequenos), metade na frente; só alguns da frente são cristais.
const planoDoFloco = (i) => (i % 2 ? 0 : 1)

function gerarFlocos(quantidade, larguraTela) {
  const coluna = Math.min(640, larguraTela - 32) // largura da coluna de leitura
  const margem = (larguraTela - coluna) / 2
  return Array.from({ length: quantidade }, (_, i) => {
    const camada = planoDoFloco(i)
    const plano = PLANOS[camada]
    // No celular a margem é estreita: ~60% dos flocos caem nas faixas laterais para
    // continuarem visíveis ao lado dos cartões; o restante aparece nos intervalos entre eles.
    // Uma máscara tira a neve da faixa dos cabeçalhos, então nenhum floco cruza título,
    // subtítulo ou contagens (ver useFaixaSemNeve).
    const naMargem = margem < 60 && i % 5 !== 0 && i % 5 !== 2
    const x = naMargem
      ? (i % 2 ? larguraTela - aleatorio(4, margem - 2) : aleatorio(2, margem - 4))
      : ((i + aleatorio(0.15, 0.85)) / quantidade) * larguraTela
    return {
      id: i,
      camada,
      x,
      cristal: camada === 1 && i % 4 === 0, // poucos cristais reconhecíveis
      tamanho: aleatorio(...plano.tamanho),
      opacidade: aleatorio(...plano.opacidade),
      duracao: aleatorio(...plano.duracao),
      deriva: (naMargem ? aleatorio(3, 6) : aleatorio(...plano.deriva)) * (Math.random() < 0.5 ? -1 : 1),
      duracaoDeriva: aleatorio(3.5, 6.5),
      giro: aleatorio(12, 20) * (Math.random() < 0.5 ? -1 : 1), // segundos por volta; sinal = sentido
      fase: Math.random(), // posição inicial na queda: já distribuídos no primeiro quadro
      faseDeriva: Math.random(),
    }
  })
}

function Cristal({ tamanho }) {
  const t = tamanho * 2
  return (
    <svg width={t} height={t} viewBox="0 0 12 12" className="floco-cristal">
      <path d="M6 .8v10.4M1.5 3.4l9 5.2M1.5 8.6l9-5.2M6 2.4 4.9 1.4M6 2.4l1.1-1M6 9.6l-1.1 1M6 9.6l1.1 1" />
    </svg>
  )
}

function usePrefereMenosMovimento() {
  const [reduzir, setReduzir] = useState(prefereMenosMovimento)
  useEffect(() => {
    const mq = window.matchMedia?.(SEM_MOVIMENTO)
    if (!mq) return
    const aoMudar = (e) => setReduzir(e.matches)
    mq.addEventListener('change', aoMudar)
    return () => mq.removeEventListener('change', aoMudar)
  }, [])
  return reduzir
}

// Mantém --neve-livre igual à borda inferior do cabeçalho visível (.zona-texto), em px.
// Atualiza só uma variável CSS na rolagem e nas trocas de tela; nunca estado React.
function useFaixaSemNeve(raiz) {
  useEffect(() => {
    let agendado = 0
    const atualizar = () => {
      agendado = 0
      const zona = document.querySelector('.zona-texto')
      const fim = zona ? Math.max(0, Math.round(zona.getBoundingClientRect().bottom)) : 0
      raiz.current?.style.setProperty('--neve-livre', `${fim}px`)
    }
    const agendar = () => {
      if (!agendado) agendado = requestAnimationFrame(atualizar)
    }
    atualizar()
    window.addEventListener('scroll', agendar, { passive: true })
    window.addEventListener('resize', agendar)
    const conteudo = document.getElementById('conteudo')
    const observador = conteudo ? new MutationObserver(agendar) : null
    observador?.observe(conteudo, { childList: true, subtree: true })
    return () => {
      cancelAnimationFrame(agendado)
      window.removeEventListener('scroll', agendar)
      window.removeEventListener('resize', agendar)
      observador?.disconnect()
    }
  }, [raiz])
}

function Neve() {
  const raiz = useRef(null)
  const reduzir = usePrefereMenosMovimento()
  useFaixaSemNeve(raiz)
  const [flocos] = useState(() => gerarFlocos(window.innerWidth < 640 ? NO_CELULAR : NO_DESKTOP, window.innerWidth))

  useGSAP(
    () => {
      if (reduzir) return
      const animacoes = []

      raiz.current.querySelectorAll('.floco-queda').forEach((el) => {
        const f = flocos[Number(el.dataset.floco)]
        const queda = gsap.fromTo(el, { y: 0, yPercent: -4 }, { y: 0, yPercent: 100, duration: f.duracao, ease: 'none', repeat: -1 })
        queda.progress(f.fase)
        const deriva = gsap.fromTo(
          el.firstElementChild,
          { x: -f.deriva / 2 },
          { x: f.deriva / 2, duration: f.duracaoDeriva, ease: 'sine.inOut', yoyo: true, repeat: -1 },
        )
        deriva.progress(f.faseDeriva)
        animacoes.push(queda, deriva)
        if (f.cristal) {
          const giro = gsap.to(el.firstElementChild.firstElementChild, {
            rotation: f.giro > 0 ? 360 : -360,
            duration: Math.abs(f.giro),
            ease: 'none',
            repeat: -1,
          })
          giro.progress(f.fase)
          animacoes.push(giro)
        }
      })

      // Parallax leve: quanto mais perto o plano, maior o deslocamento.
      raiz.current.querySelectorAll('.neve-camada').forEach((camada) => {
        const fator = PLANOS[Number(camada.dataset.camada)].parallax
        gsap.to(camada, { y: fator, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })
      })

      // Pausa a neve com a aba em segundo plano.
      const aoMudarVisibilidade = () => animacoes.forEach((a) => (document.hidden ? a.pause() : a.resume()))
      document.addEventListener('visibilitychange', aoMudarVisibilidade)
      return () => document.removeEventListener('visibilitychange', aoMudarVisibilidade)
    },
    { scope: raiz, dependencies: [reduzir], revertOnUpdate: true },
  )

  return (
    <div className="neve" ref={raiz} aria-hidden="true" data-estatica={reduzir || undefined}>
      {PLANOS.map((_, camada) => (
        <div key={camada} className="neve-camada" data-camada={camada}>
          {flocos
            .filter((f) => f.camada === camada)
            .map((f) => (
              <div
                key={f.id}
                className="floco-queda"
                data-floco={f.id}
                style={{ left: `${f.x}px`, transform: `translateY(${f.fase * 104 - 4}%)` }}
              >
                <div className="floco-deriva" style={{ opacity: f.opacidade }}>
                  {f.cristal ? (
                    <Cristal tamanho={f.tamanho} />
                  ) : (
                    <span className="floco-ponto" style={{ width: f.tamanho, height: f.tamanho }} />
                  )}
                </div>
              </div>
            ))}
        </div>
      ))}
    </div>
  )
}

// Sem props: marcar tópicos re-renderiza o App, mas nunca recria a neve.
export default memo(Neve)
