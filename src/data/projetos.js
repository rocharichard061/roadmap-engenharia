// Projetos de portfólio: 4 projetos para construir durante o roadmap.
// Separados do currículo e do progresso: não têm checkboxes e não entram nos contadores.
// `stack` usa as chaves de src/components/IconeTecnologia.jsx.

const PROJETOS_BRUTOS = [
  {
    titulo: 'Agendamento para psicólogos',
    nicho: 'Saúde',
    meses: [1, 5],
    icone: 'spring',
    stack: [
      ['java', 'Java 21'],
      ['spring', 'Spring Boot'],
      ['spring', 'Spring Security'],
      ['jwt', 'JWT'],
      ['postgresql', 'PostgreSQL'],
      ['flyway', 'Flyway'],
      ['hibernate', 'JPA/Hibernate'],
      ['junit', 'JUnit 5'],
      ['testcontainers', 'Testcontainers'],
      ['swagger', 'Swagger/OpenAPI'],
      ['docker', 'Docker'],
    ],
    dor: 'Psicólogos gerenciam agenda por WhatsApp e planilha. Remarcações se perdem, pacientes faltam sem avisar e sessões recorrentes viram bagunça.',
    solucao:
      'Uma API onde o psicólogo define a disponibilidade e o paciente agenda, remarca e cancela online, com sessões recorrentes e link de atendimento online.',
    funcionalidades: [
      'Cadastro de psicólogos e pacientes',
      'Horários de trabalho, pausas e folgas',
      'Cálculo de horários livres',
      'Sessões recorrentes (ex.: toda terça às 19h)',
      'Remarcação e cancelamento com antecedência mínima',
      'Link da sessão online',
      'Papéis ADMIN, PSICÓLOGO e PACIENTE',
    ],
    desafios: [
      'Impedir dois agendamentos no mesmo horário com acessos simultâneos',
      'Fuso horário e java.time',
      'Recorrência com feriados',
      'Isolar os dados de cada psicólogo',
    ],
    entregaveis: [
      'API documentada no Swagger',
      'Testes de integração com Testcontainers',
      'docker compose up sobe API + banco com dados de exemplo',
    ],
  },
  {
    titulo: 'Central de atendimento inteligente',
    nicho: 'SaaS / suporte ao cliente',
    meses: [6, 9],
    icone: 'kafka',
    stack: [
      ['java', 'Java 21'],
      ['spring', 'Spring Boot'],
      ['kafka', 'Apache Kafka'],
      ['redis', 'Redis'],
      ['postgresql', 'PostgreSQL'],
      ['llm', 'API de LLM'],
      ['docker', 'Docker'],
      ['githubactions', 'GitHub Actions'],
      ['prometheus', 'Prometheus'],
      ['grafana', 'Grafana'],
      ['k6', 'k6'],
    ],
    dor: 'Empresas recebem centenas de chamados por dia. Tudo cai na mesma fila, casos urgentes esperam horas e atendentes repetem as mesmas respostas.',
    solucao:
      'Um pipeline orientado a eventos em que a IA classifica cada chamado, detecta clientes irritados, sugere a resposta e encaminha para a equipe certa.',
    funcionalidades: [
      'Entrada por e-mail, chat e WhatsApp (simulado)',
      'Classificação de categoria e prioridade',
      'Análise de sentimento',
      'Sugestão de resposta para o atendente aprovar',
      'Roteamento por equipe',
      'Controle de SLA',
    ],
    desafios: [
      'Muitas chamadas ao LLM em paralelo com virtual threads',
      'Rate limiting, retry com backoff e fallback para outro modelo',
      'Cache de respostas no Redis',
      'Idempotência e dead-letter queue no Kafka',
      'Custo em dólar por dia monitorado no Grafana',
    ],
    entregaveis: [
      '3 serviços (classificação, roteamento, sugestão)',
      'Dashboard Grafana',
      'Teste de carga com k6 e os resultados no README',
      'CI no GitHub Actions',
    ],
  },
  {
    titulo: 'Extrator de documentos com IA na nuvem',
    nicho: 'Financeiro / contábil / jurídico',
    meses: [10, 11],
    icone: 'aws',
    stack: [
      ['java', 'Java 21'],
      ['spring', 'Spring Boot'],
      ['python', 'Python'],
      ['aws', 'AWS S3'],
      ['aws', 'AWS SQS'],
      ['aws', 'Amazon RDS'],
      ['aws', 'AWS Secrets Manager'],
      ['aws', 'CloudWatch'],
      ['kubernetes', 'Kubernetes'],
      ['keda', 'KEDA'],
      ['terraform', 'Terraform'],
      ['helm', 'Helm'],
      ['llm', 'API de LLM com visão'],
    ],
    dor: 'Escritórios perdem horas digitando dados de notas fiscais, boletos e contratos em PDF, com muitos erros de digitação.',
    solucao:
      'O usuário envia os documentos e a IA extrai os dados estruturados, valida e envia para revisão humana quando não tem certeza.',
    funcionalidades: [
      'Upload de PDF e imagem',
      'Extração de CNPJ, valores, impostos, itens, partes e vigência',
      'Validação automática (CNPJ válido, soma confere)',
      'Fila de revisão humana',
      'Exportação em planilha e webhook',
    ],
    desafios: [
      'Pipeline S3 → SQS → workers no Kubernetes',
      'Saída do LLM em JSON validado por schema',
      'Autoscaling pelo tamanho da fila com KEDA (escala até zero)',
      'Toda a infra em Terraform',
      'Métrica de precisão da extração',
    ],
    entregaveis: [
      'Infra reproduzível com terraform apply',
      'Deploy automático',
      'Conjunto de documentos de teste com a % de acerto no README',
      'Vídeo curto de demonstração',
    ],
  },
  {
    titulo: 'Agente de IA para e-commerce + servidor MCP',
    nicho: 'Varejo online',
    meses: [12, 13],
    icone: 'python',
    stack: [
      ['python', 'Python'],
      ['fastapi', 'FastAPI'],
      ['java', 'Java 21'],
      ['spring', 'Spring Boot'],
      ['postgresql', 'PostgreSQL'],
      ['pgvector', 'pgvector'],
      ['llm', 'API de LLM'],
      ['mcp', 'MCP (Model Context Protocol)'],
      ['docker', 'Docker'],
    ],
    dor: 'Lojas online recebem as mesmas perguntas o dia todo (cadê meu pedido, como troco, qual produto serve) e chatbots comuns só respondem texto pronto.',
    solucao:
      'Um agente que executa ações de verdade: consulta pedidos e estoque, abre trocas, recomenda produtos e pede aprovação humana para ações sensíveis.',
    funcionalidades: [
      'Status real do pedido',
      'Troca e devolução seguindo a política da loja',
      'Recomendação por busca semântica no catálogo',
      'Aprovação humana para reembolsos acima de um limite',
      'Servidor MCP expondo a API da loja como ferramentas para qualquer IA compatível',
    ],
    desafios: [
      'Tool calling',
      'RAG sobre as políticas da loja',
      'Guardrails (não inventar preço, respeitar permissões)',
      'Log de auditoria de cada ação',
      'Tracing de ferramentas, tokens, custo e tempo por conversa',
      'Avaliação automatizada com 50 conversas de teste',
    ],
    entregaveis: [
      'API da loja em Spring',
      'Agente em Python',
      'Servidor MCP',
      'Taxa de sucesso da avaliação publicada no README',
    ],
  },
]

const doisDigitos = (n) => String(n).padStart(2, '0')

export const PROJETOS = PROJETOS_BRUTOS.map((p, i) => ({
  ...p,
  id: i + 1,
  numero: doisDigitos(i + 1),
  mesesTexto: `Meses ${p.meses[0]}–${p.meses[1]}`,
  stack: p.stack.map(([icone, nome]) => ({ icone, nome })),
}))

export const obterProjeto = (id) => PROJETOS.find((p) => p.id === Number(id)) ?? null
