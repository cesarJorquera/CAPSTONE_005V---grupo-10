// src/utils/progresoUnidades.js
// Progreso de las unidades a partir de las sesiones guardadas (cargarProgresoNube), sin pantalla.
// U3-01: se usa para desbloquear la Unidad 3 y para el estado de su camino.
// U4-01: también la Unidad 4 (se abre al aprobar la Unidad 3).
import unidad2 from '@/data/ruta/unidad2.js'
import unidad3 from '@/data/ruta/unidad3.js'
import unidad4 from '@/data/ruta/unidad4.js' // U4-01

// Misma regla que RutaUnidad2.vue: una habilidad se aprueba con 3 retos perfectos de 4.
const RETOS_PARA_APROBAR_HABILIDAD = 3

/** ¿Aprobó la Unidad 2 completa (todas sus habilidades)? */
export function unidad2Aprobada(sesiones = []) {
  const aprobadas = new Set(
    sesiones
      .filter(s =>
        Number(s.gameId) === unidad2.gameId &&
        s.status === 'completed' &&
        s.totalQuestions > 0 &&
        s.correctAnswers === s.totalQuestions
      )
      .map(s => s.textId)
  )
  return unidad2.habilidades.every(habilidad =>
    habilidad.retos.filter(reto => aprobadas.has(reto.id)).length >= RETOS_PARA_APROBAR_HABILIDAD
  )
}

/**
 * Estado de cada nodo de la Unidad 3:
 *  { mejorPuntaje, aprobada, intentos, variantesVistas, ultimaVariante }
 * Una lectura se aprueba con score >= porcentajeAprobacion en una sesión completada.
 * El score lo calcula la base (trigger actualizar_resumen_sesion_juego).
 */
export function progresoUnidad3(sesiones = []) {
  const porNodo = {}
  unidad3.nodos.forEach(nodo => {
    porNodo[nodo.id] = { mejorPuntaje: null, aprobada: false, intentos: 0, variantesVistas: [], ultimaVariante: null }
  })
  sesiones
    .filter(s => Number(s.gameId) === unidad3.gameId && porNodo[s.textId])
    .forEach(s => {
      const estado = porNodo[s.textId]
      const variante = s.details && s.details.variante
      // La variante cuenta como vista aunque la lectura se haya abandonado
      if (variante) {
        if (!estado.variantesVistas.includes(variante)) estado.variantesVistas.push(variante)
        estado.ultimaVariante = variante // las sesiones vienen ordenadas por fecha de inicio
      }
      if (s.status !== 'completed') return
      estado.intentos++
      const puntaje = Number(s.score) || 0
      if (estado.mejorPuntaje === null || puntaje > estado.mejorPuntaje) estado.mejorPuntaje = puntaje
      if (puntaje >= unidad3.porcentajeAprobacion) estado.aprobada = true
    })
  return porNodo
}

/**
 * Estado de cada nodo en el camino: 'aprobada' | 'disponible' | 'bloqueada' | 'pronto'.
 * `todoAbierto` (cuenta docente) abre todas las lecturas que tengan contenido.
 */
export function estadoCaminoUnidad3(progreso, todoAbierto = false) {
  let anteriorAprobada = true
  return unidad3.nodos.map(nodo => {
    const p = progreso[nodo.id] || {}
    let estado
    if (!nodo.variantes.length) estado = 'pronto'
    else if (p.aprobada) estado = 'aprobada'
    else if (anteriorAprobada || todoAbierto) estado = 'disponible'
    else estado = 'bloqueada'
    anteriorAprobada = !!p.aprobada
    return { ...nodo, estado, progreso: p }
  })
}

// =====================================================================
// U4-01: Unidad 4 (Ojo crítico)
// =====================================================================

/** ¿Aprobó la Unidad 3 completa (todas las lecturas con contenido)? Abre la Unidad 4. */
export function unidad3Aprobada(sesiones = []) {
  const progreso = progresoUnidad3(sesiones)
  return unidad3.nodos
    .filter(nodo => nodo.variantes.length)
    .every(nodo => progreso[nodo.id] && progreso[nodo.id].aprobada)
}

/**
 * Progreso de la Unidad 4:
 *  - completadas: tareaIds hechos (lecciones, prácticas y opcional terminados; el desafío, solo aprobado)
 *  - desafio: { mejorPuntaje, aprobada, intentos, variantesVistas, ultimaVariante } de "El debate"
 */
export function progresoUnidad4(sesiones = []) {
  const desafio = unidad4.desafio
  const estado = { mejorPuntaje: null, aprobada: false, intentos: 0, variantesVistas: [], ultimaVariante: null }
  const completadas = new Set()
  sesiones
    .filter(s => Number(s.gameId) === unidad4.gameId)
    .forEach(s => {
      if (s.textId === desafio.id) {
        const variante = s.details && s.details.variante
        if (variante) {
          if (!estado.variantesVistas.includes(variante)) estado.variantesVistas.push(variante)
          estado.ultimaVariante = variante // las sesiones vienen ordenadas por fecha de inicio
        }
        if (s.status !== 'completed') return
        estado.intentos++
        const puntaje = Number(s.score) || 0
        if (estado.mejorPuntaje === null || puntaje > estado.mejorPuntaje) estado.mejorPuntaje = puntaje
        if (puntaje >= unidad4.porcentajeAprobacion) {
          estado.aprobada = true
          completadas.add(desafio.id)
        }
        return
      }
      if (s.status === 'completed') completadas.add(s.textId)
    })
  return { completadas: [...completadas], desafio: estado }
}
