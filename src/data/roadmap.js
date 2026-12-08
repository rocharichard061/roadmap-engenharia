// Currículo do Software Engineer Roadmap: 14 meses × 4 semanas × 3 tópicos de estudo,
// em ordem de pré-requisitos (cada mês usa o que veio antes).
//
// Cada mês tem um `id` fixo, independente da posição em que aparece. Semanas e tópicos
// derivam dele: semana "m07-s02", tópico "m07-s02-t3". O progresso salvo no navegador
// usa esses IDs, então dá para reordenar meses sem perder marcações. Não troque o `id`
// de um mês nem reordene semanas ou tópicos dentro dele.
//
// Os meses m11–m14 foram adicionados depois e intercalados na ordem de estudo; por isso
// o número exibido ("MÊS 07") nem sempre coincide com o id ("m11").

const semana = (titulo, topicos, desafio, criterio) => ({ titulo, topicos, desafio, criterio })

const MESES_BRUTOS = [
  {
    id: 'm01',
    titulo: 'Java e Orientação a Objetos',
    icone: 'java',
    semanas: [
      semana(
        'Fundamentos da linguagem',
        ['JDK, JVM e compilação', 'Tipos, variáveis e operadores', 'Condicionais, laços e métodos'],
        'Escreva um programa de terminal que leia as notas de um aluno, calcule a média e informe aprovado, recuperação ou reprovado.',
        'O programa compila e roda com javac e java, e trata corretamente as notas-limite 5,0 e 7,0.',
      ),
      semana(
        'Classes e encapsulamento',
        ['Classes, objetos e construtores', 'Encapsulamento e modificadores de acesso', 'this, static, final e sobrecarga de métodos'],
        'Modele uma ContaBancaria com saldo privado, depósito e saque que recusa valores negativos ou acima do saldo.',
        'Nenhum código externo altera o saldo diretamente, e saques inválidos lançam exceção com mensagem clara.',
      ),
      semana(
        'Herança e polimorfismo',
        ['Herança e super', 'Sobrescrita e polimorfismo', 'Classes abstratas'],
        'Crie a classe abstrata Forma com o método area() e as subclasses Círculo, Retângulo e Triângulo.',
        'Uma lista de Forma calcula a área total sem nenhum if ou instanceof.',
      ),
      semana(
        'Interfaces e boas práticas de POO',
        ['Interfaces e métodos default', 'Composição versus herança e princípios SOLID', 'Design patterns: Strategy, Factory, Builder e Observer'],
        'Defina a interface Notificador com implementações por e-mail e SMS, escolhidas por uma Factory e injetadas pelo construtor de um serviço.',
        'Trocar o tipo de notificação não exige alterar o serviço, e você explica qual padrão resolve cada parte do desenho.',
      ),
    ],
  },
  {
    id: 'm02',
    titulo: 'Java moderno e estruturas de dados',
    icone: 'estruturas',
    semanas: [
      semana(
        'Exceções e generics',
        ['Exceções checked e unchecked, try-with-resources', 'Exceções personalizadas e boas práticas', 'Generics e wildcards'],
        'Crie uma classe genérica Resultado<T> que representa sucesso ou erro e uma exceção própria para saldo insuficiente.',
        'O compilador impede tipos errados em Resultado<T>, e um arquivo lido com try-with-resources é sempre fechado, mesmo com erro.',
      ),
      semana(
        'Collections',
        ['List, ArrayList e LinkedList', 'Set, HashSet, TreeSet e o contrato equals/hashCode', 'Map, HashMap e TreeMap'],
        'Conte a frequência de cada palavra de um texto, liste as palavras únicas em ordem alfabética e guarde objetos próprios em um HashSet.',
        'A contagem usa Map, as palavras únicas usam TreeSet, e objetos iguais não se repetem no HashSet porque equals e hashCode estão corretos.',
      ),
      semana(
        'Estruturas de dados e Big O',
        ['Pilhas, filas e Deque', 'Árvores e tabelas hash', 'Notação Big O, busca e ordenação'],
        'Implemente uma pilha que valida parênteses balanceados e compare busca linear com busca binária.',
        'A validação acerta casos como (), ([]) e (], e uma tabela mostra o tempo das duas buscas com 1 milhão de números.',
      ),
      semana(
        'Programação funcional',
        ['Lambdas e interfaces funcionais', 'Streams API', 'Optional e records'],
        'A partir de uma lista de funcionários, agrupe por departamento e calcule a média salarial com Streams.',
        'A solução não usa laços explícitos, devolve Optional quando o departamento não existe e usa um record para o resultado.',
      ),
    ],
  },
  {
    id: 'm03',
    titulo: 'Spring e APIs REST',
    icone: 'spring',
    semanas: [
      semana(
        'Terminal, Git e Maven',
        ['Terminal Linux: comandos, permissões, processos e SSH', 'Git e GitHub: commits, branches e pull requests', 'Maven e JUnit 5: build e primeiros testes'],
        'Pelo terminal, crie um projeto Maven com uma classe utilitária e testes JUnit e entregue-o no GitHub por pull request.',
        'mvn test passa no terminal, o histórico tem commits com mensagens claras e o PR foi mesclado a partir de uma branch.',
      ),
      semana(
        'Spring Boot e injeção de dependência',
        ['IoC e injeção de dependência', 'Beans, estereótipos e @Configuration', 'Starters, autoconfiguração, properties e profiles'],
        'Crie uma aplicação Spring Boot com um serviço que depende de uma interface com duas implementações, escolhidas por profile.',
        'A aplicação sobe nos dois profiles, e cada um usa a implementação esperada sem alterar o código do serviço.',
      ),
      semana(
        'APIs REST',
        ['Redes para a web: DNS, TCP, TLS e HTTP', 'Controllers, @PathVariable, @RequestParam e @RequestBody', 'DTOs e serialização JSON'],
        'Construa uma API de tarefas com endpoints para criar, listar, buscar, atualizar e remover.',
        'Cada endpoint devolve o status HTTP correto (200, 201, 204 e 404), conferido com curl ou Postman.',
      ),
      semana(
        'Validação, erros e documentação',
        ['Bean Validation', '@ControllerAdvice e ProblemDetail', 'OpenAPI e Swagger'],
        'Adicione validação à API de tarefas e um tratamento global de erros.',
        'Requisições inválidas recebem 400 com os campos problemáticos, e o Swagger UI documenta todos os endpoints.',
      ),
    ],
  },
  {
    id: 'm04',
    titulo: 'Banco de dados, SQL e JPA',
    icone: 'postgresql',
    semanas: [
      semana(
        'Modelagem relacional',
        ['Entidades, relacionamentos e normalização', 'Chaves, constraints e migrations com Flyway', 'Docker básico: subir o PostgreSQL com Docker Compose'],
        'Modele o banco de uma biblioteca com livros, autores, leitores e empréstimos, rodando o PostgreSQL em um container.',
        'O modelo está normalizado até a 3FN, docker compose up sobe o banco, e as migrations do Flyway recriam o esquema do zero.',
      ),
      semana(
        'SQL',
        ['SELECT, filtros, ordenação e paginação', 'JOINs', 'GROUP BY, agregações e subconsultas'],
        'Escreva consultas para os livros mais emprestados, os leitores com empréstimos atrasados e os autores sem livros.',
        'Cada consulta devolve exatamente o resultado que você previu no papel antes de executar.',
      ),
      semana(
        'JPA e Hibernate',
        ['Entidades e mapeamentos', 'Relacionamentos e carregamento lazy/eager', 'Spring Data JPA, consultas derivadas e JPQL'],
        'Mapeie o modelo da biblioteca com JPA e exponha as consultas com Spring Data.',
        'As relações geram as chaves estrangeiras esperadas, e o log de SQL mostra as consultas executadas.',
      ),
      semana(
        'Transações e desempenho',
        ['ACID e @Transactional', 'Índices e EXPLAIN', 'Problema N+1 e locks otimista e pessimista'],
        'Simule dois empréstimos simultâneos do último exemplar de um livro e meça uma consulta lenta antes e depois de um índice.',
        'Apenas um empréstimo é confirmado, e o EXPLAIN mostra a troca de Seq Scan por Index Scan.',
      ),
    ],
  },
  {
    id: 'm05',
    titulo: 'Spring Security e testes',
    icone: 'escudo',
    semanas: [
      semana(
        'Fundamentos de segurança',
        ['Autenticação versus autorização', 'Hash de senhas com BCrypt', 'OWASP Top 10'],
        'Analise uma API de exemplo e identifique três riscos do OWASP Top 10.',
        'Você descreve cada risco, como explorá-lo e como corrigi-lo, e explica por que BCrypt é melhor que SHA-256 para senhas.',
      ),
      semana(
        'Spring Security',
        ['Arquitetura e cadeia de filtros', 'SecurityFilterChain e UserDetailsService', 'Sessão, CSRF e CORS'],
        'Proteja a API de tarefas com login por usuário e senha armazenados no banco.',
        'Rotas protegidas recusam acesso anônimo, e você desenha a ordem dos filtros pelos quais a requisição passa.',
      ),
      semana(
        'JWT e OAuth2',
        ['Estrutura, assinatura e expiração do JWT', 'Autenticação stateless com JWT', 'OAuth2, OpenID Connect e Resource Server'],
        'Implemente um login que devolve um JWT e proteja os endpoints de forma stateless.',
        'Tokens expirados ou adulterados recebem 401, e você explica quando preferir sessão a JWT.',
      ),
      semana(
        'Autorização e testes',
        ['Papéis, authorities e @PreAuthorize', 'Mockito e testes unitários', 'MockMvc e Testcontainers'],
        'Crie os papéis USER e ADMIN e restrinja a remoção de tarefas a administradores.',
        'Testes com MockMvc cobrem anônimo (401), USER (403) e ADMIN (204), rodando contra um banco real com Testcontainers.',
      ),
    ],
  },
  {
    id: 'm06',
    titulo: 'Docker, CI/CD e observabilidade',
    icone: 'docker',
    semanas: [
      semana(
        'Docker',
        ['Imagens, camadas, volumes e redes', 'Dockerfile multi-stage para apps Java', 'Compose com app, banco e cache'],
        'Containerize a API de tarefas com um Dockerfile multi-stage e suba a API e o PostgreSQL com Compose.',
        'docker compose up sobe tudo do zero, e os dados continuam lá depois de reiniciar os containers.',
      ),
      semana(
        'Integração contínua',
        ['Conceitos de CI/CD', 'GitHub Actions: workflows, jobs e cache', 'Estratégias de branch e versionamento semântico'],
        'Crie um workflow do GitHub Actions que compila e testa a API em cada pull request.',
        'Um PR com teste quebrado fica vermelho e não pode ser mesclado.',
      ),
      semana(
        'Deploy',
        ['Variáveis de ambiente e segredos', 'Health checks com Actuator', 'Rolling e blue-green deploy, rollback'],
        'Publique a API em uma plataforma de nuvem com banco gerenciado e segredos fora do código.',
        'A URL pública responde ao health check, e você consegue voltar para a versão anterior.',
      ),
      semana(
        'Observabilidade',
        ['Logs estruturados', 'Métricas com Micrometer e Prometheus', 'Tracing distribuído com OpenTelemetry'],
        'Adicione logs estruturados, métricas e tracing a uma requisição da API.',
        'Você encontra uma requisição lenta pelos logs e vê a duração dela nas métricas e no trace.',
      ),
    ],
  },
  {
    id: 'm11',
    titulo: 'Concorrência, JVM e desempenho',
    icone: 'threads',
    semanas: [
      semana(
        'Threads e sincronização',
        ['Threads, Runnable e ExecutorService', 'synchronized, locks e condições de corrida', 'Coleções concorrentes e classes Atomic'],
        'Simule 1.000 depósitos simultâneos em uma conta bancária e corrija a condição de corrida.',
        'Sem sincronização o saldo final varia entre execuções; com a correção ele é sempre o esperado em 20 execuções seguidas.',
      ),
      semana(
        'Concorrência moderna',
        ['CompletableFuture e composição assíncrona', 'Virtual threads no Java 21', 'Timeouts, cancelamento e erros assíncronos'],
        'Consulte três serviços simulados em paralelo e combine as respostas, com timeout de 2 segundos.',
        'O tempo total fica próximo do serviço mais lento, e um serviço que estoura o timeout não derruba a resposta.',
      ),
      semana(
        'A JVM por dentro',
        ['Memória: heap, stack e metaspace', 'Garbage collectors e pausas', 'Class loading e compilação JIT'],
        'Provoque um OutOfMemoryError de propósito e analise o heap dump gerado.',
        'Você aponta no heap dump o objeto que acumulou memória e explica a correção.',
      ),
      semana(
        'Desempenho medido',
        ['Profiling com Java Flight Recorder', 'Microbenchmarks com JMH', 'Testes de carga com k6 ou Gatling'],
        'Encontre o gargalo de um endpoint lento da API de tarefas e melhore-o.',
        'Um teste de carga mostra latência p95 e vazão antes e depois, e o profiling aponta a causa.',
      ),
    ],
  },
  {
    id: 'm07',
    titulo: 'System Design',
    icone: 'arquitetura',
    semanas: [
      semana(
        'Fundamentos',
        ['Requisitos funcionais e não funcionais', 'Estimativa de capacidade', 'Teorema CAP e modelos de consistência'],
        'Faça o design de um encurtador de URLs: requisitos, estimativas e componentes.',
        'O documento estima requisições por segundo e armazenamento, e justifica um trade-off de consistência.',
      ),
      semana(
        'Escalabilidade',
        ['Escala vertical e horizontal, load balancer', 'Cache com Redis e suas estratégias', 'Replicação, particionamento e sharding'],
        'Projete como o encurtador suporta 100 vezes mais leituras.',
        'O desenho define onde entram cache, réplicas e balanceador, e estima a taxa de acerto do cache.',
      ),
      semana(
        'LLMs via API no Java',
        ['Tokens, contexto, temperatura e custo', 'Spring AI: prompts e saídas estruturadas', 'Cache de respostas, retry e fallback entre modelos'],
        'Crie um endpoint Spring que classifica textos livres em categorias usando uma API de LLM.',
        'A resposta vem em JSON validado, falhas do provedor caem em retry ou em outro modelo, e o custo por chamada aparece no log.',
      ),
      semana(
        'Arquitetura de software',
        ['Monólito modular versus microsserviços', 'Arquitetura em camadas, hexagonal e clean', 'API Gateway, rate limiting e circuit breaker'],
        'Reorganize a API de tarefas em arquitetura hexagonal e compare com a versão em camadas.',
        'O domínio não depende de Spring nem do banco, e você lista vantagens e custos de cada abordagem.',
      ),
    ],
  },
  {
    id: 'm12',
    titulo: 'Kafka e arquitetura orientada a eventos',
    icone: 'eventos',
    semanas: [
      semana(
        'Fundamentos do Kafka',
        ['Tópicos, partições e offsets', 'Producers, consumers e consumer groups', 'Retenção, replicação e ordenação por chave'],
        'Suba um Kafka com Docker Compose e publique eventos de pedidos usando o cliente como chave.',
        'Eventos do mesmo cliente chegam em ordem, e dois consumidores do mesmo grupo dividem as partições.',
      ),
      semana(
        'Kafka com Spring',
        ['Spring for Apache Kafka', 'Serialização JSON e Avro com Schema Registry', 'Retentativas e dead letter topic'],
        'Faça a API de tarefas publicar um evento ao concluir uma tarefa e consuma-o em outro serviço.',
        'Uma mensagem com falha vai para o dead letter topic depois das tentativas, sem travar o consumidor.',
      ),
      semana(
        'Garantias de entrega',
        ['At-most-once, at-least-once e exactly-once', 'Consumidores idempotentes', 'Padrão Outbox na prática'],
        'Derrube o consumidor no meio do processamento e reinicie-o.',
        'Nenhum evento se perde, e nenhum efeito é aplicado duas vezes.',
      ),
      semana(
        'Arquitetura orientada a eventos',
        ['Eventos versus requisição e resposta', 'Event sourcing', 'CQRS e projeções de leitura'],
        'Modele uma conta bancária com event sourcing e uma projeção de saldo.',
        'O saldo é reconstruído a partir dos eventos, e a projeção de leitura mostra o mesmo valor.',
      ),
    ],
  },
  {
    id: 'm08',
    titulo: 'Cloud na AWS',
    icone: 'aws',
    semanas: [
      semana(
        'Fundamentos',
        ['Regiões, zonas e responsabilidade compartilhada', 'IAM', 'VPC, sub-redes e security groups'],
        'Configure uma conta de estudos segura e desenhe uma VPC com sub-redes públicas e privadas.',
        'A conta tem MFA, um usuário IAM com permissões mínimas e alerta de orçamento ativo.',
      ),
      semana(
        'Computação e armazenamento',
        ['EC2', 'S3: buckets, políticas e URLs pré-assinadas', 'ECS/Fargate e Lambda'],
        'Hospede um site estático no S3 e execute uma função Lambda acionada pelo envio de um arquivo.',
        'O bucket não fica público, e a Lambda registra cada arquivo enviado no CloudWatch.',
      ),
      semana(
        'Serviços gerenciados',
        ['RDS e backups', 'SQS e SNS', 'Noções de DynamoDB'],
        'Conecte uma aplicação a um RDS e desacople um processamento com SQS.',
        'Você restaura um snapshot do RDS, e mensagens com falha vão para uma fila de mensagens mortas.',
      ),
      semana(
        'Operação e custos',
        ['CloudWatch: logs, métricas e alarmes', 'Infraestrutura como código com Terraform', 'Custos, Budgets e Well-Architected'],
        'Descreva com Terraform um bucket S3 e uma fila SQS e crie um alarme no CloudWatch.',
        'terraform apply cria os recursos, terraform destroy remove tudo, e você estima o custo mensal.',
      ),
    ],
  },
  {
    id: 'm13',
    titulo: 'Kubernetes e cloud native',
    icone: 'kubernetes',
    semanas: [
      semana(
        'Fundamentos do Kubernetes',
        ['Arquitetura: control plane e nodes', 'Pods, ReplicaSets e Deployments', 'kubectl e cluster local com kind ou minikube'],
        'Faça o deploy da API de tarefas em um cluster local com três réplicas.',
        'Ao apagar um pod, o Kubernetes cria outro, e a API continua respondendo.',
      ),
      semana(
        'Rede e configuração',
        ['Services e Ingress', 'ConfigMaps e Secrets', 'Probes de liveness e readiness'],
        'Exponha a API por um Ingress, com configuração e senha do banco fora da imagem.',
        'Um pod que falha no readiness não recebe tráfego, e trocar o ConfigMap não exige gerar outra imagem.',
      ),
      semana(
        'Operação no cluster',
        ['Requests, limits e autoscaling com HPA e KEDA', 'Rolling update e rollback', 'Empacotamento com Helm'],
        'Empacote a API em um chart Helm e faça uma atualização sem indisponibilidade.',
        'O HPA aumenta as réplicas sob carga, e um comando de rollback volta à versão anterior.',
      ),
      semana(
        'Kubernetes em produção',
        ['Clusters gerenciados como o Amazon EKS', 'GitOps com Argo CD', 'Monitoramento do cluster com Prometheus e Grafana'],
        'Automatize o deploy no cluster a partir de um commit na branch main.',
        'Um commit gera o deploy sem comandos manuais, e um painel mostra CPU e memória por pod.',
      ),
    ],
  },
  {
    id: 'm09',
    titulo: 'Python, IA e busca semântica',
    icone: 'python',
    semanas: [
      semana(
        'Python essencial',
        ['Sintaxe, tipos e estruturas de dados', 'Ambientes virtuais e pacotes', 'Type hints, Pydantic e pytest'],
        'Reescreva em Python um exercício de Java do mês 02, com tipos, Pydantic e testes.',
        'O código passa no pytest e na verificação de tipos do mypy.',
      ),
      semana(
        'Machine learning',
        ['Treino, validação, teste e overfitting', 'Classificação e regressão com scikit-learn', 'Métricas: acurácia, precisão, recall e F1'],
        'Treine um classificador de spam com scikit-learn usando um conjunto de dados público.',
        'Você reporta precisão, recall e F1 no conjunto de teste e explica qual métrica importa mais nesse caso.',
      ),
      semana(
        'Python assíncrono e FastAPI',
        ['async/await e asyncio', 'FastAPI: rotas, Pydantic e injeção de dependência', 'Clientes de LLM em Python e tool calling'],
        'Crie uma API FastAPI assíncrona que usa um LLM para extrair nome, data e valor de textos livres.',
        'A saída é validada por um esquema Pydantic, e respostas inválidas recebem um número limitado de novas tentativas.',
      ),
      semana(
        'Busca semântica',
        ['Embeddings e similaridade', 'Bancos vetoriais com pgvector', 'Busca híbrida'],
        'Indexe 100 documentos com embeddings no pgvector e compare busca textual, vetorial e híbrida.',
        'Para dez perguntas, você registra em quantas o documento certo aparece entre os cinco primeiros em cada abordagem.',
      ),
    ],
  },
  {
    id: 'm10',
    titulo: 'RAG, agentes e IA em produção',
    icone: 'workflow',
    semanas: [
      semana(
        'RAG',
        ['Chunking e indexação', 'Recuperação e re-ranking', 'Geração com citação das fontes'],
        'Construa um RAG que responde perguntas sobre a documentação de uma biblioteca open source.',
        'Cada resposta cita o trecho usado, e perguntas fora da documentação recebem "não encontrei".',
      ),
      semana(
        'Avaliação de sistemas de IA',
        ['Métricas de RAG: recall e fidelidade', 'Evals de LLM e conjuntos de teste', 'Custo, latência e guardrails'],
        'Monte um conjunto de 20 perguntas com respostas esperadas e avalie o seu RAG.',
        'Você mede recuperação e fidelidade, além do custo e da latência médios por pergunta.',
      ),
      semana(
        'Agentes',
        ['Workflows versus agentes', 'ReAct e planejamento', 'Limites, memória e segurança'],
        'Crie um agente com duas ferramentas (busca e calculadora) e compare com um workflow fixo.',
        'O agente respeita um limite de passos, e você compara acertos e custo das duas versões.',
      ),
      semana(
        'MCP e produção',
        ['Model Context Protocol', 'Observabilidade de LLM', 'Deploy de serviços de IA: containers, filas e custo'],
        'Exponha uma ferramenta por um servidor MCP e publique um serviço de IA em container.',
        'Um cliente MCP chama a ferramenta com sucesso, e cada chamada do serviço gera um trace com tempo e custo.',
      ),
    ],
  },
  {
    id: 'm14',
    titulo: 'Entrevistas e portfólio',
    icone: 'maleta',
    semanas: [
      semana(
        'Algoritmos para entrevistas',
        ['Dois ponteiros, janela deslizante e hashing', 'Recursão, backtracking e grafos (BFS e DFS)', 'Programação dinâmica básica'],
        'Resolva 15 problemas de nível fácil e médio, cinco de cada grupo de padrões, cronometrando cada um.',
        'Você resolve pelo menos 12 dos 15 em até 30 minutos cada e explica a complexidade de cada solução.',
      ),
      semana(
        'Entrevista de System Design',
        ['Roteiro de 45 minutos: requisitos, estimativas e desenho', 'Casos clássicos: feed, chat e notificações', 'Como comunicar trade-offs'],
        'Simule uma entrevista de 45 minutos desenhando um sistema de chat e grave-se.',
        'A gravação cobre requisitos, estimativas, componentes e pelo menos dois trade-offs dentro do tempo.',
      ),
      semana(
        'Apresentar os 4 projetos',
        ['README com problema, arquitetura e decisões', 'Demo em vídeo e deploy público', 'Como apresentar um projeto na entrevista'],
        'Revise os 4 projetos de portfólio: README, diagrama, demo e link público em cada um.',
        'Uma pessoa de fora roda cada projeto pelo README, e você apresenta qualquer um deles em 5 minutos.',
      ),
      semana(
        'Processo seletivo',
        ['Currículo, LinkedIn e GitHub', 'Perguntas comportamentais com o método STAR', 'Inglês técnico e entrevista simulada'],
        'Faça uma entrevista simulada completa com um colega: comportamental, técnica e de design.',
        'Você recebe feedback por escrito e transforma cada ponto fraco em um tópico de revisão.',
      ),
    ],
  },
]

