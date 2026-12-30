import { useTheme } from '../contexts/ThemeContext'
import { CapaNieve, Copo, GorroNavidad, Guirnalda as GuirnaldaNavidad, PaisajeNevado } from './Navidad'
import { Antifaz, Confeti, GuirnaldaCarnaval, PaisajeCarnaval, Serpentinas, Tocado } from './Carnaval'
import { Nieve } from './Nieve'

/*
 * Decoración de temporada. Las pantallas usan solo estas piezas y cada una pinta la
 * versión del tema activo (nada en el clásico). Para añadir otra temporada basta con
 * crear su archivo de adornos (como Navidad.tsx o Carnaval.tsx) y sumarla aquí.
 */

/** Icono pequeño junto a los títulos: copo en Navidad, antifaz en Carnaval. */
export function Adorno(props: { size?: number; className?: string }) {
  const { tema } = useTheme()
  if (tema === 'navidad') return <Copo {...props} />
  if (tema === 'carnaval') return <Antifaz {...props} />
  return null
}

/** Remate sobre un avatar o logo (`relative`): gorro de Papá Noel o tocado de plumas. */
export function Gorro({ className }: { className?: string }) {
  const { tema } = useTheme()
  if (tema === 'navidad') return <GorroNavidad className={className} />
  if (tema === 'carnaval') return <Tocado className={className} />
  return null
}

/** Borde superior de un contenedor `relative`. */
export function Guirnalda({ bombillas }: { bombillas?: number }) {
  const { tema } = useTheme()
  if (tema === 'navidad') return <GuirnaldaNavidad bombillas={bombillas} />
  if (tema === 'carnaval') return <GuirnaldaCarnaval />
  return null
}

/** Paisaje para el pie de un contenedor `relative`. */
export function Paisaje({ className }: { className?: string }) {
  const { tema } = useTheme()
  if (tema === 'navidad') return <PaisajeNevado className={className} />
  if (tema === 'carnaval') return <PaisajeCarnaval className={className} />
  return null
}

/** Remate del borde superior de una tarjeta `relative`: nieve o serpentinas. */
export function CapaTarjeta() {
  const { tema } = useTheme()
  if (tema === 'navidad') return <CapaNieve />
  if (tema === 'carnaval') return <Serpentinas />
  return null
}

/** Nevada o confeti a todo el contenedor `relative`. */
export function Particulas({ densidad }: { densidad?: number }) {
  const { tema } = useTheme()
  if (tema === 'navidad') return <Nieve densidad={densidad} />
  if (tema === 'carnaval') return <Confeti densidad={densidad} />
  return null
}
