import pinheiro from '../assets/decoracao/pinheiro-nevado.webp'
import IconeMes from './IconeMes.jsx'
import IconeTecnologia from './IconeTecnologia.jsx'
import BarraProgresso from './BarraProgresso.jsx'
import { MESES, TOPICOS, obterMes, progresso, topicosDoMes } from '../data/roadmap.js'
import { linkInicio, linkMes, linkSemana, linkProjetos, linkProjeto } from '../lib/rotas.js'
import { PROJETOS, obterProjeto } from '../data/projetos.js'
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

// O pinheiro do cabeçalho alterna entre o tema claro e o Dark Space.
// Mesma aparência e tamanho; a área de toque de 44 × 44 px vem de um ::before que não ocupa layout.
function BotaoTema({ tema, onAlternar }) {
  const escuro = tema === 'escuro'
  const aoClicar = (e) => {
    onAlternar()
    if (!prefereMenosMovimento()) {
      gsap.fromTo(e.currentTarget.firstElementChild, { scale: 0.92 }, { scale: 1, duration: 0.2, ease: 'back.out(2)', overwrite: true })
    }
  }
  return (
    <button
      type="button"
      className="botao-tema"
      aria-pressed={escuro}
      aria-label={escuro ? 'Ativar tema claro' : 'Ativar tema escuro'}
      onClick={aoClicar}
    >
      <img className="pinheiro" src={pinheiro} alt="" width="113" height="156" decoding="async" />
    </button>
  )
}

// ───────────────────────────── Início ─────────────────────────────