const doisDigitos = (n) => String(n).padStart(2, '0')

export const MESES = MESES_BRUTOS.map((mes, i) => {
  const numero = doisDigitos(i + 1) // número exibido e usado na rota
  const { id } = mes // identificador fixo do progresso
  return {
    id,
    numero,
    titulo: mes.titulo,
    icone: mes.icone,
    semanas: mes.semanas.map((semana, j) => {
      const numeroSemana = doisDigitos(j + 1)
      const idSemana = `${id}-s${numeroSemana}`
      return {
        id: idSemana,
        numero: numeroSemana,
        mesNumero: numero,
        titulo: semana.titulo,
        desafio: semana.desafio,
        criterio: semana.criterio,
        topicos: semana.topicos.map((texto, k) => ({ id: `${idSemana}-t${k + 1}`, texto })),
      }
    }),
  }
})

export const TOPICOS = MESES.flatMap((m) => m.semanas.flatMap((s) => s.topicos))
export const IDS_VALIDOS = new Set(TOPICOS.map((t) => t.id))

export const obterMes = (numero) => MESES.find((m) => m.numero === numero) ?? null
export const obterSemana = (mesNumero, semanaNumero) =>
  obterMes(mesNumero)?.semanas.find((s) => s.numero === semanaNumero) ?? null

export const topicosDoMes = (mes) => mes.semanas.flatMap((s) => s.topicos)

/** Contagem exata e percentual arredondado só para exibição. */
export function progresso(topicos, concluidos) {
  const feitos = topicos.reduce((n, t) => n + (concluidos.has(t.id) ? 1 : 0), 0)
  const total = topicos.length
  return { feitos, total, percentual: total ? Math.round((feitos / total) * 100) : 0 }
}

