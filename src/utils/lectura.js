// src/utils/lectura.js
// Lógica de las lecturas de la Unidad 3 (U3-01), sin pantalla: recibe datos y devuelve datos.
// U4-01: también el desafío de la Unidad 4 ("El debate"), que suma el tipo 'semaforo'.
//  - Sorteo de la variante de texto y de las preguntas de una jugada.
//  - Mezcla de alternativas, fichas y elementos para ordenar.
//  - Corrección de cada respuesta y su versión legible (revisión final y Leo Dash).

/** Copia mezclada de un arreglo (Fisher-Yates). `azar` permite pruebas repetibles. */
export function mezclar(lista, azar = Math.random) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(azar() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

/** Respuestas correctas necesarias para aprobar (75% redondeado hacia arriba: 5 de 6, 6 de 8). */
export function minimoParaAprobar(total, porcentaje = 75) {
  return Math.ceil((total * porcentaje) / 100)
}

/**
 * Elige la variante de texto de una jugada:
 *  1. primero una que el alumno no haya visto;
 *  2. nunca la misma de la jugada anterior (si hay más de una);
 *  3. si ya vio todas, cualquiera menos la anterior.
 */
export function sortearVariante(nodo, vistas = [], ultima = null, azar = Math.random) {
  const variantes = nodo.variantes || []
  if (!variantes.length) return null
  if (variantes.length === 1) return variantes[0]
  const distintas = variantes.filter(v => v.id !== ultima)
  const nuevas = distintas.filter(v => !vistas.includes(v.id))
  const candidatas = nuevas.length ? nuevas : distintas
  return candidatas[Math.floor(azar() * candidatas.length)]
}

/**
 * Elige las preguntas de una jugada: primero una por cada habilidad obligatoria del nodo,
 * luego completa al azar con el resto del banco. Se muestran en el orden del banco
 * (así siguen el orden del texto y la pregunta global queda cerca del final).
 */
export function sortearPreguntas(nodo, variante, azar = Math.random) {
  const banco = variante.banco || []
  const cantidad = Math.min(nodo.preguntasPorJugada || banco.length, banco.length)
  const elegidas = new Set()

  ;(nodo.habilidadesObligatorias || []).forEach(habilidad => {
    if (elegidas.size >= cantidad) return
    const opciones = banco.filter(p => p.habilidad === habilidad && !elegidas.has(p.id))
    if (opciones.length) elegidas.add(opciones[Math.floor(azar() * opciones.length)].id)
  })

  mezclar(banco.filter(p => !elegidas.has(p.id)), azar)
    .slice(0, cantidad - elegidas.size)
    .forEach(p => elegidas.add(p.id))

  return banco.filter(p => elegidas.has(p.id))
}

/**
 * Prepara una pregunta para mostrarla: agrega el orden mezclado de sus alternativas,
 * fichas o elementos. La respuesta del alumno siempre se guarda con los índices ORIGINALES,
 * así la corrección no depende de la mezcla.
 */
export function prepararPregunta(pregunta, azar = Math.random) {
  const indices = n => Array.from({ length: n }, (_, i) => i)
  const preparada = { ...pregunta }
  if (pregunta.tipo === 'elegir' || pregunta.tipo === 'evidencia') {
    preparada.orden = mezclar(indices(pregunta.opciones.length), azar)
  }
  if (pregunta.tipo === 'clasificar') {
    preparada.orden = mezclar(indices(pregunta.fichas.length), azar)
  }
  // U4-01: Semáforo de fuentes (desafío de la Unidad 4): se mezclan las razones
  if (pregunta.tipo === 'semaforo') {
    preparada.orden = mezclar(indices(pregunta.razones.length), azar)
  }
  if (pregunta.tipo === 'ordenar') {
    const n = pregunta.elementos.length
    let orden = mezclar(indices(n), azar)
    // Que no aparezca ya ordenado (con 2 o más elementos siempre hay otro orden posible)
    for (let intento = 0; intento < 10 && orden.every((v, i) => v === i); intento++) {
      orden = mezclar(indices(n), azar)
    }
    if (n > 1 && orden.every((v, i) => v === i)) orden = [...orden.slice(1), orden[0]]
    preparada.orden = orden
  }
  return preparada
}

/** Valor vacío de cada tipo (pregunta sin responder). */
export function valorInicial(pregunta) {
  switch (pregunta.tipo) {
    case 'tocar': return []
    case 'clasificar': return {}
    case 'ordenar': return []
    case 'evidencia': return { opcion: null, oracion: null }
    case 'semaforo': return { nivel: null, razon: null } // U4-01
    default: return null
  }
}

/** ¿La pregunta tiene una respuesta completa? (para los puntos de avance y el aviso al terminar) */
export function estaRespondida(pregunta, valor) {
  switch (pregunta.tipo) {
    case 'tocar': return Array.isArray(valor) && valor.length > 0
    case 'clasificar': return !!valor && pregunta.fichas.every((_, i) => valor[i] !== undefined)
    case 'ordenar': return Array.isArray(valor) && valor.length === pregunta.elementos.length && valor.every(v => v !== null && v !== undefined)
    case 'evidencia': return !!valor && valor.opcion !== null && Array.isArray(valor.oracion)
    case 'semaforo': return !!valor && valor.nivel !== null && valor.nivel !== undefined && valor.razon !== null && valor.razon !== undefined // U4-01
    default: return valor !== null && valor !== undefined
  }
}

// Oración como [párrafo, oración] o, en "El caso", [documento, párrafo, oración]
const mismaOracion = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => v === b[i])

