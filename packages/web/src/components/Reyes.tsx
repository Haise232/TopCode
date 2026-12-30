import { useId, type ReactNode } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import LienzoParticulas, { type Receta } from './LienzoParticulas'

/* Adornos de Reyes Magos (cabalgata, roscón y camellos). Se usan a través de Temporada.tsx,
   que los pinta solo con ese tema. Colores en index.css ([data-theme="reyes"]). */

const c = (nombre: string) => `rgb(var(--c-${nombre}))`
/** Estrella de ocho puntas centrada en (0, 0): brazos largos de radio r y cortos a 45°. */
const lucero = (r: number) => {
  const k = r * 0.13, m = r * 0.42
  return `M0 ${-r} L${k} ${-k * 1.6} L${m} ${-m} L${k * 1.6} ${-k} L${r} 0 L${k * 1.6} ${k} L${m} ${m} L${k} ${k * 1.6} L0 ${r} L${-k} ${k * 1.6} L${-m} ${m} L${-k * 1.6} ${k} L${-r} 0 L${-k * 1.6} ${-k} L${-m} ${-m} L${-k} ${-k * 1.6} Z`
}

/** Corona pequeña (hereda el color del texto). */
export function Corona({ size = 14, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M3.4 17 L2 7.6 L7.4 11.4 L12 4.4 L16.6 11.4 L22 7.6 L20.6 17 Z" />
      <rect x="3.6" y="18.4" width="16.8" height="2.6" rx="1.1" />
      <circle cx="2" cy="6" r="1.5" /><circle cx="12" cy="2.8" r="1.7" /><circle cx="22" cy="6" r="1.5" />
    </svg>
  )
}

/** Corona de rey con pedrería y vuelta de armiño, para un avatar o logo (`relative`). */
export function CoronaReal({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 26" aria-hidden="true" className={`pointer-events-none absolute overflow-visible ${className}`}>
      <path d="M8 19 Q8 7 16 6 Q24 7 24 19 Z" fill={c('rubi')} />
      <path d="M4.5 20 L2.6 7.5 L9.6 13 L16 3.5 L22.4 13 L29.4 7.5 L27.5 20 Z" fill={c('gold')} />
      <path d="M16 3.5 L22.4 13 L29.4 7.5 L27.5 20 H16 Z" fill={c('gold-dark')} fillOpacity="0.35" />
      <circle cx="2.6" cy="6.4" r="1.9" fill={c('teal')} />
      <circle cx="16" cy="2.6" r="2.2" fill={c('rubi')} />
      <circle cx="29.4" cy="6.4" r="1.9" fill={c('teal')} />
      <path d="M16 11 L18.4 14.4 L16 17.8 L13.6 14.4 Z" fill={c('purpura')} />
      <rect x="3" y="18.6" width="26" height="6" rx="3" fill="#fffaf0" />
      {[8, 13.3, 18.6, 24].map(x => <path key={x} d={`M${x} 20 l0.9 2.8 h-1.8 Z`} fill="#33241c" />)}
    </svg>
  )
}

/** Borde superior: roscón con fruta escarchada de día (claro), estrellas colgadas de noche (oscuro). */
export function GuirnaldaReyes() {
  const { modo } = useTheme()
  const id = useId().replace(/:/g, '')
  if (modo === 'oscuro') {
    const colgantes = [[15, 6, 4], [45, 15, 6], [75, 9, 4], [105, 18, 5], [135, 7, 5]]
    return (
      <div className="franja h-[26px]" aria-hidden="true">
        <svg>
          <defs>
            <pattern id={id} width="150" height="26" patternUnits="userSpaceOnUse">
              {colgantes.map(([x, y, r]) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                  <path d={`M0 ${-y} V0`} stroke={c('gold')} strokeOpacity="0.35" strokeWidth="0.8" />
                  <circle r={r * 1.3} fill={c('gold')} fillOpacity="0.16" />
                  <path d={lucero(r)} fill={c('gold-light')} />
                </g>
              ))}
            </pattern>
          </defs>
          <rect width="100%" height="26" fill={`url(#${id})`} />
        </svg>
      </div>
    )
  }
  return (
    <div className="franja h-[15px] drop-shadow-[0_2px_2px_rgba(110,60,10,0.2)]" aria-hidden="true">
      <svg>
        <defs>
          <pattern id={id} width="112" height="15" patternUnits="userSpaceOnUse">
            <path d="M0 0 H112 V11 Q98 17 84 11 Q70 17 56 11 Q42 17 28 11 Q14 17 0 11 Z" fill="#d98f3c" />
            <path d="M0 0 H112 V4 Q84 7 56 4 Q28 1 0 4 Z" fill="#edb260" />
            <ellipse cx="14" cy="7" rx="7" ry="2.8" fill={c('rubi')} />
            <ellipse cx="42" cy="6.6" rx="6" ry="2.6" fill={c('teal')} />
            <ellipse cx="70" cy="7" rx="7" ry="2.8" fill="#f27a1e" />
            <ellipse cx="98" cy="6.6" rx="6" ry="2.6" fill={c('purpura')} />
            {[14, 42, 70, 98].map(x => <ellipse key={x} cx={x - 2} cy="5.8" rx="2.4" ry="0.8" fill="#fff" fillOpacity="0.5" />)}
            {[25, 29, 32, 53, 57, 82, 85, 88, 108, 111, 3].map((x, i) => <rect key={x} x={x} y={3 + (i * 5) % 7} width="1.8" height="1.8" rx="0.4" fill="#fff" />)}
          </pattern>
        </defs>
        <rect width="100%" height="15" fill={`url(#${id})`} />
      </svg>
    </div>
  )
}

