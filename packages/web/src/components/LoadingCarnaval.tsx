import { Confeti } from './Carnaval'
import { cn } from './ui/cn'

/* ── Carga de Carnaval ──────────────────────────────────────────────────────
   Antifaz con un abanico de plumas que se encienden en cadena (hacen de «barra
   de carga») y un ecualizador debajo: el Carnaval 2027 va de la música. */

const COLORES = ['violeta', 'primary', 'naranja', 'gold', 'teal', 'gold', 'naranja', 'primary', 'violeta'] as const
const PASO = 0.13 // s entre pluma y pluma
const PLUMAS = COLORES.map((color, i) => {
  const lado = Math.abs(i - 4)
  return { color, ang: (i - 4) * 21, largo: 66 - lado * 3.5, i }
})
const CICLO = PLUMAS.length * PASO + 1.4

const pluma = (h: number) =>
  `M0 0 C-5 ${-h * 0.3} -13 ${-h * 0.74} 0 ${-h} C13 ${-h * 0.74} 5 ${-h * 0.3} 0 0 Z`

const NOTAS = [
  { x: 10, y: 96, d: 0, color: 'teal' }, { x: 128, y: 92, d: 1.1, color: 'primary' }, { x: 122, y: 40, d: 2, color: 'violeta' },
] as const

const ECUALIZADOR = ['violeta', 'primary', 'naranja', 'gold', 'teal', 'primary', 'gold', 'teal', 'violeta', 'naranja', 'primary'] as const

export default function LoadingCarnaval({ alto }: { alto: string }) {
  return (
    <div className={cn('relative flex items-center justify-center h-full bg-bg overflow-hidden', alto)} aria-live="polite" aria-busy="true">
      <div className="absolute inset-0" aria-hidden="true"><Confeti densidad={0.8} /></div>
      <div className="relative flex flex-col items-center gap-4" role="status" aria-label="Cargando">
        <svg viewBox="0 0 140 124" className="antifaz-loader w-56 h-48 overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="antifaz" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgb(var(--c-primary))" />
              <stop offset="100%" stopColor="rgb(var(--c-violeta))" />
            </linearGradient>
          </defs>

          {/* abanico: primero las de fuera, para que la central quede delante */}
          {[...PLUMAS].sort((a, b) => Math.abs(b.ang) - Math.abs(a.ang)).map(p => (
            <g key={p.i} transform={`translate(70 86) rotate(${p.ang})`}>
              <g className="pluma" style={{ animationDelay: `${p.i * PASO}s`, animationDuration: `${CICLO}s` }}>
                <path d={pluma(p.largo + 12)} fill={`rgb(var(--c-${p.color}))`} />
                <path d={`M0 -20 V${-p.largo - 4}`} stroke="#fff" strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round" />
                <circle cx="0" cy={-p.largo + 3} r="3.4" fill="#fff" fillOpacity="0.9" />
                <circle cx="0" cy={-p.largo + 3} r="1.7" fill={`rgb(var(--c-${p.color}))`} />
              </g>
            </g>
          ))}

          {/* antifaz: los ojos son huecos (evenodd) sobre un fondo del color de la página */}
          <ellipse cx="50" cy="91" rx="12" ry="8" fill="rgb(var(--c-bg))" />
          <ellipse cx="90" cy="91" rx="12" ry="8" fill="rgb(var(--c-bg))" />
          <path fillRule="evenodd" fill="url(#antifaz)" stroke="rgb(var(--c-gold))" strokeWidth="2" strokeLinejoin="round"
            d="M20 78 C34 68 56 70 70 80 C84 70 106 68 120 78 C124 100 111 116 94 114 C82 112 77 102 70 102 C63 102 58 112 46 114 C29 116 16 100 20 78 Z
               M37 91 C42 82 56 82 62 93 C55 100 42 99 37 91 Z M103 91 C98 82 84 82 78 93 C85 100 98 99 103 91 Z" />
          {/* pedrería */}
          <path d="M70 72 L75.5 80 L70 90 L64.5 80 Z" fill="rgb(var(--c-gold-light))" stroke="rgb(var(--c-gold))" strokeWidth="1" className="joya" />
          {[[30, 80], [42, 76.6], [54, 77.4], [86, 77.4], [98, 76.6], [110, 80]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="1.7" fill="#fff" fillOpacity="0.9" />
          ))}

          {NOTAS.map(n => (
            <g key={n.x} transform={`translate(${n.x} ${n.y})`}>
              <g className="nota" style={{ animationDelay: `${n.d}s` }} fill={`rgb(var(--c-${n.color}))`} stroke={`rgb(var(--c-${n.color}))`}>
                <ellipse cx="0" cy="0" rx="3.4" ry="2.5" transform="rotate(-20)" stroke="none" />
                <path d="M2.8 -1 V-12 Q4 -8 8 -7" fill="none" strokeWidth="1.6" strokeLinecap="round" />
              </g>
            </g>
          ))}
        </svg>

        <div className="flex flex-col items-center gap-3">
          <div className="ecualizador" aria-hidden="true">
            {ECUALIZADOR.map((color, i) => (
              <span key={i} style={{ background: `rgb(var(--c-${color}))`, animationDelay: `${-((i * 0.37) % 1.1)}s`, animationDuration: `${0.8 + (i % 4) * 0.13}s` }} />
            ))}
          </div>
          <p className="text-sm font-semibold tracking-wide text-text-secondary">Cargando…</p>
        </div>
      </div>

      <style>{`
        .antifaz-loader .pluma { animation-name: pluma; animation-timing-function: ease-in-out; animation-iteration-count: infinite; opacity: 0.28; }
        @keyframes pluma { 0%, 100% { opacity: 0.28; transform: scale(0.9); } 10%, 72% { opacity: 1; transform: scale(1); } }
        .antifaz-loader .joya { transform-box: fill-box; transform-origin: center; animation: joya 1.8s ease-in-out infinite; }
        @keyframes joya { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.18); } }
        .antifaz-loader .nota { opacity: 0; animation: nota 3s ease-out infinite; }
        @keyframes nota { 0% { opacity: 0; transform: translateY(6px) rotate(-8deg); } 25% { opacity: 1; } 100% { opacity: 0; transform: translateY(-22px) rotate(10deg); } }
        .ecualizador { display: flex; align-items: flex-end; gap: 4px; height: 26px; }
        .ecualizador span { width: 5px; height: 100%; border-radius: 3px; transform-origin: bottom; animation: ecualizador 1s ease-in-out infinite alternate; }
        @keyframes ecualizador { from { transform: scaleY(0.18); } to { transform: scaleY(1); } }
        @media (prefers-reduced-motion: reduce) {
          .antifaz-loader .pluma, .antifaz-loader .nota { animation: none; opacity: 1; }
          .antifaz-loader .joya { animation: none; }
          .ecualizador span { animation: none; transform: scaleY(0.6); }
          .ecualizador span:nth-child(even) { transform: scaleY(1); }
        }
      `}</style>
    </div>
  )
}
