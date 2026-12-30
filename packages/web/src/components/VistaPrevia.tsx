import { Eye, X } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'
import { infoTema } from '../lib/temporada'
import { cn } from './ui/cn'
import { FOCO } from './ui/estilos'

/** Aviso flotante mientras se prueba un tema desde Admin → Diseños, con la salida siempre a mano. */
export default function VistaPrevia() {
  const { vista, setVista } = useTheme()
  if (!vista) return null
  return (
    <div role="status"
      className="fixed top-0.5 sm:top-2 left-1/2 -translate-x-1/2 z-[70] flex items-center gap-2 rounded-full bg-surface border border-ov/[0.12] shadow-elevated pl-3 pr-0.5 sm:pl-3.5 sm:pr-1 sm:py-1 text-2xs sm:text-xs font-semibold text-text-primary whitespace-nowrap">
      <Eye size={14} className="text-primary-light" aria-hidden="true" />
      {/* En móvil, corto: no debe tapar el título de la página */}
      <span className="sm:hidden">Vista previa</span>
      <span className="hidden sm:inline">{infoTema(vista).nombre} <span className="font-medium text-text-muted">· solo lo ves tú</span></span>
      <button type="button" onClick={() => setVista(null)} aria-label="Salir de la vista previa"
        className={cn('w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full text-text-muted transition-colors hover:bg-ov/[0.08] hover:text-text-primary', FOCO)}>
        <X size={14} aria-hidden="true" />
      </button>
    </div>
  )
}
