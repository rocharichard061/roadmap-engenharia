import { useRef } from 'react'
import Icone from './Icone.jsx'
import BarraProgresso from './BarraProgresso.jsx'
import { obterBloco, MARCOS } from '../lib/trilha.js'
import { DIA_DE_INICIO, formatarCurto, formatarNumerico, inicioDaSemana, fimDaSemana, rotuloSemanas } from '../lib/datas.js'
import { TOTAL_SEMANAS } from '../data/calendario.js'
import { gsap, useGSAP, DURACAO, CURVA, COM_MOVIMENTO } from '../lib/movimento.js'

let entradaFeita = false

function textoCalendario(hoje, semana) {
  if (semana === 0) {
    const faltam = DIA_DE_INICIO - hoje
    const quando = faltam === 1 ? 'amanhã' : `em ${faltam} dias`
    return `Começa ${quando}, ${formatarNumerico(DIA_DE_INICIO)}`
  }
  if (semana > TOTAL_SEMANAS) return `Calendário encerrado em ${formatarNumerico(fimDaSemana(TOTAL_SEMANAS))}`
  return `Semana ${semana} de ${TOTAL_SEMANAS} · ${formatarCurto(inicioDaSemana(semana))} – ${formatarCurto(fimDaSemana(semana))}`
}

export default function Cabecalho({
  hoje,
  semana,
  periodo,
  progressoPeriodo,
  progressoTotal,
  proxima,
  opcionalPendente,
  marcosConcluidos,
  primeiraVez,
  onContinuar,
}) {
  const raiz = useRef(null)

  useGSAP(
    () => {
      if (entradaFeita) return
      entradaFeita = true
      const mm = gsap.matchMedia()
      mm.add(COM_MOVIMENTO, () => {
        gsap.from('.js-entrada', {
          opacity: 0,
          y: 12,
          duration: DURACAO.longa,
          ease: CURVA.entrada,
          stagger: 0.06,
          clearProps: 'opacity,transform',
        })
      })
    },
    { scope: raiz },
  )

  const blocoProximo = proxima && obterBloco(proxima.blocoId)
  const marcosFeitos = MARCOS.filter((m) => marcosConcluidos[m.id]).length

  return (
    <header className="cabecalho" ref={raiz}>
      <div className="cabecalho-topo js-entrada">
        <p className="sobretitulo">Engenharia de Software</p>
        <h1 className="titulo-app">Minha trilha</h1>
      </div>

      <section className="contexto js-entrada" aria-labelledby="periodo-titulo">
        <p className="contexto-periodo" id="periodo-titulo">
          <strong>{periodo.titulo}</strong>
          <span aria-hidden="true"> · </span>
          <span>{rotuloSemanas(periodo.semanas)}</span>
        </p>
        <p className="contexto-data">{textoCalendario(hoje, semana)}</p>

        <div className="contexto-progresso">
          <p className="contexto-numeros">
            <span className="numero">{progressoPeriodo.feitos}</span> de {progressoPeriodo.total} atividades essenciais deste período
          </p>
          <BarraProgresso
            feitos={progressoPeriodo.feitos}
            total={progressoPeriodo.total}
            rotulo={`Progresso do período ${periodo.titulo}`}
          />
          <p className="contexto-total">
            Trilha inteira: {progressoTotal.feitos} de {progressoTotal.total} essenciais · {marcosFeitos} de {MARCOS.length} marcos
          </p>
        </div>

        {proxima ? (
          <button type="button" className="continuar" onClick={onContinuar}>
            <span className="continuar-icone" aria-hidden="true">
              <Icone nome="play" tamanho={18} />
            </span>
            <span className="continuar-texto">
              <span className="continuar-rotulo">{primeiraVez ? 'Começar estudo' : 'Continuar estudo'}</span>
              <span className="continuar-destino">
                {blocoProximo.titulo} · {proxima.titulo}
              </span>
            </span>
            <Icone nome="setaDireita" tamanho={20} className="continuar-seta" />
          </button>
        ) : (
          <div className="final" role="status">
            <p className="final-titulo">
              <Icone nome="check" tamanho={20} /> Trilha essencial concluída
            </p>
            <p className="final-texto">
              Você marcou as {progressoTotal.total} atividades essenciais
              {progressoTotal.opcionaisTotal > 0 &&
                ` e ${progressoTotal.opcionaisFeitos} de ${progressoTotal.opcionaisTotal} aprofundamentos opcionais`}
              . {marcosFeitos < MARCOS.length
                ? `Faltam ${MARCOS.length - marcosFeitos} marcos para fechar as entregas.`
                : 'Todos os marcos foram registrados.'}
            </p>
            {opcionalPendente && (
              <button type="button" className="botao-secundario" onClick={onContinuar}>
                Revisar opcional: {opcionalPendente.titulo}
              </button>
            )}
          </div>
        )}
      </section>
    </header>
  )
}
