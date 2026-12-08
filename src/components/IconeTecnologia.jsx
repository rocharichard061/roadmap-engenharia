// Ícones das tecnologias dos projetos. Marcas: SVGs do Devicon (MIT) em src/assets/icones.
// Tecnologias sem logo no Devicon usam ícones de linha no mesmo traço dos conceitos (1.75).
// O nome da tecnologia sempre aparece ao lado, então o ícone é decorativo (alt vazio).
import java from '../assets/icones/java-original.svg'
import spring from '../assets/icones/spring-original.svg'
import postgresql from '../assets/icones/postgresql-original.svg'
import docker from '../assets/icones/docker-original.svg'
import aws from '../assets/icones/amazonwebservices-original-wordmark.svg'
import python from '../assets/icones/python-original.svg'
import kubernetes from '../assets/icones/kubernetes-original.svg'
import kafka from '../assets/icones/apachekafka-original.svg'
import redis from '../assets/icones/redis-original.svg'
import githubactions from '../assets/icones/githubactions-original.svg'
import prometheus from '../assets/icones/prometheus-original.svg'
import grafana from '../assets/icones/grafana-original.svg'
import terraform from '../assets/icones/terraform-original.svg'
import helm from '../assets/icones/helm-original.svg'
import fastapi from '../assets/icones/fastapi-original.svg'
import junit from '../assets/icones/junit-original.svg'
import swagger from '../assets/icones/swagger-original.svg'
import hibernate from '../assets/icones/hibernate-original.svg'

// proporcao = largura / altura do desenho; `escuro` marca logos que somem no tema escuro.
const MARCAS = {
  java: { src: java, proporcao: 0.74 },
  spring: { src: spring, proporcao: 1 },
  postgresql: { src: postgresql, proporcao: 0.97 },
  docker: { src: docker, proporcao: 1.754 },
  aws: { src: aws, proporcao: 1.664, escuro: true },
  python: { src: python, proporcao: 0.9 },
  kubernetes: { src: kubernetes, proporcao: 1.03 },
  kafka: { src: kafka, proporcao: 1, escuro: true },
  redis: { src: redis, proporcao: 1 },
  githubactions: { src: githubactions, proporcao: 1 },
  prometheus: { src: prometheus, proporcao: 1 },
  grafana: { src: grafana, proporcao: 1 },
  terraform: { src: terraform, proporcao: 1 },
  helm: { src: helm, proporcao: 1, escuro: true },
  fastapi: { src: fastapi, proporcao: 1 },
  junit: { src: junit, proporcao: 1 },
  swagger: { src: swagger, proporcao: 1 },
  hibernate: { src: hibernate, proporcao: 1 },
}

const LINHAS = {
  // JWT: chave
  jwt: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12 20 3M16.5 6.5l2 2M14 9l2 2" />
    </>
  ),
  // Flyway: banco com seta de migração
  flyway: (
    <>
      <ellipse cx="10" cy="6" rx="6" ry="2.5" />
      <path d="M4 6v11c0 1.4 2.7 2.5 6 2.5M4 11.5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6M14 17h7M18 14l3 3-3 3" />
    </>
  ),
  // Testcontainers: caixa isométrica
  testcontainers: <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" />,
  // API de LLM: brilho
  llm: (
    <>
      <path d="m12 3 1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8z" />
      <path d="m18.5 14.5.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
    </>
  ),
  // k6: medidor de carga
  k6: <path d="M3.5 17a8.5 8.5 0 1 1 17 0M12 17l4.5-5.5M3.5 20h17" />,
  // KEDA: barras de escala
  keda: <path d="M4 20h16M7 20v-7M12 20V6M17 20v-10M10 8l2-2 2 2" />,
  // pgvector: vetores a partir da origem
  pgvector: <path d="M5 19 18 6M18 6h-5M18 6v5M5 19h10M5 19V9" />,
  // MCP: conector
  mcp: <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4" />,
}

/** `tamanho` é a altura em px; a largura acompanha a proporção do logo. */
export default function IconeTecnologia({ nome, tamanho = 18, className = '' }) {
  const marca = MARCAS[nome]
  if (marca) {
    return (
      <img
        className={`icone-tecnologia ${className}`}
        data-marca={nome}
        data-escuro={marca.escuro || undefined}
        src={marca.src}
        width={Math.round(tamanho * marca.proporcao)}
        height={tamanho}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
    )
  }
  return (
    <svg
      className={`icone-tecnologia icone-tecnologia--linear ${className}`}
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {LINHAS[nome] ?? LINHAS.testcontainers}
    </svg>
  )
}
