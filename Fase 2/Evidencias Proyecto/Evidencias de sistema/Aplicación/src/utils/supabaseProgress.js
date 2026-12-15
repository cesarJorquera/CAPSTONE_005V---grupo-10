import { supabase } from './supabaseClient'

const assessmentTypes = new Set(['basic_concept', 'reading_skill', 'text_type', 'other'])

function requireSupabase() {
  if (!supabase) {
    throw new Error('Supabase no está configurado para guardar el progreso.')
  }
  return supabase
}

// U3-01: `details` (opcional) se suma a la sesión; la Unidad 3 guarda ahí la variante sorteada
// ({ variante: 'u3-noticia-a' }) para no repetir el mismo texto en la jugada siguiente.
async function crearSesion({ gameId, contentId, totalQuestions, mode, details }) {
  const client = requireSupabase()
  const { data: authData, error: authError } = await client.auth.getUser()
  if (authError) throw authError

  const userId = authData.user?.id
  if (!userId) {
    throw new Error('No hay un usuario autenticado para asociar el progreso.')
  }

  const { data, error } = await client
    .from('game_sessions')
    .insert({
      user_id: userId,
      game_id: gameId,
      content_id: contentId,
      total_questions: totalQuestions,
      // U3-01: antes era `details: mode ? { mode } : {}`; se mantiene igual cuando no viene `details`
      details: { ...(mode ? { mode } : {}), ...(details || {}) }
    })
    .select('id')
    .single()

  if (error) throw error
  return data.id
}

async function guardarRespuesta(sessionId, response) {
  const client = requireSupabase()
  const { error } = await client.from('game_responses').insert({
    session_id: sessionId,
    item_id: response.itemId,
    attempt_number: response.attemptNumber || 1,
    assessment_type: assessmentTypes.has(response.assessmentType)
      ? response.assessmentType
      : 'other',
    assessment_code: response.assessmentCode || null,
    answer: response.answer,
    is_correct: response.isCorrect
  })

  // MEJ-03: al retomar una partida puede que esa respuesta ya se haya guardado antes
  // de la caída. La base la rechaza por (session_id, item_id, attempt_number) repetido
  // (código 23505): significa "ya estaba guardada", no es un error.
  if (error && error.code !== '23505') throw error
}

async function cerrarSesion(sessionId, status) {
  const client = requireSupabase()
  const endedAt = new Date().toISOString()

  const { error } = await client
    .from('game_sessions')
    .update({
      status,
      ended_at: endedAt,
      completed_at: status === 'completed' ? endedAt : null
    })
    .eq('id', sessionId)

  if (error) throw error
}

/**
 * MEJ-03: ¿esa partida sigue abierta (in_progress)? Sirve para decidir si un
 * alumno que recargó la página puede retomarla. Si la base ya la cerró
 * (completada, abandonada o pasadas 24 horas), no se puede seguir escribiendo en ella.
 */
export async function sesionSigueEnCurso(sessionId) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('game_sessions')
    .select('status')
    .eq('id', sessionId)
    .maybeSingle()
  if (error) throw error
  return data?.status === 'in_progress'
}

/**
 * `resumeSessionId` (MEJ-03): si viene, NO se crea una partida nueva y las respuestas
 * siguen guardándose en esa. Así una partida interrumpida (recarga, el celular cierra
 * el navegador) no deja dos filas en game_sessions.
 */
