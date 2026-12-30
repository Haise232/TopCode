// Supabase singleton
export { initSupabase, getSupabase, actualizarPromedio } from './lib/supabase'
export { onBroadcast, sendBroadcast } from './lib/realtime'

// Types
export type {
  Usuario,
  UsuarioPublico,
  Nota,
  Mensaje,
  MensajePrivado,
  Apunte,
  EventoCalendario,
  Actividad,
  ActividadEstado,
  Anuncio,
  HorarioClase,
  Falta,
  Prompt,
  PromptCategoria,
  PromptModelo,
  ForoPost,
  ForoRespuesta,
} from './lib/types'

// Cache
export { cacheGet, cacheSet, cacheInvalidate, cacheInvalidatePrefix } from './lib/cache'

// Temporadas (temas por fecha)
export type { Tema } from './lib/temporada'
export { diasHasta, temaDeTemporada } from './lib/temporada'
export { actoCarnaval, carnavalDe, cuentaAtrasCarnaval, esCarnaval, esTemporadaCarnaval, martesDeCarnaval } from './lib/carnaval'

// Constants
export type { ClaseId, ClaseInfo } from './constants/clases'
export { CLASES, CLASE_UNICA, claseInfo } from './constants/clases'
export type { TipoEvento } from './constants/tiposEvento'
export { TIPOS_EVENTO, TIPOS_ACTIVIDAD, TIPOS_EXAMEN, esTipoActividad, fechaLimiteEvento } from './constants/tiposEvento'
export type { Materia } from './constants/materias'
export { MATERIAS } from './constants/materias'

// Hooks
export { useDataInit } from './hooks/useDataInit'
export { useEventos } from './hooks/useEventos'
export { useEventosEstado } from './hooks/useEventosEstado'
export type { UseEventosEstadoReturn } from './hooks/useEventosEstado'
export { useTelegramVinculo } from './hooks/useTelegramVinculo'
export type { CodigoTelegram } from './hooks/useTelegramVinculo'
export { useActividades } from './hooks/useActividades'
export { useHomeDatos } from './hooks/useHomeDatos'
export { useHorario } from './hooks/useHorario'
export { useFaltas, PESO_JUSTIFICADA, pesoFalta } from './hooks/useFaltas'
export type { FaltaInput } from './hooks/useFaltas'
export { usePublicMensajes, usePrivateMensajes } from './hooks/useMensajes'
export { useNotas } from './hooks/useNotas'
export { usePrompts } from './hooks/usePrompts'
export type { PromptInput } from './hooks/usePrompts'
export { useForoPosts, useForoPost } from './hooks/useForo'
