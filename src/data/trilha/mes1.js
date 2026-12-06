// MÊS 1 · Semanas 1–4 · Revisão de Java, Git e Spring desde a base
// Edite livremente os textos. Mantenha os campos `id` estáveis: o progresso salvo
// no navegador é associado a eles.

export default {
  id: 'mes-1',
  numero: 1,
  titulo: 'Revisão de Java e Spring desde a base',
  semanas: [1, 4],
  marcos: [
    {
      id: 'marco.mes-1',
      titulo: 'Marco do mês 1',
      semana: 4,
      descricao:
        'Repositório "achados" no GitHub com a revisão de Java testada e um primeiro serviço Spring que sobe com profile local.',
      criterio:
        'mvn test passa em um clone limpo, a história do repositório tem pelo menos um PR mesclado e o serviço é testado sem subir o Spring.',
    },
  ],
  blocos: [
    // ───────────────────────────── JAVA CORE ─────────────────────────────
    {
      id: 'java-core',
      tema: 'java',
      icone: 'cafe',
      categoria: 'Java',
      titulo: 'Java Core',
      resumo: 'Maven, POO, exceções e JUnit',
      semanas: [1, 2],
      autonomia: 'guiado',
      objetivo:
        'Retomar a base de Java escrevendo e testando as primeiras regras do domínio de Achados e Perdidos, sem copiar código pronto.',
      diagnostico: [
        { pergunta: 'Compilar e executar um arquivo .java só pelo terminal, sem IDE.', revisar: 'JDK e Maven' },
        { pergunta: 'Escrever, em 10 minutos, um método que conta valores acima de um limite em um int[].', revisar: 'Diagnóstico de fundamentos' },
        { pergunta: 'Criar uma classe cujo estado não pode ser alterado por fora sem passar por uma regra.', revisar: 'Encapsulamento e invariantes' },
        { pergunta: 'Ler uma stack trace e apontar a primeira linha que pertence ao seu código.', revisar: 'Exceções e depuração' },
      ],
      recursos: [
        { titulo: 'Learn Java — dev.java (Oracle)', url: 'https://dev.java/learn/' },
        { titulo: 'JUnit 5 User Guide', url: 'https://junit.org/junit5/docs/current/user-guide/' },
      ],
      topicos: [
        {
          id: 'java-core.jdk-maven',
          titulo: 'JDK, compilação e projeto Maven',
          tipo: 'essencial',
          horas: [2, 3],
          aprender:
            'Como o código-fonte vira bytecode e roda na JVM, e como o Maven organiza um projeto em src/main e src/test.',
          importancia:
            'Quando um build quebra no CI ou numa entrevista ao vivo, você precisa saber se o erro é de compilação, de classpath ou de execução. "cannot find symbol" e "ClassNotFoundException" pedem investigações diferentes.',
          tarefa:
            'No terminal, crie Ola.java fora de qualquer IDE, compile com javac e execute com java. Depois gere um projeto Maven chamado achados, rode ./mvnw test (ou mvn test) e localize o .class gerado em target/classes.',
          criterio:
            'Você executa o programa pelo terminal, mostra onde ficam o .java e o .class e explica em uma frase o que o comando mvn package fez.',
          pista:
            'Rode java -version e javac -version. Se as versões forem diferentes, o problema começa no PATH, não no código.',
          revisao: 'O que mudaria se a pasta src/test/java não existisse? Os testes rodariam?',
          exemplos: [
            { rotulo: 'Terminal', codigo: '$ javac Ola.java\n$ ls\nOla.class  Ola.java\n$ java Ola\nOlá, trilha!' },
          ],
        },
        {
          id: 'java-core.diagnostico-fundamentos',
          titulo: 'Diagnóstico: tipos, condicionais, laços e métodos',
          tipo: 'essencial',
          horas: [2, 3],
          aprender:
            'Verificar se tipos primitivos, operadores, if/switch, laços e métodos ainda saem sem consulta — e descobrir exatamente o que revisar.',
          importancia:
            'Regras de negócio são, no fundo, condicionais e laços bem nomeados. Decidir se um item guardado já pode ser doado exige essa base sem hesitação.',
          tarefa:
            'Sem consultar, implemente na classe Diagnostico: (a) int diasGuardado(int diaEntrada, int diaHoje); (b) boolean podeSerDoado(int dias), verdadeiro a partir de 90 dias; (c) int contarAcima(int[] valores, int limite); (d) String classificar(int dias), que devolve "recente" (até 7), "guardado" (8 a 89) ou "doação" (90 ou mais). Cronometre cada item.',
          criterio:
            'Os quatro métodos devolvem as saídas esperadas do exemplo, incluindo os limites 7, 8, 89 e 90. Itens que passaram de 10 minutos viram sua lista de revisão.',
          pista: 'Escreva primeiro os casos 7, 8, 89 e 90. Depois escreva o if que separa essas fronteiras.',
          revisao: 'O que mudaria se o prazo de doação passasse a ser configurável por instituição?',
          exemplos: [
            {
              rotulo: 'Entrada → saída esperada',
              codigo:
                'classificar(7)    → "recente"\nclassificar(8)    → "guardado"\nclassificar(89)   → "guardado"\nclassificar(90)   → "doação"\ncontarAcima([3, 10, 12, 5], 5) → 2\ndiasGuardado(3, 10) → 7',
            },
          ],
        },
        {
          id: 'java-core.junit',
          titulo: 'JUnit desde a primeira regra',
          tipo: 'essencial',
          horas: [2, 3],
          aprender:
            'Escrever testes com JUnit 5 que descrevem o comportamento esperado de uma regra, inclusive nos limites.',
          importancia:
            'Teste é a forma de provar a um revisor que a regra funciona e de mudar o código depois sem medo. Em entrevista, testar os limites mostra raciocínio, não só sintaxe.',
          tarefa:
            'Adicione junit-jupiter ao pom.xml e escreva testes para classificar(): um por faixa e um para cada limite. Rode mvn test e depois quebre o código de propósito para ver um teste falhar.',
          criterio:
            'mvn test passa com pelo menos 6 testes. Ao trocar "<= 7" por "< 7", exatamente o teste do limite 7 falha com uma mensagem legível.',
          pista: 'Dê nomes que descrevem a regra, como itemCom90DiasVaiParaDoacao, em vez de teste1.',
          revisao: 'O que mudaria nos testes se a regra recebesse datas (LocalDate) em vez de números de dias?',
          exemplos: [
            {
              rotulo: 'Formato de um teste',
              codigo:
                '@Test\nvoid itemCom90DiasVaiParaDoacao() {\n    assertEquals("doação", Diagnostico.classificar(90));\n}',
            },
          ],
        },
        {
          id: 'java-core.encapsulamento',
          titulo: 'Classes, encapsulamento e invariantes',
          tipo: 'essencial',
          horas: [3, 4],
          aprender:
            'Modelar um objeto que protege o próprio estado: o construtor cria um item válido e os métodos só permitem transições válidas.',
          importancia:
            'Entregar o mesmo item duas vezes é um erro de negócio. Quando a regra mora no objeto, nenhum controller ou script consegue pular a validação.',
          tarefa:
            'Crie a classe Item com código, descrição e estado. Um item começa disponível. O método entregar() muda o estado para entregue. Uma segunda tentativa de entrega deve ser recusada.',
          criterio:
            'Três testes demonstram: item novo está disponível; a primeira entrega muda o estado; a segunda entrega é recusada com exceção. Nenhum código externo consegue alterar o estado arbitrariamente (sem setter público de estado).',
          pista: 'Qual objeto precisa saber se a entrega ainda pode acontecer?',
          revisao: 'Que problema apareceria se qualquer classe pudesse chamar setEntregue(false)?',
          exemplos: [
            {
              rotulo: 'Cenário de teste',
              codigo:
                'dado   um item novo "CHV-001"\nquando entregar()\nentão  estado == ENTREGUE\n\nquando entregar() de novo\nentão  IllegalStateException: "Item CHV-001 já foi entregue"',
            },
          ],
        },
        {
          id: 'java-core.composicao',
          titulo: 'Composição, interfaces e polimorfismo',
          tipo: 'essencial',
          horas: [3, 4],
          aprender:
            'Usar interfaces para definir contratos e compor objetos, em vez de herdar comportamento por conveniência.',
          importancia:
            'Um serviço que depende da interface Notificador pode avisar por e-mail hoje e por SMS amanhã sem mudar a regra. É exatamente a ideia que o Spring usa para injetar dependências.',
          tarefa:
            'Crie a interface Notificador com void avisar(Item item, String contato). Implemente NotificadorConsole e NotificadorEmMemoria (guarda as mensagens numa lista). Crie ServicoDeEntrega, que recebe um Notificador no construtor e avisa após entregar(). Escreva em duas frases por que não usou herança.',
          criterio:
            'O mesmo ServicoDeEntrega funciona com as duas implementações; o teste usa NotificadorEmMemoria e verifica a mensagem gerada; a justificativa compara composição e herança para este caso.',
          pista: 'Se ServicoDeEntrega fizer new NotificadorConsole() lá dentro, como o teste vai ler a mensagem?',
          revisao: 'O que mudaria se Item estendesse uma classe Notificavel? Que acoplamento isso criaria?',
        },
        {
          id: 'java-core.excecoes',
          titulo: 'Exceções, validação e depuração',
          tipo: 'essencial',
          horas: [2, 3],
          aprender:
            'Validar argumentos cedo, lançar exceções com mensagens úteis e investigar falhas com breakpoint e stack trace.',
          importancia:
            'Em produção, a stack trace é a primeira pista. Saber ler "Caused by" e achar a linha do seu código transforma "não funciona" em "falha na linha 42 porque o código chegou nulo".',
          tarefa:
            'Faça o construtor de Item recusar código nulo ou em branco com IllegalArgumentException e mensagem clara. Provoque uma NullPointerException em ServicoDeEntrega, leia a stack trace e depois investigue com um breakpoint condicional na IDE.',
          criterio:
            'Um teste com assertThrows confere a mensagem; você aponta na stack trace a primeira linha do seu pacote e diz o valor da variável no breakpoint.',
          pista: 'Procure a primeira linha da stack trace com o nome do seu pacote. As linhas acima dela costumam ser da biblioteca.',
          revisao: 'O que mudaria se a validação ficasse só no controller, e não no construtor?',
          exemplos: [
            {
              rotulo: 'Stack trace (trecho)',
              codigo:
                'Exception in thread "main" java.lang.NullPointerException:\n  Cannot invoke "String.isBlank()" because "contato" is null\n    at achados.ServicoDeEntrega.entregar(ServicoDeEntrega.java:18)\n    at achados.App.main(App.java:9)',
            },
          ],
        },
        {
          id: 'java-core.pacotes-static',
          titulo: 'Aprofundamento: pacotes, modificadores e static',
          tipo: 'opcional',
          horas: [1, 2],
          aprender: 'Quando usar private, package-private, protected e public, e quando um membro static faz sentido.',
          importancia:
            'Visibilidade bem escolhida reduz o que outras partes do sistema podem quebrar. Membros static em excesso dificultam testes e substituições.',
          tarefa:
            'Reorganize o projeto em dois pacotes (dominio e aplicacao). Reduza a visibilidade de tudo o que puder ficar package-private e registre quais classes precisaram continuar públicas.',
          criterio: 'O projeto compila, os testes passam e você explica por que cada classe pública precisa ser pública.',
          pista: 'Comece tirando "public" de tudo e devolva só onde o compilador reclamar.',
          revisao: 'O que mudaria se Diagnostico.classificar deixasse de ser static?',
        },
        {
          id: 'java-core.desafio',
          titulo: 'Desafio: registro de itens sem tutorial',
          tipo: 'desafio',
          horas: [2, 3],
          aprender: 'Juntar classes, testes, exceções e composição em uma pequena entrega feita sem guia.',
          importancia:
            'Começar do zero sem vídeo é a habilidade que a trilha quer construir. Este desafio mostra onde você ainda trava.',
          tarefa:
            'Crie RegistroDeItens: cadastra Item, recusa código duplicado, entrega pelo código e avisa pelo Notificador. Não consulte os tópicos anteriores durante a implementação.',
          criterio:
            'mvn test verde com testes para cadastro, duplicata recusada, entrega, segunda entrega recusada e código inexistente. Um README de 5 linhas explica como rodar.',
          pista: 'Liste os cinco comportamentos como nomes de teste antes de escrever a classe.',
          revisao: 'O que mudaria se dois funcionários cadastrassem o mesmo código ao mesmo tempo?',
        },
      ],
    },

    // ─────────────────────────── JAVA COLLECTIONS ───────────────────────────
    {
      id: 'java-collections',
      tema: 'collections',
      icone: 'camadas',
      categoria: 'Java',
      titulo: 'Java Collections',
      resumo: 'List, Set e Map',
      semanas: [1, 2],
      autonomia: 'guiado',
      objetivo: 'Escolher a coleção certa pelo tipo de acesso e controlar duplicatas num catálogo em memória.',
      diagnostico: [
        { pergunta: 'Explicar por que list.contains() fica lento com 100 mil itens.', revisar: 'List e Set' },
        { pergunta: 'Dizer o que acontece num HashSet quando equals é sobrescrito sem hashCode.', revisar: 'Set, equals e hashCode' },
        { pergunta: 'Contar as palavras repetidas de uma frase com Map em 5 minutos.', revisar: 'Map e HashMap' },
      ],
      recursos: [{ titulo: 'Collections — dev.java', url: 'https://dev.java/learn/api/collections-framework/' }],
      topicos: [
        {
          id: 'java-collections.generics',
          titulo: 'Generics e segurança de tipos',
          tipo: 'essencial',
          horas: [1.5, 2],
          aprender: 'Como List<Item> impede, em tempo de compilação, que um tipo errado entre na coleção.',
          importancia:
            'Um erro de tipo pego pelo compilador nunca chega ao usuário. Sem generics, um ClassCastException aparece só em produção, longe da linha que causou o problema.',
          tarefa:
            'Crie uma classe Caixa<T> com guardar(T) e T abrir(). Use Caixa<Item> e Caixa<String>. Depois tente guardar um Integer numa Caixa<Item> e copie a mensagem do compilador.',
          criterio: 'As duas caixas funcionam sem cast e você mostra o erro de compilação da tentativa inválida.',
          pista: 'A letra T é só um nome. O compilador troca T pelo tipo informado entre < >.',
          revisao: 'O que mudaria se você usasse List (sem <Item>) em vez de List<Item>?',
        },
        {
          id: 'java-collections.list',
          titulo: 'List e ArrayList: ordem, repetição e busca',
          tipo: 'essencial',
          horas: [2, 3],
          aprender: 'List preserva a ordem de inserção, aceita repetidos e acessa por índice; a busca por valor percorre a lista.',
          importancia:
            'A fila de itens na ordem em que chegaram ao balcão é uma lista. Buscar por código dentro dela, porém, fica mais caro a cada item cadastrado.',
          tarefa:
            'Monte uma List<Item> com 5 itens, incluindo um repetido. Implemente buscarPorCodigo(String) percorrendo a lista. Meça com System.nanoTime() a busca do último item numa lista com 100 mil itens.',
          criterio: 'A saída mostra a ordem preservada, o repetido presente e o tempo medido da busca linear.',
          pista: 'Gere os 100 mil itens num laço com códigos "ITEM-" + i.',
          revisao: 'O que mudaria se a busca por código fosse a operação mais frequente do sistema?',
          exemplos: [
            {
              rotulo: 'Saída esperada (formato)',
              codigo: 'ordem: [CHV-001, MOC-002, CHV-001, GUA-003, LIV-004]\nbusca ITEM-99999: 3,1 ms',
            },
          ],
        },
        {
          id: 'java-collections.set',
          titulo: 'Set e HashSet: unicidade, equals e hashCode',
          tipo: 'essencial',
          horas: [2, 3],
          aprender: 'Como o HashSet usa hashCode para achar o "balde" e equals para decidir se dois objetos são o mesmo.',
          importancia:
            'Se dois itens com o mesmo código forem tratados como diferentes, o sistema aceita duplicatas silenciosamente. É um bug que nenhum teste de "caminho feliz" encontra.',
          tarefa:
            'Adicione ao HashSet dois Item com o mesmo código. Observe o tamanho. Sobrescreva só equals e repita. Depois sobrescreva equals e hashCode com base no código e repita.',
          criterio: 'Você registra o tamanho do set nos três cenários (2, provavelmente 2, 1) e explica a diferença em uma frase.',
          pista: 'Objects.hash(codigo) e Objects.equals(codigo, outro.codigo) resolvem a implementação.',
          revisao: 'O que mudaria se o código de um item pudesse ser alterado depois de ele entrar no set?',
          tabela: {
            legenda: 'Resultado esperado',
            colunas: ['Cenário', 'set.size()'],
            linhas: [
              ['Sem equals/hashCode', '2'],
              ['Só equals', '2 (quase sempre)'],
              ['equals + hashCode', '1'],
            ],
          },
        },
        {
          id: 'java-collections.map',
          titulo: 'Map e HashMap: chave, valor e duplicatas',
          tipo: 'essencial',
          horas: [2, 3],
          aprender: 'Map associa uma chave única a um valor. put com chave existente substitui o valor anterior — e devolve o antigo.',
          importancia: 'Localizar um item pelo código em tempo constante é o que um índice de banco também faz. Entender o Map prepara para entender índices.',
          tarefa:
            'Crie Map<String, Item> indexado por código. Implemente cadastrar(Item) que recusa código já existente sem sobrescrever (use putIfAbsent ou containsKey). Conte quantos itens há por categoria com Map<String, Integer>.',
          criterio: 'Um teste prova que cadastrar o mesmo código duas vezes mantém o primeiro item; a contagem por categoria bate com o exemplo.',
          pista: 'Leia o retorno de put e de putIfAbsent: ele diz se já havia algo na chave.',
          revisao: 'O que mudaria se fosse preciso localizar itens também pela descrição?',
          exemplos: [
            {
              rotulo: 'Entrada → saída',
              codigo:
                'itens: chave, chave, guarda-chuva, livro, chave\n→ {chave=3, guarda-chuva=1, livro=1}',
            },
          ],
        },
        {
          id: 'java-collections.ordenacao',
          titulo: 'Comparator, ordenação e escolha da coleção',
          tipo: 'essencial',
          horas: [2, 3],
          aprender: 'Ordenar por um ou mais critérios com Comparator e escolher a coleção pela operação mais frequente.',
          importancia:
            'Listar itens pela data de entrada e desempatar pelo código é um requisito comum. Escolher a estrutura certa evita reescrever a classe quando o volume cresce.',
          tarefa:
            'Ordene a lista de itens por data de entrada e, em empate, por código, usando Comparator.comparing(...).thenComparing(...). Depois preencha a tabela de escolha do exemplo justificando cada linha.',
          criterio: 'A ordenação passa num teste com empates; cada linha da tabela tem uma justificativa de uma frase.',
          pista: 'Para inverter a ordem, procure reversed() antes de escrever um comparator manual.',
          revisao: 'O que mudaria se a ordenação precisasse ser mantida o tempo todo, a cada inserção?',
          tabela: {
            legenda: 'Escolha a coleção',
            colunas: ['Necessidade', 'Sua escolha'],
            linhas: [
              ['Itens na ordem de chegada, com repetidos', '?'],
              ['Códigos únicos, sem ordem', '?'],
              ['Localizar item pelo código', '?'],
              ['Códigos únicos em ordem alfabética', '?'],
            ],
          },
        },
        {
          id: 'java-collections.iterator',
          titulo: 'Aprofundamento: remoção durante a iteração',
          tipo: 'opcional',
          horas: [1, 1.5],
          aprender: 'Por que remover de uma lista dentro de um for-each lança ConcurrentModificationException e como evitar.',
          importancia: 'É um erro frequente em limpeza de dados, como remover itens já doados de uma lista.',
          tarefa: 'Provoque a exceção removendo itens doados num for-each. Corrija de duas formas: com Iterator.remove() e com removeIf.',
          criterio: 'As duas correções passam no mesmo teste e você explica qual prefere.',
          pista: 'O for-each usa um Iterator por baixo dos panos.',
          revisao: 'O que mudaria se duas threads lessem e alterassem a lista ao mesmo tempo?',
        },
        {
          id: 'java-collections.desafio',
          titulo: 'Desafio: catálogo em memória',
          tipo: 'desafio',
          horas: [3, 4],
          aprender: 'Combinar Map, Set e List para um catálogo que localiza por código e controla duplicatas.',
          importancia: 'É a primeira versão do repositório de itens que a API vai usar — antes de existir banco.',
          tarefa:
            'Crie CatalogoDeItens com: cadastrar (recusa código duplicado), buscarPorCodigo (devolve Optional ou lança exceção — você decide), listarDisponiveisOrdenados e contarPorCategoria. Sem tutorial.',
          criterio:
            'Testes cobrem duplicata, item inexistente, ordenação com empate e contagem. A busca por código não percorre lista.',
          pista: 'Quantas estruturas você precisa manter sincronizadas? Uma só pode ser suficiente.',
          revisao: 'O que mudaria se o catálogo precisasse funcionar para várias instituições ao mesmo tempo?',
        },
      ],
    },

    // ───────────────────────────── JAVA MODERNO ─────────────────────────────
    {
      id: 'java-moderno',
      tema: 'moderno',
      icone: 'chaves',
      categoria: 'Java',
      titulo: 'Java moderno',
      resumo: 'Lambdas, Streams, Optional e Records',
      semanas: [2, 2],
      autonomia: 'guiado',
      objetivo: 'Escrever Java moderno legível: funções como valores, pipelines de dados, ausência explícita e dados imutáveis.',
      diagnostico: [
        { pergunta: 'Reescrever um laço que filtra e transforma uma lista usando stream, e dizer qual versão ficou mais clara.', revisar: 'Streams' },
        { pergunta: 'Explicar por que Optional.get() sem verificação é tão perigoso quanto null.', revisar: 'Optional' },
      ],
      recursos: [{ titulo: 'Lambda Expressions — dev.java', url: 'https://dev.java/learn/lambdas/' }],
      topicos: [
        {
          id: 'java-moderno.lambdas',
          titulo: 'Lambdas, referências de método e interfaces funcionais',
          tipo: 'essencial',
          horas: [2, 3],
          aprender: 'Passar comportamento como argumento usando Predicate, Function, Consumer e Supplier.',
          importancia:
            'Filtros configuráveis — "só disponíveis", "só da categoria chave" — viram parâmetros, em vez de um método novo para cada combinação.',
          tarefa:
            'Crie List<Item> filtrar(List<Item> itens, Predicate<Item> regra). Use com uma lambda, com uma referência de método (Item::estaDisponivel) e combinando duas regras com and().',
          criterio: 'Os três usos passam em testes e você reescreve uma lambda como classe anônima para comparar.',
          pista: 'Predicate<Item> é só "uma função que recebe Item e devolve boolean".',
          revisao: 'O que mudaria se a regra de filtro viesse de um parâmetro da requisição HTTP?',
        },
        {
          id: 'java-moderno.streams',
          titulo: 'Streams: filter, map, collect e o laço legível',
          tipo: 'essencial',
          horas: [2, 3],
          aprender: 'Montar pipelines de dados com filter, map, sorted e collect, e reconhecer quando um laço comum é mais claro.',
          importancia:
            'Transformar entidades em respostas da API é um map. Saber escolher entre stream e laço é argumento de code review, não gosto pessoal.',
          tarefa:
            'A partir de List<Item>, gere a lista de códigos dos itens disponíveis da categoria "chave", em ordem alfabética. Faça uma versão com laço e outra com stream.',
          criterio: 'As duas versões devolvem o mesmo resultado num teste; você escreve qual mandaria para revisão e por quê.',
          pista: 'Ordem sugerida: filter → filter → map → sorted → toList().',
          revisao: 'O que mudaria se a lista tivesse 5 milhões de itens vindos do banco?',
          exemplos: [
            {
              rotulo: 'Entrada → saída',
              codigo:
                '[CHV-9 chave DISPONIVEL, LIV-2 livro DISPONIVEL,\n CHV-3 chave ENTREGUE,   CHV-1 chave DISPONIVEL]\n→ [CHV-1, CHV-9]',
            },
          ],
        },
        {
          id: 'java-moderno.optional',
          titulo: 'Optional e representação de ausência',
          tipo: 'essencial',
          horas: [1.5, 2],
          aprender: 'Usar Optional como retorno para deixar explícito que um valor pode não existir.',
          importancia:
            'Uma busca por código que devolve null espalha NullPointerException pelo sistema. Optional obriga quem chama a decidir o que fazer — e, na API, isso vira um 404.',
          tarefa:
            'Mude buscarPorCodigo para devolver Optional<Item>. Em quem chama, trate a ausência de três formas: orElseThrow com exceção própria, map para obter a descrição e ifPresentOrElse.',
          criterio: 'Nenhum get() sem verificação; um teste cobre o código inexistente.',
          pista: 'Optional serve para retorno. Evite Optional como atributo ou parâmetro.',
          revisao: 'O que mudaria se a ausência fosse um erro do sistema, e não um caso esperado?',
        },
        {
          id: 'java-moderno.records',
          titulo: 'Records, DTOs e imutabilidade básica',
          tipo: 'essencial',
          horas: [1.5, 2.5],
          aprender: 'Records criam tipos imutáveis de dados com equals, hashCode e toString prontos.',
          importancia:
            'Na API, os dados que entram e saem (DTOs) não devem expor a entidade inteira. Records tornam esse contrato curto e seguro.',
          tarefa:
            'Crie record ItemResumo(String codigo, String descricao, String estado) e um método de mapeamento a partir de Item. Adicione validação no construtor compacto para código em branco.',
          criterio: 'Dois records com os mesmos valores são equals; a validação recusa código em branco; Item continua com seu encapsulamento.',
          pista: 'O construtor compacto de um record não repete os parâmetros: record X(String a) { X { ... } }.',
          revisao: 'O que mudaria se você usasse o record como entidade, com estado mutável de entrega?',
        },
        {
          id: 'java-moderno.threads-intro',
          titulo: 'Introdução: threads e estado compartilhado',
          tipo: 'essencial',
          horas: [1.5, 2],
          aprender: 'O que é uma thread, como duas threads podem ler e alterar o mesmo dado e por que o resultado varia.',
          importancia:
            'Um servidor web atende várias requisições ao mesmo tempo. Esta é só a primeira visão: o problema real volta nas semanas 12–13, com a entrega concorrente de um item.',
          tarefa:
            'Crie um contador compartilhado incrementado 10 mil vezes por cada uma de duas threads. Rode cinco vezes e anote os resultados. Depois troque por AtomicInteger e repita.',
          criterio: 'Você registra os resultados variáveis e o resultado estável com AtomicInteger, e explica a diferença em uma frase.',
          pista: 'contador++ parece uma operação, mas são três: ler, somar e gravar.',
          revisao: 'O que mudaria se o "contador" fosse o estado de um item no banco de dados?',
        },
        {
          id: 'java-moderno.coletores',
          titulo: 'Aprofundamento: groupingBy e partitioningBy',
          tipo: 'opcional',
          horas: [1, 2],
          aprender: 'Agrupar e particionar dados com Collectors para relatórios.',
          importancia: 'Relatórios por categoria ou por estado são pedidos comuns de quem administra o sistema.',
          tarefa: 'Gere Map<String, Long> de itens por categoria e Map<Boolean, List<Item>> separando disponíveis de entregues.',
          criterio: 'Os dois mapas batem com uma contagem feita à mão num teste.',
          pista: 'groupingBy(Item::categoria, counting()).',
          revisao: 'O que mudaria se esse relatório fosse feito em SQL com GROUP BY?',
        },
        {
          id: 'java-moderno.desafio',
          titulo: 'Desafio: relatório do catálogo',
          tipo: 'desafio',
          horas: [2, 3],
          aprender: 'Usar lambdas, streams, Optional e records juntos sem perder a legibilidade.',
          importancia: 'É o formato da camada de serviço que a API vai ter: buscar, transformar e devolver DTOs.',
          tarefa:
            'No CatalogoDeItens, implemente: resumoDisponiveis() → List<ItemResumo> ordenada; buscarResumo(codigo) → Optional<ItemResumo>; totalPorEstado() → Map<String, Long>.',
          criterio: 'Testes cobrem lista vazia, código inexistente e contagem; nenhum método passa de 10 linhas.',
          pista: 'Reaproveite o mapeamento Item → ItemResumo em um único lugar.',
          revisao: 'O que mudaria se o relatório precisasse ser paginado?',
        },
      ],
    },

    // ───────────────────────────── GIT E GITHUB ─────────────────────────────
    {
      id: 'git',
      tema: 'git',
      icone: 'branch',
      categoria: 'Ferramenta',
      titulo: 'Git e GitHub',
      resumo: 'Commits, branches e pull requests',
      semanas: [1, 2],
      paralelo: true,
      autonomia: 'guiado',
      objetivo: 'Versionar cada exercício da trilha com commits que contam uma história e entregar mudanças por pull request.',
      diagnostico: [
        { pergunta: 'Dizer em que área (working tree, staging, repositório) está cada arquivo do git status.', revisar: 'Áreas do Git' },
        { pergunta: 'Desfazer um commit já enviado sem reescrever o histórico.', revisar: 'restore e revert' },
        { pergunta: 'Resolver um conflito de merge sem apagar a mudança de ninguém.', revisar: 'Branch, merge e conflito' },
      ],
      recursos: [{ titulo: 'Pro Git (livro oficial, pt-BR)', url: 'https://git-scm.com/book/pt-br/v2' }],
      topicos: [
        {
          id: 'git.areas',
          titulo: 'Working tree, staging, commit e histórico',
          tipo: 'essencial',
          horas: [1, 1.5],
          aprender: 'As três áreas do Git e como um arquivo passa por elas até virar parte do histórico.',
          importancia: 'Commitar só o que você quer — e não o arquivo de senha local — depende de entender o staging.',
          tarefa:
            'No repositório achados, altere dois arquivos e adicione só um ao staging. Rode git status e git diff --staged. Faça o commit e confira com git log --oneline.',
          criterio: 'Você mostra um commit com apenas um dos arquivos e explica o que git diff e git diff --staged exibiram.',
          pista: 'git status sempre diz o comando para mover um arquivo entre as áreas.',
          revisao: 'O que mudaria se você usasse git commit -a nesse cenário?',
        },
        {
          id: 'git.comandos',
          titulo: 'status, diff, add, commit, log, restore e revert',
          tipo: 'essencial',
          horas: [1.5, 2],
          aprender: 'Os comandos do dia a dia e a diferença entre descartar mudanças locais e reverter um commit publicado.',
          importancia: 'Desfazer um erro já enviado sem apagar o histórico dos colegas é uma situação real de time.',
          tarefa:
            'Faça três commits. Descarte uma mudança local com git restore. Reverta o segundo commit com git revert e observe o novo commit criado.',
          criterio: 'git log mostra o commit de revert; o arquivo voltou ao estado anterior e nenhum commit sumiu.',
          pista: 'revert cria um commit novo com o "contrário" da mudança.',
          revisao: 'O que mudaria se o commit ainda não tivesse sido enviado ao remoto?',
          exemplos: [
            { rotulo: 'Terminal', codigo: '$ git log --oneline\n9f2c1aa Revert "Adiciona categoria"\n4be7d10 Adiciona categoria\n1c03e5f Cria Item' },
          ],
        },
        {
          id: 'git.branches',
          titulo: 'Branch, merge, conflito, remoto, push e pull',
          tipo: 'essencial',
          horas: [2, 3],
          aprender: 'Trabalhar em branches, juntar mudanças, resolver conflitos e sincronizar com o GitHub.',
          importancia: 'Duas pessoas mudando o mesmo método é rotina. Resolver conflito com calma, lendo os dois lados, é habilidade básica de time.',
          tarefa:
            'Crie as branches feature/descricao e feature/categoria, altere a mesma linha de Item em ambas, faça merge de uma na main e depois da outra. Resolva o conflito mantendo as duas intenções e envie com push.',
          criterio: 'O GitHub mostra o histórico com os dois merges e o código final contém as duas mudanças.',
          pista: 'Os marcadores <<<<<<<, ======= e >>>>>>> separam "o que está aqui" de "o que está chegando".',
          revisao: 'O que mudaria se você tivesse feito git pull na main antes de criar as branches?',
        },
        {
          id: 'git.pull-request',
          titulo: 'Pull request, revisão e commits com intenção',
          tipo: 'essencial',
          horas: [1.5, 2],
          aprender: 'Abrir PRs pequenos com descrição clara e escrever commits que explicam a intenção, não só o "o quê".',
          importancia: 'O histórico do projeto é o que um recrutador técnico lê no seu GitHub. "ajustes" não conta nada; "Recusa segunda entrega do mesmo item" conta.',
          tarefa:
            'Abra um PR com a regra de entrega: título, contexto em 2 linhas, como testar e o resultado de mvn test. Revise o próprio PR comentando uma linha que poderia melhorar.',
          criterio: 'PR mesclado com descrição completa e commits no imperativo que descrevem a intenção.',
          pista: 'Formato útil de commit: verbo no imperativo + o que muda para quem usa o sistema.',
          revisao: 'O que mudaria se o PR tivesse 40 arquivos alterados?',
        },
        {
          id: 'git.rebase',
          titulo: 'Aprofundamento: rebase e histórico local',
          tipo: 'opcional',
          horas: [1, 2],
          aprender: 'Atualizar uma branch com rebase e organizar commits locais antes de publicar.',
          importancia: 'Times diferentes preferem merge ou rebase. Saber os dois evita acidentes com histórico compartilhado.',
          tarefa: 'Atualize uma branch local com git rebase main e resolva um conflito durante o rebase.',
          criterio: 'Histórico linear na branch e testes passando após o rebase.',
          pista: 'Nunca faça rebase de commits que outra pessoa já baixou.',
          revisao: 'O que mudaria se a branch já estivesse num PR em revisão?',
        },
        {
          id: 'git.desafio',
          titulo: 'Desafio: mudança via PR com conflito',
          tipo: 'desafio',
          horas: [1.5, 2],
          aprender: 'Fazer o ciclo completo sozinho: branch, commits, PR, conflito e merge.',
          importancia: 'É o fluxo que você vai usar em todos os blocos seguintes da trilha.',
          tarefa:
            'Entregue o desafio de Collections por um PR. Antes do merge, altere a main diretamente para gerar um conflito simples e resolva-o na branch.',
          criterio: 'PR mesclado, conflito resolvido sem perder mudanças e testes verdes depois do merge.',
          pista: 'Atualize a branch com a main antes de resolver: git merge main dentro da branch.',
          revisao: 'O que mudaria se a main tivesse proteção exigindo revisão aprovada?',
        },
      ],
    },

    // ───────────────────────────── SPRING CORE ─────────────────────────────
    {
      id: 'spring-core',
      tema: 'spring',
      icone: 'plug',
      categoria: 'Spring Core',
      titulo: 'Spring Core e injeção de dependência',
      resumo: 'IoC, beans e estereótipos',
      semanas: [3, 3],
      autonomia: 'guiado',
      objetivo: 'Entender o que o Spring faz por você recriando, em Java puro, o problema que a injeção de dependência resolve.',
      recursos: [{ titulo: 'Spring Framework — The IoC Container', url: 'https://docs.spring.io/spring-framework/reference/core/beans.html' }],
      topicos: [
        {
          id: 'spring-core.java-puro',
          titulo: 'Uma interface e duas implementações em Java puro',
          tipo: 'essencial',
          horas: [1.5, 2],
          aprender: 'Separar o contrato RepositorioDeItens de suas implementações antes de tocar no Spring.',
          importancia: 'Trocar memória por banco sem reescrever o serviço é o que permite testar a regra rápido e mudar a infraestrutura depois.',
          tarefa:
            'Crie a interface RepositorioDeItens (salvar, buscarPorCodigo, listar). Implemente RepositorioEmMemoria e RepositorioEmArquivo (CSV simples). ServicoDeItens usa o repositório pela interface.',
          criterio: 'O mesmo teste de ServicoDeItens passa com as duas implementações, trocando uma única linha.',
          pista: 'Escreva o teste do serviço primeiro; ele mostra qual método a interface precisa ter.',
          revisao: 'O que mudaria se o serviço chamasse um método que só existe em RepositorioEmArquivo?',
        },
        {
          id: 'spring-core.construtor',
          titulo: 'new versus dependência pelo construtor',
          tipo: 'essencial',
          horas: [1, 1.5],
          aprender: 'Comparar um serviço que cria suas dependências com um que as recebe pronto.',
          importancia: 'Quem faz new escolhe a implementação. Quem recebe pelo construtor pode ser testado e configurado de fora — essa é a inversão de controle.',
          tarefa:
            'Escreva duas versões de ServicoDeItens: uma com new RepositorioEmMemoria() dentro e outra recebendo o repositório no construtor. Escreva um teste para cada e anote o que ficou difícil.',
          criterio: 'Você mostra que só a segunda versão permite usar um repositório falso no teste, sem alterar o serviço.',
          pista: 'Tente fazer o primeiro serviço usar o RepositorioEmArquivo sem editar a classe.',
          revisao: 'O que mudaria se o repositório precisasse de uma URL de banco no construtor?',
        },
        {
          id: 'spring-core.ioc',
          titulo: 'IoC, ApplicationContext, beans e component scanning',
          tipo: 'essencial',
          horas: [2, 3],
          aprender: 'Como o ApplicationContext cria, guarda e conecta beans encontrados pelo component scanning.',
          importancia: 'Quando a aplicação não sobe, o erro quase sempre fala de beans. Entender o container é entender esse erro.',
          tarefa:
            'Sem Spring Boot, crie um AnnotationConfigApplicationContext apontando para o pacote do projeto. Peça o ServicoDeItens ao contexto e liste os nomes de todos os beans com getBeanDefinitionNames().',
          criterio: 'O serviço vem do contexto já com o repositório injetado e você explica de onde veio cada bean listado.',
          pista: 'Sem @ComponentScan ou o pacote informado, o contexto não encontra nada.',
          revisao: 'O que mudaria se a classe do serviço estivesse fora do pacote escaneado?',
        },
        {
          id: 'spring-core.estereotipos',
          titulo: '@Component, @Service, @Repository, @Configuration e @Bean',
          tipo: 'essencial',
          horas: [2, 2.5],
          aprender: 'Quando anotar a classe (estereótipos) e quando declarar o bean num método @Bean de uma @Configuration.',
          importancia: 'Classes suas recebem estereótipos; objetos de bibliotecas (um Clock, um cliente HTTP) são criados em @Bean. Misturar os dois deixa a configuração confusa.',
          tarefa:
            'Anote o serviço com @Service e o repositório com @Repository. Crie uma @Configuration que expõe um java.time.Clock como @Bean e use-o no serviço para registrar a data de entrada do item.',
          criterio: 'O teste do serviço usa Clock.fixed e verifica a data registrada; o contexto sobe com os três beans.',
          pista: 'Clock é de uma biblioteca: você não pode colocar @Component nele.',
          revisao: 'O que mudaria se o serviço chamasse LocalDate.now() diretamente?',
        },
        {
          id: 'spring-core.diagnostico',
          titulo: 'Dependência ausente ou ambígua',
          tipo: 'essencial',
          horas: [1.5, 2],
          aprender: 'Ler NoSuchBeanDefinitionException e NoUniqueBeanDefinitionException e corrigir com @Primary, @Qualifier ou configuração.',
          importancia: 'São os erros mais comuns ao subir uma aplicação Spring. Lê-los com calma resolve a maioria em minutos.',
          tarefa:
            'Provoque os dois erros: remova @Repository de uma implementação (ausente) e depois anote as duas implementações (ambígua). Corrija o segundo de duas formas.',
          criterio: 'Você copia a linha-chave de cada erro, explica a causa e mostra as duas correções funcionando.',
          pista: 'A mensagem diz o tipo esperado e quantos candidatos encontrou. Comece por ela.',
          revisao: 'O que mudaria se a escolha da implementação dependesse do ambiente (local ou produção)?',
          exemplos: [
            {
              rotulo: 'Mensagem de erro (trecho)',
              codigo:
                "No qualifying bean of type 'achados.RepositorioDeItens' available:\nexpected single matching bean but found 2:\nrepositorioEmMemoria,repositorioEmArquivo",
            },
          ],
        },
        {
          id: 'spring-core.desafio',
          titulo: 'Desafio: trocar o repositório e testar o serviço isolado',
          tipo: 'desafio',
          horas: [2, 3],
          aprender: 'Provar que o serviço não depende de uma implementação específica.',
          importancia: 'É o argumento que você vai usar em entrevista para explicar injeção de dependência com o seu código.',
          tarefa:
            'Troque a implementação ativa do repositório sem editar o ServicoDeItens. Escreva um teste unitário do serviço sem subir o Spring, com um repositório falso escrito por você.',
          criterio: 'O teste unitário roda em menos de 1 segundo e não cria ApplicationContext; a troca de implementação é feita só na configuração.',
          pista: 'Se o teste precisa de @SpringBootTest, ele não está isolado.',
          revisao: 'O que mudaria se o serviço usasse injeção por atributo (@Autowired no campo)?',
        },
      ],
    },

    // ─────────────────────────── SPRING BOOT ───────────────────────────
    {
      id: 'spring-boot',
      tema: 'spring',
      icone: 'foguete',
      categoria: 'Spring Boot',
      titulo: 'Spring Boot e configuração',
      resumo: 'Starters, autoconfiguração e profiles',
      semanas: [3, 4],
      autonomia: 'guiado',
      objetivo: 'Criar a aplicação base do projeto e saber investigar quando ela não sobe por configuração.',
      recursos: [{ titulo: 'Spring Boot Reference', url: 'https://docs.spring.io/spring-boot/index.html' }],
      topicos: [
        {
          id: 'spring-boot.initializr',
          titulo: 'Spring Initializr, Maven Wrapper e pom.xml',
          tipo: 'essencial',
          horas: [1.5, 2],
          aprender: 'Gerar o projeto, entender cada pasta e por que o Maven Wrapper garante a mesma versão para todos.',
          importancia: 'Quem clona o projeto deve conseguir rodar ./mvnw test sem instalar nada além do JDK. É o primeiro passo de um README confiável.',
          tarefa:
            'Gere o projeto achados-api em start.spring.io com Spring Web e Validation. Rode ./mvnw test. Explique, em comentários no pom.xml, para que serve cada dependência e o bloco parent.',
          criterio: 'O projeto roda pelo wrapper e cada dependência do pom tem uma justificativa de uma linha.',
          pista: 'O parent spring-boot-starter-parent define versões compatíveis entre si.',
          revisao: 'O que mudaria se cada pessoa do time usasse uma versão diferente do Maven?',
        },
        {
          id: 'spring-boot.starters',
          titulo: 'Starters, ciclo de build e @SpringBootApplication',
          tipo: 'essencial',
          horas: [1.5, 2.5],
          aprender: 'O que um starter traz, as fases do build Maven e as três anotações dentro de @SpringBootApplication.',
          importancia: 'Saber de onde vem cada biblioteca ajuda a resolver conflitos de versão e a explicar o projeto sem "mágica".',
          tarefa:
            'Rode ./mvnw dependency:tree e localize quem trouxe o Tomcat. Execute ./mvnw package e rode o JAR com java -jar. Escreva o que @SpringBootApplication combina.',
          criterio: 'Você mostra o caminho do Tomcat na árvore e a aplicação sobe a partir do JAR.',
          pista: 'Procure tomcat-embed-core no resultado do dependency:tree.',
          revisao: 'O que mudaria se você removesse spring-boot-starter-web do pom?',
        },
        {
          id: 'spring-boot.autoconfig',
          titulo: 'Autoconfiguração e servidor embutido',
          tipo: 'essencial',
          horas: [1.5, 2],
          aprender: 'Como o Boot decide configurar algo com base no classpath e nas propriedades — e como ver essa decisão.',
          importancia: 'Quando algo "aparece" ou "some" sem você ter configurado, o relatório de condições explica o motivo.',
          tarefa:
            'Suba a aplicação com --debug e encontre no relatório uma autoconfiguração aplicada e uma ignorada. Troque a porta para 8081 por propriedade.',
          criterio: 'Você cita as duas entradas do relatório com o motivo de cada uma e a aplicação responde na porta 8081.',
          pista: 'Procure por "Positive matches" e "Negative matches" no log.',
          revisao: 'O que mudaria se você declarasse manualmente um bean que a autoconfiguração também cria?',
        },
        {
          id: 'spring-boot.profiles',
          titulo: 'Properties ou YAML, variáveis de ambiente e profiles',
          tipo: 'essencial',
          horas: [2, 3],
          aprender: 'A ordem de precedência das configurações e como profiles separam ambientes.',
          importancia: 'O mesmo JAR roda no seu computador e em produção. O que muda é configuração, nunca código.',
          tarefa:
            'Crie a propriedade achados.prazo-doacao-dias com valor padrão 90, sobrescreva no profile dev para 7 e depois por variável de ambiente. Exponha o valor efetivo num log na inicialização.',
          criterio: 'Você demonstra os três valores (padrão, profile, variável de ambiente) e explica qual venceu em cada caso.',
          pista: 'achados.prazo-doacao-dias vira ACHADOS_PRAZODOACAODIAS como variável de ambiente.',
          revisao: 'O que mudaria se o profile ativo fosse esquecido em produção?',
          exemplos: [
            {
              rotulo: 'Terminal',
              codigo:
                '$ ./mvnw spring-boot:run -Dspring-boot.run.profiles=dev\nPrazo de doação: 7 dias\n\n$ ACHADOS_PRAZODOACAODIAS=30 java -jar target/achados-api.jar\nPrazo de doação: 30 dias',
            },
          ],
        },
        {
          id: 'spring-boot.credenciais',
          titulo: 'Separar configuração e credenciais locais',
          tipo: 'essencial',
          horas: [1, 1.5],
          aprender: 'Manter senhas fora do repositório usando variáveis de ambiente e arquivos locais ignorados pelo Git.',
          importancia: 'Uma senha commitada fica no histórico mesmo depois de apagada. É um dos erros que mais preocupam quem revisa código.',
          tarefa:
            'Crie application-local.yml (no .gitignore) com uma senha fictícia e um application-local.example.yml versionado sem valores. Documente no README como criar o arquivo local.',
          criterio: 'git status não mostra o arquivo com senha; o exemplo versionado basta para outra pessoa configurar o projeto.',
          pista: 'Teste com git check-ignore -v application-local.yml.',
          revisao: 'O que mudaria se a senha já tivesse sido enviada ao GitHub?',
        },
        {
          id: 'spring-boot.logs',
          titulo: 'Logs de inicialização e falhas de configuração',
          tipo: 'essencial',
          horas: [1.5, 2],
          aprender: 'Ler o log de subida e identificar a causa raiz de uma falha de configuração.',
          importancia: 'O deploy que não sobe às 23h é resolvido por quem lê o log de baixo para cima e acha o "Caused by" certo.',
          tarefa:
            'Provoque três falhas: porta ocupada, propriedade com tipo inválido (prazo = "noventa") e bean faltando. Para cada uma, registre a linha do log que revela a causa.',
          criterio: 'Uma tabela com falha → linha-chave do log → correção, preenchida para os três casos.',
          pista: 'O Spring Boot imprime um bloco "APPLICATION FAILED TO START" com Description e Action.',
          revisao: 'O que mudaria se a falha só acontecesse no servidor e não na sua máquina?',
        },
        {
          id: 'spring-boot.config-properties',
          titulo: 'Aprofundamento: @ConfigurationProperties validado',
          tipo: 'opcional',
          horas: [1, 2],
          aprender: 'Agrupar propriedades num record tipado e validar na subida.',
          importancia: 'Falhar na inicialização com mensagem clara é melhor do que falhar na primeira requisição.',
          tarefa: 'Crie record AchadosProperties com @Validated e @Min(1) no prazo. Suba com prazo 0 e leia o erro.',
          criterio: 'A aplicação recusa subir com prazo inválido e a mensagem aponta a propriedade.',
          pista: 'Registre o record com @EnableConfigurationProperties ou @ConfigurationPropertiesScan.',
          revisao: 'O que mudaria se o prazo pudesse ser alterado sem reiniciar a aplicação?',
        },
        {
          id: 'spring-boot.desafio',
          titulo: 'Desafio: aplicação que falha cedo e explica por quê',
          tipo: 'desafio',
          horas: [2, 3],
          aprender: 'Configurar a aplicação para rodar em dois ambientes e falhar com mensagem clara quando algo obrigatório falta.',
          importancia: 'Uma configuração previsível reduz o tempo de qualquer pessoa para rodar o projeto.',
          tarefa:
            'A aplicação deve subir no profile local com valores padrão e recusar a subida no profile prod se a variável ACHADOS_ADMIN_EMAIL não existir. Documente os dois comandos no README.',
          criterio: 'Os dois cenários funcionam como descrito e a mensagem de erro diz qual variável falta.',
          pista: 'Uma propriedade sem valor padrão, validada, já resolve a maior parte.',
          revisao: 'O que mudaria se houvesse dez variáveis obrigatórias?',
        },
      ],
    },
  ],
}
