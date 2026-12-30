import type { ComponentType } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import type { Tema } from '../lib/temporada'
import * as Carnaval from './Carnaval'
import * as Navidad from './Navidad'
import { Nieve } from './Nieve'
import * as Reyes from './Reyes'
import * as SanValentin from './SanValentin'

/*
 * Decoración de temporada. Las pantallas usan solo estas piezas y cada una pinta la versión
 * del tema activo (nada en el clásico). Para añadir otra temporada: su archivo de adornos,
 * sus colores en index.css, su pantalla de carga y sus fechas en shared/lib/temporada.ts.
 */
interface Piezas {
  Adorno: ComponentType<{ size?: number; className?: string }>
  Gorro: ComponentType<{ className?: string }>
  Guirnalda: ComponentType<{ bombillas?: number }>
  Paisaje: ComponentType<{ className?: string }>
  CapaTarjeta: ComponentType
  Particulas: ComponentType<{ densidad?: number }>
}

const PIEZAS: Record<Exclude<Tema, 'clasico'>, Piezas> = {
  navidad: {
    Adorno: Navidad.Copo, Gorro: Navidad.GorroNavidad, Guirnalda: Navidad.Guirnalda,
    Paisaje: Navidad.PaisajeNevado, CapaTarjeta: Navidad.CapaNieve, Particulas: Nieve,
  },
  reyes: {
    Adorno: Reyes.Corona, Gorro: Reyes.CoronaReal, Guirnalda: Reyes.GuirnaldaReyes,
    Paisaje: Reyes.PaisajeOriente, CapaTarjeta: Reyes.Armino, Particulas: Reyes.Caramelos,
  },
  sanvalentin: {
    Adorno: SanValentin.Corazon, Gorro: SanValentin.Diadema, Guirnalda: SanValentin.GuirnaldaCorazones,
    Paisaje: SanValentin.PaisajeNublo, CapaTarjeta: SanValentin.Puntilla, Particulas: SanValentin.Corazones,
  },
  carnaval: {
    Adorno: Carnaval.Antifaz, Gorro: Carnaval.Tocado, Guirnalda: Carnaval.GuirnaldaCarnaval,
    Paisaje: Carnaval.PaisajeCarnaval, CapaTarjeta: Carnaval.Serpentinas, Particulas: Carnaval.Confeti,
  },
}

function usePiezas(): Piezas | null {
  const { tema } = useTheme()
  return tema === 'clasico' ? null : PIEZAS[tema]
}

/** Icono pequeño junto a los títulos: copo, corona, corazón o antifaz. */
export function Adorno(props: { size?: number; className?: string }) {
  const P = usePiezas()
  return P && <P.Adorno {...props} />
}

/** Remate sobre un avatar o logo (`relative`): gorro, corona, diadema o tocado de plumas. */
export function Gorro(props: { className?: string }) {
  const P = usePiezas()
  return P && <P.Gorro {...props} />
}

/** Borde superior de un contenedor `relative`. */
export function Guirnalda(props: { bombillas?: number }) {
  const P = usePiezas()
  return P && <P.Guirnalda {...props} />
}

/** Paisaje para el pie de un contenedor `relative`. */
export function Paisaje(props: { className?: string }) {
  const P = usePiezas()
  return P && <P.Paisaje {...props} />
}

/** Remate del borde superior de una tarjeta `relative`: nieve, armiño, puntilla o serpentinas. */
export function CapaTarjeta() {
  const P = usePiezas()
  return P && <P.CapaTarjeta />
}

/** Nevada, caramelos, corazones o confeti a todo el contenedor `relative`. */
export function Particulas(props: { densidad?: number }) {
  const P = usePiezas()
  return P && <P.Particulas {...props} />
}
