# Software Engineer Roadmap

Roadmap de estudos mobile-first de 14 meses: Java e POO, Spring, banco de dados, segurança,
DevOps, concorrência, System Design, Kafka, AWS, Kubernetes, IA e preparação para entrevistas. Navegação em três níveis — **Início → Mês → Semana** — com
56 semanas e 168 tópicos de estudo marcáveis. Cada semana traz um exercício de fixação e um critério de aceite.

## Executar

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # gera dist/ (site estático)
npm run preview  # serve o build localmente
```

Na Vercel, o projeto é detectado como Vite (build `npm run build`, saída `dist`). As rotas usam hash
(`#/mes/02/semana/03`, `#/projetos/2`), então link direto, atualização e botão voltar funcionam sem rewrites.

## Onde editar o conteúdo

Todo o currículo está em [`src/data/roadmap.js`](src/data/roadmap.js): para cada mês, o título, o ícone e as
quatro semanas, cada uma com título, três tópicos, exercício (desafio) e critério de aceite.

Cada mês tem um `id` fixo (`m07`), independente da posição em que aparece; semanas e tópicos derivam dele
(`m07-s02`, `m07-s02-t1`). Por isso dá para reordenar ou intercalar meses sem perder marcações. Não troque o `id`
de um mês nem reordene semanas e tópicos dentro dele. Os meses `m11`–`m14` foram adicionados depois e intercalados
na ordem de estudo, então o número exibido nem sempre coincide com o id.

## Projetos de portfólio

Quatro projetos para construir durante o roadmap ficam em [`src/data/projetos.js`](src/data/projetos.js): título,
nicho, intervalo de meses, ícone principal, stack (pares `[ícone, nome]`, com as chaves de
`src/components/IconeTecnologia.jsx`), a dor, a solução, funcionalidades, desafios técnicos e entregáveis.

- Cartão "Projetos" na tela inicial, numa linha própria abaixo do Mês 14, ocupando a largura inteira.
- `#/projetos` lista os projetos; `#/projetos/1`…`4` mostra cada um no estilo de um README, com chips da stack,
  links para os meses do roadmap e "Projeto anterior"/"Próximo projeto".
- Não têm checkboxes e não entram nos 168 tópicos, na barra de progresso nem no `localStorage`.
- Botão flutuante "Projetos" (`src/components/BotaoProjetos.jsx`), fixo no canto inferior esquerdo em todas as telas menos as de Projetos; as telas reservam espaço no fim para ele não cobrir o último conteúdo.

## Progresso

- Fica no `localStorage`, chave `software-engineer-roadmap:progresso:v3`, como lista de tópicos concluídos.
- Semana, mês e trilha são calculados a partir dos tópicos (÷ 3, ÷ 12, ÷ 168); só o percentual exibido é arredondado.
- IDs desconhecidos são ignorados na leitura.
- Versões anteriores (`…:progresso:v2`, com tópicos ligados ao projeto, e `minha-trilha:progresso:v1`) não são
  migradas, porque os mesmos IDs apontavam para outros tópicos. Os registros antigos ficam intactos no navegador.
- Se o navegador bloquear o armazenamento, as marcações funcionam durante a sessão e um aviso discreto explica isso.

## Visual e movimento

- Paleta "caderno de engenharia na neve", com ramo de pinheiro e flocos caindo. As cores ficam em tokens CSS em `src/index.css`.
- Inter (pesos 400–800, com tamanho óptico) em títulos e corpo, com títulos em preto (#111) e peso 800, e IBM Plex Mono nos rótulos; fontes de sistema como reserva.
- Pinheiro nevado no cabeçalho (`src/assets/decoracao/pinheiro-nevado.webp`, 113 × 156 px com transparência), recortado da ilustração original sem perder ponta, laterais ou tronco.
- Na tela de semana, "Semana anterior" e "Próxima semana" ficam logo abaixo dos tópicos e seguem a ordem real da trilha, atravessando meses.
- Tema **Dark Space** é o padrão: preto profundo com grade de engenharia, vinheta e grão fino numa única camada fixa, tudo gerado em CSS/SVG (nítido em qualquer resolução, sem imagem), visto através de todos os cartões e painéis em vidro fumê (fundo com 20% de opacidade e borda clara de 1 px; o conteúdo interno é transparente). Estrelas que cintilam e sobem devagar e uma estrela cadente ocasional — sem neve. Tocar no pinheiro do cabeçalho alterna para o tema claro, com caderno quadriculado e neve caindo. Só cores e fundo mudam; o layout é idêntico. A escolha fica em `localStorage` (`software-engineer-roadmap:tema`) e é aplicada por um script no `index.html` antes do React, sem piscar. Os tokens do escuro ficam em `:root[data-tema='escuro']` em `src/index.css`.
- Tema claro em caderno quadriculado: papel branco com grade azul (linhas a cada 24 px e a cada 120 px), gerada em CSS e fixa atrás do conteúdo, nítida em qualquer resolução. Os flocos de neve são azul-gelo para aparecerem sobre o papel.
- Uma máscara tira os flocos da faixa ocupada pelos cabeçalhos, então a neve nunca cruza título, subtítulo ou contagens.
- No desktop (a partir de 1200 px), a tela inicial mostra os 14 meses em duas linhas de 7, com a grade crescendo até 1960 px e as duas linhas ocupando a altura visível; no celular e no tablet, em uma coluna. As telas de mês e semana mantêm a coluna de leitura de 640 px.
- Cartões mensais mostram a contagem do mês iniciado na linha do ícone e um ✓ no canto quando o mês é concluído.
- Ícones de marca: SVGs do [Devicon](https://devicon.dev/) (MIT) em `src/assets/icones/`, com o `viewBox`
  recortado ao desenho para alinhar à margem do título. Conceitos (System Design, RAG, agentes) usam ícones lineares próprios.
- Neve em GSAP: camada decorativa (`aria-hidden`, sem receber toques), queda e deriva em elementos diferentes do
  parallax de rolagem, pausa com a aba em segundo plano e desliga com `prefers-reduced-motion`.

## Estrutura

```
src/
  data/roadmap.js       currículo (14 meses × 4 semanas × 3 tópicos)
  data/projetos.js      projetos de portfólio (fora do progresso)
  lib/                  rotas, progresso (localStorage) e configuração do GSAP
  components/           telas, neve, ramo, ícones, barra de progresso e botão de Projetos
  assets/icones/        SVGs de marca
```
