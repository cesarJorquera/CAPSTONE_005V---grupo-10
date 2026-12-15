// src/utils/practicas.js
// U4-01: arma una práctica de la Unidad 4 desde sus bancos, sin pantalla (recibe datos, devuelve datos).
// El resultado tiene el formato de una tarea de la Unidad 1, así que la juega TareaRunner:
//   { id, titulo, codigo, assessmentType, minutos, pasos: [explica, ...ejercicios, resumen] }
// Los ejercicios van sin ayuda (sin pista ni reintento): al responder se muestra la respuesta
// correcta y su explicación.
import { mezclar } from './lectura.js'

/**
 * @param {object} practica  ver src/data/ruta/unidad4/practicas.js
 * @param {Function} azar    para pruebas repetibles
 */
export function armarPractica(practica, azar = Math.random) {
  const pasos = []
  if (practica.intro) {
    pasos.push({ id: practica.intro.id, tipo: 'explica', ejercicio: { texto: practica.intro.texto } })
  }
  (practica.bloques || []).forEach(bloque => {
    // De cada bloque se eligen `cantidad` grupos al azar, en orden mezclado (en el banco las
    // oraciones alternan hecho y opinión; mezclarlas evita que se adivine por el orden)
    const indices = mezclar(bloque.grupos.map((_, i) => i), azar)
      .slice(0, Math.min(bloque.cantidad, bloque.grupos.length))
    indices.forEach(i => {
      bloque.grupos[i].forEach(paso => pasos.push({ ...paso, conAyuda: false }))
    })
  })
  if (practica.resumen) {
    pasos.push({ id: practica.resumen.id, tipo: 'resumen', ejercicio: { puntos: practica.resumen.puntos } })
  }
  return {
    id: practica.id,
    titulo: practica.titulo,
    codigo: practica.codigo,
    assessmentType: practica.assessmentType,
    minutos: practica.minutos,
    pasos
  }
}

/**
 * Copia de una tarea con las alternativas mezcladas: opciones de "elegir" y razones del Semáforo
 * (salvo los ejercicios con `ordenFijo`). La respuesta que se guarda es el texto elegido, así que
 * la mezcla no cambia cómo se corrige ni cómo se lee en el Leo Dash.
 */
export function mezclarAlternativas(tarea, azar = Math.random) {
  const pasos = tarea.pasos.map(paso => {
    const e = paso.ejercicio || {}
    if (e.ordenFijo) return paso
    if (paso.tipo === 'elegir' && Array.isArray(e.opciones)) {
      const orden = mezclar(e.opciones.map((_, i) => i), azar)
      return { ...paso, ejercicio: { ...e, opciones: orden.map(i => e.opciones[i]), correcta: orden.indexOf(e.correcta) } }
    }
    if (paso.tipo === 'semaforo' && Array.isArray(e.razones)) {
      const orden = mezclar(e.razones.map((_, i) => i), azar)
      return { ...paso, ejercicio: { ...e, razones: orden.map(i => e.razones[i]), correcta: orden.indexOf(e.correcta) } }
    }
    return paso
  })
  return { ...tarea, pasos }
}