/** Vuelta de armiño sobre el borde superior de una tarjeta `relative`. */
export function Armino() {
  const id = useId().replace(/:/g, '')
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute -top-[7px] inset-x-4 h-[15px] w-[calc(100%-2rem)] drop-shadow-[0_1px_1.5px_rgba(70,40,20,0.3)]">
      <defs>
        <pattern id={id} width="24" height="15" patternUnits="userSpaceOnUse">
          <path d="M0 3 H24 V8 A12 6 0 0 1 0 8 Z" fill="#fffaf0" />
          <path d="M12 5.5 L13.3 10.5 Q12 12 10.7 10.5 Z" fill="#33241c" />
          <rect width="24" height="3.6" fill={c('gold')} />
        </pattern>
      </defs>
      <rect width="100%" height="15" rx="2" fill={`url(#${id})`} />
    </svg>
  )
}

/** Rey a camello mirando a la derecha, con las patas en (0, 0). */
function Camello({ x, y, escala, manto }: { x: number; y: number; escala: number; manto: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <g className="camello">
        <g className="fill-[#8a5a30] dark:fill-[#130a12]">
          <path d="M-17 -20 C-15 -29 -8 -26 -5 -30 C-2 -35 5 -35 8 -29 C10 -25 13 -26 16 -23 C19 -20 20 -25 21 -32 C22 -37 26 -39 30.5 -37.5 L34 -35 C33 -32.5 29 -32.5 27.5 -31 C26.5 -21 23 -14 15 -12 L-12 -12 C-16 -13 -18 -16 -17 -20 Z" />
          <path d="M-15 -15 h4.4 l-1.2 7 l0.8 8 h-2.6 l-0.6 -8 Z M-8.5 -14 h4.2 l0.6 7 l2 7 h-2.6 l-2.2 -7 Z M7 -14 h4.4 l-1.6 7 l0.4 7 h-2.6 l-0.2 -7 Z M13 -14 h4 l1 7 l2.2 7 h-2.6 l-2.6 -7 Z" />
          <path d="M-16.5 -20 q-4.5 4 -2.6 9.5 l1.4 -0.4 q-1.4 -4.6 2 -7.4 Z M26 -37 l0.6 -3 l1.8 2.4 Z" />
        </g>
        {/* rey: manto, cara y corona */}
        <path d="M-9 -21 C-7 -36 -4 -43 1 -43 C6 -43 8.5 -36 10 -21 Q0 -17.5 -9 -21 Z" fill={manto} />
        <path d="M-8.6 -23 Q0 -19.5 9.7 -23 L10 -21 Q0 -17.5 -9 -21 Z" fill={c('gold')} />
        <circle cx="1.6" cy="-46" r="3.6" className="fill-[#e6b48a] dark:fill-[#c08a62]" />
        <path d="M-2.4 -48 L-3.2 -54 L-0.4 -51.4 L1.6 -55.4 L3.6 -51.4 L6.4 -54 L5.6 -48 Z" fill={c('gold')} />
      </g>
    </g>
  )
}

