// Calendário da trilha. Datas no formato AAAA-MM-DD, sempre interpretadas
// como datas de calendário (sem fuso), para que a virada do dia não desloque marcos.

export const INICIO = '2026-12-07' // segunda-feira, início da semana 1
export const FIM_FERIAS = '2027-02-15' // a partir desta data vale a carga de 15 h/semana
export const TOTAL_SEMANAS = 26
export const DIAS_DE_ESTUDO_POR_SEMANA = 6

// Ritmo de estudo. As horas de férias são um teto, não uma meta: o plano usa
// a faixa "planejado" e deixa o restante para pausa, revisão e imprevistos.
export const RITMOS = {
  ferias: {
    id: 'ferias',
    rotulo: 'Férias',
    tetoDiario: 8,
    planejadoSemana: [30, 36],
    descricao:
      'Até 8 h disponíveis por dia, 6 dias por semana. Plano de 5–6 h efetivas: ~1 h de leitura, 2–3 h de implementação, ~1 h de depuração e 30 min de revisão, com pausas entre os blocos.',
  },
  aulas: {
    id: 'aulas',
    rotulo: 'Período de aulas',
    planejadoSemana: [12, 15],
    descricao:
      'Estimativa inicial de 15 h por semana em 6 dias (~2,5 h por dia). O plano usa 12–15 h para sobrar margem nas semanas de prova.',
  },
}

// Períodos exibidos no topo ("onde estou no calendário").
export const PERIODOS = [
  { id: 'revisao-java', titulo: 'Revisão de Java', semanas: [1, 2] },
  { id: 'spring-base', titulo: 'Spring desde a base', semanas: [3, 4] },
  { id: 'requisicao-banco', titulo: 'Da requisição ao banco', semanas: [5, 6] },
  { id: 'projeto', titulo: 'Projeto autoral e persistência', semanas: [7, 10] },
  { id: 'seguranca', titulo: 'Segurança e concorrência', semanas: [11, 13] },
  { id: 'portfolio', titulo: 'Portfólio e preparação para a vaga', semanas: [14, 17] },
  { id: 'entrega-eventos', titulo: 'Entrega contínua e eventos', semanas: [18, 22] },
  { id: 'aws-operacao', titulo: 'AWS e operação', semanas: [23, 26] },
]
