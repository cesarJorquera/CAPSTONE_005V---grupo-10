// Pruebas de extremo a extremo (e2e) de Leo Perfecto.
// Recorren la aplicación compilada en un navegador real (Chromium), con un servidor que simula
// Supabase. Cada caso imprime OK o FALLA; al final se guardan resultados/resultados.json y capturas.
// Ejecución: ver pruebas-automatizadas/README.md
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import unidad1 from '../../src/data/ruta/unidad1.js'
import unidad2 from '../../src/data/ruta/unidad2.js'
import unidad3 from '../../src/data/ruta/unidad3.js'
import unidad4 from '../../src/data/ruta/unidad4.js'
import { APP, PC, CELULAR, lanzar, abrir, registro, sesionesGuardadas, texto, ruta, desborde } from './lib.mjs'

const CARPETA = new URL('./resultados/', import.meta.url)
mkdirSync(CARPETA, { recursive: true })
const foto = (p, nombre, completa = false) => p.screenshot({ path: fileURLToPath(new URL(nombre + '.png', CARPETA)), fullPage: completa })

const resultados = []
function caso(id, grupo, descripcion, ok, detalle = '') {
  resultados.push({ id, grupo, descripcion, ok: !!ok, detalle })
  console.log(`${ok ? 'OK   ' : 'FALLA'} ${id} ${descripcion}${detalle ? ' | ' + detalle : ''}`)
}
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const espera = (p, ms = 800) => p.waitForTimeout(ms)

// ---------- Partidas guardadas de ejemplo (forma de la tabla game_sessions) ----------
const partida = (id, juego, contenido, correctas, total, extra = {}) => ({
  id, game_id: juego, content_id: contenido, correct_answers: correctas, total_questions: total,
  score: Math.round((correctas / total) * 100), answered_count: total, status: 'completed',
  started_at: '2026-12-01T10:00:00Z', ended_at: '2026-12-01T10:05:00Z', details: {}, ...extra
})
const U1_HECHA = unidad1.nodos.map((n, i) => partida(i + 1, unidad1.gameId, n.tareaId, 6, 6))
const U2_APROBADA = Object.keys(unidad2.tareas).map((id, i) => partida(100 + i, unidad2.gameId, id, 1, 1))
const U3_APROBADA = unidad3.nodos.map((n, i) => partida(200 + i, unidad3.gameId, n.id, 8, 10, { details: { variante: n.variantes[0].id } }))

// ---------- Juego de lecciones (TareaRunner: Unidades 1 y 4) ----------
async function responderPaso(p, paso, bien) {
  const e = paso.ejercicio
  const juego = p.locator('.tarea-u1__juego')
  if (paso.tipo === 'elegir') {
    const opcion = bien ? e.opciones[e.correcta] : e.opciones.find((_, i) => i !== e.correcta)
    await juego.locator('.grid button').filter({ hasText: new RegExp('^\\s*' + esc(opcion) + '\\s*$') }).click()
  } else if (paso.tipo === 'vf') {
    await juego.getByRole('button', { name: (bien ? e.correcta : !e.correcta) ? 'Verdadero' : 'Falso', exact: true }).click()
  } else if (paso.tipo === 'tocar') {
    const indices = bien ? e.correctas : [e.palabras.findIndex((w, i) => !e.correctas.includes(i) && !/^[.,;:!?]$/.test(w))]
    for (const i of indices) await juego.locator('button').nth(i).click()
  } else if (paso.tipo === 'escribir') {
    await juego.locator('input').fill(bien ? e.palabras[e.correcta] : 'xyz')
  } else if (paso.tipo === 'clasificar') {
    for (const [k, f] of e.fichas.entries()) {
      const caja = !bien && k === 0 ? e.cajas.find(c => c.id !== f.caja) : e.cajas.find(c => c.id === f.caja)
      await juego.getByRole('button', { name: f.texto, exact: true }).first().click()
      await juego.locator('button', { hasText: new RegExp('^\\s*' + esc(caja.titulo)) }).first().click()
    }
  } else if (paso.tipo === 'semaforo') {
    const nivel = bien ? e.nivel : ['confiable', 'dudosa', 'no_confiable'].find(n => n !== e.nivel)
    await juego.locator('[data-test="nivel-' + nivel + '"]').click()
    await juego.locator('.sem__razon', { hasText: e.razones[e.correcta] }).click()
  }
  await juego.getByRole('button', { name: 'Comprobar' }).click()
  await espera(p, 600)
}