export function createGameProgressTracker({ gameId, contentId, totalQuestions, mode, resumeSessionId, details }) {
  // MEJ-04: el tracker se recupera de una falla de red.
  //  - Si no se pudo crear la sesión, se vuelve a intentar en la próxima escritura.
  //  - Una escritura que falla ya no bloquea las siguientes: la cola sigue, y la respuesta
  //    se puede volver a enviar (si ya estaba guardada, la base responde 23505 y se da por guardada).
  //  - complete()/abandon() no cierran la partida mientras quede una respuesta sin guardar.
  let sessionPromise = null
  function obtenerSesion() {
    if (!sessionPromise) {
      sessionPromise = resumeSessionId
        ? Promise.resolve(resumeSessionId)
        : crearSesion({ gameId, contentId, totalQuestions, mode, details })
      sessionPromise.catch(error => {
        console.error('❌ No se pudo iniciar la sesión de juego en Supabase:', error)
        sessionPromise = null // se reintenta en la próxima escritura
      })
    }
    return sessionPromise
  }
  obtenerSesion()

  let pendingWrites = Promise.resolve()
  const sinGuardar = new Set() // respuestas cuya última escritura falló
  let closed = false

  function encolar(tarea) {
    const resultado = pendingWrites.then(tarea)
    pendingWrites = resultado.catch(() => {}) // una falla no bloquea la cola
    return resultado
  }

  async function cerrar(status) {
    if (closed) return
    await pendingWrites
    if (sinGuardar.size) {
      throw new Error('Quedan respuestas sin guardar; la partida no se cierra todavía.')
    }
    const sessionId = await obtenerSesion()
    await cerrarSesion(sessionId, status)
    closed = true
  }

  return {
    /** Identificador de la partida (para poder retomarla después). */
    sessionId() {
      return obtenerSesion()
    },

    async record(response) {
      if (closed) throw new Error('La partida ya está cerrada.')
      if (!response.itemId || typeof response.isCorrect !== 'boolean') {
        throw new Error('La respuesta necesita un identificador y un resultado válido.')
      }
      const clave = response.itemId + '#' + (response.attemptNumber || 1)
      return encolar(async () => {
        try {
          const sessionId = await obtenerSesion()
          await guardarRespuesta(sessionId, response)
          sinGuardar.delete(clave)
        } catch (error) {
          sinGuardar.add(clave)
          throw error
        }
      })
    },

    complete() {
      return cerrar('completed')
    },

    async abandon() {
      // Al abandonar no importa si quedó alguna respuesta sin guardar
      if (closed) return
      await pendingWrites
      const sessionId = await obtenerSesion()
      await cerrarSesion(sessionId, 'abandoned')
      closed = true
    }
  }
}

async function cerrarSesionesInterrumpidas(client, userId) {
  const staleBefore = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  const { data: sessions, error: sessionsError } = await client
    .from('game_sessions')
    .select('id')
    .eq('user_id', userId)
    .eq('status', 'in_progress')
    .lt('started_at', staleBefore)

  if (sessionsError) throw sessionsError
  if (!sessions.length) return

  const endedAt = new Date().toISOString()
  for (const session of sessions) {
    const { error } = await client
      .from('game_sessions')
      .update({
        status: 'abandoned',
        ended_at: endedAt,
        completed_at: null
      })
      .eq('id', session.id)

    if (error) throw error
  }
}

export async function cargarProgresoNube() {
  const client = requireSupabase()
  const { data: authData, error: authError } = await client.auth.getUser()
  if (authError) throw authError

  const userId = authData.user?.id
  if (!userId) {
    throw new Error('No hay un usuario autenticado para cargar el progreso personal.')
  }

  await cerrarSesionesInterrumpidas(client, userId)

  const { data: sessions, error: sessionsError } = await client
    .from('game_sessions')
    // U3-01: se agrega `details` (variante sorteada de la Unidad 3)
    .select('id, game_id, content_id, correct_answers, total_questions, score, answered_count, status, started_at, ended_at, details')
    .eq('user_id', userId)
    .order('started_at', { ascending: true })

  if (sessionsError) throw sessionsError
  if (!sessions.length) return []

  const sessionIds = sessions.map(session => session.id)
  const { data: responses, error: responsesError } = await client
    .from('game_responses')
    .select('session_id, item_id, assessment_type, assessment_code, answer, is_correct, attempt_number, answered_at')
    .in('session_id', sessionIds)
    .order('answered_at', { ascending: true })

  if (responsesError) throw responsesError

  const responsesBySession = new Map()
  responses.forEach(response => {
    const items = responsesBySession.get(response.session_id) || []
    items.push(response)
    responsesBySession.set(response.session_id, items)
  })

  return sessions.map(session => {
    const sessionResponses = responsesBySession.get(session.id) || []
    return {
      gameId: session.game_id,
      textId: session.content_id,
      correctAnswers: session.correct_answers,
      totalQuestions: session.total_questions,
      score: session.score,
      answeredCount: session.answered_count,
      completed: session.status === 'completed',
      status: session.status,
      details: session.details || {},
      date: session.ended_at || session.started_at,
      respuestas: sessionResponses,
      errores: sessionResponses
        .filter(response => !response.is_correct)
        .map(response => ({
          itemId: response.item_id,
          assessmentType: response.assessment_type,
          assessmentCode: response.assessment_code,
          answer: response.answer
        }))
    }
  })
}
