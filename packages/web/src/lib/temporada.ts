import { actoCarnaval, carnavalDe, cuentaAtrasCarnaval, esCarnaval, esTemporadaCarnaval } from '@topcode/shared'

export type Tema = 'clasico' | 'navidad' | 'carnaval'
export type Modo = 'claro' | 'oscuro'

export const TEMAS: readonly Tema[] = ['clasico', 'navidad', 'carnaval']

const MODO_KEY = 'topcode:modo'
const VISTA_KEY = 'topcode:vista-tema'

/** Modo guardado por el usuario; si no eligió nunca, claro. */
export function modoGuardado(): Modo {
  try {
    return localStorage.getItem(MODO_KEY) === 'oscuro' ? 'oscuro' : 'claro'
  } catch {
    return 'claro'
  }
}

export function guardarModo(modo: Modo) {
  try {
    localStorage.setItem(MODO_KEY, modo)
  } catch {
    // sin almacenamiento: el cambio dura hasta recargar
  }
}

/**
 * Vista previa de un tema (Admin → Diseños): solo afecta a esta pestaña del navegador
 * y se pierde al cerrarla. El resto de la clase sigue con el tema de temporada.
 */
export function vistaGuardada(): Tema | null {
  try {
    const v = sessionStorage.getItem(VISTA_KEY)
    return TEMAS.find(t => t === v) ?? null
  } catch {
    return null
  }
}

export function guardarVista(tema: Tema | null) {
  try {
    if (tema) sessionStorage.setItem(VISTA_KEY, tema)
    else sessionStorage.removeItem(VISTA_KEY)
  } catch {
    // sin almacenamiento: la vista previa dura hasta recargar
  }
}

/** Tema que hay que pintar: el de la vista previa si la hay; si no, el de temporada. */
export function temaActivo(): Tema {
  return vistaGuardada() ?? temaDeTemporada()
}

/**
 * Tema de temporada. Navidad va del 1 de noviembre al 7 de enero (Reyes) y Carnaval
 * del 8 de enero al último día de fiesta; el resto del año, el tema clásico.
 */
export function temaDeTemporada(fecha = new Date()): Tema {
  const mes = fecha.getMonth() // 0 = enero
  const dia = fecha.getDate()
  if (mes === 11) return 'navidad'
  if (mes === 10) return 'navidad'
  if (mes === 0 && dia <= 7) return 'navidad'
  if (esTemporadaCarnaval(fecha)) return 'carnaval'
  return 'clasico'
}

const THEME_COLOR: Record<Modo, Record<Tema, string>> = {
  oscuro: { clasico: '#0f1117', navidad: '#0b1226', carnaval: '#160b26' },
  claro:  { clasico: '#f5f7f9', navidad: '#f8f4ed', carnaval: '#fbf7fc' },
}

/** Aplica tema y modo en <html> antes del primer render para evitar el parpadeo. */
export function aplicarTema(tema: Tema, modo: Modo = modoGuardado()) {
  const html = document.documentElement
  html.dataset.theme = tema
  html.dataset.mode = modo
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[modo][tema])
}

/** Días que faltan para el 25 de diciembre (0 el propio día; null fuera de temporada). */
export function diasParaNavidad(fecha = new Date()): number | null {
  if (temaDeTemporada(fecha) !== 'navidad') return null
  const hoy = new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate())
  const anio = hoy.getMonth() === 0 ? hoy.getFullYear() - 1 : hoy.getFullYear()
  const navidad = new Date(anio, 11, 25)
  const diff = Math.round((navidad.getTime() - hoy.getTime()) / 86_400_000)
  return Math.max(diff, 0)
}

/** Texto de la cuenta atrás navideña según el día (null fuera de temporada). */
export function cuentaAtrasNavidad(): { texto: string; especial: boolean } | null {
  const dias = diasParaNavidad()
  if (dias === null) return null
  const hoy = new Date()
  const mes = hoy.getMonth()
  const dia = hoy.getDate()
  if (mes === 0 && dia === 6) return { texto: '¡Felices Reyes!', especial: true }
  if (mes === 0 && dia === 7) return { texto: '¡Felices Reyes!', especial: true }
  if (mes === 0 || (mes === 11 && dia >= 26)) return { texto: '¡Feliz año nuevo!', especial: true }
  if (mes === 11 && dia === 25) return { texto: '¡Feliz Navidad!', especial: true }
  if (mes === 11 && dia === 24) return { texto: '¡Hoy es Nochebuena!', especial: true }
  return { texto: dias === 1 ? 'Falta 1 día para Navidad' : `Faltan ${dias} días para Navidad`, especial: false }
}

/** Cuenta atrás del tema (Navidad o el próximo acto de Carnaval); null si no toca. */
export function cuentaAtrasDe(tema: Tema): { texto: string; especial: boolean } | null {
  if (tema === 'navidad') return cuentaAtrasNavidad()
  if (tema === 'carnaval') return cuentaAtrasCarnaval()
  return null
}

/** Saludo de temporada para la cabecera de Inicio (null en el tema clásico). */
export function saludoDe(tema: Tema): string | null {
  if (tema === 'navidad') return 'Felices fiestas'
  if (tema === 'carnaval') return esCarnaval() ? 'Feliz Carnaval' : 'Ya huele a Carnaval'
  return null
}

/** Días señalados en el calendario según el tema: Navidad (24, 25, 31 dic y 6 ene) o los actos de Carnaval. */
export function esDiaSenalado(tema: Tema, anio: number, mes: number, dia: number): boolean {
  if (tema === 'navidad') return (mes === 11 && (dia === 24 || dia === 25 || dia === 31)) || (mes === 0 && dia === 6)
  if (tema === 'carnaval') return actoCarnaval(anio, mes, dia) !== null
  return false
}

/** Nombre y fechas de cada tema, para el panel de diseños. */
export function infoTema(tema: Tema, hoy = new Date()): { nombre: string; fechas: string } {
  if (tema === 'navidad') return { nombre: 'Navidad y Fin de Año', fechas: '1 nov – 7 ene' }
  if (tema === 'clasico') return { nombre: 'Clásico', fechas: 'Resto del año' }
  const esteAnio = carnavalDe(hoy.getFullYear()).fin
  const fin = hoy.getTime() < esteAnio.getTime() + 86_400_000 ? esteAnio : carnavalDe(hoy.getFullYear() + 1).fin
  const texto = fin.toLocaleDateString('es', { day: 'numeric', month: 'short' }).replace('.', '')
  return { nombre: 'Carnaval de Gran Canaria', fechas: `8 ene – ${texto}` }
}
