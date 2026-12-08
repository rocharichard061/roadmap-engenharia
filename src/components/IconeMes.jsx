// Ícone de cada mês. Marcas: SVGs originais do Devicon (MIT), locais em src/assets/icones.
// Conceitos: uma única família linear (traço 1.75, pontas arredondadas).
// O título já identifica o mês, então o ícone é decorativo (alt vazio / aria-hidden).
import java from '../assets/icones/java-original.svg'
import spring from '../assets/icones/spring-original.svg'
import postgresql from '../assets/icones/postgresql-original.svg'
import docker from '../assets/icones/docker-original.svg'
import aws from '../assets/icones/amazonwebservices-original-wordmark.svg'
import python from '../assets/icones/python-original.svg'
import kubernetes from '../assets/icones/kubernetes-original.svg'

// viewBox recortado ao desenho (alinha à margem esquerda); largura e altura ajustadas para peso visual semelhante (tamanho óptico).
// Cada símbolo ocupa uma área de ~36 × 36 px; o tamanho dentro dela foi ajustado pelo peso visual
// (a xícara do Java, mais estreita, recebe a altura toda; marcas largas como Docker e AWS ficam mais baixas).
const MARCAS = {
  java: { src: java, largura: 27, altura: 36 },
  spring: { src: spring, largura: 31, altura: 31 },
  postgresql: { src: postgresql, largura: 33, altura: 34 },
  docker: { src: docker, largura: 44, altura: 25 },
  aws: { src: aws, largura: 42, altura: 25 },
  python: { src: python, largura: 30, altura: 33 },
  kubernetes: { src: kubernetes, largura: 33, altura: 32 },
}

const CONCEITOS = {
  // Pasta com código: projetos de portfólio.
  projetos: (
    <>
      <path d="M4 9a2 2 0 0 1 2-2h6l3 3h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <path d="m13.5 15.5-3 3 3 3M18.5 15.5l3 3-3 3" />
    </>
  ),
  // Tarefas em paralelo: concorrência.
  threads: (
    <>
      <path d="M4 9h17M17.5 5.5 21 9l-3.5 3.5" />
      <path d="M4 16h23M23.5 12.5 27 16l-3.5 3.5" />
      <path d="M4 23h13M13.5 19.5 17 23l-3.5 3.5" />
    </>
  ),
  // Log particionado com saída de eventos: Kafka e mensageria.
  eventos: (
    <>
      <rect x="2.5" y="7" width="20" height="18" rx="2.5" />
      <path d="M9.2 7v18M15.8 7v18" />
      <path d="M22.5 16h7M26.5 12.5l3.2 3.5-3.2 3.5" />
    </>
  ),
  // Maleta: carreira e entrevistas.
  maleta: (
    <>
      <rect x="4" y="10" width="24" height="17" rx="2.5" />
      <path d="M12 10V7.5A2.5 2.5 0 0 1 14.5 5h3A2.5 2.5 0 0 1 20 7.5V10M4 17h24M14 17v2.5h4V17" />
    </>
  ),
  // Três componentes conectados em hierarquia.
  arquitetura: (
    <>
      <rect x="11" y="3" width="10" height="7" rx="1.5" />
      <rect x="3" y="22" width="10" height="7" rx="1.5" />
      <rect x="19" y="22" width="10" height="7" rx="1.5" />
      <path d="M16 10v6M8 22v-3a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3" />
    </>
  ),
  // Árvore binária: estruturas de dados.
  estruturas: (
    <>
      <circle cx="16" cy="5.5" r="3" />
      <circle cx="8" cy="16" r="3" />
      <circle cx="24" cy="16" r="3" />
      <circle cx="4.5" cy="26.5" r="2.5" />
      <circle cx="13" cy="26.5" r="2.5" />
      <path d="M14 8 9.8 13.6M18 8l4.2 5.6M6.8 18.7 5.4 24.1M9.3 18.7l2.5 5.4" />
    </>
  ),
  // Escudo com marca de verificação: segurança.
  escudo: (
    <>
      <path d="M16 3.5 26 7.5v7.5c0 6.2-4.2 10.6-10 13-5.8-2.4-10-6.8-10-13V7.5z" />
      <path d="m11.5 15.8 3.2 3.2 6-6.3" />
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
        data-marca={nome}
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
      width="34"
      height="34"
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
