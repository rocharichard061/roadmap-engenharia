import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import './App.css'
import Neve from './components/Neve.jsx'
import BotaoProjetos from './components/BotaoProjetos.jsx'
import { TelaInicio, TelaMes, TelaSemana, TelaProjetos, TelaProjeto } from './components/Telas.jsx'
import { lerRota } from './lib/rotas.js'
import { carregarProgresso, salvarProgresso } from './lib/progresso.js'
import { gsap, DURACAO, prefereMenosMovimento, atualizarScroll } from './lib/movimento.js'
import { aplicarTema, lerTema } from './lib/tema.js'

const CHAVE_ROLAGEM = 'software-engineer-roadmap:rolagem'

function lerRolagens() {
  try {
    return JSON.parse(sessionStorage.getItem(CHAVE_ROLAGEM)) ?? {}
  } catch {
    return {}
  }
}

export default function App() {
  const [rota, setRota] = useState(() => lerRota())
  const [{ concluidos, disponivel }, setProgresso] = useState(carregarProgresso)
  const [tema, setTema] = useState(lerTema)
  // A troca só muda o atributo data-tema (CSS); neve, progresso, rolagem e foco seguem intactos.
  const alternarTema = useCallback(() => {
    const proximo = tema === 'escuro' ? 'claro' : 'escuro'
    aplicarTema(proximo)
    setTema(proximo)
  }, [tema])

  const rotaAtual = useRef(null)
  const rolagens = useRef(lerRolagens())
  const principal = useRef(null)

  // ── Navegação ─────────────────────────────────────────────
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    const aoMudar = () => {
      // Guarda a rolagem da tela que está saindo (o DOM ainda é o antigo aqui).
      const saindo = rotaAtual.current
      if (saindo) {
        rolagens.current[saindo.chave] = window.scrollY
        try {
          sessionStorage.setItem(CHAVE_ROLAGEM, JSON.stringify(rolagens.current))
        } catch {
          // sem sessionStorage: a restauração vale enquanto a página estiver aberta
        }
      }
      setRota(lerRota())
    }
    window.addEventListener('hashchange', aoMudar)
    return () => window.removeEventListener('hashchange', aoMudar)
  }, [])

  // Depois de cada troca de tela: rolagem, foco e entrada curta.
  useLayoutEffect(() => {
    const anterior = rotaAtual.current
    rotaAtual.current = rota
    if (!anterior) {
      // Primeira renderização (inclui link direto e atualização da página).
      const salva = rolagens.current[rota.chave]
      if (salva) window.scrollTo(0, salva)
      return
    }
    if (anterior.chave === rota.chave) return

    const voltando = rota.nivel < anterior.nivel
    const titulo = principal.current.querySelector('#titulo-tela')
    if (voltando) {
      window.scrollTo(0, rolagens.current[rota.chave] ?? 0)
      // Foco no cartão de onde você saiu: o mês (ou Projetos) na lista, a semana no mês,
      // o projeto na lista de projetos.
      const seletor =
        rota.tela === 'inicio'
          ? anterior.tela === 'projetos'
            ? '[data-projetos]'
            : `[data-mes="${anterior.mes}"]`
          : rota.tela === 'projetos'
            ? `[data-projeto="${anterior.projeto}"]`
            : `[data-semana="${anterior.semana}"]`
      const origem = principal.current.querySelector(seletor)
      if (origem) {
        origem.focus({ preventScroll: true })
        const r = origem.getBoundingClientRect()
        if (r.top < 0 || r.bottom > window.innerHeight) origem.scrollIntoView({ block: 'center' })
      } else {
        titulo?.focus({ preventScroll: true })
      }
    } else {
      window.scrollTo(0, 0)
      titulo?.focus({ preventScroll: true })
    }

    if (!prefereMenosMovimento()) {
      gsap.fromTo(
        principal.current.querySelector('.tela'),
        { opacity: 0, y: voltando ? -6 : 6 },
        { opacity: 1, y: 0, duration: DURACAO.tela, ease: 'power1.out', overwrite: true, clearProps: 'opacity,transform' },
      )
    }
    atualizarScroll()
  }, [rota])

  // ── Progresso ─────────────────────────────────────────────
  const alternar = useCallback((topicoId, marcado) => {
    setProgresso((atual) => {
      const novos = new Set(atual.concluidos)
      if (marcado) novos.add(topicoId)
      else novos.delete(topicoId)
      return { ...atual, concluidos: novos }
    })
  }, [])

  const ultimoSalvo = useRef(concluidos)
  const [falhouGravar, setFalhouGravar] = useState(false)
  useEffect(() => {
    if (ultimoSalvo.current === concluidos || !disponivel) return
    ultimoSalvo.current = concluidos
    if (!salvarProgresso(concluidos)) window.queueMicrotask(() => setFalhouGravar(true))
  }, [concluidos, disponivel])
  const armazenamentoOk = disponivel && !falhouGravar

  return (
    <>
      <div className="fundo-inverno" aria-hidden="true" />
      <Neve tema={tema} />
      <a
        className="pular"
        href="#conteudo"
        onClick={(e) => {
          e.preventDefault()
          principal.current?.querySelector('#titulo-tela')?.focus()
        }}
      >
        Pular para o conteúdo
      </a>
      <main id="conteudo" className={`principal principal--${rota.tela}`} ref={principal}>
        {rota.tela === 'inicio' && (
          <TelaInicio concluidos={concluidos} disponivel={armazenamentoOk} tema={tema} onAlternarTema={alternarTema} />
        )}
        {rota.tela === 'mes' && <TelaMes key={rota.chave} mesNumero={rota.mes} concluidos={concluidos} />}
        {rota.tela === 'projetos' && <TelaProjetos />}
        {rota.tela === 'projeto' && <TelaProjeto key={rota.chave} id={rota.projeto} />}
        {rota.tela === 'semana' && (
          <TelaSemana
            key={rota.chave}
            mesNumero={rota.mes}
            semanaNumero={rota.semana}
            concluidos={concluidos}
            disponivel={armazenamentoOk}
            onAlternar={alternar}
          />
        )}
      </main>
      {rota.tela !== 'projetos' && rota.tela !== 'projeto' && <BotaoProjetos />}
    </>
  )
}
