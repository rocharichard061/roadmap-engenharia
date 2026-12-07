import Ramo from './Ramo.jsx'
import Fogueira from './Fogueira.jsx'
import IconeMes from './IconeMes.jsx'
import BarraProgresso from './BarraProgresso.jsx'
import { MESES, TOPICOS, obterMes, progresso, topicosDoMes } from '../data/roadmap.js'
import { linkInicio, linkMes, linkSemana } from '../lib/rotas.js'
import { gsap, DURACAO, prefereMenosMovimento } from '../lib/movimento.js'

function Check({ tamanho = 14 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M3.5 8.5 6.6 11.5 12.5 4.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Voltar({ href, children }) {
  return (
    <a className="voltar" href={href}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {children}
    </a>
  )
}

function AvisoArmazenamento({ disponivel }) {
  if (disponivel) return null
  return (
    <p className="aviso-armazenamento" role="status">
      Este navegador bloqueou o armazenamento local. Suas marcações funcionam, mas valem só até fechar esta aba.
    </p>
  )
}

// ───────────────────────────── Tema ─────────────────────────────

const OPCOES_TEMA = [
  {
    id: 'gelo',
    rotulo: 'Gelo',
    icone: 'M8 1.5v13M2.4 4.8l11.2 6.4M2.4 11.2l11.2-6.4M8 3.6 6.6 2.4M8 3.6l1.4-1.2M8 12.4l-1.4 1.2M8 12.4l1.4 1.2',
  },
  {
    id: 'fogo',
    rotulo: 'Fogo',
    icone: 'M8 14.5c-3 0-4.8-2.2-4.2-4.9.5-2.3 2.6-3.3 2.8-6.6 2.2 1.6 3.1 3.6 2.8 5.3 1-.6 1.6-1.7 1.6-3 2 1.6 3.3 3.6 2.8 6-.5 2.1-2.3 3.2-5.8 3.2z',
  },
]

function SeletorTema({ tema, onTrocar }) {
  return (
    <div className="seletor-tema" role="group" aria-label="Tema visual">
      {OPCOES_TEMA.map((opcao) => (
        <button
          key={opcao.id}
          type="button"
          className="seletor-tema-opcao"
          aria-pressed={tema === opcao.id}
          onClick={() => onTrocar(opcao.id)}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
            <path d={opcao.icone} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {opcao.rotulo}
        </button>
      ))}
    </div>
  )
}

// ───────────────────────────── Início ─────────────────────────────

export function TelaInicio({ concluidos, disponivel, tema, onTrocarTema }) {
  const geral = progresso(TOPICOS, concluidos)
  return (
    <div className="tela tela-inicio">
      <header className="cabecalho">
        <SeletorTema tema={tema} onTrocar={onTrocarTema} />
        <div className="titulo-bloco">
          <h1 className="titulo-app" id="titulo-tela" tabIndex={-1}>
            <span className="titulo-linha">Software Engineer</span> <span className="titulo-linha">Roadmap</span>
          </h1>
          {tema === 'fogo' ? <Fogueira className="ramo" /> : <Ramo className="ramo" />}
        </div>
        <p className="subtitulo">Back-end, Cloud e IA</p>
      </header>

      <section className="progresso-geral superficie" aria-labelledby="progresso-trilha">
        <div className="progresso-linha">
          <h2 id="progresso-trilha" className="progresso-rotulo">
            Progresso da trilha
          </h2>
          <span className="progresso-percentual">{geral.percentual}%</span>
        </div>
        <BarraProgresso {...geral} rotulo="Progresso da trilha" />
        <p className="progresso-detalhe">
          {geral.feitos} de {geral.total} tópicos concluídos
        </p>
      </section>

      <nav aria-label="Meses da trilha">
        <ol className="lista-meses">
          {MESES.map((mes) => {
            const p = progresso(topicosDoMes(mes), concluidos)
            const completo = p.feitos === p.total
            return (
              <li key={mes.id}>
                <a className="card card-mes" href={linkMes(mes.numero)} data-mes={mes.numero}>
                  <span className="rotulo-mono">MÊS {mes.numero}</span>
                  <h2 className="card-mes-titulo">{mes.titulo}</h2>
                  <span className="card-mes-icone">
                    <IconeMes nome={mes.icone} />
                  </span>
                  {completo ? (
                    <span className="selo-concluido">
                      <Check />
                      <span className="sr-only">, mês concluído</span>
                    </span>
                  ) : (
                    <span className="dobra" aria-hidden="true" />
                  )}
                </a>
              </li>
            )
          })}
        </ol>
      </nav>

      <AvisoArmazenamento disponivel={disponivel} />
    </div>
  )
}

// ───────────────────────────── Mês ─────────────────────────────

export function TelaMes({ mesNumero, concluidos }) {
  const mes = obterMes(mesNumero)
  const p = progresso(topicosDoMes(mes), concluidos)
  return (
    <div className="tela tela-mes">
      <Voltar href={linkInicio()}>Todos os meses</Voltar>
      <header className="cabecalho-secao">
        <p className="rotulo-mono">MÊS {mes.numero}</p>
        <h1 className="titulo-secao" id="titulo-tela" tabIndex={-1}>
          {mes.titulo}
        </h1>
        <p className="progresso-texto">
          {p.feitos} de {p.total} tópicos · {p.percentual}%
        </p>
        <BarraProgresso {...p} rotulo={`Progresso do mês ${mes.numero}`} />
      </header>

      <nav aria-label={`Semanas do mês ${mes.numero}`}>
        <ol className="lista-semanas">
          {mes.semanas.map((semana) => {
            const ps = progresso(semana.topicos, concluidos)
            const completa = ps.feitos === ps.total
            return (
              <li key={semana.id}>
                <a className="card card-semana" href={linkSemana(mes.numero, semana.numero)} data-semana={semana.numero}>
                  <span className="rotulo-mono">Semana {semana.numero}</span>
                  <span className="card-semana-titulo">{semana.titulo}</span>
                  <span className="card-semana-contagem" data-completa={completa || undefined}>
                    {completa && <Check tamanho={13} />}
                    {ps.feitos} de {ps.total} tópicos
                    {completa && <span className="sr-only">, semana concluída</span>}
                  </span>
                  <svg className="card-seta" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </li>
            )
          })}
        </ol>
      </nav>
    </div>
  )
}

// ───────────────────────────── Semana ─────────────────────────────

export function TelaSemana({ mesNumero, semanaNumero, concluidos, disponivel, onAlternar }) {
  const mes = obterMes(mesNumero)
  const indice = mes.semanas.findIndex((s) => s.numero === semanaNumero)
  const semana = mes.semanas[indice]
  const p = progresso(semana.topicos, concluidos)

  // Vizinhas na trilha inteira (atravessa meses).
  const todas = MESES.flatMap((m) => m.semanas)
  const posicao = todas.findIndex((s) => s.id === semana.id)
  const anterior = todas[posicao - 1]
  const proxima = todas[posicao + 1]

  const aoMarcar = (topicoId, marcado, input) => {
    onAlternar(topicoId, marcado)
    if (marcado && !prefereMenosMovimento()) {
      gsap.fromTo(input, { scale: 0.82 }, { scale: 1, duration: DURACAO.marcacao, ease: 'back.out(2.2)', overwrite: true })
    }
  }

  return (
    <div className="tela tela-semana">
      <Voltar href={linkMes(mes.numero)}>Mês {mes.numero}</Voltar>
      <header className="cabecalho-secao">
        <p className="rotulo-mono">
          Mês {mes.numero} / Semana {semana.numero}
        </p>
        <h1 className="titulo-secao" id="titulo-tela" tabIndex={-1}>
          {semana.titulo}
        </h1>
        <p className="progresso-texto" aria-live="polite">
          {p.feitos} de {p.total} tópicos concluídos · {p.percentual}%
        </p>
        <BarraProgresso {...p} rotulo={`Progresso da semana ${semana.numero} do mês ${mes.numero}`} />
      </header>

      <section aria-labelledby="topicos-titulo">
        <h2 id="topicos-titulo" className="sr-only">
          Tópicos da semana
        </h2>
        <ul className="lista-topicos superficie">
          {semana.topicos.map((topico) => {
            const marcado = concluidos.has(topico.id)
            return (
              <li key={topico.id}>
                <label className="topico" data-concluido={marcado || undefined}>
                  <input
                    type="checkbox"
                    className="topico-caixa"
                    checked={marcado}
                    onChange={(e) => aoMarcar(topico.id, e.target.checked, e.currentTarget)}
                  />
                  <span className="topico-texto">{topico.texto}</span>
                </label>
              </li>
            )
          })}
        </ul>
      </section>

      <div className="pratica superficie">
        <section aria-labelledby="desafio-titulo">
          <h2 id="desafio-titulo" className="pratica-titulo">
            Desafio da semana
          </h2>
          <p className="pratica-texto">{semana.desafio}</p>
        </section>
        <section aria-labelledby="criterio-titulo">
          <h2 id="criterio-titulo" className="pratica-titulo">
            Critério de aceite
          </h2>
          <p className="pratica-texto">{semana.criterio}</p>
        </section>
      </div>

      <nav className="vizinhas" aria-label="Outras semanas">
        {anterior ? (
          <a href={linkSemana(anterior.mesNumero, anterior.numero)}>
            <span className="rotulo-mono">
              ← Mês {anterior.mesNumero} / Semana {anterior.numero}
            </span>
            <span className="vizinha-titulo">{anterior.titulo}</span>
          </a>
        ) : (
          <span />
        )}
        {proxima && (
          <a className="vizinha-proxima" href={linkSemana(proxima.mesNumero, proxima.numero)}>
            <span className="rotulo-mono">
              Mês {proxima.mesNumero} / Semana {proxima.numero} →
            </span>
            <span className="vizinha-titulo">{proxima.titulo}</span>
          </a>
        )}
      </nav>

      <AvisoArmazenamento disponivel={disponivel} />
    </div>
  )
}
