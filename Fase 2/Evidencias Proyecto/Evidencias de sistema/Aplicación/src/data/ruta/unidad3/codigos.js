// src/data/ruta/unidad3/codigos.js
// U3-01: códigos de habilidad y ayudas para escribir el contenido de la Unidad 3.

// Habilidad (sorteo) → assessment_code. Los de lectura son los mismos de la Unidad 2
// (src/utils/assessment.js → readingQuestionAssessment) y los de lenguaje los de la Unidad 1,
// para poder comparar en el Leo Dash.
export const COD = {
  idea_principal: 'reading.identificar_idea_principal',
  idea_parrafo: 'reading.identificar_idea_principal',
  causa_efecto: 'reading.identificar_causa_efecto',
  inferencia: 'reading.hacer_inferencias',
  detalle_especifico: 'reading.identificar_detalles_especificos',
  proposito: 'reading.identificar_proposito_intencion',
  comparar_fuentes: 'reading.comparar_fuentes',
  tono: 'reading.reconocer_tono',
  secuencia: 'reading.ordenar_secuencia',
  vocabulario: 'reading.vocabulario_contexto',
  integrar: 'reading.integrar_informacion',
  conector: 'language.connector',
  caracterizacion: 'language.adjective',
  tipo_texto: 'text.instructivo'
}

/** Tipo de evaluación (assessment_type) según el código. */
export function tipoEvaluacion(codigo) {
  if (String(codigo).startsWith('language.')) return 'basic_concept'
  if (String(codigo).startsWith('text.')) return 'text_type'
  return 'reading_skill'
}

/** Separa una oración en palabras y signos, como los muestra la pregunta de tocar. */
export function separarPalabras(oracion) {
  return oracion.match(/\d+(?:[.:]\d+)*|[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+|[^\s]/g) || []
}

/**
 * Arma los datos de una pregunta de tocar a partir de una oración del texto:
 * devuelve { palabras, correctas } con los índices de las palabras objetivo
 * (si una palabra se repite, se toma la primera aparición que no se haya usado).
 */
export function tocar(oracion, objetivos) {
  const palabras = separarPalabras(oracion)
  const usadas = new Set()
  const correctas = objetivos.map(objetivo => {
    const indice = palabras.findIndex((p, i) => p === objetivo && !usadas.has(i))
    if (indice === -1) throw new Error('Unidad 3: la palabra "' + objetivo + '" no está en: ' + oracion)
    usadas.add(indice)
    return indice
  })
  return { palabras, correctas }
}
