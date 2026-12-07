// Ícone de cada mês. Marcas: SVGs originais do Devicon (MIT), locais em src/assets/icones.
// Conceitos: uma única família linear (traço 1.75, pontas arredondadas).
// O título já identifica o mês, então o ícone é decorativo (alt vazio / aria-hidden).
import java from '../assets/icones/java-original.svg'
import spring from '../assets/icones/spring-original.svg'
import postgresql from '../assets/icones/postgresql-original.svg'
import react from '../assets/icones/react-original.svg'
import docker from '../assets/icones/docker-original.svg'
import aws from '../assets/icones/amazonwebservices-original-wordmark.svg'
import python from '../assets/icones/python-original.svg'

// viewBox recortado ao desenho (alinha à margem esquerda); largura e altura ajustadas para peso visual semelhante (tamanho óptico).
const MARCAS = {
  java: { src: java, largura: 24, altura: 32 },
  spring: { src: spring, largura: 28, altura: 28 },
  postgresql: { src: postgresql, largura: 30, altura: 31 },
  react: { src: react, largura: 32, altura: 29 },
  docker: { src: docker, largura: 42, altura: 24 },
  aws: { src: aws, largura: 43, altura: 26 },
  python: { src: python, largura: 27, altura: 30 },
}

const CONCEITOS = {
  // Três componentes conectados em hierarquia.
  arquitetura: (
    <>
      <rect x="11" y="3" width="10" height="7" rx="1.5" />
      <rect x="3" y="22" width="10" height="7" rx="1.5" />
      <rect x="19" y="22" width="10" height="7" rx="1.5" />
      <path d="M16 10v6M8 22v-3a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3" />
    </>
  ),
  // Folha com lupa: recuperação de informação.
  busca: (
    <>
      <path d="M18 29H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l6 6v6" />
      <path d="M18 3v6h6M9 11h7M9 15h5M9 19h3" />
      <circle cx="21.5" cy="22" r="4.5" />
      <path d="m24.8 25.3 3.7 3.7" />
    </>
  ),
  // Entrada → duas ferramentas → saída.
  workflow: (
    <>
      <circle cx="4.5" cy="16" r="2.5" />
      <rect x="12" y="4" width="8" height="7" rx="1.5" />
      <rect x="12" y="21" width="8" height="7" rx="1.5" />
      <circle cx="27.5" cy="16" r="2.5" />
      <path d="M7 16c2 0 2.5-8.5 5-8.5M7 16c2 0 2.5 8.5 5 8.5M20 7.5c2.5 0 3 8.5 5 8.5M20 24.5c2.5 0 3-8.5 5-8.5" />
    </>
  ),
}

export default function IconeMes({ nome }) {
  const marca = MARCAS[nome]
  if (marca) {
    return (
      <img
        className="icone-mes"
        src={marca.src}
        width={marca.largura}
        height={marca.altura}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
    )
  }
  return (
    <svg
      className="icone-mes icone-mes--linear"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {CONCEITOS[nome]}
    </svg>
  )
}
