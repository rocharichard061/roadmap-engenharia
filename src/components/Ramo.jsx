// Pequeno ramo de pinheiro em traço fino, com três bagas. Decorativo.

// Pontos de uma curva cúbica de Bézier e sua tangente.
function ponto(t, [p0, p1, p2, p3]) {
  const u = 1 - t
  const x = u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0]
  const y = u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1]
  const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0])
  const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1])
  return { x, y, angulo: Math.atan2(dy, dx) }
}

function agulhas(curva, quantidade, comprimento, inicio = 0.08) {
  let d = ''
  for (let i = 0; i < quantidade; i++) {
    const t = inicio + ((1 - inicio) * i) / (quantidade - 1)
    const p = ponto(t, curva)
    const c = comprimento * (1 - t * 0.35)
    for (const lado of [-1, 1]) {
      const a = p.angulo + lado * 0.95
      d += `M${p.x.toFixed(1)} ${p.y.toFixed(1)}l${(Math.cos(a) * c).toFixed(1)} ${(Math.sin(a) * c).toFixed(1)}`
    }
  }
  return d
}

const HASTE = [[4, 44], [30, 38], [58, 24], [94, 10]]
const BROTO = [[46, 31], [52, 38], [60, 44], [72, 47]]

const D_HASTES =
  'M4 44C30 38 58 24 94 10' + 'M46 31C52 38 60 44 72 47'
const D_AGULHAS = agulhas(HASTE, 11, 8.5) + agulhas(BROTO, 5, 6.5, 0.2)

export default function Ramo({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 56" fill="none" aria-hidden="true" focusable="false">
      <path d={D_HASTES} stroke="#256449" strokeWidth="1.4" strokeLinecap="round" />
      <path d={D_AGULHAS} stroke="#2f7a58" strokeWidth="1.05" strokeLinecap="round" />
      <g fill="#A64048">
        <circle cx="41" cy="36.5" r="3" />
        <circle cx="47" cy="39.8" r="2.7" />
        <circle cx="40.2" cy="42.6" r="2.4" />
      </g>
      <g fill="#fff" opacity="0.7">
        <circle cx="40.2" cy="35.7" r="0.7" />
        <circle cx="45.8" cy="38.8" r="0.6" />
      </g>
    </svg>
  )
}
