import { actoCarnaval, carnavalDe, cuentaAtrasCarnaval, diasHasta, esCarnaval, temaDeTemporada, type Tema } from '@topcode/shared'

export { temaDeTemporada, type Tema }
export type Modo = 'claro' | 'oscuro'

export const TEMAS: readonly Tema[] = ['clasico', 'navidad', 'reyes', 'carnaval', 'sanvalentin']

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

const THEME_COLOR: Record<Modo, Record<Tema, string>> = {
  oscuro: { clasico: '#0f1117', navidad: '#0b1226', carnaval: '#160b26', reyes: '#1c111a', sanvalentin: '#220c16' },
  claro:  { clasico: '#f5f7f9', navidad: '#f8f4ed', carnaval: '#fbf7fc', reyes: '#fef8e8', sanvalentin: '#fff5f6' },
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
  if (mes === 0 || (mes === 11 && dia >= 26)) return { texto: '¡Feliz año nuevo!', especial: true }
  if (mes === 11 && dia === 25) return { texto: '¡Feliz Navidad!', especial: true }
  if (mes === 11 && dia === 24) return { texto: '¡Hoy es Nochebuena!', especial: true }
  return { texto: dias === 1 ? 'Falta 1 día para Navidad' : `Faltan ${dias} días para Navidad`, especial: false }
}

/** «Falta 1 día para…» / «Faltan N días para…» */
const faltan = (dias: number, que: string) => ({ texto: `${dias === 1 ? 'Falta 1 día' : `Faltan ${dias} días`} para ${que}`, especial: false })

function cuentaAtrasReyes(hoy = new Date()) {
  const mes = hoy.getMonth(), dia = hoy.getDate()
  if (mes === 0 && dia === 5) return { texto: '¡Hoy es la Noche de Reyes!', especial: true }
  if (mes === 0 && (dia === 6 || dia === 7)) return { texto: '¡Felices Reyes!', especial: true }
  return faltan(diasHasta(0, 6, hoy), 'Reyes')
}

function cuentaAtrasSanValentin(hoy = new Date()) {
  const dias = diasHasta(1, 14, hoy)
  return dias === 0 ? { texto: '¡Feliz San Valentín!', especial: true } : faltan(dias, 'San Valentín')
}

/** Cuenta atrás del tema (Navidad, Reyes, San Valentín o el próximo acto de Carnaval); null si no toca. */
export function cuentaAtrasDe(tema: Tema): { texto: string; especial: boolean } | null {
  switch (tema) {
    case 'navidad': return cuentaAtrasNavidad()
    case 'reyes': return cuentaAtrasReyes()
    case 'sanvalentin': return cuentaAtrasSanValentin()
    case 'carnaval': return cuentaAtrasCarnaval()
    case 'clasico': return null
  }
}

/** Saludo de temporada para la cabecera de Inicio (null en el tema clásico). */
export function saludoDe(tema: Tema): string | null {
  switch (tema) {
    case 'navidad': return 'Felices fiestas'
    case 'reyes': return 'Felices Reyes'
    case 'sanvalentin': return 'Feliz San Valentín'
    case 'carnaval': return esCarnaval() ? 'Feliz Carnaval' : 'Ya huele a Carnaval'
    case 'clasico': return null
  }
}

/** Días señalados en el calendario según el tema. */
export function esDiaSenalado(tema: Tema, anio: number, mes: number, dia: number): boolean {
  switch (tema) {
    case 'navidad': return (mes === 11 && (dia === 24 || dia === 25 || dia === 31)) || (mes === 0 && dia === 6)
    case 'reyes': return mes === 0 && (dia === 5 || dia === 6)
    case 'sanvalentin': return mes === 1 && dia === 14
    case 'carnaval': return actoCarnaval(anio, mes, dia) !== null
    case 'clasico': return false
  }
}

/** Nombre y fechas de cada tema, para el panel de diseños. */
export function infoTema(tema: Tema, hoy = new Date()): { nombre: string; fechas: string } {
  if (tema === 'navidad') return { nombre: 'Navidad y Fin de Año', fechas: '1 nov – 1 ene' }
  if (tema === 'reyes') return { nombre: 'Reyes Magos', fechas: '2 – 7 ene' }
  if (tema === 'sanvalentin') return { nombre: 'San Valentín', fechas: '12 – 14 feb' }
  if (tema === 'clasico') return { nombre: 'Clásico', fechas: 'Resto del año' }
  const esteAnio = carnavalDe(hoy.getFullYear()).fin
  const fin = hoy.getTime() < esteAnio.getTime() + 86_400_000 ? esteAnio : carnavalDe(hoy.getFullYear() + 1).fin
  const texto = fin.toLocaleDateString('es', { day: 'numeric', month: 'short' }).replace('.', '')
  return { nombre: 'Carnaval de Gran Canaria', fechas: `8 ene – ${texto}` }
}
