// Pequena fogueira em traço fino: o equivalente do ramo de pinheiro no tema Fogo. Decorativa.
export default function Fogueira({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 56" fill="none" aria-hidden="true" focusable="false">
      {/* lenha cruzada */}
      <path d="M30 50 70 40M30 40l40 10" stroke="#8a4b2a" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M33 48.5h0M67 41.5h0" stroke="#c8865a" strokeWidth="2.4" strokeLinecap="round" />
      {/* chama externa */}
      <path
        d="M50 44c-9 0-13-6-11-13 1.5-5 5.5-7 6-13 4 3 5 7 4.5 10 2.5-1.5 3.5-4 3.5-7 5 4 9 9 8 15-1 5-4.5 8-11 8z"
        stroke="#d9504c"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* chama interna */}
      <path
        d="M50 43c-4 0-6-3-5-6.5.7-2.4 2.6-3.4 3-6.5 2.2 1.8 2.6 3.6 2.3 5.2 1.3-.7 1.9-2 1.9-3.4 2.5 2 4 4.4 3.4 7.2-.5 2.4-2.2 4-5.6 4z"
        fill="#ffb8a8"
        stroke="#ef7a72"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* faíscas */}
      <g fill="#e8655f">
        <circle cx="62" cy="14" r="1.6" />
        <circle cx="38" cy="20" r="1.2" />
        <circle cx="57" cy="6" r="1" />
      </g>
    </svg>
  )
}
