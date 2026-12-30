import { Particulas } from './Temporada'
import './Pattern.css'

/** Fondo de la app; en temporada añade nieve, confeti, caramelos… dibujados en canvas. */
export default function Pattern() {
  return (
    <div className="pattern-container" aria-hidden="true">
      <Particulas />
    </div>
  )
}
