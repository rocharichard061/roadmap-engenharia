// Família única de ícones: grade 24×24, traço 1.75, pontas arredondadas.
const C = ({ cx, cy, r }) => <circle cx={cx} cy={cy} r={r} />
const P = ({ d }) => <path d={d} />

const DESENHOS = {
  // Tecnologias
  cafe: (
    <>
      <P d="M4 10h12v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <P d="M16 11h1.5a2.5 2.5 0 0 1 0 5H15.5" />
      <P d="M8 3.5c-.7.9-.7 1.8 0 2.7M12 3.5c-.7.9-.7 1.8 0 2.7" />
      <P d="M3 21.5h14" />
    </>
  ),
  camadas: (
    <>
      <P d="M12 3 3 7.5l9 4.5 9-4.5z" />
      <P d="m3 12 9 4.5 9-4.5" />
      <P d="m3 16.5 9 4.5 9-4.5" />
    </>
  ),
  chaves: (
    <>
      <P d="M8 4H7a2 2 0 0 0-2 2v3.5A2.5 2.5 0 0 1 2.5 12 2.5 2.5 0 0 1 5 14.5V18a2 2 0 0 0 2 2h1" />
      <P d="M16 4h1a2 2 0 0 1 2 2v3.5a2.5 2.5 0 0 0 2.5 2.5 2.5 2.5 0 0 0-2.5 2.5V18a2 2 0 0 1-2 2h-1" />
    </>
  ),
  branch: (
    <>
      <C cx={6} cy={5} r={2} />
      <C cx={6} cy={19} r={2} />
      <C cx={18} cy={7} r={2} />
      <P d="M6 7v10" />
      <P d="M18 9v1a4 4 0 0 1-4 4h-4a4 4 0 0 0-4 3" />
    </>
  ),
  plug: (
    <>
      <P d="M9 2.5v5M15 2.5v5" />
      <P d="M6 7.5h12v3a6 6 0 0 1-12 0z" />
      <P d="M12 16.5v5" />
    </>
  ),
  foguete: (
    <>
      <P d="M12 2.5c3 2 5 5.8 5 9.8L15 16H9l-2-3.7c0-4 2-7.8 5-9.8z" />
      <C cx={12} cy={9} r={1.75} />
      <P d="M9 16l-2.5 4.5L9.5 19M15 16l2.5 4.5-3-1.5" />
    </>
  ),
  globo: (
    <>
      <C cx={12} cy={12} r={9} />
      <P d="M3 12h18" />
      <P d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
    </>
  ),
  banco: (
    <>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <P d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13" />
      <P d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  bancoFolha: (
    <>
      <ellipse cx="10" cy="5" rx="7" ry="2.5" />
      <P d="M3 5v12c0 1.4 3.1 2.5 7 2.5" />
      <P d="M3 11c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5" />
      <P d="M13.5 21.5c0-4.1 3-7 7.5-7 0 4.1-3 7-7.5 7zM13.5 21.5l3.5-3.5" />
    </>
  ),
  container: (
    <>
      <P d="M5 8h3.5v3.5H5zM8.5 8H12v3.5H8.5zM12 8h3.5v3.5H12zM8.5 4.5H12V8H8.5z" />
      <P d="M2.5 11.5h18c.6 4.5-3.4 8-9 8-4.6 0-8.2-2.9-9-8z" />
    </>
  ),
  planta: (
    <>
      <P d="M3 4.5h18v15H3z" />
      <P d="M3 10.5h8v9M11 14.5h10M15 4.5v6" />
    </>
  ),
  frasco: (
    <>
      <P d="M9 3h6M10 3v6.2l-5.3 8.9A2 2 0 0 0 6.4 21h11.2a2 2 0 0 0 1.7-2.9L14 9.2V3" />
      <P d="M7.3 15h9.4" />
    </>
  ),
  escudo: (
    <>
      <P d="M12 3 19 6v5.5c0 4.6-3 7.9-7 9.5-4-1.6-7-4.9-7-9.5V6z" />
      <P d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  threads: (
    <>
      <P d="M3 7.5h14M14 4.5l3 3-3 3" />
      <P d="M21 16.5H7M10 13.5l-3 3 3 3" />
    </>
  ),
  pacote: (
    <>
      <P d="M12 3 20 7.5v9L12 21l-8-4.5v-9z" />
      <P d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    </>
  ),
  conversa: (
    <>
      <P d="M3.5 4.5h12v8.5H9l-3.5 3v-3h-2z" />
      <P d="M18.5 8.5h2v8.5h-2v3l-3.5-3H9.5V15" />
    </>
  ),
  fluxo: (
    <>
      <C cx={5} cy={6} r={2} />
      <C cx={19} cy={6} r={2} />
      <C cx={12} cy={18} r={2} />
      <P d="M7 6h10M6.1 7.8l4.8 8.4M17.9 7.8l-4.8 8.4" />
    </>
  ),
  eventos: (
    <>
      <C cx={12} cy={12} r={2.5} />
      <C cx={5} cy={5} r={1.75} />
      <C cx={19} cy={5} r={1.75} />
      <C cx={5} cy={19} r={1.75} />
      <C cx={19} cy={19} r={1.75} />
      <P d="m6.3 6.3 3.9 3.9M17.7 6.3l-3.9 3.9M6.3 17.7l3.9-3.9M17.7 17.7l-3.9-3.9" />
    </>
  ),
  nuvem: <P d="M7 18.5a4.2 4.2 0 0 1-.7-8.4A6 6 0 0 1 17.8 9 4.8 4.8 0 0 1 17.5 18.5z" />,
  pulso: <P d="M3 12h4l2.5-6.5 5 13L17 12h4" />,

  // Interface
  chevronBaixo: <P d="m6 9 6 6 6-6" />,
  chevronDireita: <P d="m9 6 6 6-6 6" />,
  chevronEsquerda: <P d="m15 6-6 6 6 6" />,
  setaEsquerda: <P d="M19 12H5M11 6l-6 6 6 6" />,
  setaDireita: <P d="M5 12h14M13 6l6 6-6 6" />,
  check: <P d="M5 12.5 9.5 17 19 7.5" />,
  bandeira: <P d="M5 21V4M5 4h12l-2.5 4L17 12H5" />,
  relogio: (
    <>
      <C cx={12} cy={12} r={9} />
      <P d="M12 7v5l3 2" />
    </>
  ),
  lampada: (
    <>
      <P d="M9.5 18h5M10.5 21h3" />
      <P d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.1V16h5v-.1c0-.8.4-1.6 1.1-2.1A6 6 0 0 0 12 3z" />
    </>
  ),
  indice: <P d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01" />,
  marco: <P d="M12 3 21 12l-9 9-9-9z" />,
  externo: <P d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  fechar: <P d="M6 6l12 12M18 6 6 18" />,
  alvo: (
    <>
      <C cx={12} cy={12} r={9} />
      <C cx={12} cy={12} r={5} />
      <C cx={12} cy={12} r={1} />
    </>
  ),
  terminal: (
    <>
      <P d="M3.5 4.5h17v15h-17z" />
      <P d="m7 9 3 3-3 3M12.5 15H17" />
    </>
  ),
  pergunta: (
    <>
      <C cx={12} cy={12} r={9} />
      <P d="M9.5 9.3a2.6 2.6 0 1 1 3.6 2.4c-.7.3-1.1.9-1.1 1.6v.7M12 17h.01" />
    </>
  ),
  lupa: (
    <>
      <C cx={11} cy={11} r={7} />
      <P d="m20 20-4-4" />
    </>
  ),
  livro: (
    <>
      <P d="M4 4.5h6a2 2 0 0 1 2 2V20a1.5 1.5 0 0 0-1.5-1.5H4z" />
      <P d="M20 4.5h-6a2 2 0 0 0-2 2V20a1.5 1.5 0 0 1 1.5-1.5H20z" />
    </>
  ),
  play: <P d="M7 4.5v15l12-7.5z" />,
}

export default function Icone({ nome, tamanho = 24, className, titulo }) {
  const desenho = DESENHOS[nome] ?? DESENHOS.alvo
  return (
    <svg
      className={className}
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={titulo ? undefined : 'true'}
      role={titulo ? 'img' : undefined}
      focusable="false"
    >
      {titulo ? <title>{titulo}</title> : null}
      {desenho}
    </svg>
  )
}
