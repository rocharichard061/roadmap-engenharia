import { useRef } from 'react'
import { gsap, useGSAP, DURACAO, CURVA, prefereMenosMovimento } from '../lib/movimento.js'

/** Barra de conclusão (atividades marcadas por você). Diferente do indicador de leitura da trilha. */
export default function BarraProgresso({ feitos, total, rotulo, compacta = false }) {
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
      gsap.to(preenchimento.current, { scaleX: fracao, duration: DURACAO.longa, ease: CURVA.entrada, overwrite: true })
    },
    { dependencies: [fracao] },
  )

  return (
    <div
      className={`barra${compacta ? ' barra--compacta' : ''}`}
      role="progressbar"
      aria-label={rotulo}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={feitos}
      aria-valuetext={`${feitos} de ${total}`}
    >
      <span ref={preenchimento} className="barra-preenchimento" style={{ transform: `scaleX(${fracao})` }} />
    </div>
  )
}
