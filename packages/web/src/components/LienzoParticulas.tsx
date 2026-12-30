import { useEffect, useRef } from 'react'
import { useTheme } from '../contexts/ThemeContext'

export interface Lienzo { ctx: CanvasRenderingContext2D; ancho: number; alto: number; colores: string[] }

/** Cómo son las partículas de un tema (constante de módulo: si cambia, el lienzo se reinicia). */
export interface Receta<P> {
  /** Variables de color del tema, sin el prefijo «--c-». */
  colores: readonly string[]
  cantidad: (ancho: number, alto: number) => number
  /** `repartida`: al empezar, en cualquier punto; si no, entrando por el borde. */
  nueva: (l: Lienzo, repartida: boolean) => P
  /** Avanza `dt` segundos; false = ha salido y hay que reponerla. */
  mover: (p: P, dt: number, l: Lienzo) => boolean
  /** Dibuja una partícula (el contexto se guarda y restaura fuera). */
  pintar: (p: P, l: Lienzo) => void
}

/**
 * Partículas decorativas en canvas a todo el contenedor (`relative`/`absolute`). Se paran con la
 * pestaña oculta y, con «reducir movimiento», se quedan quietas.
 */
export default function LienzoParticulas<P extends object>({ receta, densidad = 1 }: { receta: Receta<P>; densidad?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const { tema, modo } = useTheme()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const l: Lienzo = { ctx, ancho: 0, alto: 0, colores: [] }
    let particulas: P[] = []
    let raf = 0
    let ultimo = performance.now()

    const dibujar = (dt: number) => {
      ctx.clearRect(0, 0, l.ancho, l.alto)
      for (let i = 0; i < particulas.length; i++) {
        if (!receta.mover(particulas[i], dt, l)) particulas[i] = receta.nueva(l, false)
        ctx.save()
        receta.pintar(particulas[i], l)
        ctx.restore()
      }
    }

    // También es la primera pasada: el observador avisa nada más empezar, ya con data-mode y data-theme puestos
    const redimensionar = () => {
      const estilo = getComputedStyle(canvas)
      l.colores = receta.colores.map(n => `rgb(${estilo.getPropertyValue(`--c-${n}`).trim()})`)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      l.ancho = canvas.clientWidth
      l.alto = canvas.clientHeight
      canvas.width = l.ancho * dpr
      canvas.height = l.alto * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particulas = Array.from({ length: Math.round(receta.cantidad(l.ancho, l.alto) * densidad) }, () => receta.nueva(l, true))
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

    const ro = new ResizeObserver(redimensionar)
    ro.observe(canvas)
    document.addEventListener('visibilitychange', visibilidad)
    visibilidad()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      document.removeEventListener('visibilitychange', visibilidad)
    }
  }, [receta, densidad, tema, modo])

  return <canvas ref={ref} className="absolute inset-0 block w-full h-full" aria-hidden="true" />
}