/** Juega una lección de pasos fijos. Responde mal una vez el primer ejercicio del tipo `errorEn`. */
async function jugarLeccion(p, nodoId, tarea, { errorEn = null, prefijoFoto = null } = {}) {
  await p.click(`[data-test="abrir-${nodoId}"]`)
  await espera(p, 700)
  const r = { pasos: 0, yaCasi: false, fenomenal: 0, sinCastigo: true, terminada: false }
  let errorHecho = false
  for (let k = 0; k < 25; k++) {
    if (await p.locator('[data-test="tarea-resumen"]').count()) break
    const indice = Number(((await p.locator('[data-test="tarea-paso"]').innerText()).match(/Paso (\d+)/) || [])[1]) - 1
    const paso = tarea.pasos[indice]
    if (!paso) return r
    if (paso.tipo === 'explica') {
      await p.locator('.tarea-u1__juego').getByRole('button', { name: 'Continuar' }).click()
      await espera(p, 400)
      continue
    }
    r.pasos++
    if (!errorHecho && paso.tipo === errorEn) {
      errorHecho = true
      await responderPaso(p, paso, false)
      const t = await texto(p)
      r.yaCasi = /¡Ya casi!/.test(t)
      r.sinCastigo = !/vidas|pierdes|puntos? menos/i.test(t)
      if (prefijoFoto) await foto(p, prefijoFoto + '_error')
      if (await p.locator('[data-test="tarea-reintentar"]').count()) { await p.click('[data-test="tarea-reintentar"]'); await espera(p, 300) }
      else { await p.click('[data-test="tarea-continuar"]'); await espera(p, 400); continue }
    }
    await responderPaso(p, paso, true)
    if (/¡Fenomenal!/.test(await texto(p))) r.fenomenal++
    if (prefijoFoto && r.pasos === 2) await foto(p, prefijoFoto + '_ejercicio')
    await p.click('[data-test="tarea-continuar"]')
    await espera(p, 400)
  }
  if (await p.locator('[data-test="tarea-resumen"]').count()) {
    await p.click('[data-test="tarea-terminar"]')
    await espera(p, 900)
    r.terminada = (await p.locator(`[data-test="nodo-${nodoId}"] >> text=Repetir`).count()) === 1
  }
  return r
}

// ---------- Lecturas (Unidad 3 y "El debate" de la Unidad 4) ----------
async function jugarLectura(p, variantes, celular = false, prefijoFoto = null) {
  await p.waitForSelector('[data-test=btn-empezar-lectura]', { timeout: 8000 })
  const titulo = (await p.locator('#lu-titulo-portada').innerText()).trim()
  const variante = variantes.find(v => v.titulo === titulo)
  if (!variante) return { ok: false, detalle: 'texto no reconocido: ' + titulo }
  if (prefijoFoto) await foto(p, prefijoFoto + '_portada')
  await p.click('[data-test=btn-empezar-lectura]')
  await espera(p, 300)
  await registro()
  const clic = s => p.click(`[data-test="${s}"]`)
  const n = await p.locator('.lu__punto').count()
  const tipos = []
  for (let i = 0; i < n; i++) {
    if (celular) { await clic('pestana-pregunta'); await espera(p, 150) }
    const enunciado = (await p.locator('.pl__enunciado').innerText()).trim()
    const afirmacion = (await p.locator('.pl__afirmacion').count()) ? (await p.locator('.pl__afirmacion').innerText()).trim() : null
    const fuente = (await p.locator('.sem__texto').count()) ? (await p.locator('.sem__texto').innerText()).trim().replace(/^"|"$/g, '') : null
    const cita = (await p.locator('.pl__cita').count()) ? await p.locator('.pl__cita').innerText() : ''
    const q = variante.banco.find(x => x.enunciado === enunciado && (!afirmacion || x.afirmacion === afirmacion) &&
      (!fuente || (x.fuente && x.fuente.texto === fuente)) && (!x.cita || cita.includes(x.cita.texto)))
    if (!q) return { ok: false, detalle: 'pregunta no reconocida: ' + enunciado }
    tipos.push(q.tipo)
    if (q.tipo === 'elegir') await clic('opcion-' + q.correcta)
    else if (q.tipo === 'vf') await p.locator('.pl__opcion', { hasText: q.correcta ? 'Verdadero' : 'Falso' }).click()
    else if (q.tipo === 'evidencia') {
      await clic('opcion-' + q.correcta)
      const e = q.evidencia[0]
      if (celular) { await clic('pestana-texto'); await espera(p, 150) }
      if (e.length === 3) { await clic('documento-' + e[0]); await clic('oracion-' + e[1] + '-' + e[2]) } else await clic('oracion-' + e[0] + '-' + e[1])
    } else if (q.tipo === 'tocar') { for (const k of q.correctas) await clic('palabra-' + k) }
    else if (q.tipo === 'clasificar') { for (let k = 0; k < q.fichas.length; k++) { await clic('ficha-' + k); await clic('caja-' + q.fichas[k].caja) } }
    else if (q.tipo === 'ordenar') { for (let k = 0; k < q.elementos.length; k++) { await clic('elemento-' + k); await clic('lugar-' + k) } }
    else if (q.tipo === 'semaforo') { await clic('nivel-' + q.nivel); await clic('razon-' + q.correcta) }
    if (prefijoFoto && i === 1) await foto(p, prefijoFoto + '_pregunta')
    if (i < n - 1) {
      if (celular) { await clic('pestana-pregunta'); await espera(p, 100) }
      await clic('btn-siguiente')
    }
  }
  if (celular) { await clic('pestana-pregunta'); await espera(p, 100) }
  await clic('btn-terminar')
  await espera(p, 1200)
  const resultado = await p.locator('[data-test=resultado-lectura]').innerText()
  const respuestas = (await registro()).filter(l => l.startsWith('POST /rest/v1/game_responses')).length
  if (prefijoFoto) await foto(p, prefijoFoto + '_resultado')
  return { ok: new RegExp(n + ' de ' + n).test(resultado) && /aprobad/i.test(resultado), n, respuestas, tipos, titulo }
}