/** ¿Es correcta la respuesta? */
export function esCorrecta(pregunta, valor) {
  if (!estaRespondida(pregunta, valor)) return false
  switch (pregunta.tipo) {
    case 'elegir':
      return valor === pregunta.correcta
    case 'vf':
      return valor === pregunta.correcta
    case 'tocar': {
      const c = pregunta.correctas
      return valor.length === c.length && c.every(i => valor.includes(i))
    }
    case 'clasificar':
      return pregunta.fichas.every((ficha, i) => valor[i] === ficha.caja)
    case 'ordenar':
      // valor[posición] = índice original del elemento puesto ahí
      return valor.every((indice, posicion) => indice === posicion)
    case 'evidencia':
      return valor.opcion === pregunta.correcta &&
        pregunta.evidencia.some(o => mismaOracion(o, valor.oracion))
    // U4-01: correcta solo si aciertan el nivel y la razón
    case 'semaforo':
      return valor.nivel === pregunta.nivel && valor.razon === pregunta.correcta
    default:
      return false
  }
}

/**
 * Oración del texto en palabras: "párrafo 2, oración 1".
 * En "El caso" (3 índices) agrega el documento: "Chat «Grupo 2°B oficial», párrafo 3, oración 1".
 */
export function nombreOracion(oracion, documentos = null) {
  if (oracion.length === 3) {
    const doc = documentos && documentos[oracion[0]]
    const nombre = doc ? doc.tipo + ' «' + doc.titulo + '»' : 'documento ' + (oracion[0] + 1)
    return nombre + ', párrafo ' + (oracion[1] + 1) + ', oración ' + (oracion[2] + 1)
  }
  return 'párrafo ' + (oracion[0] + 1) + ', oración ' + (oracion[1] + 1)
}

/** Respuesta del alumno en palabras (revisión final y campo `respuesta` del Leo Dash). */
export function respuestaLegible(pregunta, valor, documentos = null) {
  if (!estaRespondida(pregunta, valor)) return 'Sin responder'
  switch (pregunta.tipo) {
    case 'elegir':
      return pregunta.opciones[valor]
    case 'vf':
      return valor ? 'Verdadero' : 'Falso'
    case 'tocar':
      return [...valor].sort((a, b) => a - b).map(i => pregunta.palabras[i]).join(', ')
    case 'clasificar':
      return pregunta.fichas
        .map((ficha, i) => ficha.texto + ' → ' + (pregunta.cajas.find(c => c.id === valor[i]) || {}).titulo)
        .join(' · ')
    case 'ordenar':
      return valor.map((indice, posicion) => (posicion + 1) + '. ' + pregunta.elementos[indice]).join(' ')
    case 'evidencia':
      return pregunta.opciones[valor.opcion] + ' (evidencia: ' + nombreOracion(valor.oracion, documentos) + ')'
    case 'semaforo': // U4-01
      return nombreNivel(valor.nivel) + '. ' + pregunta.razones[valor.razon]
    default:
      return ''
  }
}

// U4-01: nombre de cada nivel del Semáforo de fuentes
const NOMBRES_NIVEL = { confiable: 'Confiable', dudosa: 'Dudosa', no_confiable: 'No confiable' }
function nombreNivel(nivel) {
  return NOMBRES_NIVEL[nivel] || String(nivel)
}

/** Respuesta correcta en palabras (revisión final). */
export function correctaLegible(pregunta, documentos = null) {
  switch (pregunta.tipo) {
    case 'elegir':
      return pregunta.opciones[pregunta.correcta]
    case 'vf':
      return pregunta.correcta ? 'Verdadero' : 'Falso'
    case 'tocar':
      return pregunta.correctas.map(i => pregunta.palabras[i]).join(', ')
    case 'clasificar':
      return pregunta.fichas
        .map(ficha => ficha.texto + ' → ' + pregunta.cajas.find(c => c.id === ficha.caja).titulo)
        .join(' · ')
    case 'ordenar':
      return pregunta.elementos.map((e, i) => (i + 1) + '. ' + e).join(' ')
    case 'evidencia':
      return pregunta.opciones[pregunta.correcta] + ' (evidencia: ' + nombreOracion(pregunta.evidencia[0], documentos) + ')'
    case 'semaforo': // U4-01
      return nombreNivel(pregunta.nivel) + '. ' + pregunta.razones[pregunta.correcta]
    default:
      return ''
  }
}
