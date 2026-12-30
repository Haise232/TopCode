import { Corazones } from './SanValentin'
import { cn } from './ui/cn'

/* ── Carga de San Valentín ──────────────────────────────────────────────────
   Un corazón de cristal que late y se va llenando, y debajo el pulso que lo
   acompaña, a modo de barra de carga. */

const CORAZON = 'M70 116 C34 88 14 68 14 44 C14 26 27.5 14 43 14 C54.5 14 64.5 20.5 70 31 C75.5 20.5 85.5 14 97 14 C112.5 14 126 26 126 44 C126 68 106 88 70 116 Z'
/** Ola que se repite cada 70 unidades, para que el desplazamiento no tenga costuras. */
const OLA = 'M-140 0 q17.5 -9 35 0 t35 0 t35 0 t35 0 t35 0 t35 0 t35 0 t35 0 V130 H-140 Z'
const PULSO = 'M0 14 H34 L39 8 L44 14 H54 L60 24 L68 2 L75 20 L79 14 H92 L97 9 L102 14 H140'

export default function LoadingSanValentin({ alto }: { alto: string }) {
  return (
    <div className={cn('relative flex items-center justify-center h-full bg-bg overflow-hidden', alto)} aria-live="polite" aria-busy="true">
      <div className="absolute inset-0" aria-hidden="true"><Corazones densidad={0.8} /></div>
      <div className="relative flex flex-col items-center gap-4" role="status" aria-label="Cargando">
        <svg viewBox="0 0 140 126" className="corazon-loader w-48 h-44 overflow-visible" aria-hidden="true">
          <defs>
            <clipPath id="corazon-vaso"><path d={CORAZON} /></clipPath>
            <linearGradient id="corazon-lleno" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(var(--c-rosa))" />
              <stop offset="100%" stopColor="rgb(var(--c-primary))" />
            </linearGradient>
          </defs>
          <g className="latido">
            <path d={CORAZON} fill="rgb(var(--c-primary) / 0.12)" />
            <g clipPath="url(#corazon-vaso)">
              <g className="nivel">
                <path className="ola ola-atras" d={OLA} fill="rgb(var(--c-rosa) / 0.55)" />
                <path className="ola" d={OLA} fill="url(#corazon-lleno)" />
              </g>
            </g>
            <path d={CORAZON} fill="none" stroke="rgb(var(--c-primary))" strokeWidth="4" strokeLinejoin="round" />
            <path d="M27 45 C27 34 34 27 43 26.5" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="5" strokeLinecap="round" />
          </g>
        </svg>
        <svg viewBox="0 0 140 26" className="pulso w-36 h-7" aria-hidden="true" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d={PULSO} stroke="rgb(var(--c-ov) / 0.12)" />
          <path d={PULSO} pathLength="100" className="pulso-vivo" stroke="rgb(var(--c-primary))" />
        </svg>
        <p className="text-sm font-semibold tracking-wide text-text-secondary">Cargando…</p>
      </div>

      <style>{`
        .corazon-loader .latido { transform-origin: 70px 66px; animation: latido 1.3s ease-in-out infinite; }
        @keyframes latido { 0%, 45%, 100% { transform: scale(1); } 12% { transform: scale(1.06); } 24% { transform: scale(0.99); } 34% { transform: scale(1.04); } }
        .corazon-loader .nivel { animation: nivel 5.2s ease-in-out infinite; }
        @keyframes nivel { 0% { transform: translateY(112px); } 75%, 88% { transform: translateY(22px); } 100% { transform: translateY(112px); } }
        .corazon-loader .ola { animation: ola 1.8s linear infinite; }
        .corazon-loader .ola-atras { animation-duration: 2.7s; animation-direction: reverse; }
        @keyframes ola { to { transform: translateX(70px); } }
        .pulso .pulso-vivo { stroke-dasharray: 30 100; animation: pulso 1.3s linear infinite; }
        @keyframes pulso { from { stroke-dashoffset: 30; } to { stroke-dashoffset: -100; } }
        @media (prefers-reduced-motion: reduce) {
          .corazon-loader .latido, .corazon-loader .ola { animation: none; }
          .corazon-loader .nivel { animation: none; transform: translateY(45px); }
          .pulso .pulso-vivo { animation: none; stroke-dasharray: none; }
        }
      `}</style>
    </div>
  )
}
