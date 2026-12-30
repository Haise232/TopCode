/** Carnaval de Las Palmas de Gran Canaria: fechas y actos por año. */

export interface ActoCarnaval {
  mes: number // 0 = enero
  dia: number
  /** Con artículo, para «Faltan 3 días para la Gran Cabalgata». */
  nombre: string
}

export interface Carnaval {
  inicio: Date
  fin: Date
  actos: ActoCarnaval[]
}

const DIA = 86_400_000
const sumarDias = (f: Date, n: number) => new Date(f.getFullYear(), f.getMonth(), f.getDate() + n)
const sinHora = (f: Date) => new Date(f.getFullYear(), f.getMonth(), f.getDate())
/** Días enteros entre dos fechas (redondea por el cambio de hora). */
const diasEntre = (a: Date, b: Date) => Math.round((sinHora(b).getTime() - sinHora(a).getTime()) / DIA)

/** Martes de Carnaval: 47 días antes del Domingo de Pascua (algoritmo de Meeus). */
export function martesDeCarnaval(anio: number): Date {
  const a = anio % 19, b = Math.floor(anio / 100), c = anio % 100
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4), k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const n = h + l - 7 * m + 114
  return sumarDias(new Date(anio, Math.floor(n / 31) - 1, (n % 31) + 1), -47)
}

/** Programas ya publicados. Cada año basta con añadir aquí el nuevo. */
const PROGRAMAS: Record<number, Carnaval> = {
  // «La música» · rtvc.es, 28-12-2026
  2027: {
    inicio: new Date(2027, 0, 22),
    fin: new Date(2027, 1, 28),
    actos: [
      { mes: 0, dia: 22, nombre: 'el Carnaval' },
      { mes: 1, dia: 8, nombre: 'la Gala de la Reina' },
      { mes: 1, dia: 9, nombre: 'el Martes de Carnaval' },
      { mes: 1, dia: 19, nombre: 'la Gala Drag Queen' },
      { mes: 1, dia: 20, nombre: 'la Gran Cabalgata' },
      { mes: 1, dia: 28, nombre: 'el Entierro de la Sardina' },
    ],
  },
}

/** Carnaval de un año; sin programa publicado, fechas aproximadas a partir del Martes de Carnaval. */
export function carnavalDe(anio: number): Carnaval {
  const programa = PROGRAMAS[anio]
  if (programa) return programa
  const martes = martesDeCarnaval(anio)
  const inicio = sumarDias(martes, -18)
  return {
    inicio,
    fin: sumarDias(martes, 19),
    actos: [
      { mes: inicio.getMonth(), dia: inicio.getDate(), nombre: 'el Carnaval' },
      { mes: martes.getMonth(), dia: martes.getDate(), nombre: 'el Martes de Carnaval' },
    ],
  }
}

/** El tema de Carnaval entra tras Reyes (8 de enero) y dura hasta el último día de fiesta. */
export function esTemporadaCarnaval(fecha = new Date()): boolean {
  const anio = fecha.getFullYear()
  return diasEntre(new Date(anio, 0, 8), fecha) >= 0 && diasEntre(fecha, carnavalDe(anio).fin) >= 0
}

/** ¿Ya ha empezado la fiesta (y no ha terminado)? */
export function esCarnaval(fecha = new Date()): boolean {
  const c = carnavalDe(fecha.getFullYear())
  return diasEntre(c.inicio, fecha) >= 0 && diasEntre(fecha, c.fin) >= 0
}

/** «Faltan 4 días para la Gran Cabalgata», o el acto del día. Tras el último acto, el Carnaval siguiente. */
export function cuentaAtrasCarnaval(fecha = new Date()): { texto: string; especial: boolean } {
  const anio = fecha.getFullYear()
  const proximos = [anio, anio + 1]
    .flatMap(a => carnavalDe(a).actos.map(x => ({ nombre: x.nombre, dias: diasEntre(fecha, new Date(a, x.mes, x.dia)) })))
    .filter(x => x.dias >= 0)
  const { nombre, dias } = proximos[0]
  if (dias === 0) return { texto: nombre === 'el Carnaval' ? '¡Hoy arranca el Carnaval!' : `¡Hoy es ${nombre}!`, especial: true }
  // Con programa sin publicar puede quedar fiesta sin actos por delante: se felicita y ya
  if (esCarnaval(fecha) && dias > 60) return { texto: '¡Feliz Carnaval!', especial: true }
  return { texto: `${dias === 1 ? 'Falta 1 día' : `Faltan ${dias} días`} para ${nombre}`, especial: false }
}

/** Nombre del acto de Carnaval que cae ese día, si lo hay. */
export function actoCarnaval(anio: number, mes: number, dia: number): string | null {
  return carnavalDe(anio).actos.find(a => a.mes === mes && a.dia === dia)?.nombre ?? null
}
