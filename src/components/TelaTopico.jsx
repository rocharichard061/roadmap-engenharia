import { useLayoutEffect, useRef, useState } from 'react'
import Icone from './Icone.jsx'
import { TEMAS, AUTONOMIA } from '../data/temas.js'
import { formatarHoras, mesDoBloco, obterBloco, vizinhos } from '../lib/trilha.js'
import { intervaloSemanas, rotuloSemanas } from '../lib/datas.js'
import { gsap, useGSAP, DURACAO, CURVA, COM_MOVIMENTO, prefereMenosMovimento } from '../lib/movimento.js'

const TIPO = { essencial: 'Essencial', opcional: 'Aprofundamento opcional', desafio: 'Desafio final' }

function Secao({ icone, titulo, children, destaque = false }) {
  return (
    <section className={`estudo-secao${destaque ? ' estudo-secao--destaque' : ''}`}>
      <h2 className="estudo-secao-titulo">
        <Icone nome={icone} tamanho={18} />
        {titulo}
      </h2>
      {children}
    </section>
  )
}

export default function TelaTopico({ topico, concluidos, onAlternarConcluido, onVoltar, onAbrirTopico }) {
  const bloco = obterBloco(topico.blocoId)
  const mes = mesDoBloco(bloco.id)
  const tema = TEMAS[bloco.tema]
  const { anterior, proximo } = vizinhos(topico.id)
  const concluido = Boolean(concluidos[topico.id])
  const [pistaVisivel, setPistaVisivel] = useState(false)

  const raiz = useRef(null)
  const titulo = useRef(null)
  const iconeConcluir = useRef(null)
  const estavaConcluido = useRef(concluido)

  // Foco no título ao abrir a tela de estudo (leitores de tela anunciam o novo conteúdo).
  useLayoutEffect(() => {
    titulo.current?.focus({ preventScroll: true })
  }, [topico.id])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(COM_MOVIMENTO, () => {
        gsap.from('.js-estudo', {
          opacity: 0,
          y: 12,
          duration: DURACAO.media,
          ease: CURVA.entrada,
          stagger: 0.035,
          clearProps: 'opacity,transform',
        })
      })
    },
    { scope: raiz },
  )

  useLayoutEffect(() => {
    if (concluido && !estavaConcluido.current && !prefereMenosMovimento()) {
      gsap.fromTo(iconeConcluir.current, { scale: 0.5 }, { scale: 1, duration: DURACAO.media, ease: CURVA.destaque })
    }
    estavaConcluido.current = concluido
  }, [concluido])

  return (
    <article
      ref={raiz}
      className="estudo"
      style={{ '--forte': tema.forte, '--claro': tema.claro, '--borda-tema': tema.borda }}
      aria-labelledby="estudo-titulo"
    >
      <div className="estudo-barra">
        <button type="button" className="voltar" onClick={onVoltar}>
          <Icone nome="setaEsquerda" tamanho={20} />
          Voltar à trilha
        </button>
      </div>

      <header className="estudo-cabecalho js-estudo">
        <p className="estudo-caminho">
          <span className="estudo-caminho-icone" aria-hidden="true">
            <Icone nome={bloco.icone} tamanho={18} />
          </span>
          Mês {mes.numero} · {bloco.titulo}
        </p>
        <h1 id="estudo-titulo" className="estudo-titulo" ref={titulo} tabIndex={-1}>
          {topico.titulo}
        </h1>
        <ul className="estudo-meta">
          <li>
            <span className={`etiqueta etiqueta--${topico.tipo}`}>{TIPO[topico.tipo]}</span>
          </li>
          <li>
            <Icone nome="relogio" tamanho={16} /> {formatarHoras(topico.horas)}
          </li>
          <li>
            {rotuloSemanas(bloco.semanas)} · {intervaloSemanas(bloco.semanas)}
          </li>
          <li>Autonomia: {AUTONOMIA[bloco.autonomia].rotulo}</li>
          {concluido && (
            <li>
              <span className="etiqueta etiqueta--feito">Concluída</span>
            </li>
          )}
        </ul>
      </header>

      <div className="estudo-corpo">
        <div className="js-estudo">
          <Secao icone="alvo" titulo="O que vou aprender">
            <p>{topico.aprender}</p>
          </Secao>
        </div>
        <div className="js-estudo">
          <Secao icone="lampada" titulo="Por que isso importa">
            <p>{topico.importancia}</p>
          </Secao>
        </div>
        <div className="js-estudo">
          <Secao icone="terminal" titulo="Tarefa no editor ou terminal" destaque>
            <p>{topico.tarefa}</p>
          </Secao>
        </div>

        {(topico.exemplos?.length > 0 || topico.tabela) && (
          <div className="js-estudo">
            <Secao icone="livro" titulo="Exemplo">
              {topico.exemplos?.map((ex) => (
                <figure key={ex.rotulo} className="exemplo">
                  <figcaption>{ex.rotulo}</figcaption>
                  <pre tabIndex={0}>
                    <code>{ex.codigo}</code>
                  </pre>
                </figure>
              ))}
              {topico.tabela && (
                <div className="tabela-rolagem" tabIndex={0} role="region" aria-label={topico.tabela.legenda}>
                  <table className="tabela">
                    <caption>{topico.tabela.legenda}</caption>
                    <thead>
                      <tr>
                        {topico.tabela.colunas.map((c) => (
                          <th key={c} scope="col">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {topico.tabela.linhas.map((linha) => (
                        <tr key={linha.join('|')}>
                          {linha.map((celula, i) => (
                            <td key={i}>{celula}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Secao>
          </div>
        )}

        <div className="js-estudo">
          <Secao icone="check" titulo="Concluído quando">
            <p>{topico.criterio}</p>
          </Secao>
        </div>

        <div className="js-estudo">
          <section className="estudo-secao pista">
            <h2 className="estudo-secao-titulo">
              <Icone nome="lupa" tamanho={18} />
              Primeira pista
            </h2>
            <button
              type="button"
              className="botao-pista"
              aria-expanded={pistaVisivel}
              aria-controls="pista-texto"
              onClick={() => setPistaVisivel((v) => !v)}
            >
              {pistaVisivel ? 'Esconder pista' : 'Mostrar pista'}
            </button>
            <p id="pista-texto" className="pista-texto" hidden={!pistaVisivel}>
              {topico.pista}
            </p>
          </section>
        </div>

        <div className="js-estudo">
          <Secao icone="pergunta" titulo="Revisão">
            <p className="revisao">{topico.revisao}</p>
          </Secao>
        </div>
      </div>

      <div className="estudo-acoes">
        <button
          type="button"
          className="botao-concluir"
          aria-pressed={concluido}
          onClick={() => onAlternarConcluido(topico.id)}
        >
          <span className="botao-concluir-caixa" ref={iconeConcluir} aria-hidden="true">
            {concluido && <Icone nome="check" tamanho={16} />}
          </span>
          {concluido ? 'Concluída · desfazer' : 'Concluir atividade'}
        </button>
        {proximo && (
          <button type="button" className="botao-secundario botao-proximo" onClick={() => onAbrirTopico(proximo.id)}>
            Próxima
            <Icone nome="setaDireita" tamanho={18} />
          </button>
        )}
      </div>

      <nav className="estudo-vizinhos" aria-label={`Outras atividades de ${bloco.titulo}`}>
        {anterior ? (
          <a
            href={`#/topico/${anterior.id}`}
            onClick={(e) => {
              e.preventDefault()
              onAbrirTopico(anterior.id)
            }}
          >
            <span className="vizinho-rotulo">
              <Icone nome="setaEsquerda" tamanho={16} /> Anterior
            </span>
            <span className="vizinho-titulo">{anterior.titulo}</span>
          </a>
        ) : (
          <span />
        )}
        {proximo && (
          <a
            className="vizinho-proximo"
            href={`#/topico/${proximo.id}`}
            onClick={(e) => {
              e.preventDefault()
              onAbrirTopico(proximo.id)
            }}
          >
            <span className="vizinho-rotulo">
              Próxima <Icone nome="setaDireita" tamanho={16} />
            </span>
            <span className="vizinho-titulo">{proximo.titulo}</span>
          </a>
        )}
      </nav>
    </article>
  )
}
