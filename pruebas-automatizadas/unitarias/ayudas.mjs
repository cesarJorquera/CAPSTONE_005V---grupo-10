// Utilidades comunes de las pruebas.

/** Generador pseudoaleatorio con semilla (para que las pruebas sean repetibles). */
export function semilla(n) {
  let s = n >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

/** Respuesta correcta de una pregunta de lectura (Unidades 3 y 4), según su tipo. */
export function respuestaCorrecta(p) {
  switch (p.tipo) {
    case 'elegir':
    case 'vf':
      return p.correcta
    case 'tocar':
      return [...p.correctas]
    case 'clasificar':
      return Object.fromEntries(p.fichas.map((f, i) => [i, f.caja]))
    case 'ordenar':
      return p.elementos.map((_, i) => i)
    case 'evidencia':
      return { opcion: p.correcta, oracion: p.evidencia[0] }
    case 'semaforo':
      return { nivel: p.nivel, razon: p.correcta }
    default:
      return undefined
  }
}

/** Todos los pasos de un conjunto de tareas ({ id: { pasos } }). */
export function pasosDe(tareas) {
  return Object.values(tareas).flatMap(t => t.pasos.map(p => ({ tarea: t.id, ...p })))
}
