import Icone from './Icone.jsx'
import { formatarCurto, fimDaSemana } from '../lib/datas.js'

/** Marco: entrega mensurável que depende de você. Marcado manualmente, como as atividades. */
export default function CardMarco({ marco, concluido, onAlternar }) {
  return (
    <article className="marco-card" data-concluido={concluido || undefined} aria-labelledby={`${marco.id}-titulo`}>
      <span className="trilha-no trilha-no--marco" aria-hidden="true">
        <Icone nome="marco" tamanho={14} />
      </span>
      <p className="sobretitulo">
        Semana {marco.semana} · até {formatarCurto(fimDaSemana(marco.semana))}
      </p>
      <h3 id={`${marco.id}-titulo`} className="marco-titulo">
        {marco.titulo}
      </h3>
      <p className="marco-descricao">{marco.descricao}</p>
      <p className="marco-criterio">
        <strong>Como verificar:</strong> {marco.criterio}
      </p>
      <button type="button" className="botao-marco" aria-pressed={concluido} onClick={() => onAlternar(marco.id)}>
        <span className="botao-marco-caixa" aria-hidden="true">
          {concluido && <Icone nome="check" tamanho={16} />}
        </span>
        {concluido ? 'Marco registrado' : 'Registrar marco'}
      </button>
    </article>
  )
}