/** Los tres Reyes cruzando las dunas detrás de la estrella, para el pie de un contenedor `relative`. */
export function PaisajeOriente({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  // Las dunas se estiran a lo ancho; la caravana conserva su forma y queda centrada
  const capa = (ajuste: 'none' | 'xMidYMax meet', hijos: ReactNode) => (
    <svg viewBox="0 0 460 120" preserveAspectRatio={ajuste} className="absolute inset-0 w-full h-full overflow-visible">{hijos}</svg>
  )
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`}>
      {capa('none', <path d="M0 74 C70 44 130 52 200 72 C280 94 350 50 460 62 V120 H0 Z" className="fill-gold/30 dark:fill-[#4a2a38]" />)}
      {capa('xMidYMax meet', (
        <>
          <defs>
            <linearGradient id={id} x1="1" y1="0" x2="0" y2="0.35">
              <stop offset="0%" stopColor={c('gold')} stopOpacity="0.75" />
              <stop offset="100%" stopColor={c('gold')} stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* estrella de Oriente con su estela */}
          <path d="M402 11 Q350 12 292 34 Q350 24 403 19 Z" fill={`url(#${id})`} />
          <g transform="translate(404 15)">
            <g className="lucero">
              <circle r="15" fill={c('gold')} fillOpacity="0.2" />
              <path d={lucero(13)} fill={c('gold')} className="dark:fill-[rgb(var(--c-gold-light))]" />
            </g>
          </g>
          <g>
            <Camello x={92} y={101} escala={0.98} manto={c('purpura')} />
            <Camello x={178} y={97} escala={1.06} manto={c('teal')} />
            <Camello x={268} y={100} escala={1.14} manto={c('rubi')} />
          </g>
        </>
      ))}
      {capa('none', <path d="M0 98 C60 104 110 94 180 94 C260 94 320 108 460 86 V120 H0 Z" className="fill-[#e9bd72] dark:fill-[#2c1722]" />)}
      {capa('none', <path d="M0 112 C90 98 170 116 260 108 C340 100 400 110 460 104 V120 H0 Z" className="fill-[#dba556] dark:fill-[#20101a]" />)}
    </div>
  )
}

/* ── Caramelos de la cabalgata y polvo de estrellas ──────────────────────── */

interface Pieza { caramelo: boolean; x: number; y: number; t: number; vy: number; fase: number; vel: number; giro: number; vGiro: number; color: number }

const CABALGATA: Receta<Pieza> = {
  colores: ['gold', 'rubi', 'teal', 'purpura'],
  cantidad: (ancho, alto) => Math.min(80, (ancho * alto) / 17000 + 8),
  nueva({ ancho, alto, colores }, repartida) {
    const caramelo = Math.random() < 0.3
    const t = caramelo ? 3.4 + Math.random() * 1.8 : 1.6 + Math.random() * 3
    return {
      caramelo, t,
      x: Math.random() * ancho,
      y: repartida ? Math.random() * alto : -14,
      vy: caramelo ? 20 + t * 3 : 5 + t * 2,
      fase: Math.random() * Math.PI * 2,
      vel: 0.8 + Math.random() * 1.6,
      giro: Math.random() * Math.PI * 2,
      vGiro: (Math.random() - 0.5) * 1.6,
      color: caramelo ? 1 + Math.floor(Math.random() * (colores.length - 1)) : 0,
    }
  },
  mover(p, dt, { alto }) {
    p.y += p.vy * dt
    p.fase += dt * p.vel
    p.giro += dt * p.vGiro
    return p.y <= alto + 14
  },
  pintar(p, { ctx, colores }) {
    const { t } = p
    ctx.translate(p.x + Math.sin(p.fase * 0.6) * 8, p.y)
    ctx.fillStyle = colores[p.color]
    ctx.beginPath()
    if (p.caramelo) {
      ctx.globalAlpha = 0.6
      ctx.rotate(p.giro)
      ctx.ellipse(0, 0, t, t * 0.74, 0, 0, Math.PI * 2)
      // puntas del envoltorio
      for (const s of [-1, 1]) {
        ctx.moveTo(s * t * 0.85, 0)
        ctx.lineTo(s * t * 1.9, -t * 0.7)
        ctx.lineTo(s * t * 1.9, t * 0.7)
      }
      ctx.fill()
    } else {
      // destello de cuatro puntas que titila
      ctx.globalAlpha = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(p.fase * 2))
      ctx.moveTo(0, -t)
      ctx.quadraticCurveTo(0, 0, t, 0)
      ctx.quadraticCurveTo(0, 0, 0, t)
      ctx.quadraticCurveTo(0, 0, -t, 0)
      ctx.quadraticCurveTo(0, 0, 0, -t)
      ctx.fill()
    }
  },
}

export function Caramelos({ densidad }: { densidad?: number }) {
  return <LienzoParticulas receta={CABALGATA} densidad={densidad} />
}
