// Servidor local para las pruebas de extremo a extremo (e2e). No usa Supabase ni Google reales.
//  - Puerto 8201: sirve la aplicación compilada (dist-test) con la misma redirección de rutas que Netlify.
//  - Puerto 54321: imita las respuestas de Supabase que usa la app (auth, tablas y funciones del panel).
// Rutas de control (solo para las pruebas): /__rol/<alumno|docente>, /__sesiones (POST), /__log.
const http = require('http')
const fs = require('fs')
const path = require('path')

const DIST = process.env.DIST || path.join(__dirname, 'dist-test')
const DATOS = path.join(__dirname, 'datos')
const tipos = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.ico': 'image/x-icon', '.svg': 'image/svg+xml' }

http.createServer((req, res) => {
  const ruta = decodeURIComponent(req.url.split('?')[0])
  let archivo = path.join(DIST, ruta)
  if (!archivo.startsWith(DIST) || !fs.existsSync(archivo) || fs.statSync(archivo).isDirectory()) archivo = path.join(DIST, 'index.html')
  res.writeHead(200, { 'content-type': tipos[path.extname(archivo)] || 'application/octet-stream' })
  fs.createReadStream(archivo).pipe(res)
}).listen(8201)

const usuario = { id: '11111111-1111-1111-1111-111111111111', email: 'ana@duocuc.cl', aud: 'authenticated', role: 'authenticated', user_metadata: { full_name: 'Ana Prueba' }, app_metadata: {} }
const estado = { rol: 'alumno', sesiones: [], registro: [] }
const json = (res, codigo, cuerpo) => { res.writeHead(codigo, cabeceras); res.end(typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo)) }
const cabeceras = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'content-type': 'application/json' }
const objeto = req => /pgrst.object/.test(req.headers.accept || '')

http.createServer((req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204, cabeceras); return res.end() }
  let cuerpo = ''
  req.on('data', c => { cuerpo += c })
  req.on('end', () => {
    const u = req.url
    estado.registro.push(req.method + ' ' + u.split('?')[0] + (req.method === 'POST' && cuerpo ? ' ' + cuerpo : ''))
    if (u.startsWith('/__log')) return json(res, 200, estado.registro.splice(0))
    if (u.startsWith('/__rol/')) { estado.rol = u.split('/')[2]; return json(res, 200, {}) }
    if (u.startsWith('/__sesiones')) { estado.sesiones = cuerpo ? JSON.parse(cuerpo) : []; return json(res, 200, {}) }
    if (u.startsWith('/auth/v1/user')) return json(res, 200, usuario)
    if (u.startsWith('/auth/v1/logout')) { res.writeHead(204, cabeceras); return res.end() }
    if (u.startsWith('/rest/v1/profiles')) {
      const fila = { id: usuario.id, full_name: 'Ana Prueba', rol: estado.rol }
      return json(res, 200, objeto(req) ? fila : [fila])
    }
    if (u.startsWith('/rest/v1/game_sessions') && req.method === 'POST') {
      const fila = { id: Date.now() }
      return json(res, 201, objeto(req) ? fila : [fila])
    }
    if (u.startsWith('/rest/v1/game_responses') && req.method === 'POST') return json(res, 201, [])
    if (u.startsWith('/rest/v1/game_sessions') && req.method === 'GET' && /select=status/.test(u)) {
      const fila = { status: 'in_progress' }
      return json(res, 200, objeto(req) ? fila : [fila])
    }
    if (u.startsWith('/rest/v1/game_sessions') && req.method === 'GET') return json(res, 200, estado.sesiones)
    if (u.startsWith('/rest/v1/rpc/leer_dashboard_docente')) return json(res, 200, fs.readFileSync(path.join(DATOS, 'dashboard.json'), 'utf8'))
    if (u.startsWith('/rest/v1/rpc/leer_actividad_diaria_docente')) return json(res, 200, fs.readFileSync(path.join(DATOS, 'actividad.json'), 'utf8'))
    if (u.startsWith('/rest/v1/')) return json(res, 200, [])
    json(res, 404, {})
  })
}).listen(54321)

console.log('Servidor simulado listo: app en http://localhost:8201')