export function TelaInicio({ concluidos, disponivel, tema, onAlternarTema }) {
  const geral = progresso(TOPICOS, concluidos)
  return (
    <div className="tela tela-inicio">
      <header className="cabecalho zona-texto">
        <div className="titulo-bloco">
          <h1 className="titulo-app" id="titulo-tela" tabIndex={-1}>
            <span className="titulo-linha">Software Engineer</span>{' '}
            <span className="titulo-linha titulo-linha--ramo">
              Roadmap
              {/* reserva a coluna do pinheiro no grid; o botão fica fora do <h1> para não entrar no nome do título */}
              <span className="pinheiro-espaco" aria-hidden="true" />
            </span>
          </h1>
          <BotaoTema tema={tema} onAlternar={onAlternarTema} />
        </div>
        <p className="subtitulo">Backend, Cloud e IA</p>

        <div className="progresso-geral">
          <p className="progresso-linha">
            <span>
              {geral.feitos} de {geral.total} tópicos concluídos
            </span>
            <span className="progresso-percentual">{geral.percentual}%</span>
          </p>
          <BarraProgresso {...geral} rotulo="Progresso da trilha" />
        </div>
      </header>

      <nav aria-label="Meses e projetos da trilha">
        <ol className="lista-meses">
          {MESES.map((mes) => {
            const p = progresso(topicosDoMes(mes), concluidos)
            const completo = p.feitos === p.total
            return (
              <li key={mes.id}>
                <a className="card card-mes" href={linkMes(mes.numero)} data-mes={mes.numero}>
                  <span className="rotulo-mono">MÊS {mes.numero}</span>
                  <h2 className="card-mes-titulo">{mes.titulo}</h2>
                  <span className="card-mes-rodape">
                    <span className="card-mes-icone">
                      <IconeMes nome={mes.icone} />
                    </span>
                    {p.feitos > 0 && !completo && (
                      <span className="card-mes-contagem">
                        {p.feitos} de {p.total} tópicos
                      </span>
                    )}
                  </span>
                  {completo ? (
                    <span className="selo-concluido">
                      <Check />
                      <span className="sr-only">, Mês concluído</span>
                    </span>
                  ) : (
                    <span className="dobra" aria-hidden="true" />
                  )}
                </a>
              </li>
            )
          })}
          {/* Portfólio: linha própria, largura inteira; não entra no progresso dos 168 tópicos. */}
          <li className="item-projetos">
            <a className="card card-mes card-projetos" href={linkProjetos()} data-projetos>
              <span className="rotulo-mono">PORTFÓLIO</span>
              <h2 className="card-mes-titulo">Projetos</h2>
              <p className="card-subtitulo">{PROJETOS.length} projetos para construir durante o roadmap</p>
              <span className="card-mes-rodape">
                <span className="card-mes-icone">
                  <IconeMes nome="projetos" />
                </span>
              </span>
              <span className="dobra" aria-hidden="true" />
            </a>
          </li>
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
      <header className="cabecalho-secao zona-texto">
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

const Seta = ({ direcao }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path
      d={direcao === 'esquerda' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const descrever = (s) => `Mês ${s.mesNumero}, semana ${s.numero}: ${s.titulo}`

/** Anterior / próxima na ordem real da trilha (atravessa meses). Só navega; não altera progresso. */
function NavegacaoSemanas({ anterior, proxima }) {
  return (
    <nav className="navegacao-semanas" aria-label="Navegar entre semanas">
      {anterior && (
        <a
          className="botao-navegacao"
          href={linkSemana(anterior.mesNumero, anterior.numero)}
          aria-label={`Semana anterior — ${descrever(anterior)}`}
        >
          <Seta direcao="esquerda" />
          Semana anterior
        </a>
      )}
      {proxima ? (
        <a
          className="botao-navegacao botao-navegacao--proxima"
          href={linkSemana(proxima.mesNumero, proxima.numero)}
          aria-label={`Próxima semana — ${descrever(proxima)}`}
        >
          Próxima semana
          <Seta direcao="direita" />
        </a>
      ) : (
        <a className="botao-navegacao botao-navegacao--proxima" href={linkInicio()}>
          Todos os meses
        </a>
      )}
    </nav>
  )
}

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
      <header className="cabecalho-secao zona-texto">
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

      <NavegacaoSemanas anterior={anterior} proxima={proxima} />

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

      <AvisoArmazenamento disponivel={disponivel} />
    </div>
  )
}

// ───────────────────────────── Projetos ─────────────────────────────

/** Lista dos 4 projetos de portfólio (mesmo layout da tela de um mês). */
export function TelaProjetos() {
  return (
    <div className="tela tela-projetos">
      <Voltar href={linkInicio()}>Todos os meses</Voltar>
      <header className="cabecalho-secao zona-texto">
        <p className="rotulo-mono">PORTFÓLIO</p>
        <h1 className="titulo-secao" id="titulo-tela" tabIndex={-1}>
          Projetos
        </h1>
        <p className="progresso-texto">
          {PROJETOS.length} projetos para construir durante o roadmap, cada um praticando um trecho dos meses.
        </p>
      </header>

      <nav aria-label="Projetos de portfólio">
        <ol className="lista-projetos">
          {PROJETOS.map((p) => (
            <li key={p.id}>
              <a className="card card-mes card-projeto" href={linkProjeto(p.id)} data-projeto={p.id}>
                <span className="rotulo-mono">PROJETO {p.numero}</span>
                <h2 className="card-mes-titulo">{p.titulo}</h2>
                <p className="card-subtitulo">{p.mesesTexto}</p>
                <span className="card-mes-rodape">
                  <span className="card-mes-icone">
                    <IconeTecnologia nome={p.icone} tamanho={32} />
                  </span>
                </span>
                <span className="dobra" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  )
}

function ListaPratica({ itens }) {
  return (
    <ul className="pratica-lista">
      {itens.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

/** Página de um projeto, no estilo de um README (mesmo layout da tela de semana). */
export function TelaProjeto({ id }) {
  const projeto = obterProjeto(id)
  const anterior = obterProjeto(projeto.id - 1)
  const proximo = obterProjeto(projeto.id + 1)
  const meses = MESES.filter((m) => {
    const n = Number(m.numero)
    return n >= projeto.meses[0] && n <= projeto.meses[1]
  })

  return (
    <div className="tela tela-projeto">
      <Voltar href={linkProjetos()}>Projetos</Voltar>
      <header className="cabecalho-secao zona-texto">
        <p className="rotulo-mono">Projetos / Projeto {projeto.numero}</p>
        <h1 className="titulo-secao" id="titulo-tela" tabIndex={-1}>
          {projeto.titulo}
        </h1>
        <p className="progresso-texto">
          {projeto.nicho} · <span className="sem-quebra">{projeto.mesesTexto}</span>
        </p>
      </header>

      <div className="pratica superficie">
        <section aria-labelledby="stack-titulo">
          <h2 id="stack-titulo" className="pratica-titulo">
            Stack
          </h2>
          <ul className="stack-lista">
            {projeto.stack.map((t) => (
              <li key={t.nome} className="stack-chip">
                <IconeTecnologia nome={t.icone} tamanho={18} />
                <span>{t.nome}</span>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="dor-titulo">
          <h2 id="dor-titulo" className="pratica-titulo">
            A dor
          </h2>
          <p className="pratica-texto">{projeto.dor}</p>
        </section>
        <section aria-labelledby="solucao-titulo">
          <h2 id="solucao-titulo" className="pratica-titulo">
            A solução
          </h2>
          <p className="pratica-texto">{projeto.solucao}</p>
        </section>
        <section aria-labelledby="funcionalidades-titulo">
          <h2 id="funcionalidades-titulo" className="pratica-titulo">
            Funcionalidades
          </h2>
          <ListaPratica itens={projeto.funcionalidades} />
        </section>
        <section aria-labelledby="desafios-titulo">
          <h2 id="desafios-titulo" className="pratica-titulo">
            Desafios técnicos
          </h2>
          <ListaPratica itens={projeto.desafios} />
        </section>
        <section aria-labelledby="meses-titulo">
          <h2 id="meses-titulo" className="pratica-titulo">
            Meses do roadmap
          </h2>
          <ul className="pratica-lista pratica-lista--meses">
            {meses.map((m) => (
              <li key={m.id}>
                <a href={linkMes(m.numero)}>
                  <span className="rotulo-mono">MÊS {m.numero}</span>
                  <span>{m.titulo}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="entregaveis-titulo">
          <h2 id="entregaveis-titulo" className="pratica-titulo">
            Entregáveis
          </h2>
          <ListaPratica itens={projeto.entregaveis} />
        </section>
      </div>

      <nav className="navegacao-semanas" aria-label="Navegar entre projetos">
        {anterior && (
          <a
            className="botao-navegacao"
            href={linkProjeto(anterior.id)}
            aria-label={`Projeto anterior — Projeto ${anterior.numero}: ${anterior.titulo}`}
          >
            <Seta direcao="esquerda" />
            Projeto anterior
          </a>
        )}
        {proximo && (
          <a
            className="botao-navegacao botao-navegacao--proxima"
            href={linkProjeto(proximo.id)}
            aria-label={`Próximo projeto — Projeto ${proximo.numero}: ${proximo.titulo}`}
          >
            Próximo projeto
            <Seta direcao="direita" />
          </a>
        )}
      </nav>
    </div>
  )
}