// =====================================================================
const navegador = await lanzar()
let o, p, t

// ---------- Acceso y roles ----------
o = await abrir(navegador, { login: false, vista: PC }); p = o.p
await p.goto(APP + '/'); await espera(p, 1500)
caso('E-01', 'Acceso y roles', 'La página de inicio pública carga sin errores', ruta(p) === '/' && /Leo Perfecto/.test(await texto(p)) && !p.errores.length, 'errores de consola: ' + p.errores.length)
await foto(p, 'e01_landing')
await p.goto(APP + '/inicio'); await espera(p, 1500); t = await texto(p)
caso('E-02', 'Acceso y roles', 'Una pantalla privada sin sesión lleva al inicio de sesión', ruta(p) === '/login' && /Google/.test(t), 'queda en ' + ruta(p))
const boton = p.locator('.lg-btn-google')
const antes = await boton.isDisabled()
await p.locator('input[type=checkbox]').first().check()
const despues = await boton.isDisabled()
caso('E-03', 'Acceso y roles', 'El botón de Google se habilita solo después de marcar la autorización de datos', antes && !despues && /Autorizo/.test(t), `antes: ${antes ? 'deshabilitado' : 'habilitado'}, después: ${despues ? 'deshabilitado' : 'habilitado'}`)
await foto(p, 'e03_login')
await o.ctx.close()

await sesionesGuardadas([])
o = await abrir(navegador, { vista: PC }); p = o.p
await p.goto(APP + '/inicio'); await espera(p, 1800); t = await texto(p)
const tarjetas = await Promise.all(['u1', 'u2', 'u3', 'u4'].map(u => p.locator(`[data-test=tarjeta-${u}]`).count()))
caso('E-04', 'Acceso y roles', 'La estudiante ve su saludo y las 4 unidades en Inicio', /Hola, Ana/.test(t) && tarjetas.every(c => c === 1), 'tarjetas de unidad: ' + tarjetas.join(','))
await foto(p, 'e04_inicio_pc', true)
await p.goto(APP + '/docente'); await espera(p, 1200)
caso('E-05', 'Acceso y roles', 'Una estudiante no puede entrar al espacio docente', ruta(p) !== '/docente' && !ruta(p).startsWith('/docente'), 'queda en ' + ruta(p))
await o.ctx.close()

