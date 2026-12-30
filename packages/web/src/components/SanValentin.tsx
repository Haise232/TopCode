import { useId, type ReactNode } from 'react'
import LienzoParticulas, { type Receta } from './LienzoParticulas'

/* Adornos de San Valentín. Se usan a través de Temporada.tsx, que los pinta solo con ese
   tema. Colores en index.css ([data-theme="sanvalentin"]). */

const c = (nombre: string) => `rgb(var(--c-${nombre}))`
/** Corazón en una caja de 24×24. */
const CORAZON = 'M12 21 C5.5 16 2 12.4 2 8.2 C2 5 4.4 2.8 7.2 2.8 C9.2 2.8 11 4 12 5.8 C13 4 14.8 2.8 16.8 2.8 C19.6 2.8 22 5 22 8.2 C22 12.4 18.5 16 12 21 Z'

/** Corazón pequeño, siempre en el rojo del tema. */
export function Corazon({ size = 14, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={c('primary')} aria-hidden="true" className={className}>
      <path d={CORAZON} />
    </svg>
  )
}

/** Diadema con dos corazones para colocar sobre un avatar o logo (`relative`). */
export function Diadema({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 26" aria-hidden="true" className={`pointer-events-none absolute overflow-visible ${className}`}>
      <path d="M10 19 Q11 14 8.5 10 M22 19 Q21 14 23.5 10" fill="none" stroke={c('primary-dark')} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3.5 25 Q16 12.5 28.5 25" fill="none" stroke={c('primary-dark')} strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(1 -1) rotate(-14 7 6) scale(0.58)"><path d={CORAZON} fill={c('primary')} /><ellipse cx="7.4" cy="7.4" rx="2.2" ry="1.5" fill="#fff" fillOpacity="0.6" /></g>
      <g transform="translate(17 -1) rotate(14 7 6) scale(0.58)"><path d={CORAZON} fill={c('rosa')} /><ellipse cx="7.4" cy="7.4" rx="2.2" ry="1.5" fill="#fff" fillOpacity="0.6" /></g>
    </svg>
  )
}

/** Borde superior: corazones de papel colgados de un hilo (de noche, con un halo de luz). */
export function GuirnaldaCorazones() {
  const id = useId().replace(/:/g, '')
  const piezas = [[15, 'primary', 0.62], [45, 'rosa', 0.5], [75, 'lila', 0.62], [105, 'gold', 0.5]] as const
  return (
    <div className="franja h-[22px]" aria-hidden="true">
      <svg>
        <defs>
          <pattern id={id} width="120" height="22" patternUnits="userSpaceOnUse">
            <path d="M0 1 Q30 8 60 1 T120 1" fill="none" stroke={c('ov')} strokeOpacity="0.28" strokeWidth="1" />
            <path d="M60 1 Q90 8 120 1" fill="none" stroke={c('ov')} strokeOpacity="0.28" strokeWidth="1" />
            {piezas.map(([x, color, s]) => (
              <g key={x}>
                <circle cx={x} cy="11" r="10" fill={c(color)} className="opacity-0 dark:opacity-20" />
                <path transform={`translate(${x - 12 * s} 4) scale(${s})`} d={CORAZON} fill={c(color)} />
              </g>
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="22" fill={`url(#${id})`} />
      </svg>
    </div>
  )
}

/** Puntilla de encaje sobre el borde superior de una tarjeta `relative`. */
export function Puntilla() {
  const id = useId().replace(/:/g, '')
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute -top-[8px] inset-x-4 h-[14px] w-[calc(100%-2rem)] drop-shadow-[0_1px_1px_rgba(120,20,50,0.2)]">
      <defs>
        <pattern id={id} width="22" height="14" patternUnits="userSpaceOnUse">
          {/* evenodd: los calados del encaje dejan ver el fondo */}
          <path fillRule="evenodd" fill={c('rosa')} d="M0 14 V9 A11 9 0 0 1 22 9 V14 Z M11 3.4 a1.3 1.3 0 1 0 0.01 0 Z M5.2 5.8 a1.1 1.1 0 1 0 0.01 0 Z M16.8 5.8 a1.1 1.1 0 1 0 0.01 0 Z" />
          <path transform="translate(8 7) scale(0.25)" d={CORAZON} fill="#fff" />
          <rect y="12.4" width="22" height="1.6" fill={c('primary')} />
        </pattern>
      </defs>
      <rect width="100%" height="14" fill={`url(#${id})`} />
    </svg>
  )
}

/** Atardecer en el Roque Nublo, con el Teide al fondo y un globo de corazón, para el pie de un contenedor `relative`. */
export function PaisajeNublo({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  // Las lomas se estiran a lo ancho; el roque, el globo y la pareja conservan su forma y quedan centrados
  const capa = (ajuste: 'none' | 'xMidYMax meet', hijos: ReactNode) => (
    <svg viewBox="0 0 460 120" preserveAspectRatio={ajuste} className="absolute inset-0 w-full h-full overflow-visible">{hijos}</svg>
  )
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`}>
      {capa('xMidYMax meet', (
        <>
          <defs>
            <radialGradient id={id}>
              <stop offset="0%" stopColor={c('gold')} stopOpacity="0.55" />
              <stop offset="100%" stopColor={c('gold')} stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="150" cy="70" r="70" fill={`url(#${id})`} />
          <circle cx="150" cy="70" r="17" fill={c('gold')} fillOpacity="0.85" />
          {/* Teide sobre el mar de nubes */}
          <path d="M40 92 L118 58 Q128 50 134 50 L142 50 Q150 52 158 59 L250 92 Z" className="fill-[#d3b4d8] dark:fill-[#5b2a52]" />
        </>
      ))}
      {capa('none', <path d="M0 86 Q40 76 80 85 T160 84 T240 86 T320 82 T400 86 T460 82 V120 H0 Z" className="fill-[#fab4c6] dark:fill-[#6b2440]" />)}
      {capa('xMidYMax meet', (
        <>
          <g className="fill-[#c4506a] dark:fill-[#8a3354]">
            {/* Roque Nublo y, a su lado, la Rana */}
            <path d="M312 104 L316 74 Q313 56 319 38 Q322 27 331 25 Q341 24 345 34 Q351 54 348 76 L353 104 Z" />
            <path d="M374 104 L377 86 Q380 76 388 77 Q396 79 397 90 L401 104 Z" />
          </g>
          <path d="M331 25 Q341 24 345 34 Q351 54 348 76 L353 104 H340 L338 74 Q341 48 331 25 Z" fill="#000" fillOpacity="0.14" />
          {/* globo */}
          <g className="globo">
            <g transform="translate(214 2) scale(1.55)">
              <path d={CORAZON} fill={c('primary')} />
              <path d="M12 21 C9.6 16 8.6 11 12 5.8 C15.4 11 14.4 16 12 21 Z" fill="#fff" fillOpacity="0.22" />
            </g>
            <path d="M229 33 L230 41 M236 33 L235 41" stroke={c('primary-dark')} strokeWidth="0.9" />
            <rect x="228.6" y="41" width="7.8" height="5.6" rx="1.2" fill={c('gold')} />
          </g>
        </>
      ))}
      {capa('none', <path d="M0 104 C90 92 170 108 250 104 C320 98 390 92 460 102 V120 H0 Z" className="fill-[#a8324e] dark:fill-[#2c0b19]" />)}
      {capa('xMidYMax meet', (
        <g className="fill-[#6d1a33] dark:fill-[#ffb3c0]">
          {/* dos personas sentadas mirando el atardecer */}
          <circle cx="270" cy="88.5" r="3" /><path d="M265.4 104 Q265 93 270 92.4 Q275 93 275 104 Z" />
          <circle cx="278.4" cy="89.6" r="3" /><path d="M273.8 104 Q273.6 94 278.4 93.4 Q283.4 94 283.4 104 Z" />
        </g>
      ))}
    </div>
  )
}

