import Ramo from './Ramo.jsx'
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

// Neve pousada sobre a borda de cima do cartão de progresso (só ali, para não repetir enfeite).
function NeveAcumulada() {
  return (
    <svg className="neve-acumulada" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="neve-acumulada-sombra" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.45" stopColor="#ffffff" />
          <stop offset="1" stopColor="#eaf1f8" />
        </linearGradient>
      </defs>
      <path
        className="neve-acumulada-massa"
        d="M0 22C4 22 6 14 14 13 20 12 22 6 32 6 42 6 44 11 52 11 60 11 64 3 76 3 88 3 90 10 100 10 108 10 112 6 120 6 130 6 132 12 142 12 152 12 156 2 170 2 184 2 186 10 196 10 204 10 208 6 216 6 226 6 228 11 238 11 248 11 250 5 262 5 274 5 276 12 286 13 294 14 296 20 300 22V24H0z"
      />
      <path
        className="neve-acumulada-contorno"
        d="M0 22C4 22 6 14 14 13 20 12 22 6 32 6 42 6 44 11 52 11 60 11 64 3 76 3 88 3 90 10 100 10 108 10 112 6 120 6 130 6 132 12 142 12 152 12 156 2 170 2 184 2 186 10 196 10 204 10 208 6 216 6 226 6 228 11 238 11 248 11 250 5 262 5 274 5 276 12 286 13 294 14 296 20 300 22"
      />
    </svg>
  )
}

// ───────────────────────────── Início ─────────────────────────────

export function TelaInicio({ concluidos, disponivel }) {
  const geral = progresso(TOPICOS, concluidos)
  return (
    <div className="tela tela-inicio">
      <header className="cabecalho">
        <div className="titulo-bloco">
          <h1 className="titulo-app" id="titulo-tela" tabIndex={-1}>
            <span className="titulo-linha">Software Engineer</span> <span className="titulo-linha">Roadmap</span>
          </h1>
          <Ramo className="ramo" />
        </div>
        <p className="subtitulo">Backend, Cloud e IA</p>
      </header>

      <section className="progresso-geral superficie" aria-labelledby="progresso-trilha">
        <NeveAcumulada />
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
