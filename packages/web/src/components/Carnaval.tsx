import { useEffect, useId, useRef, type ReactNode } from 'react'
import { useTheme } from '../contexts/ThemeContext'

/* Adornos del Carnaval de Las Palmas de Gran Canaria. Se usan a través de Temporada.tsx,
   que los pinta solo con ese tema. Colores en index.css ([data-theme="carnaval"]). */

/** Color de una variable del tema, para rellenos en SVG. */
const c = (nombre: string) => `rgb(var(--c-${nombre}))`
const COMPARSA = ['primary', 'gold', 'teal', 'violeta', 'naranja'] as const

/** Pluma vertical con la base en (0, 0) y altura h. */
const pluma = (h: number, a = h * 0.19) =>
  `M0 0 C${-a * 0.7} ${-h * 0.3} ${-a * 1.35} ${-h * 0.72} 0 ${-h} C${a * 1.35} ${-h * 0.72} ${a * 0.7} ${-h * 0.3} 0 0 Z`

/** Antifaz en línea (hereda el color del texto). */
export function Antifaz({ size = 14, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true" className={className}>
      <path d="M1.5 9.2 C4.6 6.6 8.8 7 12 9.4 C15.2 7 19.4 6.6 22.5 9.2 C23.2 14 20.6 18.8 16.8 18.8 C14.2 18.8 13.4 16.4 12 16.4 C10.6 16.4 9.8 18.8 7.2 18.8 C3.4 18.8 0.8 14 1.5 9.2 Z M4.8 12.8 C6 10.9 8.8 11 9.9 13.3 C8.4 14.9 6 14.7 4.8 12.8 Z M19.2 12.8 C18 10.9 15.2 11 14.1 13.3 C15.6 14.9 18 14.7 19.2 12.8 Z" />
      <path d="M12 7.6 C10.8 5.6 10.9 3 12 1 C13.1 3 13.2 5.6 12 7.6 Z M9.6 6.9 C7.6 6.2 6.2 4.4 5.8 2.4 C7.8 2.9 9.3 4.7 9.6 6.9 Z M14.4 6.9 C16.4 6.2 17.8 4.4 18.2 2.4 C16.2 2.9 14.7 4.7 14.4 6.9 Z" />
    </svg>
  )
}

/** Tocado de plumas de comparsa para colocar sobre un avatar o logo (`relative`). */
export function Tocado({ className = '' }: { className?: string }) {
  const plumas = [[-62, 'violeta'], [62, 'violeta'], [-32, 'teal'], [32, 'teal'], [0, 'primary']] as const
  return (
    <svg viewBox="0 0 32 26" aria-hidden="true" className={`pointer-events-none absolute overflow-visible ${className}`}>
      {plumas.map(([ang, color]) => (
        <g key={ang} transform={`translate(16 22) rotate(${ang})`}>
          <path d={pluma(21, 4.6)} fill={c(color)} />
          <path d="M0 -3 V-16" stroke="#fff" strokeOpacity="0.5" strokeWidth="0.8" strokeLinecap="round" />
        </g>
      ))}
      <path d="M5 21 Q16 14.5 27 21 L26 25 Q16 19.5 6 25 Z" fill={c('gold')} />
      <circle cx="16" cy="19.8" r="1.9" fill="#fff" />
      <circle cx="10.4" cy="21" r="1.1" fill="#fff" fillOpacity="0.85" />
      <circle cx="21.6" cy="21" r="1.1" fill="#fff" fillOpacity="0.85" />
    </svg>
  )
}

