import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { useProgresso } from './state/useProgresso.js'
import {
  MESES,
  blocosDoPeriodo,
  mesDoBloco,
  obterBloco,
  obterTopico,
  periodoDaSemana,
  progressoDe,
  proximaAtividade,
  proximoOpcionalPendente,
  TOPICOS,
  MARCOS,
} from './lib/trilha.js'
import { diaDeHoje, semanaDoDia } from './lib/datas.js'
import { atualizarScroll } from './lib/movimento.js'
import Cabecalho from './components/Cabecalho.jsx'
import SeletorMes from './components/SeletorMes.jsx'
import Indice from './components/Indice.jsx'
import Trilha from './components/Trilha.jsx'
import TelaTopico from './components/TelaTopico.jsx'
import Aviso from './components/Aviso.jsx'

const CHAVE_SCROLL = 'minha-trilha:scroll'

function lerRota() {
  const m = window.location.hash.match(/^#\/topico\/([\w.-]+)$/)
  if (m && obterTopico(m[1])) return { tela: 'topico', id: m[1] }
  return { tela: 'trilha' }
}

function blocoInicial(estado, rota) {
  if (rota.tela === 'topico') return obterTopico(rota.id).blocoId
  if (estado.primeiraVisita) return 'java-core'
  const ultimo = estado.ultimo && obterTopico(estado.ultimo)
  if (ultimo) return ultimo.blocoId
  return proximaAtividade(estado)?.blocoId ?? 'java-core'
}

export default function App() {
  const { estado, definirConcluido, registrarVisita } = useProgresso()
  const [rota, setRota] = useState(lerRota)

  const [{ mes, abertos }, setNavegacao] = useState(() => {
    const blocoId = blocoInicial(estado, rota)
    return { mes: mesDoBloco(blocoId).numero, abertos: new Set([blocoId]) }
  })
  const [aviso, setAviso] = useState(null)
  const [pedidoRolagem, setPedidoRolagem] = useState(0)
  const alvoBloco = useRef(null)

  const scrollDaTrilha = useRef(Number(sessionStorage.getItem(CHAVE_SCROLL)) || 0)
  const topicoDeOrigem = useRef(null)
  const veioDaTrilha = useRef(false)
  const primeiraEntrada = useRef(true)

  // Calendário: calculado a partir da data local, sem deslocamento de fuso.
  const hoje = diaDeHoje()
  const semana = semanaDoDia(hoje)
  const periodo = periodoDaSemana(semana)

  const proxima = proximaAtividade(estado)
  const progressoPeriodo = useMemo(() => {
    const ids = new Set(blocosDoPeriodo(periodo).map((b) => b.id))
    return progressoDe(
      TOPICOS.filter((t) => ids.has(t.blocoId)),
      estado.concluidos,
    )
  }, [periodo, estado.concluidos])
  const progressoTotal = useMemo(() => progressoDe(TOPICOS, estado.concluidos), [estado.concluidos])

  // ── Rotas (hash) ──────────────────────────────────────────────
  // Ao abrir um tópico (também por link direto), registra a visita e mantém o card dele aberto.
  const aplicarRota = useCallback(
    (nova) => {
      setRota(nova)
      if (nova.tela !== 'topico') return
      const topico = obterTopico(nova.id)
      registrarVisita(topico.id)
      setNavegacao((atual) =>
        atual.abertos.has(topico.blocoId) && atual.mes === topico.mes
          ? atual
          : { mes: topico.mes, abertos: new Set(atual.abertos).add(topico.blocoId) },
      )
    },
    [registrarVisita],
  )

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    const inicial = lerRota()
    if (inicial.tela === 'topico') registrarVisita(inicial.id)
    const aoMudar = () => aplicarRota(lerRota())
    window.addEventListener('hashchange', aoMudar)
    return () => window.removeEventListener('hashchange', aoMudar)
  }, [aplicarRota, registrarVisita])

  // Depois de cada navegação: topo na tela de estudo; na trilha, rola até o card pedido
  // pelo índice ou restaura a rolagem e o foco no tópico de onde você saiu.
  useLayoutEffect(() => {
    if (rota.tela === 'topico') {
      window.scrollTo(0, 0)
      return
    }
    veioDaTrilha.current = false

    const alvo = alvoBloco.current
    if (alvo) {
      alvoBloco.current = null
      topicoDeOrigem.current = null
      const card = document.getElementById(`bloco-${alvo}`)
      if (card) {
        card.scrollIntoView({ block: 'start' })
        card.querySelector('.card-cabecalho')?.focus({ preventScroll: true })
      }
      atualizarScroll()
      return
    }

    if (primeiraEntrada.current) {
      primeiraEntrada.current = false
      if (!topicoDeOrigem.current) return
    }
    const origem = topicoDeOrigem.current
    window.scrollTo(0, scrollDaTrilha.current)
    if (origem) {
      const link = document.querySelector(`[data-topico="${origem}"]`)
      if (link) {
        link.focus({ preventScroll: true })
        const r = link.getBoundingClientRect()
        if (r.top < 64 || r.bottom > window.innerHeight) link.scrollIntoView({ block: 'center' })
      }
      topicoDeOrigem.current = null
    }
    atualizarScroll()
  }, [rota, mes, pedidoRolagem])

  const abrirTopico = useCallback(
    (id) => {
      if (rota.tela === 'trilha') {
        scrollDaTrilha.current = window.scrollY
        sessionStorage.setItem(CHAVE_SCROLL, String(window.scrollY))
        topicoDeOrigem.current = id
        veioDaTrilha.current = true
        window.location.hash = `#/topico/${id}`
      } else {
        // Entre tópicos, substitui a entrada do histórico: "Voltar" sempre leva à trilha.
        topicoDeOrigem.current = id
        history.replaceState(history.state, '', `#/topico/${id}`)
        aplicarRota(lerRota())
      }
    },
    [rota.tela, aplicarRota],
  )

  const voltarParaTrilha = useCallback(() => {
    if (veioDaTrilha.current) {
      veioDaTrilha.current = false
      history.back()
    } else {
      // Chegou por link direto: volta para a trilha mostrando o card do tópico.
      if (rota.tela === 'topico') {
        alvoBloco.current = obterTopico(rota.id).blocoId
        setPedidoRolagem((n) => n + 1)
      }
      window.location.hash = '#/'
    }
  }, [rota])

  const alternarBloco = useCallback((blocoId) => {
    setNavegacao((atual) => {
      const abertos = new Set(atual.abertos)
      if (abertos.has(blocoId)) abertos.delete(blocoId)
      else abertos.add(blocoId)
      return { ...atual, abertos }
    })
  }, [])

  const escolherMes = useCallback(
    (numero) => {
      setNavegacao((atual) => ({ ...atual, mes: numero }))
      if (rota.tela !== 'trilha') {
        veioDaTrilha.current = false
        window.location.hash = '#/'
      }
      window.scrollTo(0, 0)
      scrollDaTrilha.current = 0
    },
    [rota.tela],
  )

  const irParaBloco = useCallback(
    (blocoId) => {
      const bloco = obterBloco(blocoId)
      setNavegacao((atual) => ({
        mes: mesDoBloco(bloco.id).numero,
        abertos: new Set(atual.abertos).add(bloco.id),
      }))
      topicoDeOrigem.current = null
      alvoBloco.current = bloco.id
      setPedidoRolagem((n) => n + 1)
      if (rota.tela !== 'trilha') {
        veioDaTrilha.current = false
        window.location.hash = '#/'
      }
    },
    [rota.tela],
  )

  const alternarConcluido = useCallback(
    (id) => {
      const topico = obterTopico(id) ?? MARCOS.find((m) => m.id === id)
      const novo = !estado.concluidos[id]
      definirConcluido(id, novo)
      setAviso({
        id: Date.now(),
        texto: novo ? `Concluída: ${topico.titulo}` : `Marcada como pendente: ${topico.titulo}`,
        desfazer: () => definirConcluido(id, !novo),
      })
    },
    [estado.concluidos, definirConcluido],
  )

  const fecharAviso = useCallback(() => setAviso(null), [])

  const continuar = useCallback(() => {
    const alvo = proxima ?? proximoOpcionalPendente(estado.concluidos)
    if (alvo) abrirTopico(alvo.id)
  }, [proxima, estado.concluidos, abrirTopico])

  const mesAtual = MESES.find((m) => m.numero === mes)
  const blocoAtivoId = proxima?.blocoId ?? null

  return (
    <div className="app">
      <a className="pular" href="#conteudo" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus() }}>
        Pular para o conteúdo
      </a>

      <aside className="lateral" aria-label="Navegação da trilha">
        <div className="lateral-marca">
          <span className="lateral-sigla" aria-hidden="true">MT</span>
          <span>
            <span className="lateral-nome">Minha trilha</span>
            <span className="lateral-sub">Java back-end · 26 semanas</span>
          </span>
        </div>
        <Indice
          mesAtual={mes}
          concluidos={estado.concluidos}
          blocoAtivoId={rota.tela === 'topico' ? obterTopico(rota.id).blocoId : blocoAtivoId}
          onEscolherMes={escolherMes}
          onEscolherBloco={irParaBloco}
        />
      </aside>

      <main id="conteudo" className="principal" tabIndex={-1}>
        {rota.tela === 'topico' ? (
          <TelaTopico
            key={rota.id}
            topico={obterTopico(rota.id)}
            concluidos={estado.concluidos}
            onAlternarConcluido={alternarConcluido}
            onVoltar={voltarParaTrilha}
            onAbrirTopico={abrirTopico}
          />
        ) : (
          <>
            <Cabecalho
              hoje={hoje}
              semana={semana}
              periodo={periodo}
              progressoPeriodo={progressoPeriodo}
              progressoTotal={progressoTotal}
              proxima={proxima}
              opcionalPendente={proxima ? null : proximoOpcionalPendente(estado.concluidos)}
              marcosConcluidos={estado.concluidos}
              primeiraVez={estado.primeiraVisita && !estado.ultimo}
              onContinuar={continuar}
            />
            <SeletorMes
              mes={mesAtual}
              concluidos={estado.concluidos}
              blocoAtivoId={blocoAtivoId}
              onEscolherMes={escolherMes}
              onEscolherBloco={irParaBloco}
            />
            <Trilha
              mes={mesAtual}
              concluidos={estado.concluidos}
              abertos={abertos}
              idAtual={proxima?.id ?? null}
              blocoAtivoId={blocoAtivoId}
              onAlternarBloco={alternarBloco}
              onAbrirTopico={abrirTopico}
              onAlternarConcluido={alternarConcluido}
              onEscolherMes={escolherMes}
            />
          </>
        )}
      </main>

      <Aviso aviso={aviso} onFechar={fecharAviso} />
    </div>
  )
}
