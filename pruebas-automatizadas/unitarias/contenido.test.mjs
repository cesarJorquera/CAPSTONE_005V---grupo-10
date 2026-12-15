// Pruebas de contenido: revisan que los textos y ejercicios de las 4 unidades estén completos
// y sean coherentes (cada respuesta correcta existe, no hay ids repetidos, etc.).
// Un error de contenido aquí sería un ejercicio imposible de responder para el estudiante.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import unidad1 from '../../src/data/ruta/unidad1.js'
import unidad2 from '../../src/data/ruta/unidad2.js'
import unidad3 from '../../src/data/ruta/unidad3.js'
import unidad4 from '../../src/data/ruta/unidad4.js'
import { armarPractica } from '../../src/utils/practicas.js'
import { esCorrecta } from '../../src/utils/lectura.js'
import { pasosDe, respuestaCorrecta, semilla } from './ayudas.mjs'

const PUNTUACION = /^[.,;:!?]$/

/** Revisa un ejercicio con el formato de TareaRunner (Unidades 1, 2 y 4). Devuelve los problemas encontrados. */
function problemasDelPaso(paso) {
  const e = paso.ejercicio || {}
  const p = []
  switch (paso.tipo) {
    case 'explica':
      if (!e.texto) p.push('explica sin texto')
      if (e.evidencia && e.evidencia.some(i => !e.palabras || i >= e.palabras.length)) p.push('evidencia fuera de rango')
      break
    case 'resumen':
      if (!Array.isArray(e.puntos) || !e.puntos.length) p.push('resumen sin puntos')
      break
    case 'elegir':
      if (!Array.isArray(e.opciones) || e.opciones.length < 2) p.push('menos de 2 opciones')
      else {
        if (!(e.correcta >= 0 && e.correcta < e.opciones.length)) p.push('correcta fuera de rango')
        if (new Set(e.opciones).size !== e.opciones.length) p.push('opciones repetidas')
      }
      break
    case 'vf':
      if (typeof e.correcta !== 'boolean') p.push('verdadero/falso sin respuesta booleana')
      break
    case 'tocar':
      if (!Array.isArray(e.correctas) || !e.correctas.length) p.push('tocar sin correctas')
      else if (e.correctas.some(i => i >= e.palabras.length || PUNTUACION.test(e.palabras[i]))) p.push('tocar apunta a un signo o fuera del texto')
      break
    case 'escribir':
      if (!(e.correcta >= 0 && e.correcta < e.palabras.length)) p.push('escribir con correcta fuera de rango')
      else if (PUNTUACION.test(e.palabras[e.correcta])) p.push('escribir apunta a un signo')
      break
    case 'clasificar': {
      const cajas = (e.cajas || []).map(c => c.id)
      if (cajas.length < 2) p.push('clasificar con menos de 2 cajas')
      if ((e.fichas || []).some(f => !cajas.includes(f.caja))) p.push('ficha con caja inexistente')
      break
    }
    case 'semaforo':
      if (!['confiable', 'dudosa', 'no_confiable'].includes(e.nivel)) p.push('semáforo con nivel inválido')
      if (!(e.correcta >= 0 && e.correcta < (e.razones || []).length)) p.push('semáforo con razón correcta fuera de rango')
      ;['tipo', 'quien', 'fecha', 'origen', 'texto'].forEach(k => { if (!e.fuente || !e.fuente[k]) p.push('fuente sin ' + k) })
      break
    default:
      p.push('tipo desconocido: ' + paso.tipo)
  }
  return p.map(m => `${paso.id}: ${m}`)
}

/** Revisa una lectura (Unidad 3 y desafío de la Unidad 4). */
function problemasDeLectura(nodo) {
  const p = []
  if (!nodo.variantes.length) p.push(nodo.id + ': sin variantes')
  nodo.variantes.forEach(v => {
    const habilidades = new Set(v.banco.map(q => q.habilidad))
    ;(nodo.habilidadesObligatorias || []).forEach(h => { if (!habilidades.has(h)) p.push(`${v.id}: falta una pregunta de la habilidad obligatoria ${h}`) })
    if (v.banco.length < nodo.preguntasPorJugada) p.push(`${v.id}: el banco tiene menos preguntas que las de una jugada`)
    v.banco.forEach(q => {
      if (!esCorrecta(q, respuestaCorrecta(q))) p.push(`${q.id}: su propia respuesta correcta no se acepta como correcta`)
      if (q.tipo === 'evidencia') {
        q.evidencia.forEach(o => {
          const existe = o.length === 2
            ? v.parrafos[o[0]] && v.parrafos[o[0]][o[1]] !== undefined
            : v.documentos && v.documentos[o[0]] && v.documentos[o[0]].parrafos[o[1]] && v.documentos[o[0]].parrafos[o[1]][o[2]] !== undefined
          if (!existe) p.push(`${q.id}: la oración de evidencia no existe en el texto`)
        })
      }
    })
  })
  return p
}

