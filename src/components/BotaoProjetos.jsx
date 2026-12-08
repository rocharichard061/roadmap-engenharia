import { linkProjetos } from '../lib/rotas.js'

// Atalho flutuante para os Projetos: fixo no canto inferior esquerdo, não rola com a página.
// Cartão preto com "Projetos" e uma pasta com </>; o texto visível é o nome acessível.
export default function BotaoProjetos() {
  return (
    <a className="botao-projetos" href={linkProjetos()}>
      <span className="botao-projetos-texto">Projetos</span>
      <svg
        className="botao-projetos-icone"
        viewBox="0 0 32 26"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M3 4.5A2.5 2.5 0 0 1 5.5 2h6.2l2.8 3h12A2.5 2.5 0 0 1 29 7.5v14a2.5 2.5 0 0 1-2.5 2.5h-21A2.5 2.5 0 0 1 3 21.5z" />
        <path d="m12 11.5-3.5 3.5 3.5 3.5M20 11.5l3.5 3.5-3.5 3.5M17.3 10.5l-2.6 9" />
      </svg>
    </a>
  )
}