/** Borde superior: banderines de verbena de día (claro), marquesina de escenario de noche (oscuro). */
export function GuirnaldaCarnaval() {
  const { modo } = useTheme()
  const id = useId().replace(/:/g, '')
  if (modo === 'oscuro') {
    return (
      <div className="marquesina" aria-hidden="true">
        <svg>
          <defs>
            {[0, 1, 2].map(i => (
              <pattern key={i} id={`${id}-${i}`} width="66" height="14" patternUnits="userSpaceOnUse">
                <circle cx={11 + i * 22} cy="6" r="5.5" fill={c('gold')} fillOpacity="0.22" />
                <circle cx={11 + i * 22} cy="6" r="2.6" fill={c('gold-light')} />
              </pattern>
            ))}
          </defs>
          {[0, 1, 2].map(i => <rect key={i} className="turno" width="100%" height="14" fill={`url(#${id}-${i})`} />)}
        </svg>
      </div>
    )
  }
  return (
    <div className="banderines" aria-hidden="true">
      <svg>
        <defs>
          <pattern id={id} width="130" height="18" patternUnits="userSpaceOnUse">
            {COMPARSA.map((color, i) => (
              <path key={color} d={`M${i * 26 + 2} 1 H${i * 26 + 24} L${i * 26 + 13} 17 Z`} fill={c(color)} />
            ))}
            <rect width="130" height="2" fill={c('text')} fillOpacity="0.55" />
          </pattern>
        </defs>
        <rect width="100%" height="18" fill={`url(#${id})`} />
      </svg>
    </div>
  )
}

