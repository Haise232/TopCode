// Paletas por temporada; las fechas de cada tema están en @topcode/shared (lib/temporada.ts).
import { esCarnaval, temaDeTemporada, type Tema } from '@topcode/shared'

export interface Paleta {
  bg: string
  surface: string
  surface2: string
  border: string
  primary: string
  primaryDark: string
  primaryLight: string
  teal: string
  gold: string
  text: string
  textSecondary: string
  textMuted: string
}

// Clásico = los colores que la app móvil tenía antes de las temporadas
export const CLASICO: Paleta = {
  bg: '#0a0f0a',
  surface: '#111812',
  surface2: '#0d1a0d',
  border: '#1e2d1e',
  primary: '#22c55e',
  primaryDark: '#14532d',
  primaryLight: '#8ff5d6',
  teal: '#22c55e',
  gold: '#e7b75a',
  text: '#e5e7eb',
  textSecondary: '#d1d5db',
  textMuted: '#6b7280',
}

// Navidad «Noche de paz»: azul medianoche, azul hielo y dorado (igual que la web en oscuro)
export const NAVIDAD: Paleta = {
  bg: '#0b1226',
  surface: '#131c36',
  surface2: '#192442',
  border: '#24304f',
  primary: '#4c8fe0',
  primaryDark: '#2f6fc4',
  primaryLight: '#9cc7f5',
  teal: '#4fb38a',
  gold: '#e8be60',
  text: '#eef2fa',
  textSecondary: '#a0aecc',
  textMuted: '#6a7a9c',
}

// Carnaval «Noche de gala»: violeta, fucsia, turquesa y oro (igual que la web en oscuro)
export const CARNAVAL: Paleta = {
  bg: '#160b26',
  surface: '#221438',
  surface2: '#2c1b46',
  border: '#3d2860',
  primary: '#ec4899',
  primaryDark: '#be2273',
  primaryLight: '#f99ecd',
  teal: '#2dc4be',
  gold: '#fabe3c',
  text: '#f8f1fc',
  textSecondary: '#c0aed4',
  textMuted: '#927eaa',
}

// Reyes «Noche de Oriente»: desierto al anochecer, ámbar y oro (igual que la web en oscuro)
export const REYES: Paleta = {
  bg: '#1c111a',
  surface: '#2b1b26',
  surface2: '#372430',
  border: '#4d3444',
  primary: '#d07e28',
  primaryDark: '#a45c14',
  primaryLight: '#f7c47a',
  teal: '#48b48c',
  gold: '#f2c454',
  text: '#fcf4ea',
  textSecondary: '#d4bcb4',
  textMuted: '#a68a88',
}

// San Valentín: vino, rosa y coral (igual que la web en oscuro)
export const SAN_VALENTIN: Paleta = {
  bg: '#220c16',
  surface: '#331522',
  surface2: '#421d2d',
  border: '#5a2b3e',
  primary: '#ec526c',
  primaryDark: '#ba2442',
  primaryLight: '#ffa8b6',
  teal: '#5cbea4',
  gold: '#f6ba78',
  text: '#fff0f2',
  textSecondary: '#deb4be',
  textMuted: '#b0828e',
}

const PALETAS: Record<Tema, Paleta> = {
  clasico: CLASICO, navidad: NAVIDAD, reyes: REYES, sanvalentin: SAN_VALENTIN, carnaval: CARNAVAL,
}
const SALUDOS: Record<Tema, string | null> = {
  clasico: null,
  navidad: '❄ Felices fiestas ❄',
  reyes: '👑 Felices Reyes 👑',
  sanvalentin: '♥ Feliz San Valentín ♥',
  carnaval: esCarnaval() ? '🎭 Feliz Carnaval 🎭' : '🎭 Ya huele a Carnaval 🎭',
}

const temporada = temaDeTemporada()
export const colores: Paleta = PALETAS[temporada]
/** Saludo de temporada (null en el tema clásico). */
export const saludoFiesta = SALUDOS[temporada]
