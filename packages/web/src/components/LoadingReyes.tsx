import { Caramelos, CoronaReal } from './Reyes'
import { cn } from './ui/cn'

/* ── Carga de Reyes ─────────────────────────────────────────────────────────
   Un roscón visto desde arriba: la fruta escarchada se va colocando en círculo
   (hace de rueda de carga) alrededor de la corona de cartón. */

const N = 10
const PASO = 0.14 // s entre fruta y fruta
const CICLO = N * PASO + 1.4
const COLORES = ['rgb(var(--c-rubi))', 'rgb(var(--c-teal))', '#f27a1e', 'rgb(var(--c-purpura))', 'rgb(var(--c-gold))']

const FRUTAS = Array.from({ length: N }, (_, i) => ({ ang: (i * 360) / N, color: COLORES[i % COLORES.length] }))
/** Borde irregular del bollo: un círculo con doce lomos suaves. */
const MASA = Array.from({ length: 72 }, (_, i) => {
  const a = (i * Math.PI) / 36
  const r = 50 + Math.sin(a * 12) * 1.5
  return `${i ? 'L' : 'M'}${(70 + r * Math.cos(a)).toFixed(1)} ${(66 + r * Math.sin(a)).toFixed(1)}`
}).join(' ') + ' Z'
const AZUCAR = Array.from({ length: 34 }, (_, i) => {
  const a = i * 2.399, r = 26 + ((i * 7) % 20)
  return { x: 70 + r * Math.cos(a), y: 66 + r * Math.sin(a), g: (i * 37) % 90 }
})
const HUECO = 'M88 66 a18 18 0 1 0 -36 0 a18 18 0 1 0 36 0 Z'

export default function LoadingReyes({ alto }: { alto: string }) {
  return (
    <div className={cn('relative flex items-center justify-center h-full bg-bg overflow-hidden', alto)} aria-live="polite" aria-busy="true">
      <div className="absolute inset-0" aria-hidden="true"><Caramelos densidad={0.8} /></div>
      <div className="relative flex flex-col items-center gap-3" role="status" aria-label="Cargando">
        <div className="relative w-52 h-52" aria-hidden="true">
          <svg viewBox="0 0 140 136" className="roscon w-full h-full">
            <defs>
              <radialGradient id="masa" cx="70" cy="66" r="52" gradientUnits="userSpaceOnUse">
                <stop offset="34%" stopColor="#b9692a" />
                <stop offset="62%" stopColor="#f0b562" />
                <stop offset="82%" stopColor="#dd943f" />
                <stop offset="100%" stopColor="#a95c22" />
              </radialGradient>
            </defs>
            <circle cx="70" cy="70.5" r="50" fill="rgb(var(--c-ov) / 0.12)" />
            <path d={`${MASA} ${HUECO}`} fillRule="evenodd" fill="url(#masa)" />
            {/* aro de nata */}
            <circle cx="70" cy="66" r="19.5" fill="none" stroke="#fff6e4" strokeWidth="3.4" strokeDasharray="5 1.2" strokeLinecap="round" />
            {AZUCAR.map((z, i) => <rect key={i} x={z.x} y={z.y} width="2.1" height="2.1" rx="0.5" fill="#fff" fillOpacity="0.9" transform={`rotate(${z.g} ${z.x} ${z.y})`} />)}
            {FRUTAS.map((f, i) => (
              <g key={i} transform={`rotate(${f.ang} 70 66) translate(70 30)`}>
                <g className="fruta" style={{ animationDelay: `${i * PASO}s`, animationDuration: `${CICLO}s` }}>
                  <ellipse rx="8.4" ry="4.8" fill={f.color} />
                  <ellipse cx="-2" cy="-1.5" rx="3.6" ry="1.2" fill="#fff" fillOpacity="0.5" />
                </g>
              </g>
            ))}
          </svg>
          <CoronaReal className="corona-carga left-1/2 top-[48.5%] w-14 -ml-7 -mt-6" />
        </div>
        <p className="text-sm font-semibold tracking-wide text-text-secondary">Cargando…</p>
      </div>

      <style>{`
        .roscon .fruta { opacity: 0.12; animation-name: fruta; animation-timing-function: ease-out; animation-iteration-count: infinite; }
        @keyframes fruta { 0% { opacity: 0.12; transform: scale(1.7); } 8%, 78% { opacity: 1; transform: scale(1); } 100% { opacity: 0.12; transform: scale(1); } }
        .corona-carga { animation: corona-carga 2.4s ease-in-out infinite; }
        @keyframes corona-carga { 0%, 100% { transform: translateY(2px) rotate(-4deg); } 50% { transform: translateY(-3px) rotate(4deg); } }
        @media (prefers-reduced-motion: reduce) {
          .roscon .fruta { animation: none; opacity: 1; }
          .corona-carga { animation: none; }
        }
      `}</style>
    </div>
  )
}
