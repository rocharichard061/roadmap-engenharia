import { memo, useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, SEM_MOVIMENTO, prefereMenosMovimento } from '../lib/movimento.js'

// Camada decorativa de partículas: neve no tema Gelo, faíscas no tema Fogo. Fica fora da árvore de acessibilidade e não recebe toques.
// Estrutura de transformações (cada uma em um elemento diferente):
//   .neve-camada  → parallax ligado à rolagem nativa (y)
//   .floco-queda  → queda contínua (yPercent)
//   .floco-deriva → deriva lateral (x)

const aleatorio = (min, max) => min + Math.random() * (max - min)

function gerarFlocos(quantidade, larguraTela) {
  const coluna = Math.min(640, larguraTela - 32) // largura da coluna de leitura
  const margem = (larguraTela - coluna) / 2
  return Array.from({ length: quantidade }, (_, i) => {
    const perto = i % 3 === 0 // ~1/3 na camada da frente
    // No celular a margem é estreita: ~40% dos flocos caem nas faixas laterais para
    // continuarem visíveis ao lado dos cartões; o restante aparece nos intervalos.
    const naMargem = margem < 60 && (i % 5 === 0 || i % 5 === 3)
    const x = naMargem
      ? (i % 2 ? larguraTela - aleatorio(4, margem - 2) : aleatorio(2, margem - 4))
      : ((i + aleatorio(0.15, 0.85)) / quantidade) * larguraTela
    return {
      id: i,
      camada: perto ? 1 : 0,
      x,
      cristal: i % 4 === 1,
      tamanho: perto ? aleatorio(5, 7) : aleatorio(3.5, 5),
      opacidade: perto ? aleatorio(0.75, 0.95) : aleatorio(0.55, 0.8),
      duracao: perto ? aleatorio(14, 18) : aleatorio(18, 24),
      deriva: (naMargem ? aleatorio(3, 6) : aleatorio(10, 26)) * (Math.random() < 0.5 ? -1 : 1),
      duracaoDeriva: aleatorio(3.5, 6.5),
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

// Faísca: pequena chama em gota, usada no tema Fogo no lugar do cristal de neve.
function Faisca({ tamanho }) {
  const t = tamanho * 2
  return (
    <svg width={t * 0.7} height={t} viewBox="0 0 8 12" className="floco-faisca">
      <path d="M4 11.4C1.9 11.4.8 9.9 1.1 8.2 1.4 6.4 3.2 5.4 3.4.8c1.6 1.7 3.6 4.1 3.6 7 0 2.1-1.3 3.6-3 3.6z" />
      <path className="floco-faisca-miolo" d="M4 10.4c-.9 0-1.5-.7-1.3-1.6.2-.9.9-1.3 1-3 .8.8 1.6 1.8 1.6 2.9 0 1-.6 1.7-1.3 1.7z" />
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

function Neve({ tema = 'gelo' }) {
  const raiz = useRef(null)
  const reduzir = usePrefereMenosMovimento()
  const [flocos] = useState(() => gerarFlocos(window.innerWidth < 640 ? 10 : 16, window.innerWidth))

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
        // No fogo, cada brasa tremula (brilho) em um terceiro elemento, sem disputar transformações.
        if (tema === 'fogo') {
          const brilho = gsap.fromTo(
            el.firstElementChild.firstElementChild,
            { opacity: 1 },
            { opacity: 0.45, duration: 0.5 + (f.id % 5) * 0.18, ease: 'sine.inOut', yoyo: true, repeat: -1 },
          )
          brilho.progress(f.faseDeriva)
          animacoes.push(brilho)
        }
      })

      // Parallax leve: a camada da frente se desloca mais que a do fundo.
      raiz.current.querySelectorAll('.neve-camada').forEach((camada) => {
        const fator = camada.dataset.camada === '1' ? -64 : -28
        gsap.to(camada, { y: fator, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } })
      })

      // Pausa as partículas com a aba em segundo plano.
      const aoMudarVisibilidade = () => animacoes.forEach((a) => (document.hidden ? a.pause() : a.resume()))
      document.addEventListener('visibilitychange', aoMudarVisibilidade)
      return () => document.removeEventListener('visibilitychange', aoMudarVisibilidade)
    },
    { scope: raiz, dependencies: [reduzir, tema], revertOnUpdate: true },
  )

  return (
    <div className="neve" ref={raiz} aria-hidden="true" data-tema={tema} data-estatica={reduzir || undefined}>
      {[0, 1].map((camada) => (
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
                    tema === 'fogo' ? <Faisca tamanho={f.tamanho} /> : <Cristal tamanho={f.tamanho} />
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

// Só depende do tema: marcar tópicos re-renderiza o App, mas nunca recria as partículas.
export default memo(Neve)