o = await abrir(navegador, { rol: 'docente', vista: PC }); p = o.p
await p.goto(APP + '/docente'); await espera(p, 1500); t = await texto(p)
caso('E-06', 'Acceso y roles', 'La docente elige entre Leo Aula y Leo Dash', /Leo Aula/.test(t) && /Leo Dash/.test(t))
await p.goto(APP + '/docente/panel'); await espera(p, 2500); t = await texto(p)
caso('E-07', 'Docente', 'Leo Dash muestra el avance del curso, incluida la Unidad 4', /Unidad 4/.test(t) && /Ojo crítico/.test(t) && !p.errores.length, 'errores de consola: ' + p.errores.length)
await foto(p, 'e07_leodash', true)
await p.goto(APP + '/docente/aula'); await espera(p, 1500); t = await texto(p)
caso('E-08', 'Docente', 'Leo Aula (preguntas en vivo) carga sin errores', /Leo Ideas|Aula/.test(t) && !p.errores.length, 'errores de consola: ' + p.errores.length)
await o.ctx.close()

// ---------- Unidad 1 ----------
await sesionesGuardadas([])
o = await abrir(navegador, { vista: CELULAR }); p = o.p
await p.goto(APP + '/ruta'); await espera(p, 1500)
const abiertos = await p.locator('[data-test^="abrir-u1-"]').count()
caso('E-09', 'Unidad 1', 'Al comenzar, solo el primer nivel está disponible', abiertos === 1 && (await p.locator('[data-test="abrir-u1-n1"]').count()) === 1, 'niveles disponibles: ' + abiertos)
await foto(p, 'e09_ruta_u1_cel', true)
await registro()
const l1 = await jugarLeccion(p, 'u1-n1', unidad1.tareas[unidad1.nodos[0].tareaId], { errorEn: 'tocar', prefijoFoto: 'e10_u1' })
caso('E-10', 'Unidad 1', 'Un error muestra "¡Ya casi!" con pista y sin castigo', l1.yaCasi && l1.sinCastigo)
caso('E-11', 'Unidad 1', 'Con la respuesta correcta aparece "¡Fenomenal!" y la lección se completa', l1.fenomenal === l1.pasos && l1.terminada, `${l1.fenomenal} de ${l1.pasos} ejercicios aceptados; lección completada: ${l1.terminada}`)
let reg = await registro()
const partidasU1 = reg.filter(l => l.startsWith('POST /rest/v1/game_sessions') && l.includes('"game_id":' + unidad1.gameId)).length
const respuestasU1 = reg.filter(l => l.startsWith('POST /rest/v1/game_responses')).length
caso('E-12', 'Unidad 1', 'El avance se guarda: una partida y cada respuesta', partidasU1 === 1 && respuestasU1 >= l1.pasos, `partidas: ${partidasU1}, respuestas: ${respuestasU1}`)
caso('E-13', 'Unidad 1', 'Completar el primer nivel abre el segundo', (await p.locator('[data-test="abrir-u1-n2"]').count()) === 1)
await o.ctx.close()

// ---------- Unidad 2 ----------
o = await abrir(navegador, { vista: PC }); p = o.p
await sesionesGuardadas(U1_HECHA)
await p.goto(APP + '/ruta/unidad-2'); await espera(p, 1800); t = await texto(p)
const habilidades = unidad2.habilidades.filter(h => t.includes(h.titulo)).length
caso('E-14', 'Unidad 2', 'La Unidad 2 muestra sus 7 habilidades', habilidades === 7 && !p.errores.length, `habilidades visibles: ${habilidades}`)
await foto(p, 'e14_u2_pc', true)
await o.ctx.close()

// ---------- Unidad 3 ----------
await sesionesGuardadas(U1_HECHA)
o = await abrir(navegador, { vista: PC }); p = o.p
await p.goto(APP + '/inicio'); await espera(p, 1800)
t = await p.locator('[data-test=tarjeta-u3]').innerText()
caso('E-15', 'Unidad 3', 'Sin aprobar la Unidad 2, la Unidad 3 aparece bloqueada', /Completa la Unidad 2/.test(t) && (await p.locator('[data-test=entrar-u3]').count()) === 0)
await o.ctx.close()

