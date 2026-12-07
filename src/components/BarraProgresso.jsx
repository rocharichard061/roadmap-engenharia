import { useRef } from 'react'
import { gsap, useGSAP, DURACAO, prefereMenosMovimento } from '../lib/movimento.js'

/** Barra fina de progresso com nome acessível. Anima o preenchimento em ~200 ms. */
export default function BarraProgresso({ feitos, total, percentual, rotulo }) {
  const preenchimento = useRef(null)
  const primeira = useRef(true)
  const fracao = total ? feitos / total : 0

  useGSAP(
    () => {
      if (primeira.current || prefereMenosMovimento()) {
        primeira.current = false
        gsap.set(preenchimento.current, { scaleX: fracao })
        return
      }
      gsap.to(preenchimento.current, { scaleX: fracao, duration: DURACAO.marcacao, ease: 'power2.out', overwrite: true })
    },
    { dependencies: [fracao] },
  )

  return (
    <div
      className="barra"
      role="progressbar"
      aria-label={rotulo}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percentual}
      aria-valuetext={`${percentual}%, ${feitos} de ${total} tópicos`}
    >
      <span ref={preenchimento} className="barra-preenchimento" style={{ transform: `scaleX(${fracao})` }} />
    </div>
  )
}