test('Unidad 1: 8 niveles, cada uno con su lección, y todos los ejercicios son válidos', () => {
  assert.equal(unidad1.nodos.length, 8)
  unidad1.nodos.forEach(n => assert.ok(unidad1.tareas[n.tareaId], 'nivel sin lección: ' + n.id))
  assert.deepEqual(pasosDe(unidad1.tareas).flatMap(problemasDelPaso), [])
})

test('Unidad 1: el camino termina en un desafío y tiene un nivel opcional', () => {
  assert.equal(unidad1.nodos[unidad1.nodos.length - 1].tipo, 'desafio')
  assert.equal(unidad1.nodos.filter(n => n.tipo === 'opcional').length, 1)
})

test('Unidad 2: 7 habilidades con 4 retos cada una (28 retos)', () => {
  assert.equal(unidad2.habilidades.length, 7)
  unidad2.habilidades.forEach(h => assert.equal(h.retos.length, 4, 'habilidad ' + h.id))
  assert.equal(Object.keys(unidad2.tareas).length, 28)
})

test('Unidad 2: todos los retos son válidos y terminan con un resumen', () => {
  assert.deepEqual(pasosDe(unidad2.tareas).flatMap(problemasDelPaso), [])
  Object.values(unidad2.tareas).forEach(t => assert.equal(t.pasos[t.pasos.length - 1].tipo, 'resumen', t.id))
})

test('Unidad 3: 6 lecturas, cada una con sus variantes de texto', () => {
  assert.equal(unidad3.nodos.length, 6)
  unidad3.nodos.forEach(n => assert.ok(n.variantes.length >= 2, n.id + ' tiene menos de 2 variantes'))
})

test('Unidad 3: cada pregunta acepta su respuesta correcta y la evidencia existe en el texto', () => {
  assert.deepEqual(unidad3.nodos.flatMap(problemasDeLectura), [])
})

test('Unidad 4: 8 niveles y cada uno tiene contenido', () => {
  assert.equal(unidad4.nodos.length, 8)
  unidad4.nodos.forEach(n => {
    const tiene = unidad4.tareas[n.tareaId] || unidad4.practicas[n.tareaId] || n.tareaId === unidad4.desafio.id
    assert.ok(tiene, 'nivel sin contenido: ' + n.id)
  })
})

test('Unidad 4: lecciones y prácticas armadas son válidas', () => {
  assert.deepEqual(pasosDe(unidad4.tareas).flatMap(problemasDelPaso), [])
  Object.values(unidad4.practicas).forEach(practica => {
    for (let s = 1; s <= 20; s++) {
      const armada = armarPractica(practica, semilla(s))
      assert.ok(armada.pasos.length >= 3, practica.id + ' quedó casi vacía')
      assert.deepEqual(armada.pasos.flatMap(problemasDelPaso), [])
      assert.ok(armada.pasos.every(p => p.tipo === 'explica' || p.tipo === 'resumen' || p.conAyuda === false), 'en las prácticas no hay pistas')
    }
  })
})

test('Unidad 4: "El debate" acepta cada respuesta correcta y su evidencia existe', () => {
  assert.deepEqual(problemasDeLectura(unidad4.desafio), [])
})

test('No hay identificadores repetidos entre las 4 unidades (el progreso se guarda por id)', () => {
  const ids = [
    ...pasosDe(unidad1.tareas).map(p => p.id),
    ...pasosDe(unidad2.tareas).map(p => p.id),
    ...unidad3.nodos.flatMap(n => n.variantes.flatMap(v => v.banco.map(q => q.id))),
    ...pasosDe(unidad4.tareas).map(p => p.id),
    ...Object.values(unidad4.practicas).flatMap(pr => pr.bloques.flatMap(b => b.grupos.flat().map(p => p.id))),
    ...unidad4.desafio.variantes.flatMap(v => v.banco.map(q => q.id))
  ]
  const repetidos = ids.filter((id, i) => ids.indexOf(id) !== i)
  assert.deepEqual(repetidos, [])
})

test('Cada unidad guarda su avance en un juego distinto', () => {
  const juegos = [unidad1.gameId, unidad2.gameId, unidad3.gameId, unidad4.gameId]
  assert.equal(new Set(juegos).size, 4)
})
