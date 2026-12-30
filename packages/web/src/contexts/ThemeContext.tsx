import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  aplicarTema, guardarModo, guardarVista, modoGuardado, temaDeTemporada, vistaGuardada, type Modo, type Tema,
} from '../lib/temporada'

interface ThemeContextValue {
  /** Tema que se está pintando: el de temporada o, si hay vista previa, el elegido. */
  tema: Tema
  /** Hay decoración de temporada (Navidad, Reyes, San Valentín o Carnaval). */
  fiesta: boolean
  /** Claro (por defecto) u oscuro; lo elige cada usuario y se recuerda en el navegador. */
  modo: Modo
  setModo: (modo: Modo) => void
  /** Vista previa de un tema (Admin → Diseños), solo en esta pestaña; null = automático. */
  vista: Tema | null
  setVista: (tema: Tema | null) => void
}

const ThemeContext = createContext<ThemeContextValue>({
  tema: 'clasico', fiesta: false, modo: 'claro', setModo: () => {}, vista: null, setVista: () => {},
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [temporada, setTemporada] = useState<Tema>(() => temaDeTemporada())
  const [vista, setVistaState] = useState<Tema | null>(() => vistaGuardada())
  const [modo, setModoState] = useState<Modo>(() => modoGuardado())
  const tema = vista ?? temporada

  // Una pestaña abierta varios días cambia de tema sola al entrar o salir de la temporada.
  useEffect(() => {
    const id = setInterval(() => setTemporada(temaDeTemporada()), 60 * 60 * 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => { aplicarTema(tema, modo) }, [tema, modo])

  const setModo = useCallback((m: Modo) => {
    guardarModo(m)
    setModoState(m)
  }, [])

  const setVista = useCallback((t: Tema | null) => {
    guardarVista(t)
    setVistaState(t)
  }, [])

  return (
    <ThemeContext.Provider value={{ tema, fiesta: tema !== 'clasico', modo, setModo, vista, setVista }}>
      {children}
    </ThemeContext.Provider>
  )
}

/** Pinta `children` con otro tema sin tocar el resto de la página (miniaturas de Admin → Diseños). */
export function MuestraTema({ tema, className, children }: { tema: Tema; className?: string; children: React.ReactNode }) {
  const padre = useContext(ThemeContext)
  const valor = useMemo(() => ({ ...padre, tema, fiesta: tema !== 'clasico' }), [padre, tema])
  return (
    <ThemeContext.Provider value={valor}>
      <div data-theme={tema} data-mode={padre.modo} className={className}>{children}</div>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
