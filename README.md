# Minha trilha

Roadmap mobile-first de seis meses (07/12/2026 a 06/06/2027) para engenharia de software Java back-end.
Abra pela manhã e responda em segundos: onde parei, o que vou construir hoje e como vou saber que aprendi.

## Executar

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # gera dist/ (frontend estático)
npm run preview  # serve o build localmente
```

Na Vercel, o projeto é detectado como Vite: comando `npm run build`, saída `dist`. As rotas usam hash (`#/topico/<id>`), então não há configuração de rewrites.

## Onde editar os estudos

| O quê | Arquivo |
| --- | --- |
| Conteúdo de cada mês (blocos, tópicos, desafios, marcos) | `src/data/trilha/mes1.js` … `mes6.js` |
| Datas, ritmo de horas e períodos do topo | `src/data/calendario.js` |
| Cores e ícones de cada tecnologia, níveis de autonomia | `src/data/temas.js` |

Cada tópico tem: `id` (estável e único), `titulo`, `tipo` (`essencial`, `opcional` ou `desafio`), `horas` (`[mín, máx]`), `aprender`, `importancia`, `tarefa`, `criterio`, `pista`, `revisao` e, quando fizer sentido, `exemplos` (`[{ rotulo, codigo }]`) ou `tabela` (`{ legenda, colunas, linhas }`).

- **Adicionar um tópico:** inclua um objeto novo em `topicos` com um `id` inédito. Os contadores se recalculam e o progresso salvo continua valendo.
- **Não troque `id` existentes:** o progresso no navegador é associado a eles.
- Opcionais não contam no essencial nem bloqueiam o "Continuar estudo".

## Como funciona

- **Progresso** fica no `localStorage` do navegador (`minha-trilha:progresso:v1`): atividades concluídas e último tópico visitado. Sem login.
- **Continuar estudo** abre o último tópico visitado se ainda estiver pendente; senão, o próximo essencial pendente.
- **Datas** são tratadas como datas de calendário (sem fuso), então a virada do dia não desloca os marcos.
- **Animações** usam GSAP + ScrollTrigger com `useGSAP` (cleanup automático) e respeitam `prefers-reduced-motion`.

## Estrutura

```
src/
  data/        conteúdo e calendário (editável)
  lib/         seletores puros, datas e configuração do GSAP
  state/       progresso no localStorage
  components/  interface (cabeçalho, seletor de mês, índice, trilha, cards, tela de estudo)
referencias/   mockup de referência
```
