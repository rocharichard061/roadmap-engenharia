import Icone from './Icone.jsx'
import { MESES, progressoDe, topicosDoBloco } from '../lib/trilha.js'
import { intervaloSemanas, rotuloSemanas } from '../lib/datas.js'
import { TEMAS } from '../data/temas.js'

/** Índice de meses e blocos. Usado na lateral (desktop) e na folha do seletor (celular). */
export default function Indice({ mesAtual, concluidos, blocoAtivoId, onEscolherMes, onEscolherBloco }) {
  return (
    <nav className="indice" aria-label="Índice dos seis meses">
      <ol className="indice-meses">
        {MESES.map((mes) => {
          const atual = mes.numero === mesAtual
          return (
            <li key={mes.id} className="indice-mes" data-atual={atual || undefined}>
              <button
                type="button"
                className="indice-mes-botao"
                aria-current={atual ? 'true' : undefined}
                onClick={() => onEscolherMes(mes.numero)}
              >
                <span className="indice-mes-numero">Mês {mes.numero}</span>
                <span className="indice-mes-titulo">{mes.titulo}</span>
                <span className="indice-mes-datas">
                  {rotuloSemanas(mes.semanas)} · {intervaloSemanas(mes.semanas)}
                </span>
              </button>
              <ul className="indice-blocos">
                {mes.blocos.map((bloco) => {
                  const p = progressoDe(topicosDoBloco(bloco.id), concluidos)
                  const tema = TEMAS[bloco.tema]
                  return (
                    <li key={bloco.id}>
                      <button
                        type="button"
                        className="indice-bloco"
                        data-ativo={bloco.id === blocoAtivoId || undefined}
                        style={{ '--forte': tema.forte, '--claro': tema.claro }}
                        onClick={() => onEscolherBloco(bloco.id)}
                      >
                        <span className="indice-bloco-icone" aria-hidden="true">
                          <Icone nome={bloco.icone} tamanho={18} />
                        </span>
                        <span className="indice-bloco-titulo">{bloco.titulo}</span>
                        <span className="indice-bloco-progresso">
                          <span className="sr-only">, </span>
                          {p.feitos}/{p.total}
                          <span className="sr-only"> concluídas</span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