/** Serpentinas trenzadas sobre el borde superior de una tarjeta `relative`. */
export function Serpentinas() {
  const onda = (fase: number, amp: number) => {
    const tramo = 25
    let d = `M0 8`
    for (let x = 0, s = fase; x < 400; x += tramo, s = -s) d += ` q${tramo / 2} ${s * amp} ${tramo} 0`
    return d
  }
  const cintas = [['teal', onda(1, 11)], ['gold', onda(-1, 11)], ['primary', onda(1, 5)]] as const
  return (
    <svg viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true"
      className="pointer-events-none absolute -top-[9px] inset-x-4 h-4 w-[calc(100%-2rem)] overflow-visible drop-shadow-[0_1px_1px_rgba(60,15,70,0.18)]">
      {cintas.map(([color, d]) => (
        <path key={color} d={d} fill="none" stroke={c(color)} strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}

/** Palmera con la base en (x, y) y altura h. */
function Palmera({ x, y, h }: { x: number; y: number; h: number }) {
  const r = h * 0.36
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M-1.6 0 Q${h * 0.05} ${-h * 0.5} ${h * 0.06 - 0.8} ${-h} h1.8 Q${h * 0.08} ${-h * 0.5} 1.8 0 Z`} />
      <g transform={`translate(${h * 0.06} ${-h})`}>
        {[-168, -140, -112, -68, -40, -12, 8, 172].map(a => (
          <path key={a} transform={`rotate(${a})`} d={`M0 0 Q${r * 0.55} ${a < -90 || a > 90 ? r * 0.42 : -r * 0.42} ${r} 0 Q${r * 0.5} ${a < -90 || a > 90 ? r * 0.12 : -r * 0.12} 0 0 Z`} />
        ))}
      </g>
    </g>
  )
}

/**
 * Las Palmas de Gran Canaria para el pie de un contenedor `relative`: catedral de Santa Ana,
 * Auditorio Alfredo Kraus, palmeras y el mar, con la sardina del entierro asomando.
 * De noche se encienden los focos del escenario.
 */
export function PaisajeCarnaval({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  // El mar se estira a lo ancho; los edificios conservan su forma y quedan centrados
  const capa = (ajuste: 'none' | 'xMidYMax meet', hijos: ReactNode) => (
    <svg viewBox="0 0 460 120" preserveAspectRatio={ajuste} className="absolute inset-0 w-full h-full">{hijos}</svg>
  )
  const torre = (x: number) => (
    <>
      <path d={`M${x} 98 V44 h22 V98 Z`} />
      <path d={`M${x + 3} 44 V32 h16 V44 Z M${x + 5} 32 Q${x + 11} 19 ${x + 17} 32 Z`} />
      <path d={`M${x + 10.3} 25 V14 h1.4 V25 Z M${x + 8.4} 17 h5.2 v1.3 h-5.2 Z`} />
    </>
  )
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`}>
      {/* Focos: salen de detrás de la ciudad y suben por encima del paisaje */}
      <svg viewBox="0 0 460 420" preserveAspectRatio="xMidYMax slice" className="hidden dark:block absolute inset-x-0 bottom-6 w-full h-[420px]">
        <defs>
          {(['primary', 'gold', 'teal'] as const).map(color => (
            <linearGradient key={color} id={`${id}-${color}`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor={c(color)} stopOpacity="0.34" />
              <stop offset="100%" stopColor={c(color)} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        <path className="foco" d="M96 420 L40 40 H160 L104 420 Z" fill={`url(#${id}-primary)`} />
        <path className="foco" d="M226 420 L170 20 H290 L234 420 Z" fill={`url(#${id}-gold)`} />
        <path className="foco" d="M356 420 L300 40 H420 L364 420 Z" fill={`url(#${id}-teal)`} />
      </svg>

      {capa('xMidYMax meet', (
        <>
          <g className="fill-primary/30 dark:fill-[#4a2a72]">
            {/* Catedral de Santa Ana */}
            {torre(86)}
            {torre(150)}
            <path d="M108 98 V54 H150 V98 Z M108 54 L129 42 L150 54 Z" />
            {/* Auditorio Alfredo Kraus: faro de piedra sobre el mar */}
            <path d="M296 98 V72 h14 V58 h12 V44 L346 36 L370 44 V58 h12 V72 h14 V98 Z" />
          </g>
          {/* huecos iluminados */}
          <g className="fill-gold/70 dark:fill-gold-light/80">
            <circle cx="129" cy="65" r="5.5" />
            <path d="M124 98 V84 a5 5 0 0 1 10 0 V98 Z" />
            {[86, 150].map(x => <path key={x} d={`M${x + 8} 66 V57 a3 3 0 0 1 6 0 V66 Z M${x + 9} 43 V37 a2 2 0 0 1 4 0 V43 Z`} />)}
            <path d="M334 68 V50 L346 46 L358 50 V68 Z" />
            <path d="M306 84 h5 v7 h-5 Z M318 84 h5 v7 h-5 Z M369 84 h5 v7 h-5 Z M381 84 h5 v7 h-5 Z" />
          </g>
          <g className="fill-secondary/70 dark:fill-secondary-dark">
            <Palmera x={50} y={100} h={50} />
            <Palmera x={70} y={100} h={36} />
            <Palmera x={208} y={100} h={56} />
            <Palmera x={232} y={100} h={40} />
            <Palmera x={266} y={100} h={48} />
            <Palmera x={420} y={100} h={44} />
          </g>
        </>
      ))}
      {capa('none', <path d="M0 96 Q29 88 57 96 T115 96 T172 96 T230 96 T287 96 T345 96 T402 96 T460 96 V120 H0 Z" className="fill-[rgb(var(--c-teal)/0.45)] dark:fill-[#17566a]" />)}
      {capa('xMidYMax meet', (
        <g className="sardina">
          <path d="M196 101 C208 90 238 89 252 99 L264 91 Q261 101 265 110 L252 103 C238 113 208 112 196 101 Z" className="fill-gold dark:fill-gold" />
          <path d="M212 94.6 Q216 101 212 107.6" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.4" />
          <path d="M222 97 q4 4 0 8 M230 97 q4 4 0 8 M238 97.5 q3.5 3.5 0 7" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.2" />
          <circle cx="205.5" cy="99.5" r="1.7" fill="#2a1438" />
        </g>
      ))}
      {capa('none', <path d="M0 108 Q23 101 46 108 T92 108 T138 108 T184 108 T230 108 T276 108 T322 108 T368 108 T414 108 T460 108 V120 H0 Z" className="fill-teal dark:fill-[#0f3f55]" />)}
    </div>
  )
}

/* ── Confeti ─────────────────────────────────────────────────────────────── */

type Forma = 'papel' | 'punto' | 'cinta' | 'nota'
interface Pieza {
  forma: Forma; x: number; y: number; t: number; vy: number
  fase: number; amp: number; giro: number; vGiro: number; vuelta: number; vVuelta: number; color: number; alfa: number
}

const FORMAS: Forma[] = ['papel', 'papel', 'papel', 'punto', 'cinta', 'nota']

/** Confeti que cae despacio dibujado en canvas, con alguna serpentina y nota musical. */
export function Confeti({ densidad = 1 }: { densidad?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const { modo } = useTheme()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const estilo = getComputedStyle(canvas)
    const colores = COMPARSA.map(n => `rgb(${estilo.getPropertyValue(`--c-${n}`).trim()})`)
    let ancho = 0
    let alto = 0
    let piezas: Pieza[] = []
    let raf = 0
    let ultimo = performance.now()

    const nueva = (yAleatoria: boolean): Pieza => {
      const t = 3 + Math.random() * 3.5
      return {
        forma: FORMAS[Math.floor(Math.random() * FORMAS.length)],
        x: Math.random() * ancho,
        y: yAleatoria ? Math.random() * alto : -20,
        t,
        vy: 10 + t * 4,
        fase: Math.random() * Math.PI * 2,
        amp: 8 + Math.random() * 18,
        giro: Math.random() * Math.PI * 2,
        vGiro: (Math.random() - 0.5) * 1.4,
        vuelta: Math.random() * Math.PI * 2,
        vVuelta: 1 + Math.random() * 2,
        color: Math.floor(Math.random() * colores.length),
        alfa: 0.35 + Math.random() * 0.4,
      }
    }

    const pintar = (p: Pieza) => {
      const { t } = p
      ctx.save()
      ctx.translate(p.x + Math.sin(p.fase) * p.amp, p.y)
      // Las notas se balancean pero no se ponen boca abajo
      ctx.rotate(p.forma === 'nota' ? Math.sin(p.giro) * 0.35 : p.giro)
      ctx.globalAlpha = p.alfa
      ctx.fillStyle = ctx.strokeStyle = colores[p.color]
      ctx.beginPath()
      if (p.forma === 'papel') {
        ctx.scale(1, Math.cos(p.vuelta))   // el papelillo da vueltas sobre sí mismo
        ctx.fillRect(-t * 0.9, -t * 0.55, t * 1.8, t * 1.1)
      } else if (p.forma === 'punto') {
        ctx.arc(0, 0, t * 0.55, 0, Math.PI * 2)
        ctx.fill()
      } else if (p.forma === 'cinta') {
        ctx.lineWidth = 1.6
        ctx.lineCap = 'round'
        for (let i = 0; i <= 16; i++) ctx.lineTo((i - 8) * t * 0.28, Math.sin(i * 0.95 + p.vuelta) * t * 0.6)
        ctx.stroke()
      } else {
        ctx.lineWidth = 1.4
        ctx.lineCap = 'round'
        ctx.ellipse(-t * 0.4, t * 0.9, t * 0.62, t * 0.46, -0.35, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.moveTo(t * 0.14, t * 0.8)
        ctx.lineTo(t * 0.14, -t * 1.3)
        ctx.quadraticCurveTo(t * 0.4, -t * 0.6, t, -t * 0.4)
        ctx.stroke()
      }
      ctx.restore()
    }

    const dibujar = (dt: number) => {
      ctx.clearRect(0, 0, ancho, alto)
      for (const p of piezas) {
        p.y += p.vy * dt
        p.fase += dt * 0.7
        p.giro += dt * p.vGiro
        p.vuelta += dt * p.vVuelta
        if (p.y > alto + 20) Object.assign(p, nueva(false))
        pintar(p)
      }
    }

    const redimensionar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      ancho = canvas.clientWidth
      alto = canvas.clientHeight
      canvas.width = ancho * dpr
      canvas.height = alto * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      piezas = Array.from({ length: Math.round(Math.min(80, (ancho * alto) / 18000 + 6) * densidad) }, () => nueva(true))
      dibujar(0)
    }

    const bucle = (ahora: number) => {
      const dt = Math.min((ahora - ultimo) / 1000, 0.05)
      ultimo = ahora
      dibujar(dt)
      raf = requestAnimationFrame(bucle)
    }

    const visibilidad = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !quieto) {
        ultimo = performance.now()
        raf = requestAnimationFrame(bucle)
      }
    }

    redimensionar()
    const ro = new ResizeObserver(redimensionar)
    ro.observe(canvas)
    document.addEventListener('visibilitychange', visibilidad)
    visibilidad()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      document.removeEventListener('visibilitychange', visibilidad)
    }
  }, [densidad, modo])

  return <canvas ref={ref} className="absolute inset-0 block w-full h-full" aria-hidden="true" />
}
