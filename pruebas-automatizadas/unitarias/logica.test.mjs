// Pruebas de la lógica de los ejercicios: sorteos, mezclas y corrección de respuestas.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import unidad3 from '../../src/data/ruta/unidad3.js'
import unidad4 from '../../src/data/ruta/unidad4.js'
import {
  mezclar, sortearVariante, sortearPreguntas, prepararPregunta, esCorrecta, estaRespondida, valorInicial
} from '../../src/utils/lectura.js'
import { mezclarAlternativas } from '../../src/utils/practicas.js'
import { primerNombre, inicial } from '../../src/utils/nombre.js'
import { haceCuanto } from '../../src/utils/continuarInicio.js'
import { respuestaCorrecta, semilla } from './ayudas.mjs'

const todasLasPreguntas = [
  ...unidad3.nodos.flatMap(n => n.variantes.flatMap(v => v.banco)),
  ...unidad4.desafio.variantes.flatMap(v => v.banco)
]

test('Mezclar no pierde ni repite elementos', () => {
  const lista = [1, 2, 3, 4, 5, 6]
  for (let s = 1; s <= 30; s++) assert.deepEqual([...mezclar(lista, semilla(s))].sort(), lista)
})

test('Mezclar alternativas mantiene la misma respuesta correcta', () => {
  Object.values(unidad4.tareas).forEach(tarea => {
    for (let s = 1; s <= 10; s++) {
      const mezclada = mezclarAlternativas(tarea, semilla(s))
      tarea.pasos.forEach((paso, i) => {
        const e = paso.ejercicio || {}
        const m = mezclada.pasos[i].ejercicio || {}
        if (paso.tipo === 'elegir') assert.equal(m.opciones[m.correcta], e.opciones[e.correcta], paso.id)
        if (paso.tipo === 'semaforo') assert.equal(m.razones[m.correcta], e.razones[e.correcta], paso.id)
      })
    }
  })
})

test('Los ejercicios con orden fijo no se mezclan', () => {
  const tarea = { pasos: [{ id: 'x', tipo: 'elegir', ejercicio: { opciones: ['a', 'b', 'c'], correcta: 0, ordenFijo: true } }] }
  for (let s = 1; s <= 10; s++) assert.deepEqual(mezclarAlternativas(tarea, semilla(s)).pasos[0].ejercicio.opciones, ['a', 'b', 'c'])
})

test('El texto de una lectura no se repite en la jugada siguiente', () => {
  unidad3.nodos.forEach(nodo => {
    nodo.variantes.forEach(anterior => {
      for (let s = 1; s <= 10; s++) assert.notEqual(sortearVariante(nodo, [], anterior.id, semilla(s)).id, anterior.id, nodo.id)
    })
  })
})

test('Primero se sortea un texto que el estudiante aún no ha leído', () => {
  const nodo = unidad3.nodos.find(n => n.variantes.length >= 3)
  const vistas = nodo.variantes.slice(0, -1).map(v => v.id)
  const sinLeer = nodo.variantes[nodo.variantes.length - 1].id
  for (let s = 1; s <= 10; s++) assert.equal(sortearVariante(nodo, vistas, vistas[0], semilla(s)).id, sinLeer)
})

test('Cada jugada incluye las habilidades obligatorias y la cantidad justa de preguntas', () => {
  unidad3.nodos.forEach(nodo => {
    nodo.variantes.forEach(variante => {
      for (let s = 1; s <= 10; s++) {
        const preguntas = sortearPreguntas(nodo, variante, semilla(s))
        assert.equal(preguntas.length, Math.min(nodo.preguntasPorJugada, variante.banco.length), variante.id)
        ;(nodo.habilidadesObligatorias || []).forEach(h => assert.ok(preguntas.some(q => q.habilidad === h), `${variante.id} sin ${h}`))
      }
    })
  })
})

test('Un ejercicio de ordenar nunca aparece ya ordenado', () => {
  const pregunta = { tipo: 'ordenar', elementos: ['a', 'b', 'c'] }
  for (let s = 1; s <= 200; s++) {
    const orden = prepararPregunta(pregunta, semilla(s)).orden
    assert.ok(!orden.every((v, i) => v === i))
  }
})

test('Cada pregunta de lectura acepta su respuesta correcta', () => {
  todasLasPreguntas.forEach(q => assert.ok(esCorrecta(q, respuestaCorrecta(q)), q.id))
})

test('Una respuesta vacía nunca cuenta como correcta ni como respondida', () => {
  todasLasPreguntas.forEach(q => {
    const vacia = valorInicial(q)
    assert.equal(estaRespondida(q, vacia), false, q.id)
    assert.equal(esCorrecta(q, vacia), false, q.id)
  })
})

test('Una alternativa equivocada se corrige como incorrecta', () => {
  todasLasPreguntas.filter(q => q.tipo === 'elegir').forEach(q => {
    const otra = (q.correcta + 1) % q.opciones.length
    assert.equal(esCorrecta(q, otra), false, q.id)
  })
})

test('Semáforo: acertar el nivel pero no la razón no basta', () => {
  todasLasPreguntas.filter(q => q.tipo === 'semaforo').forEach(q => {
    const otraRazon = (q.correcta + 1) % q.razones.length
    assert.equal(esCorrecta(q, { nivel: q.nivel, razon: otraRazon }), false, q.id)
  })
})

test('Saludo: primer nombre con mayúscula inicial', () => {
  assert.equal(primerNombre('ANDRÉS PABLO QUIROZ'), 'Andrés')
  assert.equal(primerNombre('maría-josé pérez'), 'María-José')
  assert.equal(primerNombre('  '), '')
  assert.equal(inicial('cristian matus'), 'C')
})

test('Tiempo transcurrido en palabras', () => {
  const ahora = 10_000_000
  assert.equal(haceCuanto(ahora, ahora), 'hace un momento')
  assert.equal(haceCuanto(ahora - 60_000, ahora), 'hace 1 minuto')
  assert.equal(haceCuanto(ahora - 5 * 60_000, ahora), 'hace 5 minutos')
  assert.equal(haceCuanto(ahora - 2 * 3_600_000, ahora), 'hace 2 horas')
})
