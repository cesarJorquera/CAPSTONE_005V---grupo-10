// Cliente de Supabase falso para las pruebas. Cada prueba decide qué responde
// asignando globalThis.supabaseFalso (ver pruebas/tracker.test.mjs).
const proxy = new Proxy({}, {
  get(_, nombre) {
    return globalThis.supabaseFalso[nombre]
  }
})

export const supabaseConfigurado = true
export const supabase = proxy
