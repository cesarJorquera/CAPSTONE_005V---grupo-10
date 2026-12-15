// Pruebas de las reglas de avance: cuándo se aprueba una unidad y cuándo se abre la siguiente.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import unidad1 from '../../src/data/ruta/unidad1.js'
import unidad2 from '../../src/data/ruta/unidad2.js'
import unidad3 from '../../src/data/ruta/unidad3.js'
import unidad4 from '../../src/data/ruta/unidad4.js'
import { minimoParaAprobar } from '../../src/utils/lectura.js'
import { estadoDeNodos } from '../../src/components/ruta/progresoRuta.js'
import { contarPasos } from '../../src/utils/continuarInicio.js'
import {
  unidad2Aprobada, progresoUnidad3, estadoCaminoUnidad3, unidad3Aprobada, progresoUnidad4
} from '../../src/utils/progresoUnidades.js'

// Sesiones con la forma que entrega cargarProgresoNube
const retoPerfecto = id => ({ gameId: unidad2.gameId, textId: id, status: 'completed', totalQuestions: 1, correctAnswers: 1 })
const lectura = (id, score, status = 'completed', variante) => ({ gameId: unidad3.gameId, textId: id, status, score, details: variante ? { variante } : {} })
const lecturasAprobadas = () => unidad3.nodos.map(n => lectura(n.id, 100))

test('Mínimo para aprobar: 75% redondeado hacia arriba', () => {
  assert.equal(minimoParaAprobar(4), 3)
  assert.equal(minimoParaAprobar(6), 5)
  assert.equal(minimoParaAprobar(8), 6)
  assert.equal(minimoParaAprobar(10), 8)
})

test('Unidad 1: al comienzo solo el primer nivel está disponible', () => {
  const nodos = estadoDeNodos(unidad1.nodos, [])
  assert.equal(nodos[0].estado, 'disponible')
  assert.ok(nodos.slice(1).every(n => n.estado === 'bloqueado'))
})

test('Unidad 1: completar un nivel abre el siguiente', () => {
  const nodos = estadoDeNodos(unidad1.nodos, [unidad1.nodos[0].tareaId])
  assert.equal(nodos[0].estado, 'completado')
  assert.equal(nodos[1].estado, 'disponible')
  assert.equal(nodos[2].estado, 'bloqueado')
})

test('Unidad 1: el nivel opcional nunca bloquea el camino', () => {
  const i = unidad1.nodos.findIndex(n => n.tipo === 'opcional')
  const antes = unidad1.nodos.slice(0, i).map(n => n.tareaId)
  const nodos = estadoDeNodos(unidad1.nodos, antes)
  assert.equal(nodos[i].estado, 'disponible')
  assert.equal(nodos[i + 1].estado, 'disponible', 'el nivel después del opcional está abierto sin hacer el opcional')
})

test('Unidad 1: el contador de pasos no cuenta el nivel opcional', () => {
  const { hechos, total } = contarPasos(estadoDeNodos(unidad1.nodos, []))
  assert.equal(hechos, 0)
  assert.equal(total, 7)
})

test('Unidad 2: sin actividad no está aprobada', () => {
  assert.equal(unidad2Aprobada([]), false)
})

test('Unidad 2: se aprueba con 3 retos perfectos de 4 en cada habilidad', () => {
  const sesiones = unidad2.habilidades.flatMap(h => h.retos.slice(0, 3).map(r => retoPerfecto(r.id)))
  assert.equal(unidad2Aprobada(sesiones), true)
})

test('Unidad 2: no se aprueba si una habilidad tiene solo 2 retos perfectos', () => {
  const sesiones = unidad2.habilidades.flatMap((h, i) => h.retos.slice(0, i === 0 ? 2 : 3).map(r => retoPerfecto(r.id)))
  assert.equal(unidad2Aprobada(sesiones), false)
})

test('Unidad 2: un reto con un error no cuenta como perfecto', () => {
  const sesiones = unidad2.habilidades.flatMap(h => h.retos.slice(0, 3).map(r => ({ ...retoPerfecto(r.id), totalQuestions: 2, correctAnswers: 1 })))
  assert.equal(unidad2Aprobada(sesiones), false)
})

test('Unidad 3: una lectura se aprueba con 75% o más', () => {
  const id = unidad3.nodos[0].id
  assert.equal(progresoUnidad3([lectura(id, 74)])[id].aprobada, false)
  assert.equal(progresoUnidad3([lectura(id, 75)])[id].aprobada, true)
})

test('Unidad 3: una lectura abandonada no cuenta, aunque tenga buen puntaje', () => {
  const id = unidad3.nodos[0].id
  const p = progresoUnidad3([lectura(id, 100, 'abandoned')])[id]
  assert.equal(p.aprobada, false)
  assert.equal(p.intentos, 0)
})

test('Unidad 3: guarda el mejor puntaje y las versiones del texto ya vistas', () => {
  const id = unidad3.nodos[0].id
  const p = progresoUnidad3([lectura(id, 50, 'completed', 'a'), lectura(id, 83, 'completed', 'b'), lectura(id, 60, 'completed', 'a')])[id]
  assert.equal(p.mejorPuntaje, 83)
  assert.equal(p.intentos, 3)
  assert.deepEqual(p.variantesVistas.sort(), ['a', 'b'])
  assert.equal(p.ultimaVariante, 'a')
})

test('Unidad 3: cada lectura se abre al aprobar la anterior', () => {
  const primera = unidad3.nodos[0].id
  const camino = estadoCaminoUnidad3(progresoUnidad3([lectura(primera, 90)]))
  assert.equal(camino[0].estado, 'aprobada')
  assert.equal(camino[1].estado, 'disponible')
  assert.ok(camino.slice(2).every(n => n.estado === 'bloqueada'))
})

test('Unidad 3: la cuenta docente puede abrir todas las lecturas', () => {
  const camino = estadoCaminoUnidad3(progresoUnidad3([]), true)
  assert.ok(camino.every(n => n.estado === 'disponible'))
})

test('Unidad 3 aprobada (abre la Unidad 4) solo con todas sus lecturas aprobadas', () => {
  assert.equal(unidad3Aprobada(lecturasAprobadas()), true)
  assert.equal(unidad3Aprobada(lecturasAprobadas().slice(1)), false)
})

test('Unidad 4: las lecciones cuentan como hechas al terminarlas', () => {
  const tarea = unidad4.nodos[0].tareaId
  const p = progresoUnidad4([{ gameId: unidad4.gameId, textId: tarea, status: 'completed' }])
  assert.ok(p.completadas.includes(tarea))
})

test('Unidad 4: "El debate" se aprueba desde 75%', () => {
  const id = unidad4.desafio.id
  const s = score => ({ gameId: unidad4.gameId, textId: id, status: 'completed', score, details: {} })
  assert.equal(progresoUnidad4([s(70)]).desafio.aprobada, false)
  assert.equal(progresoUnidad4([s(70)]).completadas.includes(id), false)
  assert.equal(progresoUnidad4([s(80)]).desafio.aprobada, true)
  assert.equal(progresoUnidad4([s(80)]).completadas.includes(id), true)
})

test('El progreso de una unidad no se mezcla con el de otra', () => {
  const ajena = { gameId: unidad1.gameId, textId: unidad3.nodos[0].id, status: 'completed', score: 100 }
  assert.equal(progresoUnidad3([ajena])[unidad3.nodos[0].id].aprobada, false)
})
