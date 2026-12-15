// src/data/ruta/unidad4/codigos.js
// U4-01: códigos de habilidad y ayudas para escribir el contenido de la Unidad 4 (Ojo crítico).

// Habilidad → assessment_code (assessment_type 'reading_skill'). assessment_code no tiene
// restricción en la base, así que estos códigos nuevos no necesitan migración.
export const COD4 = {
  hecho_opinion: 'reading.hecho_opinion',
  tesis: 'reading.tesis_argumentos',
  argumento: 'reading.tesis_argumentos',
  argumento_debil: 'reading.evaluar_argumentos',
  comparar: 'reading.evaluar_argumentos',
  fuente: 'reading.confiabilidad_fuente',
  titulares: 'reading.titulares'
}

// Niveles del Semáforo de fuentes (el orden es el de los botones)
export const NIVELES_FUENTE = [
  { id: 'confiable', titulo: 'Confiable' },
  { id: 'dudosa', titulo: 'Dudosa' },
  { id: 'no_confiable', titulo: 'No confiable' }
]

// Errores de argumentación que enseña la lección 4 (alternativas de "Detecta el error")
export const ERRORES = ['Generaliza de más', 'Ataca a la persona', 'Todos lo hacen', 'Confunde coincidencia con causa']

/**
 * Separa una oración en palabras para los ejercicios de tocar de las lecciones
 * (formato de la Unidad 1: los signos . , ; : ! ? van aparte y no se pueden tocar).
 */
export function palabras(oracion) {
  return oracion.replace(/([.,;:!?])/g, ' $1').split(/\s+/).filter(Boolean)
}

/** Datos de un ejercicio de tocar: { palabras, correctas } con los índices de las palabras objetivo. */
export function tocarPalabras(oracion, objetivos) {
  const lista = palabras(oracion)
  const usadas = new Set()
  const correctas = objetivos.map(objetivo => {
    const i = lista.findIndex((p, k) => p === objetivo && !usadas.has(k))
    if (i === -1) throw new Error('Unidad 4: la palabra "' + objetivo + '" no está en: ' + oracion)
    usadas.add(i)
    return i
  })
  return { palabras: lista, correctas }
}
