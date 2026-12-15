// Utilidades de las pruebas e2e: abrir el navegador con una sesión simulada y controlar el servidor.
import { chromium } from 'playwright'

export const APP = 'http://localhost:8201'
const SIMULADO = 'http://localhost:54321'
export const PC = { width: 1366, height: 850 }
export const CELULAR = { width: 390, height: 844 }

const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url')
const expira = Math.floor(Date.now() / 1000) + 3600
const usuario = { id: '11111111-1111-1111-1111-111111111111', email: 'ana@duocuc.cl', aud: 'authenticated', role: 'authenticated', user_metadata: { full_name: 'Ana Prueba' }, app_metadata: {} }
const sesion = { access_token: `${b64({ alg: 'HS256' })}.${b64({ sub: usuario.id, exp: expira, role: 'authenticated' })}.x`, refresh_token: 'r', token_type: 'bearer', expires_in: 3600, expires_at: expira, user: usuario }

export const lanzar = () => chromium.launch()

/** Abre una pestaña nueva. Con `login`, entra con una sesión simulada del rol indicado. */
export async function abrir(navegador, { rol = 'alumno', login = true, vista = CELULAR, escala = 1 } = {}) {
  await fetch(SIMULADO + '/__rol/' + rol)
  const ctx = await navegador.newContext({ viewport: vista, deviceScaleFactor: escala })
  if (login) await ctx.addInitScript(s => localStorage.setItem('sb-localhost-auth-token', JSON.stringify(s)), sesion)
  await ctx.addInitScript(() => { try { localStorage.setItem('leo-perfecto-sonidos', 'off') } catch (e) {} })
  const p = await ctx.newPage()
  p.errores = []
  p.on('pageerror', e => p.errores.push(e.message))
  return { ctx, p }
}

/** Solicitudes recibidas por el servidor simulado desde la última consulta. */
export const registro = async () => (await fetch(SIMULADO + '/__log')).json()
/** Define las partidas guardadas que "tiene" el usuario. */
export const sesionesGuardadas = s => fetch(SIMULADO + '/__sesiones', { method: 'POST', body: JSON.stringify(s) })
export const texto = p => p.evaluate(() => document.body.innerText)
export const ruta = p => new URL(p.url()).pathname
export const desborde = p => p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
