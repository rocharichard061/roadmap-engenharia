// Currículo do Software Engineer Roadmap: 10 meses × 4 semanas × 3 tópicos.
//
// Os IDs são estáveis e derivados da posição: mês "m01", semana "m01-s02",
// tópico "m01-s02-t3". O progresso salvo no navegador usa esses IDs, então
// edite os textos à vontade, mas não reordene semanas nem tópicos já marcados.

const MESES_BRUTOS = [
  {
    titulo: 'Java e estruturas de dados',
    icone: 'java',
    semanas: [
      {
        titulo: 'Item e Solicitação com regras próprias',
        topicos: [
          'Criar a classe Item com estado privado e um construtor que recusa código em branco.',
          'Implementar Solicitação com as transições pendente → aprovada → concluída.',
          'Lançar uma exceção com mensagem clara quando uma transição inválida for chamada.',
        ],
        desafio:
          'Um item já devolvido recebe uma nova solicitação de retirada. Faça o próprio domínio recusar a operação, sem depender de quem chama.',
        criterio:
          'Um teste mostra a recusa com mensagem clara, e nenhum código externo consegue alterar o estado sem passar pelos métodos do domínio.',
      },
      {
        titulo: 'Catálogo com List, Set e Map',
        topicos: [
          'Listar os itens na ordem de cadastro usando List.',
          'Impedir códigos duplicados com Set e equals/hashCode baseados no código.',
          'Consultar um item pelo identificador com Map, sem percorrer a lista.',
        ],
        desafio: 'Cadastre 10 mil itens, sendo 50 com códigos repetidos, e localize o item "ITEM-9999".',
        criterio: 'O catálogo guarda 9.950 itens, recusa as 50 duplicatas e a busca por código não percorre a lista.',
      },
      {
        titulo: 'Fila de atendimento e custo das operações',
        topicos: [
          'Representar a fila do balcão com ArrayDeque, atendendo pela ordem de chegada.',
          'Desfazer a última ação da atendente usando uma pilha.',
          'Anotar o Big O de inserir, remover e buscar em cada estrutura usada.',
        ],
        desafio: 'Compare o tempo de remover o primeiro elemento de um ArrayList e de um ArrayDeque com 100 mil pessoas na fila.',
        criterio: 'Uma tabela registra o tempo medido de cada estrutura, e a explicação bate com o Big O anotado.',
      },
      {
        titulo: 'Build com Maven e testes com JUnit',
        topicos: [
          'Executar mvn test pelo terminal em um projeto Maven criado do zero.',
          'Escrever testes JUnit para uma regra válida, uma inválida e um caso de borda.',
          'Ler a stack trace de um teste falhando e apontar a linha do seu código.',
        ],
        desafio: 'Itens guardados há 90 dias ou mais vão para doação. Teste os dias 89, 90 e 91.',
        criterio: 'mvn test passa e, ao trocar ">=" por ">" na regra, exatamente o teste do dia 90 falha.',
      },
    ],
  },
  {
    titulo: 'Spring e APIs REST',
    icone: 'spring',
    semanas: [
      {
        titulo: 'Spring Boot e injeção de dependência',
        topicos: [
          'Gerar o projeto no Spring Initializr e subir a aplicação com ./mvnw spring-boot:run.',
          'Injetar o repositório no serviço pelo construtor, sem usar new dentro da classe.',
          'Trocar a implementação do repositório por profile, sem alterar o serviço.',
        ],
        desafio: 'Dois beans implementam RepositorioDeItens e a aplicação não sobe. Leia o erro e resolva de duas formas.',
        criterio: 'Você registra a mensagem do erro, a causa e as duas correções (@Primary e @Qualifier) funcionando.',
      },
      {
        titulo: 'Endpoints para cadastrar e consultar itens',
        topicos: [
          'Criar POST /itens que recebe um DTO e devolve 201 com o cabeçalho Location.',
          'Criar GET /itens/{id} que devolve o item ou 404.',
          'Separar o DTO de resposta da entidade, sem expor campos internos.',
        ],
        desafio: 'Cadastre um item por curl e consulte-o pelo endereço devolvido no Location.',
        criterio: 'As duas chamadas funcionam por curl, e a resposta não contém campos internos da entidade.',
      },
      {
        titulo: 'Validação e erros previsíveis',
        topicos: [
          'Validar os campos obrigatórios do cadastro com Bean Validation.',
          'Responder 400 com a lista de campos inválidos no formato ProblemDetail.',
          'Responder 409 quando alguém tentar devolver um item já devolvido.',
        ],
        desafio: 'Envie um cadastro sem descrição e uma devolução duplicada. Cada erro deve dizer o que corrigir.',
        criterio: 'Os dois casos devolvem o status correto, uma mensagem específica e nenhuma stack trace.',
      },
      {
        titulo: 'Catálogo navegável e documentado',
        topicos: [
          'Filtrar GET /itens por categoria e status com parâmetros de consulta.',
          'Paginar a listagem com page e size, mantendo uma ordenação estável.',
          'Gerar a documentação OpenAPI com springdoc e revisar os exemplos de erro.',
        ],
        desafio: 'Um aplicativo precisa listar só os itens encontrados da categoria "eletrônicos", 20 por página.',
        criterio: 'A chamada funciona, e o Swagger UI mostra os parâmetros e as respostas 200 e 400 documentados.',
      },
    ],
  },
  {
    titulo: 'PostgreSQL e JPA',
    icone: 'postgresql',
    semanas: [
      {
        titulo: 'Esquema relacional com Flyway',
        topicos: [
          'Criar as tabelas instituicao, item e solicitacao com chaves primárias e estrangeiras.',
          'Garantir com UNIQUE e CHECK que o código é único por instituição e o status é válido.',
          'Versionar o esquema em migrations do Flyway e recriar o banco do zero.',
        ],
        desafio: 'Tente inserir um item com instituição inexistente, outro com código repetido e outro com status inventado.',
        criterio: 'O banco recusa as três inserções, e cada erro aponta a restrição correspondente.',
      },
      {
        titulo: 'Perguntas do domínio em SQL',
        topicos: [
          'Listar itens com o nome da instituição usando JOIN.',
          'Contar itens por instituição e status com GROUP BY.',
          'Encontrar instituições sem nenhum item com subconsulta ou LEFT JOIN.',
        ],
        desafio: 'A coordenação quer saber quais instituições têm mais de 5 itens aguardando devolução.',
        criterio: 'A consulta devolve exatamente o resultado que você previu no papel antes de executar.',
      },
      {
        titulo: 'JPA, Hibernate e consultas N+1',
        topicos: [
          'Mapear Item com @ManyToOne para Instituição e conferir as chaves estrangeiras geradas.',
          'Ativar o log de SQL e ler as consultas que o Hibernate executa.',
          'Corrigir um N+1 na listagem com JOIN FETCH ou @EntityGraph.',
        ],
        desafio: 'A listagem de 50 itens com o nome da instituição está lenta. Descubra quantas consultas ela dispara.',
        criterio: 'O log mostra 51 consultas antes da correção e 1 depois.',
      },
      {
        titulo: 'Transações, índices e concorrência',
        topicos: [
          'Envolver a confirmação de devolução em @Transactional e provar o rollback em caso de falha.',
          'Impedir duas devoluções do mesmo item com atualização condicional ou @Version.',
          'Comparar o EXPLAIN ANALYZE de uma busca antes e depois de criar um índice.',
        ],
        desafio: 'Duas atendentes confirmam a devolução do mesmo item no mesmo segundo.',
        criterio: 'Um teste com duas threads registra exatamente uma devolução confirmada e um conflito.',
      },
    ],
  },
  {
    titulo: 'Segurança e React',
    icone: 'react',
    semanas: [
      {
        titulo: 'Login, sessão e BCrypt',
        topicos: [
          'Configurar a SecurityFilterChain com login e logout.',
          'Armazenar senhas com BCryptPasswordEncoder e conferir o hash no banco.',
          'Explicar o ciclo da sessão observando o cookie JSESSIONID no navegador.',
        ],
        desafio: 'Um usuário faz login, fecha a aba e volta. Descubra o que mantém e o que encerra a sessão.',
        criterio: 'Você demonstra login, acesso protegido e logout, e a senha no banco começa com $2a$ ou $2b$.',
      },
      {
        titulo: 'Autorização por instituição',
        topicos: [
          'Definir os papéis ADMIN e ATENDENTE e restringir rotas por papel.',
          'Validar no serviço que o item pertence à instituição do usuário logado.',
          'Responder 401 para anônimo e 403 para quem não tem permissão.',
        ],
        desafio: 'Uma atendente da instituição B conhece o ID de um item da instituição A e tenta alterá-lo.',
        criterio: 'A tentativa recebe 403, e o item permanece igual no banco.',
      },
      {
        titulo: 'Testes de integração com MockMvc e Testcontainers',
        topicos: [
          'Testar o contrato HTTP de cadastro e consulta com MockMvc.',
          'Rodar os testes contra um PostgreSQL real com Testcontainers.',
          'Cobrir os três perfis de acesso: anônimo, mesma instituição e outra instituição.',
        ],
        desafio: 'Monte uma matriz de permissões para cadastrar, alterar e devolver itens.',
        criterio: './mvnw verify passa sem banco instalado na máquina, e cada célula da matriz tem um teste.',
      },
      {
        titulo: 'React e TypeScript essenciais',
        topicos: [
          'Criar a tela de login em React com TypeScript, tipando a resposta da API.',
          'Listar itens tratando os estados de carregamento, lista vazia e erro.',
          'Redirecionar para o login quando a API responder 401.',
        ],
        desafio: 'Derrube a API enquanto a lista de itens carrega e observe o que a tela mostra.',
        criterio: 'Cada estado tem uma mensagem própria, e a tela nunca fica em branco.',
      },
    ],
  },
  {
    titulo: 'Docker e CI/CD',
    icone: 'docker',
    semanas: [
      {
        titulo: 'Aplicação e banco no Compose',
        topicos: [
          'Escrever um Dockerfile multi-stage que gera uma imagem só com o JRE.',
          'Subir a API e o PostgreSQL com docker compose e um volume nomeado.',
          'Fazer a API esperar o healthcheck do banco antes de iniciar.',
        ],
        desafio: 'Apague containers e imagens locais e suba tudo seguindo apenas o README.',
        criterio: 'Do zero até GET /itens responder em menos de 10 minutos, com os dados mantidos após reiniciar.',
      },
      {
        titulo: 'Integração contínua em pull requests',
        topicos: [
          'Criar um workflow do GitHub Actions que roda ./mvnw verify em cada pull request.',
          'Ativar o cache do Maven e comparar o tempo com e sem cache.',
          'Proteger a branch main exigindo o check verde para mesclar.',
        ],
        desafio: 'Abra um pull request com um teste quebrado de propósito.',
        criterio: 'O PR fica vermelho, o merge fica bloqueado e o log aponta o teste que falhou.',
      },
      {
        titulo: 'Primeiro deploy',
        topicos: [
          'Configurar variáveis de ambiente e segredos fora do código.',
          'Executar as migrations do Flyway automaticamente na subida.',
          'Expor /actuator/health e usá-lo como verificação de saúde do serviço.',
        ],
        desafio: 'Publique a API em uma plataforma de sua escolha, com banco gerenciado.',
        criterio: 'A URL pública responde ao health check e ao fluxo de cadastro e consulta.',
      },
      {
        titulo: 'Entrega demonstrável',
        topicos: [
          'Escrever um README com propósito, como executar e como testar.',
          'Gravar uma demonstração de até 3 minutos do fluxo de devolução.',
          'Documentar uma decisão técnica com contexto, alternativas e consequência.',
        ],
        desafio: 'Peça a alguém que nunca viu o projeto para executá-lo apenas com o README.',
        criterio: 'A pessoa executa o fluxo sem sua ajuda, e você corrige cada ponto em que ela travou.',
      },
    ],
  },
  {
    titulo: 'System Design',
    icone: 'arquitetura',
    semanas: [
      {
        titulo: 'Requisitos, arquitetura e gargalos',
        topicos: [
          'Listar requisitos funcionais e não funcionais do sistema de achados e perdidos.',
          'Desenhar o diagrama de componentes com API, banco, armazenamento e fila.',
          'Estimar requisições por segundo e volume de dados para 200 instituições.',
        ],
        desafio: 'Na semana de provas, as consultas de itens triplicam. Qual componente cede primeiro?',
        criterio: 'O documento aponta o gargalo provável com a conta que o justifica.',
      },
      {
        titulo: 'Medir antes de otimizar',
        topicos: [
          'Medir o tempo da listagem com 100 mil itens usando uma ferramenta de carga.',
          'Comparar o resultado com índice, paginação por cursor e cache.',
          'Registrar o ganho e o custo de cada melhoria em uma tabela.',
        ],
        desafio: 'A busca por categoria leva 2 segundos. Escolha uma melhoria e justifique por que não as outras.',
        criterio: 'A tabela mostra tempos medidos antes e depois, e a escolha cita o trade-off aceito.',
      },
      {
        titulo: 'Notificações assíncronas',
        topicos: [
          'Publicar um evento quando um item for marcado como encontrado.',
          'Consumir o evento com retentativas e uma fila para mensagens com falha.',
          'Tornar o consumidor idempotente com um identificador de evento.',
        ],
        desafio: 'O serviço de e-mail fica fora do ar por 10 minutos durante as notificações.',
        criterio: 'Nenhuma notificação se perde, e nenhuma pessoa recebe o mesmo aviso duas vezes.',
      },
      {
        titulo: 'Falhas simuladas e decisões',
        topicos: [
          'Simular uma mensagem duplicada e registrar o comportamento do consumidor.',
          'Derrubar o banco e observar o que a API responde e registra em log.',
          'Escrever um relato de falha com sintoma, causa, impacto e correção.',
        ],
        desafio: 'Escolha uma das falhas, provoque-a e explique o que o usuário viu.',
        criterio: 'O relato tem linha do tempo, sinais observados e uma ação preventiva implementada.',
      },
    ],
  },
  {
    titulo: 'Cloud na AWS',
    icone: 'aws',
    semanas: [
      {
        titulo: 'Regiões, rede, IAM e custos',
        topicos: [
          'Escolher uma região e justificar a escolha pela latência e pelo preço.',
          'Criar um usuário IAM com permissões mínimas e ativar MFA na conta.',
          'Estimar o custo mensal na AWS Pricing Calculator e criar um alerta de orçamento.',
        ],
        desafio: 'Desenhe a rede com sub-redes públicas e privadas para a API e o banco.',
        criterio: 'O banco fica em sub-rede privada, e o alerta de orçamento está ativo antes de criar recursos.',
      },
      {
        titulo: 'Fotos dos itens no S3',
        topicos: [
          'Criar um bucket privado com o bloqueio de acesso público ativado.',
          'Gerar URLs pré-assinadas para enviar e ler fotos dos itens.',
          'Validar tipo e tamanho do arquivo antes de gerar a URL de envio.',
        ],
        desafio: 'O link de uma foto vaza em um grupo de mensagens.',
        criterio: 'O link expira no prazo definido, e o bucket continua sem acesso público.',
      },
      {
        titulo: 'Aplicação e banco gerenciado',
        topicos: [
          'Conectar a API a um RDS PostgreSQL usando grupos de segurança restritos.',
          'Configurar backup automático e definir o período de retenção.',
          'Restaurar um snapshot em uma nova instância e conferir os dados.',
        ],
        desafio: 'No ambiente de estudo, apague por engano a tabela de solicitações.',
        criterio: 'Você restaura os dados a partir do backup e registra quanto tempo a recuperação levou.',
      },
      {
        titulo: 'Operação com CloudWatch e desmontagem',
        topicos: [
          'Consultar os logs da aplicação no CloudWatch Logs filtrando por erro.',
          'Criar um alarme de métrica para taxa de erros ou uso de CPU.',
          'Remover todos os recursos seguindo um checklist e conferir a cobrança no dia seguinte.',
        ],
        desafio: 'A API passa a responder 500 depois de uma mudança de configuração.',
        criterio: 'Você encontra a causa pelos logs, corrige e encerra o ambiente sem recursos cobrados.',
      },
    ],
  },
  {
    titulo: 'Python e IA aplicada',
    icone: 'python',
    semanas: [
      {
        titulo: 'Python para quem vem de Java',
        topicos: [
          'Criar um ambiente virtual e instalar dependências com versões fixas.',
          'Modelar um relato de perda com Pydantic e validar os campos obrigatórios.',
          'Escrever testes com pytest para a validação do relato.',
        ],
        desafio: 'Reescreva em Python a validação do cadastro de itens que você fez em Java.',
        criterio: 'Os mesmos casos válidos e inválidos passam nos testes das duas linguagens.',
      },
      {
        titulo: 'Classificador de descrições de itens',
        topicos: [
          'Separar 200 descrições rotuladas em conjuntos de treino e teste.',
          'Treinar um classificador de categoria com TF-IDF e regressão logística.',
          'Medir acurácia e matriz de confusão no conjunto de teste.',
        ],
        desafio: 'Descrições de "carregador" estão sendo classificadas como "fone".',
        criterio: 'A matriz de confusão mostra o erro, e você testa uma mudança que reduz essa confusão.',
      },
      {
        titulo: 'Saídas estruturadas com LLM',
        topicos: [
          'Contar os tokens de um relato e estimar o custo de cada chamada.',
          'Extrair categoria, cor e local de um relato em JSON validado por esquema.',
          'Tratar respostas inválidas com nova tentativa e um limite de tentativas.',
        ],
        desafio: '"Perdi um negócio azul tipo garrafa perto da cantina ontem."',
        criterio: 'A saída passa na validação do esquema, e campos incertos aparecem como nulos, não inventados.',
      },
      {
        titulo: 'Regras, classificador ou LLM?',
        topicos: [
          'Montar um conjunto de 50 relatos com a resposta esperada.',
          'Rodar regras, classificador e LLM sobre os mesmos relatos.',
          'Comparar acerto, latência e custo das três abordagens em uma tabela.',
        ],
        desafio: 'Decida qual abordagem usar no cadastro do balcão, onde há fila de atendimento.',
        criterio: 'A tabela tem os três números de cada abordagem, e a decisão cita o trade-off escolhido.',
      },
    ],
  },
  {
    titulo: 'Busca semântica e RAG',
    icone: 'busca',
    semanas: [
      {
        titulo: 'Descrições próximas com embeddings',
        topicos: [
          'Gerar embeddings para 100 descrições de itens do catálogo.',
          'Calcular a similaridade de cosseno entre um relato e as descrições.',
          'Listar os cinco itens mais próximos de um relato escrito com outras palavras.',
        ],
        desafio: 'O relato "garrafa térmica" precisa encontrar o item cadastrado como "squeeze de inox".',
        criterio: 'O item correto aparece entre os cinco primeiros, e você explica por que a busca por palavra falha.',
      },
      {
        titulo: 'Busca híbrida no catálogo',
        topicos: [
          'Escrever uma busca textual com filtros de campus e categoria.',
          'Consultar descrições semelhantes usando embeddings no pgvector.',
          'Comparar os cinco primeiros resultados em dez relatos de perda.',
        ],
        desafio:
          'Uma pessoa procura um "fone sem fio preto". O item foi cadastrado como "estojo de earbuds escuro". Compare as buscas e explique qual recupera melhor esse registro.',
        criterio:
          'Registrar, para cada abordagem, em quantos dos dez relatos o objeto correto aparece entre os cinco primeiros resultados.',
      },
      {
        titulo: 'Pipeline RAG sobre o regulamento',
        topicos: [
          'Dividir o regulamento da instituição em trechos com sobreposição.',
          'Recuperar os trechos mais relevantes para uma pergunta.',
          'Gerar a resposta citando o trecho e a seção usados.',
        ],
        desafio: 'Pergunte: "Em quantos dias um objeto não retirado vai para doação?"',
        criterio: 'A resposta traz o prazo correto, e a citação aponta a seção do regulamento que o define.',
      },
      {
        titulo: 'Avaliação do RAG',
        topicos: [
          'Montar 20 perguntas com a seção esperada do regulamento.',
          'Testar perguntas sem resposta e exigir que o sistema diga que não encontrou.',
          'Garantir que uma instituição nunca recupere trechos do regulamento de outra.',
        ],
        desafio: 'Logado como instituição A, pergunte sobre uma regra que só existe no regulamento da instituição B.',
        criterio: 'A recuperação acerta a seção em pelo menos 16 de 20 perguntas, e nenhuma resposta usa documento de outra instituição.',
      },
    ],
  },
  {
    titulo: 'Agentes e sistemas de IA',
    icone: 'workflow',
    semanas: [
      {
        titulo: 'Tool calling no catálogo',
        topicos: [
          'Definir a ferramenta buscar_itens com parâmetros tipados e descrições claras.',
          'Validar os argumentos recebidos antes de consultar o catálogo.',
          'Devolver ao modelo um resultado curto e estruturado.',
        ],
        desafio: 'Pergunta do usuário: "Alguém achou uma mochila vermelha no bloco C esta semana?"',
        criterio: 'O modelo chama a ferramenta com categoria, cor e local corretos e responde apenas com itens reais do catálogo.',
      },
      {
        titulo: 'Workflow fixo ou agente?',
        topicos: [
          'Implementar o atendimento como sequência fixa: extrair, buscar e responder.',
          'Implementar a mesma tarefa com seleção dinâmica entre duas ferramentas.',
          'Definir limites de passos, tempo e custo por execução.',
        ],
        desafio: 'Um relato ambíguo faz o agente chamar a busca repetidas vezes.',
        criterio: 'O limite interrompe a execução com mensagem clara, e você compara acerto e custo das duas versões.',
      },
      {
        titulo: 'MCP e confirmação antes de agir',
        topicos: [
          'Expor a consulta de itens como ferramenta em um servidor MCP.',
          'Exigir confirmação explícita antes de criar uma solicitação de devolução.',
          'Registrar quem confirmou cada ação e quando.',
        ],
        desafio: 'O modelo tenta criar uma solicitação sem que o usuário tenha pedido.',
        criterio: 'Nenhuma solicitação é criada sem confirmação, e o registro mostra a tentativa bloqueada.',
      },
      {
        titulo: 'Projeto final: Java, Python e observabilidade',
        topicos: [
          'Integrar a API Java ao serviço Python de IA com um contrato documentado.',
          'Rastrear cada chamada com um identificador de ponta a ponta.',
          'Medir taxa de sucesso, custo e falhas por tipo de tarefa.',
        ],
        desafio: 'Demonstre o caminho completo, do relato do usuário até a solicitação de devolução criada.',
        criterio: 'Um relatório mostra, para 20 tarefas, quantas tiveram sucesso, o custo total e as falhas classificadas.',
      },
    ],
  },
]

const doisDigitos = (n) => String(n).padStart(2, '0')

export const MESES = MESES_BRUTOS.map((mes, i) => {
  const numero = doisDigitos(i + 1)
  const id = `m${numero}`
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
