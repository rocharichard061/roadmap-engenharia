import { useLayoutEffect, useRef } from 'react'
import Icone from './Icone.jsx'
import BarraProgresso from './BarraProgresso.jsx'
import { TEMAS, AUTONOMIA } from '../data/temas.js'
import { formatarHoras, progressoDe, somaHoras, topicosDoBloco } from '../lib/trilha.js'
import { intervaloSemanas, rotuloSemanas } from '../lib/datas.js'
import { gsap, useGSAP, DURACAO, CURVA, COM_MOVIMENTO, prefereMenosMovimento, atualizarScroll } from '../lib/movimento.js'

const TIPO = { essencial: 'Essencial', opcional: 'Opcional', desafio: 'Desafio' }

export default function CardBloco({
  bloco,
  aberto,
  ativo,
  idAtual,
  concluidos,
  onAlternar,
  onAbrirTopico,
  onAlternarConcluido,
}) {
  const tema = TEMAS[bloco.tema]
  const topicos = topicosDoBloco(bloco.id)
  const progresso = progressoDe(topicos, concluidos)
  const horas = somaHoras(topicos)
  const autonomia = AUTONOMIA[bloco.autonomia]

  const card = useRef(null)
  const corpo = useRef(null)
  const chevron = useRef(null)
  const montado = useRef(false)

  // Expansão: sempre parte da altura atual, então toques rápidos não deixam altura errada.
  useLayoutEffect(() => {
    const el = corpo.current
    const seta = chevron.current
    if (!montado.current) {
      montado.current = true
      el.hidden = !aberto
      gsap.set(seta, { rotation: aberto ? 180 : 0 })
      return
    }
    const reduzir = prefereMenosMovimento()
    gsap.killTweensOf([el, seta])
    gsap.to(seta, { rotation: aberto ? 180 : 0, duration: reduzir ? 0 : DURACAO.media, ease: CURVA.entrada })

    if (aberto) {
      const alturaAtual = el.hidden ? 0 : el.getBoundingClientRect().height
      el.hidden = false
      gsap.fromTo(
        el,
        { height: alturaAtual, overflow: 'hidden' },
        {
          height: 'auto',
          duration: reduzir ? 0 : DURACAO.media,
          ease: CURVA.entrada,
          clearProps: 'height,overflow',
          onComplete: atualizarScroll,
        },
      )
    } else {
      gsap.fromTo(
        el,
        { height: el.getBoundingClientRect().height, overflow: 'hidden' },
        {
          height: 0,
          duration: reduzir ? 0 : DURACAO.saida,
          ease: CURVA.saida,
          onComplete: () => {
            el.hidden = true
            gsap.set(el, { clearProps: 'height,overflow' })
            atualizarScroll()
          },
        },
      )
    }
  }, [aberto])

  // Parallax sutil (±6 px) só na camada de fundo do ícone do card ativo.
  useGSAP(
    () => {
      if (!ativo) return
      const mm = gsap.matchMedia()
      mm.add(COM_MOVIMENTO, () => {
        gsap.fromTo(
          '.card-icone-fundo',
          { y: -6 },
          {
            y: 6,
            ease: 'none',
            scrollTrigger: { trigger: card.current, start: 'top bottom', end: 'bottom top', scrub: 0.4 },
          },
        )
      })
    },
    { scope: card, dependencies: [ativo], revertOnUpdate: true },
  )

  const idCorpo = `bloco-${bloco.id}-corpo`

  return (
    <article
      ref={card}
      id={`bloco-${bloco.id}`}
      className="card"
      data-aberto={aberto || undefined}
      data-ativo={ativo || undefined}
      style={{ '--forte': tema.forte, '--claro': tema.claro, '--borda-tema': tema.borda }}
    >
      <span className="trilha-no" aria-hidden="true" />
      <h3 className="card-titulo-h">
        <button
          type="button"
          className="card-cabecalho"
          aria-expanded={aberto}
          aria-controls={idCorpo}
          onClick={() => onAlternar(bloco.id)}
        >
          <span className="card-icone" aria-hidden="true">
            <span className="card-icone-fundo" />
            <Icone nome={bloco.icone} tamanho={26} className="card-icone-glifo" />
          </span>
          <span className="card-texto">
            <span className="card-sobretitulo">
              {bloco.categoria} · {rotuloSemanas(bloco.semanas)}
              {bloco.paralelo ? ' · em paralelo' : ''}
            </span>
            <span className="card-titulo">{bloco.titulo}</span>
            <span className="card-resumo">
              {bloco.resumo}
              <span aria-hidden="true"> · </span>
              <span className="sr-only">, </span>
              <span className="card-contagem">
                {progresso.feitos} de {progresso.total}
              </span>
              <span className="sr-only"> atividades essenciais concluídas</span>
            </span>
          </span>
          <span className="card-chevron" ref={chevron} aria-hidden="true">
            <Icone nome="chevronBaixo" tamanho={22} />
          </span>
        </button>
      </h3>
      <div className="card-barra" aria-hidden="true">
        <BarraProgresso feitos={progresso.feitos} total={progresso.total} rotulo={`Progresso de ${bloco.titulo}`} compacta />
      </div>

      <div className="card-corpo" id={idCorpo} ref={corpo}>
        <div className="card-corpo-interno">
          <p className="card-objetivo">{bloco.objetivo}</p>
          <ul className="card-meta">
            <li title={autonomia.descricao}>
              <span className="etiqueta">Autonomia: {autonomia.rotulo}</span>
            </li>
            <li>
              <Icone nome="relogio" tamanho={16} /> Essencial {formatarHoras(horas)}
            </li>
            <li>{intervaloSemanas(bloco.semanas)}</li>
          </ul>
          <p className="card-autonomia">{autonomia.descricao}</p>

          {bloco.diagnostico && (
            <details className="diagnostico">
              <summary>
                <Icone nome="lupa" tamanho={16} />
                <span>
                  Diagnóstico rápido <span className="diagnostico-qtd">· {bloco.diagnostico.length} perguntas</span>
                </span>
              </summary>
              <p className="diagnostico-ajuda">Tente cada item sem consultar. Se travar, comece pelo tópico indicado.</p>
              <ul>
                {bloco.diagnostico.map((d) => (
                  <li key={d.pergunta}>
                    {d.pergunta} <span className="diagnostico-revisar">→ {d.revisar}</span>
                  </li>
                ))}
              </ul>
            </details>
          )}

          <h4 className="secao-rotulo">Atividades</h4>
          <ol className="topicos">
            {topicos.map((t) => (
              <LinhaTopico
                key={t.id}
                topico={t}
                concluido={Boolean(concluidos[t.id])}
                atual={t.id === idAtual}
                onAbrir={onAbrirTopico}
                onAlternarConcluido={onAlternarConcluido}
              />
            ))}
          </ol>

          {bloco.recursos?.length > 0 && (
            <div className="recursos">
              <h4 className="secao-rotulo">Referências oficiais (opcional)</h4>
              <ul>
                {bloco.recursos.map((r) => (
                  <li key={r.url}>
                    <a href={r.url} target="_blank" rel="noreferrer">
                      {r.titulo}
                      <Icone nome="externo" tamanho={14} />
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

function LinhaTopico({ topico, concluido, atual, onAbrir, onAlternarConcluido }) {
  const marcador = useRef(null)
  const anterior = useRef(concluido)

  // Confirmação discreta no marcador ao concluir.
  useLayoutEffect(() => {
    if (concluido && !anterior.current && !prefereMenosMovimento()) {
      gsap.fromTo(marcador.current, { scale: 0.6 }, { scale: 1, duration: DURACAO.media, ease: CURVA.destaque })
    }
    anterior.current = concluido
  }, [concluido])

  const estado = concluido ? 'concluido' : atual ? 'atual' : 'pendente'

  return (
    <li className="topico" data-estado={estado} data-tipo={topico.tipo}>
      <button
        type="button"
        className="topico-marcador"
        aria-pressed={concluido}
        aria-label={concluido ? `Desfazer conclusão de ${topico.titulo}` : `Marcar ${topico.titulo} como concluída`}
        onClick={() => onAlternarConcluido(topico.id)}
      >
        <span className="marcador" ref={marcador}>
          {concluido && <Icone nome="check" tamanho={14} />}
        </span>
      </button>
      <a
        className="topico-link"
        href={`#/topico/${topico.id}`}
        data-topico={topico.id}
        onClick={(e) => {
          e.preventDefault()
          onAbrir(topico.id)
        }}
      >
        <span className="topico-titulo">
          {topico.tipo === 'desafio' && <Icone nome="bandeira" tamanho={16} className="topico-tipo-icone" />}
          {topico.titulo}
        </span>
        <span className="topico-meta">
          {atual && <span className="etiqueta etiqueta--atual">Atual</span>}
          {concluido && <span className="etiqueta etiqueta--feito">Concluída</span>}
          <span>{TIPO[topico.tipo]}</span>
          <span aria-hidden="true">·</span>
          <span>{formatarHoras(topico.horas)}</span>
        </span>
        <Icone nome="chevronDireita" tamanho={18} className="topico-seta" />
      </a>
    </li>
  )
}
