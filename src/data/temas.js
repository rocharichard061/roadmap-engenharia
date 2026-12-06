// Identidade de cada tecnologia: tom forte (ícone, marcador, texto de destaque)
// e tom claro (cabeçalho do card). Todos os tons fortes têm contraste >= 4.5:1 sobre branco.
export const TEMAS = {
  java: { nome: 'Laranja queimado', forte: '#C2410C', claro: '#FFF3EB', borda: '#F6D2BD' },
  collections: { nome: 'Azul-cobalto', forte: '#1D4ED8', claro: '#EEF3FF', borda: '#C9D7FB' },
  moderno: { nome: 'Violeta', forte: '#6D28D9', claro: '#F4EFFF', borda: '#DACBFA' },
  git: { nome: 'Coral', forte: '#C9302C', claro: '#FFF0EE', borda: '#F6CBC5' },
  spring: { nome: 'Verde-folha', forte: '#2E7D32', claro: '#EEF8EE', borda: '#C8E6C9' },
  postgres: { nome: 'Azul profundo', forte: '#1E3A8A', claro: '#EEF2FB', borda: '#C7D2EE' },
  docker: { nome: 'Azul-ciano', forte: '#0E7490', claro: '#EAF8FB', borda: '#BDE6EF' },
  testes: { nome: 'Verde-petróleo', forte: '#0B6E5F', claro: '#E9F6F3', borda: '#BFE2DA' },
  cicd: { nome: 'Índigo', forte: '#4338CA', claro: '#EFEFFE', borda: '#CFCDF7' },
  kafka: { nome: 'Grafite', forte: '#3F3F46', claro: '#F3F3F5', borda: '#D6D6DC' },
  aws: { nome: 'Âmbar', forte: '#A15C07', claro: '#FFF6E5', borda: '#F2DDAF' },
  projeto: { nome: 'Ardósia', forte: '#475569', claro: '#F1F4F8', borda: '#D3DAE4' },
}

export const AUTONOMIA = {
  guiado: {
    rotulo: 'Guiado',
    descricao: 'Exemplos de entrada e saída e uma pista concreta.',
  },
  requisitos: {
    rotulo: 'Requisitos',
    descricao: 'Requisitos e critérios definidos; a implementação é sua.',
  },
  decisao: {
    rotulo: 'Decisões',
    descricao: 'Você escolhe a solução e justifica os trade-offs.',
  },
}
