// Pruebas del contenido y la lógica de las unidades (sin pantalla).
//  - Datos: ids únicos, respuestas correctas dentro de rango, evidencias que existen en el texto.
//  - Lógica: corrección, sorteo de variantes y preguntas, regla de aprobación (75%) y desbloqueos.
import { test } from 'node:test'
import assert from 'node:assert/strict'

const u1 = (await import('../src/data/ruta/unidad1.js')).default
const u2 = (await import('../src/data/ruta/unidad2.js')).default
const u3 = (await import('../src/data/ruta/unidad3.js')).default
const u4 = (await import('../src/data/ruta/unidad4.js')).default
const L = await import('../src/utils/lectura.js')
const { armarPractica, mezclarAlternativas } = await import('../src/utils/practicas.js')
const P = await import('../src/utils/progresoUnidades.js')

const EVALUABLES = ['tocar', 'elegir', 'vf', 'escribir', 'clasificar', 'semaforo']
const enRango = (v, n) => Number.isInteger(v) && v >= 0 && v < n

/** Respuesta correcta de una pregunta de lectura, en el formato que guarda la pantalla */
function valorCorrecto(p) {
  switch (p.tipo) {
    case 'elegir': case 'vf': return p.correcta
    case 'tocar': return [...p.correctas]
    case 'clasificar': return Object.fromEntries(p.fichas.map((f, i) => [i, f.caja]))
    case 'ordenar': return p.elementos.map((_, i) => i)
    case 'evidencia': return { opcion: p.correcta, oracion: p.evidencia[0] }
    case 'semaforo': return { nivel: p.nivel, razon: p.correcta }
  }
}

/** Revisa un paso de una tarea (Unidades 1, 2 y 4) */
function revisarPaso(paso) {
  const e = paso.ejercicio || {}
  const donde = paso.id
  switch (paso.tipo) {
    case 'elegir': assert.ok(enRango(e.correcta, e.opciones.length), donde); break
    case 'vf': assert.equal(typeof e.correcta, 'boolean', donde); break
    case 'tocar':
      assert.ok(e.correctas.length > 0, donde)
      e.correctas.forEach(i => assert.ok(enRango(i, e.palabras.length), donde))
      break
    case 'clasificar': {
      const cajas = e.cajas.map(c => c.id)
      e.fichas.forEach(f => assert.ok(cajas.includes(f.caja), donde + ': ' + f.texto))
      break
    }
    case 'semaforo': assert.ok(enRango(e.correcta, e.razones.length) && e.nivel, donde); break
  }
}

/** Revisa todas las variantes de un nodo con formato de lectura (Unidad 3 y "El debate") */
function revisarLectura(nodo, ids) {
  assert.ok(nodo.variantes.length > 0, nodo.id + ' sin variantes')
  for (const v of nodo.variantes) {
    assert.ok(!ids.has(v.id), 'id repetido ' + v.id); ids.add(v.id)
    const existe = o => (o.length === 3
      ? v.documentos?.[o[0]]?.parrafos?.[o[1]]?.[o[2]]
      : v.parrafos?.[o[0]]?.[o[1]]) !== undefined
    for (const h of nodo.habilidadesObligatorias || []) {
      assert.ok(v.banco.some(p => p.habilidad === h), `${v.id}: falta la habilidad ${h}`)
    }
    for (const p of v.banco) {
      assert.ok(!ids.has(p.id), 'id repetido ' + p.id); ids.add(p.id)
      assert.ok(p.codigo && p.explicacion, p.id + ': falta código o explicación')
      ;(p.evidencia || []).forEach(o => assert.ok(existe(o), `${p.id}: la oración ${o} no existe`))
      assert.ok(L.esCorrecta(p, valorCorrecto(p)), p.id + ': la respuesta correcta no se corrige como correcta')
    }
    for (let i = 0; i < 30; i++) {
      const preguntas = L.sortearPreguntas(nodo, v)
      assert.equal(preguntas.length, Math.min(nodo.preguntasPorJugada, v.banco.length), v.id)
    }
  }
}

test('Unidad 1: cada nodo tiene su tarea y cada ejercicio es válido', () => {
  for (const n of u1.nodos) assert.ok(u1.tareas[n.tareaId], n.tareaId)
  for (const t of Object.values(u1.tareas)) {
    assert.ok(t.pasos.some(p => EVALUABLES.includes(p.tipo)), t.id + ' sin ejercicios')
    t.pasos.forEach(revisarPaso)
  }
})

test('Unidad 2: 7 habilidades con 4 retos válidos cada una', () => {
  assert.equal(u2.habilidades.length, 7)
  for (const h of u2.habilidades) {
    assert.equal(h.retos.length, 4, h.id)
    h.retos.forEach(r => r.pasos.forEach(revisarPaso))
  }
})

test('Unidad 3: las 6 lecturas tienen contenido válido', () => {
  const ids = new Set()
  assert.equal(u3.nodos.length, 6)
  u3.nodos.forEach(n => revisarLectura(n, ids))
})

