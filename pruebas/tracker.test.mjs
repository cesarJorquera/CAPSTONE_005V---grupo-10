// Pruebas del registro de progreso (src/utils/supabaseProgress.js) con un Supabase falso.
// Comprueban que una caída de red durante el guardado no deja la partida bloqueada (MEJ-04).
import { test } from 'node:test'
import assert from 'node:assert/strict'

/** Supabase falso en memoria. `fallar(tabla, n)` hace fallar las próximas n escrituras. */
function crearSupabaseFalso() {
  const estado = { sesiones: [], respuestas: [], fallas: { game_sessions: 0, game_responses: 0 } }
  const errorRed = () => ({ message: 'Fallo de red simulado', code: 'NETWORK' })
  const cliente = {
    auth: { getUser: async () => ({ data: { user: { id: 'alumno-1' } }, error: null }) },
    from(tabla) {
      return {
        insert(fila) {
          const ejecutar = () => {
            if (estado.fallas[tabla] > 0) { estado.fallas[tabla]--; return { data: null, error: errorRed() } }
            if (tabla === 'game_sessions') {
              const id = estado.sesiones.length + 1
              estado.sesiones.push({ id, ...fila, status: 'in_progress' })
              return { data: { id }, error: null }
            }
            const repetida = estado.respuestas.some(r =>
              r.session_id === fila.session_id && r.item_id === fila.item_id && r.attempt_number === fila.attempt_number)
            if (repetida) return { data: null, error: { message: 'duplicada', code: '23505' } }
            estado.respuestas.push(fila)
            return { data: null, error: null }
          }
          return {
            select: () => ({ single: async () => ejecutar() }),
            then: (ok, mal) => Promise.resolve(ejecutar()).then(ok, mal)
          }
        },
        update(cambios) {
          return {
            eq: async (_, id) => {
              const sesion = estado.sesiones.find(s => s.id === id)
              Object.assign(sesion, cambios)
              return { error: null }
            }
          }
        }
      }
    },
    fallar(tabla, n = 1) { estado.fallas[tabla] = n }
  }
  return { cliente, estado }
}

const { createGameProgressTracker } = await import('../src/utils/supabaseProgress.js')

const respuesta = (i, ok = true) => ({
  itemId: 'p' + i, isCorrect: ok, attemptNumber: 1, assessmentType: 'reading_skill', assessmentCode: 'x', answer: {}
})

test('guarda todas las respuestas y completa la partida', async () => {
  const { cliente, estado } = crearSupabaseFalso()
  globalThis.supabaseFalso = cliente
  const tracker = createGameProgressTracker({ gameId: 6, contentId: 'u3-noticia', totalQuestions: 3 })
  for (let i = 1; i <= 3; i++) await tracker.record(respuesta(i))
  await tracker.complete()
  assert.equal(estado.respuestas.length, 3)
  assert.equal(estado.sesiones[0].status, 'completed')
})

test('si falla una respuesta, al reintentar se guarda todo y no se duplica nada', async () => {
  const { cliente, estado } = crearSupabaseFalso()
  globalThis.supabaseFalso = cliente
  const tracker = createGameProgressTracker({ gameId: 6, contentId: 'u3-noticia', totalQuestions: 4 })
  await tracker.record(respuesta(1))
  await tracker.record(respuesta(2))
  cliente.fallar('game_responses', 1)
  await assert.rejects(tracker.record(respuesta(3)))
  // Como hace LecturaUnidad3 al pulsar "Terminar" de nuevo: reenvía todas
  for (let i = 1; i <= 4; i++) await tracker.record(respuesta(i))
  await tracker.complete()
  assert.deepEqual(estado.respuestas.map(r => r.item_id), ['p1', 'p2', 'p3', 'p4'])
  assert.equal(estado.sesiones[0].status, 'completed')
})

test('no completa la partida mientras quede una respuesta sin guardar', async () => {
  const { cliente, estado } = crearSupabaseFalso()
  globalThis.supabaseFalso = cliente
  const tracker = createGameProgressTracker({ gameId: 5, contentId: 'u1-verbos', totalQuestions: 2 })
  await tracker.record(respuesta(1))
  cliente.fallar('game_responses', 1)
  await assert.rejects(tracker.record(respuesta(2)))
  await assert.rejects(tracker.complete())
  assert.equal(estado.sesiones[0].status, 'in_progress')
  await tracker.record(respuesta(2)) // reintento, como "Comprobar" en TareaRunner
  await tracker.complete()
  assert.equal(estado.sesiones[0].status, 'completed')
})

test('si no se pudo crear la partida, se vuelve a intentar en la siguiente respuesta', async () => {
  const { cliente, estado } = crearSupabaseFalso()
  globalThis.supabaseFalso = cliente
  cliente.fallar('game_sessions', 1)
  const tracker = createGameProgressTracker({ gameId: 7, contentId: 'u4-debate', totalQuestions: 1 })
  await assert.rejects(tracker.record(respuesta(1)))
  await tracker.record(respuesta(1))
  await tracker.complete()
  assert.equal(estado.sesiones.length, 1)
  assert.equal(estado.respuestas.length, 1)
  assert.equal(estado.sesiones[0].status, 'completed')
})

test('abandonar cierra la partida aunque haya quedado una respuesta sin guardar', async () => {
  const { cliente, estado } = crearSupabaseFalso()
  globalThis.supabaseFalso = cliente
  const tracker = createGameProgressTracker({ gameId: 5, contentId: 'u1-verbos', totalQuestions: 2 })
  cliente.fallar('game_responses', 1)
  await assert.rejects(tracker.record(respuesta(1)))
  await tracker.abandon()
  assert.equal(estado.sesiones[0].status, 'abandoned')
})
