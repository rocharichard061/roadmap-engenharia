import { useEffect } from 'react'

/** Confirmação curta com "Desfazer". Não rouba o foco; anunciada por região viva. */
export default function Aviso({ aviso, onFechar }) {
  useEffect(() => {
    if (!aviso) return
    const id = window.setTimeout(onFechar, 5000)
    return () => window.clearTimeout(id)
  }, [aviso, onFechar])

  return (
    <div className="aviso-regiao" role="status" aria-live="polite">
      {aviso && (
        <div className="aviso" key={aviso.id}>
          <span className="aviso-texto">{aviso.texto}</span>
          <button
            type="button"
            className="aviso-desfazer"
            onClick={() => {
              aviso.desfazer()
              onFechar()
            }}
          >
            Desfazer
          </button>
        </div>
      )}
    </div>
  )
}