await sesionesGuardadas([...U1_HECHA, ...U2_APROBADA])
o = await abrir(navegador, { vista: PC }); p = o.p
await p.goto(APP + '/ruta/unidad-3'); await espera(p, 1800)
for (let k = 0; k < 4 && await p.locator('[data-test=logro-leo]').count(); k++) { await p.keyboard.press('Escape'); await espera(p, 400) }
const disponibles = await p.locator('[data-test^="abrir-u3-"]').count()
caso('E-16', 'Unidad 3', 'Con la Unidad 2 aprobada se abre la primera lectura (las demás siguen bloqueadas)', disponibles === 1, 'lecturas disponibles: ' + disponibles)
await foto(p, 'e16_u3_camino_pc', true)
await p.goto(APP + '/ruta/unidad-3/' + unidad3.nodos[0].id)
let lec = await jugarLectura(p, unidad3.nodos[0].variantes, false, 'e17_u3')
caso('E-17', 'Unidad 3', 'Una lectura completa con todas las respuestas correctas queda aprobada (computador)', lec.ok, lec.titulo ? `«${lec.titulo}»: ${lec.n} preguntas (${[...new Set(lec.tipos)].join(', ')})` : lec.detalle)
caso('E-18', 'Unidad 3', 'Se guarda una respuesta por cada pregunta de la lectura', lec.respuestas === lec.n, `${lec.respuestas} de ${lec.n}`)
await o.ctx.close()

o = await abrir(navegador, { vista: CELULAR }); p = o.p
await p.goto(APP + '/ruta/unidad-3/' + unidad3.nodos[0].id)
lec = await jugarLectura(p, unidad3.nodos[0].variantes, true, 'e19_u3_cel')
caso('E-19', 'Unidad 3', 'La misma lectura se completa en el celular, con pestañas de texto y pregunta', lec.ok, lec.titulo ? `«${lec.titulo}»` : lec.detalle)
await o.ctx.close()

// ---------- Unidad 4 ----------
await sesionesGuardadas([...U1_HECHA, ...U2_APROBADA])
o = await abrir(navegador, { vista: PC }); p = o.p
await p.goto(APP + '/ruta/unidad-4'); await espera(p, 1500)
caso('E-20', 'Unidad 4', 'Sin aprobar la Unidad 3, la Unidad 4 aparece bloqueada', (await p.locator('[data-test=u4-bloqueada]').count()) === 1 && (await p.locator('[data-test^="abrir-"]').count()) === 0)
await o.ctx.close()

await sesionesGuardadas([])
o = await abrir(navegador, { rol: 'docente', vista: PC }); p = o.p
await p.goto(APP + '/ruta/unidad-4'); await espera(p, 1500)
const abiertosDocente = await p.locator('[data-test^="abrir-u4-n"]').count()
caso('E-21', 'Unidad 4', 'La cuenta docente puede abrir todos los niveles para revisarlos', abiertosDocente === unidad4.nodos.length, `niveles abiertos: ${abiertosDocente} de ${unidad4.nodos.length}`)
await o.ctx.close()

await sesionesGuardadas([...U1_HECHA, ...U2_APROBADA, ...U3_APROBADA])
o = await abrir(navegador, { vista: PC }); p = o.p
await p.goto(APP + '/ruta/unidad-4'); await espera(p, 1800)
for (let k = 0; k < 4 && await p.locator('[data-test=logro-leo]').count(); k++) { await p.keyboard.press('Escape'); await espera(p, 400) }
await registro()
const l4 = await jugarLeccion(p, 'u4-n1', unidad4.tareas[unidad4.nodos[0].tareaId], { errorEn: 'clasificar', prefijoFoto: 'e22_u4' })
caso('E-22', 'Unidad 4', 'Con la Unidad 3 aprobada se juega y completa la primera lección de la Unidad 4', l4.terminada && l4.fenomenal === l4.pasos, `${l4.fenomenal} de ${l4.pasos} ejercicios; completada: ${l4.terminada}`)
reg = await registro()
caso('E-23', 'Unidad 4', 'El avance de la Unidad 4 se guarda en su propio juego', reg.some(l => l.startsWith('POST /rest/v1/game_sessions') && l.includes('"game_id":' + unidad4.gameId)))
await foto(p, 'e22_u4_camino_pc', true)
await o.ctx.close()

