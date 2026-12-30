import { useState } from 'react'
import { CalendarDays, Check, ClipboardCheck, Eye, EyeOff } from 'lucide-react'
import { MuestraTema, useTheme } from '../../contexts/ThemeContext'
import { TEMAS, cuentaAtrasDe, infoTema, saludoDe, temaDeTemporada, type Tema } from '../../lib/temporada'
import { CuentaAtras, LogoMarca, Nombre, TarjetaForm } from '../acceso/Marca'
import Loading from '../Loading'
import MediaBadge from '../notas/MediaBadge'
import SelectorModo from '../SelectorModo'
import { Adorno, Gorro, Guirnalda, Paisaje, Particulas } from '../Temporada'
import { Seccion } from '../ui/Seccion'
import { cn } from '../ui/cn'
import { FOCO, SUPERFICIE } from '../ui/estilos'

const MUESTRAS = ['bg-primary', 'bg-gold', 'bg-teal', 'bg-surface-2', 'bg-bg']

const MARCO = 'relative overflow-hidden rounded-2xl border border-ov/[0.1] bg-bg text-text-primary shadow-card'

/** Miniatura de Inicio con las piezas reales del tema. */
function EscenaInicio({ tema }: { tema: Tema }) {
  const cuenta = cuentaAtrasDe(tema)
  return (
    <div className={cn(MARCO, 'h-[380px]')}>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, var(--bg-top), rgb(var(--c-bg)) 55%, var(--bg-bottom))' }} />
      <Particulas />
      <Guirnalda />
      <div className="relative z-10 p-5 pt-9 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-text-muted">
              <Adorno size={14} className="text-gold-light" />{saludoDe(tema) ?? 'Buenos días'}
            </p>
            <p className="mt-1 text-3xl font-extrabold tracking-tight">Inicio</p>
          </div>
          <div className="relative shrink-0">
            <span className="w-12 h-12 rounded-xl flex items-center justify-center bg-primary/15 font-bold text-primary-light">A</span>
            <Gorro className="-top-3.5 -left-2 w-8 -rotate-12" />
          </div>
        </div>
        {cuenta && (
          <p className="flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold bg-gold/15 text-gold-light">
            <Adorno size={18} />{cuenta.texto}
          </p>
        )}
        <div className={cn(SUPERFICIE, 'divide-y divide-ov/[0.07]')}>
          {[{ Icon: ClipboardCheck, texto: 'Entrega de ejemplo', nota: 9.5 }, { Icon: CalendarDays, texto: 'Examen de ejemplo', nota: 7.2 }].map(({ Icon, texto, nota }) => (
            <div key={texto} className="flex items-center gap-3 px-4 py-3">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary/10 text-primary-light"><Icon size={15} aria-hidden="true" /></span>
              <span className="flex-1 min-w-0 truncate text-sm font-medium">{texto}</span>
              <MediaBadge value={nota} />
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <span className="rounded-xl px-4 py-2 text-sm font-semibold text-white bg-primary-dark">Principal</span>
          <span className="rounded-xl px-4 py-2 text-sm font-semibold bg-ov/[0.05] text-text-secondary">Secundario</span>
        </div>
      </div>
    </div>
  )
}

/** Miniatura de la pantalla de acceso. */
function EscenaAcceso() {
  return (
    <div className={cn(MARCO, 'h-[380px] bg-surface-2')}>
      <Particulas />
      <Guirnalda />
      <Paisaje className="h-28" />
      <div className="relative z-10 p-5 pt-10 flex flex-col gap-4">
        <div className="flex items-center gap-3"><LogoMarca /><Nombre /></div>
        <CuentaAtras className="self-start" />
        <TarjetaForm>
          <p className="text-lg font-extrabold tracking-tight">Hola de nuevo</p>
          <span className="mt-3 block rounded-xl py-2.5 text-center text-sm font-semibold text-white bg-primary-dark">Entrar</span>
        </TarjetaForm>
      </div>
    </div>
  )
}

/** Pestaña «Diseños» del panel de admin: ver cada tema y probarlo en toda la web sin que lo vean los demás. */
export default function Disenos() {
  const { tema, vista, setVista } = useTheme()
  const [elegido, setElegido] = useState<Tema>(tema)
  const enLaWeb = temaDeTemporada()
  const info = infoTema(elegido)
  const probando = vista === elegido

  return (
    <div className="flex flex-col gap-8">
      <Seccion titulo="Temas" subtitulo="La web cambia sola según la fecha. Lo que pruebes aquí solo lo ves tú, en esta pestaña del navegador."
        extra={<SelectorModo />}>
        <div role="radiogroup" aria-label="Tema" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TEMAS.map(t => {
            const { nombre, fechas } = infoTema(t)
            const activo = elegido === t
            return (
              <button key={t} type="button" role="radio" aria-checked={activo} onClick={() => setElegido(t)}
                className={cn(SUPERFICIE, 'flex flex-col p-4 text-left transition-shadow hover:shadow-card-hover', FOCO, activo && 'ring-2 ring-primary')}>
                <MuestraTema tema={t} className="flex items-center gap-1.5">
                  {MUESTRAS.map(m => <span key={m} className={cn('w-5 h-5 rounded-full border border-ov/[0.12]', m)} />)}
                  <Adorno size={18} className="ml-auto text-gold-light" />
                </MuestraTema>
                <p className="mt-3 text-sm font-bold text-text-primary">{nombre}</p>
                <p className="mt-0.5 flex flex-wrap items-center justify-between gap-x-2 text-xs text-text-muted">
                  {fechas}
                  {enLaWeb === t && (
                    <span className="inline-flex items-center gap-1 font-semibold text-teal-light"><Check size={12} aria-hidden="true" />En la web ahora</span>
                  )}
                </p>
              </button>
            )
          })}
        </div>
      </Seccion>

      <Seccion titulo={info.nombre} subtitulo="Inicio, acceso y pantalla de carga"
        extra={
          <button type="button" onClick={() => setVista(probando ? null : elegido)}
            className={cn('inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-[filter,background-color]', FOCO,
              probando ? 'bg-ov/[0.06] text-text-secondary hover:bg-ov/[0.1]' : 'bg-primary-dark text-white hover:brightness-110')}>
            {probando ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
            {probando ? 'Dejar de probar' : 'Probar en toda la web'}
          </button>
        }>
        {/* `key`: al cambiar de tema se montan de nuevo y los canvas leen los colores nuevos */}
        <MuestraTema key={elegido} tema={elegido} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <EscenaInicio tema={elegido} />
          <EscenaAcceso />
          <div className={cn(MARCO, 'h-[380px] md:col-span-2 lg:col-span-1')}><Loading tema={elegido} muestra /></div>
        </MuestraTema>
      </Seccion>
    </div>
  )
}