/* ── Corazones que suben y pétalos que caen ──────────────────────────────── */

interface Pieza { petalo: boolean; x: number; y: number; t: number; vy: number; fase: number; amp: number; giro: number; vGiro: number; color: number; alfa: number }

const AMOR: Receta<Pieza> = {
  colores: ['primary', 'rosa', 'lila', 'gold'],
  cantidad: (ancho, alto) => Math.min(60, (ancho * alto) / 24000 + 7),
  nueva({ ancho, alto, colores }, repartida) {
    const petalo = Math.random() < 0.4
    const t = petalo ? 3 + Math.random() * 3 : 3.5 + Math.random() * 6
    return {
      petalo, t,
      x: Math.random() * ancho,
      y: repartida ? Math.random() * alto : petalo ? -14 : alto + 14,
      vy: petalo ? 14 + t * 3 : -(8 + t * 2),
      fase: Math.random() * Math.PI * 2,
      amp: 8 + Math.random() * 16,
      giro: Math.random() * Math.PI * 2,
      vGiro: (Math.random() - 0.5) * 1.2,
      color: petalo ? 1 : Math.floor(Math.random() * colores.length),
      alfa: 0.22 + Math.random() * 0.36,
    }
  },
  mover(p, dt, { alto }) {
    p.y += p.vy * dt
    p.fase += dt * 0.7
    p.giro += dt * p.vGiro
    return p.petalo ? p.y <= alto + 14 : p.y >= -14
  },
  pintar(p, { ctx, colores }) {
    const { t } = p
    ctx.translate(p.x + Math.sin(p.fase) * p.amp, p.y)
    ctx.globalAlpha = p.alfa
    ctx.fillStyle = colores[p.color]
    ctx.beginPath()
    if (p.petalo) {
      ctx.rotate(p.giro)
      ctx.scale(1, 0.45 + 0.4 * Math.abs(Math.cos(p.fase)))
      ctx.moveTo(-t, 0)
      ctx.quadraticCurveTo(0, -t * 1.1, t, 0)
      ctx.quadraticCurveTo(0, t * 1.1, -t, 0)
    } else {
      ctx.rotate(Math.sin(p.fase) * 0.25)   // se mecen sin darse la vuelta
      ctx.moveTo(0, t)
      ctx.bezierCurveTo(-t * 1.7, -t * 0.2, -t * 0.8, -t * 1.3, 0, -t * 0.45)
      ctx.bezierCurveTo(t * 0.8, -t * 1.3, t * 1.7, -t * 0.2, 0, t)
    }
    ctx.fill()
  },
}

export function Corazones({ densidad }: { densidad?: number }) {
  return <LienzoParticulas receta={AMOR} densidad={densidad} />
}
