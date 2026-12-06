import { useEffect, useRef } from 'react'
import Icone from './Icone.jsx'
import Indice from './Indice.jsx'
import { MESES } from '../lib/trilha.js'
import { intervaloSemanas } from '../lib/datas.js'

/** Seletor compacto (celular e tablet): mês atual, anterior/próximo e índice em folha. */
export default function SeletorMes({ mes, concluidos, blocoAtivoId, onEscolherMes, onEscolherBloco }) {
  const dialogo = useRef(null)
  const gatilho = useRef(null)

  const abrir = () => dialogo.current?.showModal()
  const fechar = () => dialogo.current?.close()

  useEffect(() => {
    const el = dialogo.current
    if (!el) return
    // Toque fora da folha fecha o índice.
    const aoClicar = (e) => {
      if (e.target === el) el.close()
    }
    el.addEventListener('click', aoClicar)
    return () => el.removeEventListener('click', aoClicar)
  }, [])

  const anterior = MESES.find((m) => m.numero === mes.numero - 1)
  const proximo = MESES.find((m) => m.numero === mes.numero + 1)

  return (
    <div className="seletor" role="region" aria-label="Seletor de mês">
      <button
        type="button"
        className="seletor-seta"
        onClick={() => onEscolherMes(anterior.numero)}
        disabled={!anterior}
        aria-label={anterior ? `Mês anterior: mês ${anterior.numero}` : 'Não há mês anterior'}
      >
        <Icone nome="chevronEsquerda" tamanho={20} />
      </button>

      <button type="button" className="seletor-atual" onClick={abrir} ref={gatilho} aria-haspopup="dialog">
        <span className="seletor-texto">
          <span className="seletor-mes">Mês {mes.numero} de {MESES.length}</span>
          <span className="seletor-datas">{intervaloSemanas(mes.semanas)}</span>
        </span>
        <span className="seletor-indice">
          <Icone nome="indice" tamanho={18} />
          Índice
        </span>
      </button>

      <button
        type="button"
        className="seletor-seta"
        onClick={() => onEscolherMes(proximo.numero)}
        disabled={!proximo}
        aria-label={proximo ? `Próximo mês: mês ${proximo.numero}` : 'Não há próximo mês'}
      >
        <Icone nome="chevronDireita" tamanho={20} />
      </button>

      <dialog ref={dialogo} className="folha" aria-labelledby="folha-titulo">
        <div className="folha-conteudo">
          <div className="folha-topo">
            <h2 id="folha-titulo">Índice da trilha</h2>
            <button type="button" className="botao-icone" onClick={fechar} aria-label="Fechar índice">
              <Icone nome="fechar" tamanho={20} />
            </button>
          </div>
          <Indice
            mesAtual={mes.numero}
            concluidos={concluidos}
            blocoAtivoId={blocoAtivoId}
            onEscolherMes={(n) => {
              fechar()
              onEscolherMes(n)
            }}
            onEscolherBloco={(id) => {
              fechar()
              onEscolherBloco(id)
            }}
          />
        </div>
      </dialog>
    </div>
  )
}