const u4Hechas = unidad4.nodos.filter(n => n.tipo !== 'desafio').map((n, i) => partida(300 + i, unidad4.gameId, n.tareaId, 5, 6))
await sesionesGuardadas([...U1_HECHA, ...U2_APROBADA, ...U3_APROBADA, ...u4Hechas])
o = await abrir(navegador, { vista: PC }); p = o.p
await p.goto(APP + '/ruta/unidad-4/debate')
lec = await jugarLectura(p, unidad4.desafio.variantes, false, 'e24_debate')
caso('E-24', 'Unidad 4', 'El desafío final "El debate" se completa y aprueba', lec.ok && lec.respuestas === lec.n, lec.titulo ? `«${lec.titulo}»: ${lec.n} preguntas (${[...new Set(lec.tipos)].join(', ')})` : lec.detalle)
await p.goto(APP + '/progreso'); await espera(p, 1800)
for (let k = 0; k < 4 && await p.locator('[data-test=logro-leo]').count(); k++) { await p.keyboard.press('Escape'); await espera(p, 400) }
t = await texto(p)
const actividades = (t.match(/(\d+)\s*Actividades completadas/) || [])[1]
caso('E-25', 'Progreso', '"Tu progreso" refleja lo jugado: nivel, actividades completadas y logros', /Tu progreso/.test(t) && Number(actividades) > 0 && /desbloqueados/.test(t), `actividades completadas: ${actividades}`)
await foto(p, 'e25_progreso_pc', true)
await o.ctx.close()

// ---------- Diseño adaptable ----------
const pantallas = ['/inicio', '/ruta', '/ruta/unidad-2', '/ruta/unidad-3', '/ruta/unidad-4', '/progreso', '/ajustes']
for (const [id, vista, nombre] of [['E-26', { width: 360, height: 740 }, 'celular de 360 px'], ['E-27', { width: 768, height: 1024 }, 'tablet de 768 px'], ['E-28', { width: 1366, height: 850 }, 'computador de 1366 px']]) {
  await sesionesGuardadas([...U1_HECHA, ...U2_APROBADA, ...U3_APROBADA])
  o = await abrir(navegador, { rol: 'alumno', vista }); p = o.p
  const malas = []
  for (const r of pantallas) {
    await p.goto(APP + r); await espera(p, 1200)
    for (let k = 0; k < 4 && await p.locator('[data-test=logro-leo]').count(); k++) { await p.keyboard.press('Escape'); await espera(p, 300) }
    const d = await desborde(p)
    if (d > 1) malas.push(`${r} (+${d}px)`)
  }
  caso(id, 'Diseño adaptable', `Sin desborde horizontal en ${pantallas.length} pantallas (${nombre})`, malas.length === 0 && !p.errores.length, malas.join(', ') || 'ninguna con desborde')
  await o.ctx.close()
}

// ---------- Navegación, ajustes y salida ----------
await sesionesGuardadas([])
o = await abrir(navegador, { vista: PC }); p = o.p
await p.goto(APP + '/esta-ruta-no-existe'); await espera(p, 1200)
const a = ruta(p)
await p.goto(APP + '/juego/1/zzz/reglas'); await espera(p, 1200)
const b = ruta(p)
caso('E-29', 'Navegación', 'Una dirección inexistente no deja la app en blanco', ['/', '/inicio'].includes(a) && ['/', '/inicio'].includes(b), `inexistente → ${a}; juego inválido → ${b}`)
await p.goto(APP + '/ajustes'); await espera(p, 1200)
const estadoAntes = await p.locator('[data-test=estado-animaciones]').innerText()
await p.click('[data-test=switch-animaciones]'); await espera(p, 300)
await p.reload(); await espera(p, 1500)
const estadoDespues = await p.locator('[data-test=estado-animaciones]').innerText()
caso('E-30', 'Accesibilidad', 'Se pueden desactivar las animaciones y la preferencia se mantiene al recargar', estadoAntes !== estadoDespues, `${estadoAntes} → ${estadoDespues}`)
await p.goto(APP + '/inicio'); await espera(p, 1200)
await p.getByText('Salir').first().click(); await espera(p, 600)
try { await p.getByRole('button', { name: /Salir|Cerrar|Sí/i }).last().click({ timeout: 1500 }) } catch (e) {}
await espera(p, 1500)
caso('E-31', 'Navegación', 'Cerrar sesión vuelve a la página pública', ['/', '/login'].includes(ruta(p)), 'queda en ' + ruta(p))
await o.ctx.close()

await sesionesGuardadas([])
await navegador.close()

const fallas = resultados.filter(r => !r.ok).length
writeFileSync(new URL('resultados.json', CARPETA), JSON.stringify({ fecha: new Date().toISOString(), total: resultados.length, aprobadas: resultados.length - fallas, resultados }, null, 1))
console.log(`\n${resultados.length - fallas} de ${resultados.length} pruebas aprobadas`)
process.exit(fallas ? 1 : 0)
