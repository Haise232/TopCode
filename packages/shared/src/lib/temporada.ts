import { esTemporadaCarnaval } from './carnaval'

export type Tema = 'clasico' | 'navidad' | 'reyes' | 'sanvalentin' | 'carnaval'

/**
 * Calendario de temas (web y móvil). El primero que coincide manda:
 *   Navidad y Fin de Año  1 nov – 1 ene
 *   Reyes                 2 – 7 ene
 *   San Valentín          12 – 14 feb (un paréntesis dentro de Carnaval)
 *   Carnaval              8 ene – último día de fiesta (ver carnaval.ts)
 *   Clásico               resto del año
 */
export function temaDeTemporada(fecha = new Date()): Tema {
  const mes = fecha.getMonth() // 0 = enero
  const dia = fecha.getDate()
  if (mes >= 10 || (mes === 0 && dia === 1)) return 'navidad'
  if (mes === 0 && dia <= 7) return 'reyes'
  if (mes === 1 && dia >= 12 && dia <= 14) return 'sanvalentin'
  if (esTemporadaCarnaval(fecha)) return 'carnaval'
  return 'clasico'
}

/** Días hasta la próxima vez que caiga esa fecha (0 = hoy). */
export function diasHasta(mes: number, dia: number, fecha = new Date()): number {
  const hoy = new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate())
  const este = new Date(hoy.getFullYear(), mes, dia)
  const objetivo = este < hoy ? new Date(hoy.getFullYear() + 1, mes, dia) : este
  return Math.round((objetivo.getTime() - hoy.getTime()) / 86_400_000)
}
