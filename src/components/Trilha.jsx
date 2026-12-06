import { useEffect, useMemo, useRef } from 'react'
import CardBloco from './CardBloco.jsx'
import CardMarco from './CardMarco.jsx'
import Icone from './Icone.jsx'
import { MESES, TOPICOS, capacidadeDoMes, formatarHoras, ritmosDoMes, somaHoras } from '../lib/trilha.js'
import { intervaloSemanas, rotuloSemanas } from '../lib/datas.js'
import { gsap, ScrollTrigger, useGSAP, DURACAO, CURVA, COM_MOVIMENTO, atualizarScroll } from '../lib/movimento.js'

// Blocos já revelados nesta sessão não voltam a animar ao retornar de um tópico.
const revelados = new Set()
let primeiraEntrada = true

/** Intercala os marcos entre os blocos de acordo com a semana. */
function itensDoMes(mes) {
  const itens = []
  const marcos = [...(mes.marcos ?? [])]
  for (const bloco of mes.blocos) {
    while (marcos.length && marcos[0].semana < bloco.semanas[0]) itens.push({ tipo: 'marco', dados: marcos.shift() })
    itens.push({ tipo: 'bloco', dados: bloco })
  }
  for (const marco of marcos) itens.push({ tipo: 'marco', dados: marco })
  return itens
}

export default function Trilha({
  mes,
  concluidos,
  abertos,
  idAtual,
  blocoAtivoId,
  onAlternarBloco,
  onAbrirTopico,
  onAlternarConcluido,
  onEscolherMes,
}) {
  const raiz = useRef(null)
  const itens = useMemo(() => itensDoMes(mes), [mes])
  const topicosDoMes = useMemo(() => TOPICOS.filter((t) => t.mes === mes.numero), [mes])
  const horas = somaHoras(topicosDoMes)
  const capacidade = capacidadeDoMes(mes)
  const ritmos = ritmosDoMes(mes)
  const anterior = MESES.find((m) => m.numero === mes.numero - 1)
  const proximo = MESES.find((m) => m.numero === mes.numero + 1)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Indicador de leitura: acompanha a rolagem pela trilha (não é progresso de estudo).
      gsap.fromTo(
        '.trilha-leitura',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.trilha', start: 'top 70%', end: 'bottom 70%', scrub: true },
        },
      )

      mm.add(COM_MOVIMENTO, () => {
        const itensEl = gsap.utils.toArray('.js-revelar')
        const alturaTela = window.innerHeight

        // Entrada inicial: o primeiro card entra junto com o cabeçalho.
        if (primeiraEntrada) {
          primeiraEntrada = false
          const visiveis = itensEl.filter((el) => el.getBoundingClientRect().top < alturaTela)
          visiveis.forEach((el) => revelados.add(el.dataset.revelar))
          gsap.from(visiveis, {
            opacity: 0,
            y: 16,
            duration: DURACAO.longa,
            ease: CURVA.entrada,
            stagger: 0.06,
            delay: 0.12,
            clearProps: 'opacity,transform',
          })
        }

        // Próximos blocos: revelados suavemente ao entrar na tela.
        const pendentes = itensEl.filter((el) => {
          if (revelados.has(el.dataset.revelar)) return false
          if (el.getBoundingClientRect().top < alturaTela) {
            revelados.add(el.dataset.revelar)
            return false
          }
          return true
        })
        if (!pendentes.length) return
        gsap.set(pendentes, { opacity: 0, y: 16 })
        ScrollTrigger.batch(pendentes, {
          start: 'top 94%',
          once: true,
          onEnter: (lote) => {
            lote.forEach((el) => revelados.add(el.dataset.revelar))
            gsap.to(lote, {
              opacity: 1,
              y: 0,
              duration: DURACAO.media + 0.06,
              ease: CURVA.entrada,
              stagger: 0.05,
              overwrite: true,
              clearProps: 'opacity,transform',
            })
          },
        })
        return () => gsap.set(pendentes, { clearProps: 'opacity,transform' })
      })
    },
    { scope: raiz, dependencies: [mes.numero], revertOnUpdate: true },
  )

  // A altura da trilha muda quando cards abrem e fecham: recalcula os gatilhos.
  useEffect(() => {
    const el = raiz.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const observador = new ResizeObserver(() => atualizarScroll())
    observador.observe(el)
    return () => observador.disconnect()
  }, [])

  return (
    <section className="mes" ref={raiz} aria-labelledby="mes-titulo">
      <header className="mes-cabecalho">
        <p className="sobretitulo">
          Mês {mes.numero} · {rotuloSemanas(mes.semanas)}
        </p>
        <h2 id="mes-titulo" className="mes-titulo">
          {mes.titulo}
        </h2>
        <p className="mes-detalhes">
          {intervaloSemanas(mes.semanas)} · essencial {formatarHoras(horas)} de {formatarHoras(capacidade)} planejadas
        </p>
        <details className="mes-ritmo">
          <summary>Como as horas foram distribuídas</summary>
          {ritmos.map((r) => (
            <p key={r.id}>
              <strong>{r.rotulo}:</strong> {r.descricao}
            </p>
          ))}
          <p>A diferença entre o essencial e o planejado é margem para revisão, aprofundamentos opcionais, projeto e imprevistos.</p>
        </details>
      </header>

      <div className="trilha">
        <div className="trilha-linha" aria-hidden="true">
          <span className="trilha-leitura" />
        </div>
        <ol className="trilha-lista">
          {itens.map((item) =>
            item.tipo === 'bloco' ? (
              <li key={item.dados.id} className="trilha-item js-revelar" data-revelar={item.dados.id}>
                <CardBloco
                  bloco={item.dados}
                  aberto={abertos.has(item.dados.id)}
                  ativo={item.dados.id === blocoAtivoId}
                  idAtual={idAtual}
                  concluidos={concluidos}
                  onAlternar={onAlternarBloco}
                  onAbrirTopico={onAbrirTopico}
                  onAlternarConcluido={onAlternarConcluido}
                />
              </li>
            ) : (
              <li key={item.dados.id} className="trilha-item trilha-item--marco js-revelar" data-revelar={item.dados.id}>
                <CardMarco marco={item.dados} concluido={Boolean(concluidos[item.dados.id])} onAlternar={onAlternarConcluido} />
              </li>
            ),
          )}
        </ol>
      </div>

      <nav className="mes-navegacao" aria-label="Outros meses">
        {anterior ? (
          <button type="button" className="botao-secundario" onClick={() => onEscolherMes(anterior.numero)}>
            <Icone nome="setaEsquerda" tamanho={18} />
            Mês {anterior.numero}
          </button>
        ) : (
          <span />
        )}
        {proximo && (
          <button type="button" className="botao-secundario" onClick={() => onEscolherMes(proximo.numero)}>
            Mês {proximo.numero}: {proximo.titulo}
            <Icone nome="setaDireita" tamanho={18} />
          </button>
        )}
      </nav>
    </section>
  )
}