test('Unidad 4: lecciones, prácticas y "El debate" son válidos', () => {
  for (const n of u4.nodos) {
    if (n.lectura) continue
    assert.ok(u4.tareas[n.tareaId] || u4.practicas[n.tareaId], n.tareaId)
  }
  Object.values(u4.tareas).forEach(t => mezclarAlternativas(t).pasos.forEach(revisarPaso))
  for (const practica of Object.values(u4.practicas)) {
    for (let i = 0; i < 30; i++) {
      const tarea = armarPractica(practica)
      assert.ok(tarea.pasos.some(p => EVALUABLES.includes(p.tipo)), practica.id)
      tarea.pasos.forEach(revisarPaso)
    }
  }
  revisarLectura(u4.desafio, new Set())
})

test('al mezclar alternativas, la respuesta correcta sigue siendo la misma', () => {
  for (const t of Object.values(u4.tareas)) {
    for (const paso of t.pasos.filter(p => p.tipo === 'elegir')) {
      const mezclado = mezclarAlternativas({ pasos: [paso] }).pasos[0].ejercicio
      assert.equal(mezclado.opciones[mezclado.correcta], paso.ejercicio.opciones[paso.ejercicio.correcta], paso.id)
    }
  }
})

test('mínimo para aprobar: 75%', () => {
  assert.equal(L.minimoParaAprobar(6), 5)
  assert.equal(L.minimoParaAprobar(8), 6)
  assert.equal(L.minimoParaAprobar(10), 8)
})

test('no se repite el texto de la jugada anterior', () => {
  const nodo = u3.nodos[0]
  for (const ultima of nodo.variantes.map(v => v.id)) {
    for (let i = 0; i < 30; i++) assert.notEqual(L.sortearVariante(nodo, [], ultima).id, ultima)
  }
  const vistas = nodo.variantes.slice(0, -1).map(v => v.id)
  assert.equal(L.sortearVariante(nodo, vistas, vistas[0]).id, nodo.variantes.at(-1).id, 'primero una no vista')
})

test('ordenar nunca aparece ya ordenado', () => {
  const p = u3.nodos.flatMap(n => n.variantes).flatMap(v => v.banco).find(q => q.tipo === 'ordenar')
  for (let i = 0; i < 100; i++) {
    const orden = L.prepararPregunta(p).orden
    assert.ok(!orden.every((v, j) => v === j))
  }
})

// ---------- Progreso y desbloqueos ----------
const sesion = (gameId, textId, correctas, total, status = 'completed') =>
  ({ gameId, textId, status, correctAnswers: correctas, totalQuestions: total, score: Math.round((correctas / total) * 100), details: {} })

test('Unidad 2 aprobada con 3 retos perfectos de 4 en cada habilidad', () => {
  const casi = u2.habilidades.flatMap((h, i) => h.retos.slice(0, i === 0 ? 2 : 3).map(r => sesion(u2.gameId, r.id, 1, 1)))
  assert.equal(P.unidad2Aprobada(casi), false)
  const todas = u2.habilidades.flatMap(h => h.retos.slice(0, 3).map(r => sesion(u2.gameId, r.id, 1, 1)))
  assert.equal(P.unidad2Aprobada(todas), true)
})

test('Unidad 3: una lectura se aprueba con 75% o más, y solo si se terminó', () => {
  const id = u3.nodos[0].id
  assert.equal(P.progresoUnidad3([sesion(u3.gameId, id, 4, 6)])[id].aprobada, false) // 67%
  assert.equal(P.progresoUnidad3([sesion(u3.gameId, id, 5, 6)])[id].aprobada, true) // 83%
  assert.equal(P.progresoUnidad3([sesion(u3.gameId, id, 6, 8)])[id].aprobada, true) // 75%
  assert.equal(P.progresoUnidad3([sesion(u3.gameId, id, 6, 6, 'abandoned')])[id].aprobada, false)
})

test('Unidad 3: cada lectura se abre al aprobar la anterior', () => {
  const progreso = P.progresoUnidad3([sesion(u3.gameId, u3.nodos[0].id, 6, 6)])
  const estados = P.estadoCaminoUnidad3(progreso).map(n => n.estado)
  assert.deepEqual(estados.slice(0, 3), ['aprobada', 'disponible', 'bloqueada'])
  assert.ok(P.estadoCaminoUnidad3(progreso, true).every(n => n.estado !== 'bloqueada'), 'la docente ve todo abierto')
  assert.equal(P.unidad3Aprobada(u3.nodos.map(n => sesion(u3.gameId, n.id, 6, 6))), true)
})

test('Unidad 4: "El debate" cuenta como aprobado desde 75%', () => {
  const id = u4.desafio.id
  assert.equal(P.progresoUnidad4([sesion(u4.gameId, id, 7, 10)]).desafio.aprobada, false)
  assert.equal(P.progresoUnidad4([sesion(u4.gameId, id, 8, 10)]).desafio.aprobada, true)
})
