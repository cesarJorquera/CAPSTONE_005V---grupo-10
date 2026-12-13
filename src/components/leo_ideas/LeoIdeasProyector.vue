<template>
  <!-- UI-12: rework UI/UX del proyector de Leo Ideas (marca Leo, fondo claro de alto contraste para salas
       iluminadas, letra grande, sin efectos hover porque se proyecta, Leo en reposo, sala y final). -->
  <div class="li-proy min-h-screen flex flex-col text-leo-texto font-cuerpo select-none">
    <!-- Barra superior: marca, código de sala y estado del celular de la docente -->
    <header class="flex items-center justify-between gap-4 px-6 sm:px-8 py-3 bg-leo-papel border-b-2 border-leo-linea">
      <div class="flex items-center gap-2.5">
        <LeoPersonaje :tamano="34" estado="neutro" quieto decorativo />
        <span class="font-display font-bold text-xl text-leo-tinta">Leo Ideas</span>
      </div>
      <div class="flex items-center gap-5">
        <p v-if="codigoSala" class="font-display font-semibold text-leo-suave">
          Código de sala
          <span class="ml-1.5 text-2xl font-extrabold tracking-wider text-leo-tinta">{{ codigoFormateado }}</span>
        </p>
        <p class="flex items-center gap-2 text-sm text-leo-suave" role="status">
          <span class="li-punto" :class="{ 'li-punto--on': controlConectado }" aria-hidden="true"></span>
          {{ controlConectado ? 'Celular conectado' : 'Sin celular · usa los controles de abajo' }}
        </p>
      </div>
    </header>

    <main class="flex-1 flex items-center justify-center px-6 sm:px-12 py-8 bg-leo-fondo overflow-hidden">
      <!-- 1. REPOSO: pregunta y pasos -->
      <section v-if="fase === 'inicial'" class="flex flex-col md:flex-row items-center gap-10 w-full max-w-5xl">
        <LeoPersonaje :tamano="180" estado="saluda" animar-al-entrar decorativo class="flex-none" />
        <div class="flex-1 w-full text-left">
          <h1 class="font-display font-extrabold text-5xl sm:text-6xl text-leo-tinta">Leo Ideas</h1>
          <p class="mt-1 mb-6 text-xl sm:text-2xl text-leo-suave">Lluvia de ideas en vivo para tu clase</p>

          <label for="li-pregunta-proyector" class="block mb-1.5 font-display font-semibold text-leo-tinta">
            Pregunta para la sala
          </label>
          <div class="relative">
            <input
              id="li-pregunta-proyector"
              v-model="preguntaActual"
              type="text"
              maxlength="120"
              placeholder="Ej: ¿Qué palabra resume la idea principal de la lectura?"
              class="li-campo w-full text-xl sm:text-2xl pl-4 pr-20 py-3.5"
              data-test="campo-pregunta-proyector"
              @input="notificarEstadoControl"
              @keydown.enter.prevent="iniciarDesdeProyector"
            />
            <span class="absolute right-3 bottom-2 text-xs text-leo-suave">{{ preguntaActual.length }}/120</span>
          </div>

          <ol class="my-6 space-y-2 text-lg">
            <li class="flex items-start gap-3">
              <span class="li-num" aria-hidden="true">1</span>
              <span>Escribe la pregunta aquí o desde tu celular (Leo Dash → Leo Ideas).</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="li-num" aria-hidden="true">2</span>
              <span>Abre la sala para que los estudiantes entren con el código QR.</span>
            </li>
          </ol>

          <LeoBoton :disabled="!tienePregunta" data-test="btn-abrir-sala" @click="iniciarDesdeProyector">
            Abrir sala
          </LeoBoton>
        </div>
      </section>

      <!-- 2. SALA ABIERTA: QR, código y apodos -->
      <section v-else-if="fase === 'lobby'" class="flex flex-col md:flex-row items-center gap-10 lg:gap-14 w-full max-w-6xl">
        <div class="flex-none text-center">
          <div class="inline-block bg-white p-3.5 rounded-2xl border-4 border-leo-tinta">
            <img
              v-if="qrDataUrl"
              :src="qrDataUrl"
              alt="Código QR para entrar a la sala de Leo Ideas"
              class="w-56 h-56 lg:w-64 lg:h-64"
            />
            <div v-else class="w-56 h-56 lg:w-64 lg:h-64 flex items-center justify-center text-leo-suave">
              Generando QR…
            </div>
          </div>
          <p class="mt-3 text-lg text-leo-suave">Escanea con tu celular</p>
        </div>

        <div class="flex-1 min-w-0 text-left">
          <div class="flex items-center gap-4">
            <LeoPersonaje :tamano="96" estado="saluda" decorativo class="flex-none" />
            <p class="li-burbuja text-xl text-leo-tinta">¡Bienvenidos! Usen un apodo: se verá en la pantalla.</p>
          </div>
          <p class="mt-5 text-lg">
            o entra en <strong class="text-leo-tinta">{{ hostApp }}</strong>, toca
            <strong class="text-leo-tinta">Entrar con mi cuenta</strong> y escribe el código
          </p>
          <p class="font-display font-extrabold text-6xl lg:text-7xl tracking-wider text-leo-tinta">{{ codigoFormateado }}</p>

          <p class="mt-4 mb-3 text-2xl text-leo-tinta" role="status">
            <span class="font-display font-bold text-3xl text-leo-azul">{{ totalAlumnos }}</span>
            {{ totalAlumnos === 1 ? 'estudiante en la sala' : 'estudiantes en la sala' }}
          </p>
          <p v-if="totalAlumnos === 0" class="text-lg text-leo-suave">Aún no entra nadie. Muestren el QR a la sala.</p>
          <ul v-else class="flex flex-wrap gap-2" aria-label="Apodos en la sala">
            <li v-for="(alumno, idx) in alumnosVisibles" :key="idx" class="li-chip">{{ alumno }}</li>
            <li v-if="alumnosOcultos > 0" class="li-chip li-chip--mas">+{{ alumnosOcultos }}</li>
          </ul>
        </div>
      </section>

      <!-- 3. PREGUNTA EN CURSO -->
      <section v-else-if="fase === 'pregunta'" class="w-full max-w-5xl text-center">
        <span class="li-etiqueta">Pregunta en curso</span>
        <h2 class="mt-5 mb-10 font-display font-extrabold text-5xl sm:text-6xl leading-tight text-leo-tinta">
          {{ preguntaActual }}
        </h2>
        <div class="max-w-xl mx-auto bg-white border-2 border-leo-linea rounded-3xl px-7 py-6">
          <p class="mb-3 font-display font-semibold text-3xl text-leo-tinta" role="status">
            <span class="text-leo-azul">{{ totalRespuestas }}</span> de {{ totalAlumnos }} respondieron
          </p>
          <div class="h-5 rounded-full bg-leo-linea overflow-hidden" aria-hidden="true">
            <div class="li-barra h-full rounded-full bg-leo-azul" :style="{ width: porcentajeRespuestas + '%' }"></div>
          </div>
        </div>
        <p class="mt-4 text-lg text-leo-suave">Responde desde tu celular · una palabra o frase corta</p>
      </section>

      <!-- 4. RESULTADOS: nube ordenada por frecuencia (MEJ-12). Sin Leo, para no competir con las respuestas. -->
      <section v-else-if="fase === 'mostrar'" class="w-full max-w-6xl text-center">
        <span class="li-etiqueta">Resultados de la sala</span>
        <h2 class="mt-3 mb-5 font-display font-bold text-3xl sm:text-4xl text-leo-tinta">{{ preguntaActual }}</h2>
        <div class="li-nube bg-white border-2 border-leo-linea rounded-3xl px-8 py-8">
          <p v-if="nubePalabras.length === 0" class="text-2xl text-leo-suave">No se recibieron respuestas en esta ronda.</p>
          <!-- Tres franjas: arriba y abajo las menos repetidas; al centro las más repetidas -->
          <div v-for="franja in franjasNube" :key="franja.id" class="li-franja">
            <span
              v-for="item in franja.palabras"
              :key="item.clave"
              class="li-palabra font-display font-extrabold"
              :style="{ fontSize: item.fontSizeRem + 'rem', color: item.color }"
            >{{ item.textoOriginal }}</span>
          </div>
        </div>
        <p class="mt-4 text-base text-leo-suave">
          {{ totalRespuestas }} {{ totalRespuestas === 1 ? 'respuesta' : 'respuestas' }} · las palabras más repetidas se ven más grandes y al centro
        </p>
      </section>

      <!-- 5. FINALIZADA -->
      <section v-else-if="fase === 'finalizada'" class="text-center max-w-2xl">
        <LeoPersonaje :tamano="160" estado="celebra" animar-al-entrar decorativo class="mx-auto" />
        <h2 class="mt-3 font-display font-extrabold text-5xl text-leo-tinta">¡Actividad finalizada!</h2>
        <p class="mt-2 mb-7 text-xl text-leo-suave">Gracias por participar. Puedes preparar otra pregunta cuando quieras.</p>
        <LeoBoton @click="reiniciarParaNuevaPregunta">Preparar otra pregunta</LeoBoton>
      </section>
    </main>

    <!-- Pie: controles de respaldo plegables, pantalla completa y salida -->
    <footer class="flex flex-wrap items-center gap-3 px-5 py-2 bg-leo-papel border-t border-leo-linea li-pie">
      <button
        type="button"
        class="li-enlace"
        :aria-expanded="controlesVisibles ? 'true' : 'false'"
        aria-controls="li-controles"
        data-test="btn-controles-proyector"
        @click="alternarControles"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></svg>
        {{ controlesVisibles ? 'Ocultar controles' : 'Controles' }}
      </button>

      <div v-if="controlesVisibles" id="li-controles" class="flex flex-wrap items-center gap-2">
        <button type="button" class="li-paso" :class="{ 'li-paso--sig': pasoSiguiente === 0 }" :disabled="fase === 'lobby' || !tienePregunta" @click="irALobbyRespaldado">1. Abrir sala</button>
        <button type="button" class="li-paso" :class="{ 'li-paso--sig': pasoSiguiente === 1 }" :disabled="fase !== 'lobby'" @click="lanzarPregunta">2. Lanzar pregunta</button>
        <button type="button" class="li-paso" :class="{ 'li-paso--sig': pasoSiguiente === 2 }" :disabled="fase !== 'pregunta'" @click="mostrarNube">3. Mostrar resultados</button>
        <button type="button" class="li-paso" :class="{ 'li-paso--sig': pasoSiguiente === 3 }" :disabled="fase !== 'mostrar' && fase !== 'pregunta'" @click="finalizarActividad">4. Finalizar</button>

        <!-- Simulación (?demo=1): solo para pruebas, dentro de los controles -->
        <template v-if="esDemo">
          <span class="ml-2 text-xs font-bold uppercase tracking-wider text-leo-suave">Demo</span>
          <button type="button" class="li-paso" @click="simularAlumnos">Simular estudiantes ({{ alumnosSimulados.length }}/12)</button>
          <button type="button" class="li-paso" @click="simularRespuestas">Simular respuestas ({{ respuestasSimuladas.length }})</button>
        </template>
      </div>

      <div class="ml-auto flex items-center gap-1">
        <button v-if="puedePantallaCompleta" type="button" class="li-enlace" data-test="btn-pantalla-completa" @click="alternarPantallaCompleta">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
          {{ enPantallaCompleta ? 'Salir de pantalla completa' : 'Pantalla completa' }}
        </button>
        <button type="button" class="li-enlace li-enlace--salir" @click="salirProyector">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" /></svg>
          Salir del aula
        </button>
      </div>
    </footer>
  </div>
</template>

<script>
import QRCode from 'qrcode'
import { supabase } from '../../utils/supabaseClient'
import { registrarSalida, liberarSalida } from '../../utils/confirmarSalida'
import LeoPersonaje from '../base/LeoPersonaje.vue'
import LeoBoton from '../base/LeoBoton.vue'

// UI-12: colores de la nube según frecuencia (marca Leo). De más a menos repetida.
const COLORES_NUBE = ['#1b4f9e', '#2568c4', '#52627a']
// UI-12: apodos visibles en la sala; el resto se resume como "+N"
const MAX_APODOS_VISIBLES = 12

export default {
  name: 'LeoIdeasProyector',
  components: { LeoPersonaje, LeoBoton },
  props: {
    docenteId: {
      type: String,
      required: true
    }
  },
  emits: ['salir'],
  data() {
    return {
      fase: 'inicial', // 'inicial' | 'lobby' | 'pregunta' | 'mostrar' | 'finalizada'
      codigoSala: '',
      // UI-12: la pregunta parte vacía y se escribe en el proyector o desde el celular.
      // Antes venía fija y, sin celular, no había forma de cambiarla:
      // preguntaActual: '¿Qué palabra resume la idea principal de la lectura?',
      preguntaActual: '',
      qrDataUrl: '',
      controlConectado: false,
      alumnosReales: [],
      alumnosSimulados: [],
      respuestasReales: [],
      respuestasSimuladas: [],
      respuestasPorToken: {},
      // Canales de Realtime
      canalControl: null,
      canalSala: null,
      // Temporizadores de demo
      timerDemoAlumnos: null,
      timerDemoRespuestas: null,
      esDemo: false,
      // UI-12: controles de respaldo plegables (null = automático: abiertos si no hay celular)
      controlesAbiertos: null,
      // UI-12: pantalla completa
      enPantallaCompleta: false,
      puedePantallaCompleta: typeof document !== 'undefined' && Boolean(document.documentElement && document.documentElement.requestFullscreen)
    }
  },
  computed: {
    alumnosTotales() {
      return [...this.alumnosReales, ...this.alumnosSimulados]
    },
    respuestasTotales() {
      return [...this.respuestasReales, ...this.respuestasSimuladas]
    },
    totalAlumnos() {
      return this.alumnosTotales.length
    },
    totalRespuestas() {
      return this.respuestasTotales.length
    },
    porcentajeRespuestas() {
      if (this.totalAlumnos === 0) return 0
      const pct = Math.round((this.totalRespuestas / this.totalAlumnos) * 100)
      return Math.min(pct, 100)
    },
    // UI-12 (MEJ-12): la nube anterior asignaba colores por orden de llegada y no ordenaba las palabras.
    // Se deja comentada como referencia; la reemplaza la versión de abajo.
    // nubePalabras() {
    //   if (this.respuestasTotales.length === 0) return []
    // 
    //   const conteo = {}
    //   this.respuestasTotales.forEach((item) => {
    //     const texto = String(item.texto || '').trim().slice(0, 20)
    //     if (!texto) return
    //     const normalizado = texto
    //       .toLowerCase()
    //       .normalize('NFD')
    //       .replace(/[\u0300-\u036f]/g, '')
    // 
    //     if (!conteo[normalizado]) {
    //       conteo[normalizado] = {
    //         textoOriginal: texto,
    //         count: 0
    //       }
    //     }
    //     conteo[normalizado].count += 1
    //   })
    // 
    //   const palabras = Object.values(conteo)
    //   if (palabras.length === 0) return []
    // 
    //   const counts = palabras.map((p) => p.count)
    //   const min = Math.min(...counts)
    //   const max = Math.max(...counts)
    // 
    //   const colores = [
    //     'text-blue-700',
    //     'text-purple-700',
    //     'text-green-700',
    //     'text-yellow-700',
    //     'text-pink-700'
    //   ]
    // 
    //   return palabras.map((p, idx) => {
    //     let sizeRem = 2.2
    //     if (max > min) {
    //       const ratio = (p.count - min) / (max - min)
    //       sizeRem = 1.8 + ratio * 3.2 // escala fluida entre 1.8rem y 5.0rem
    //     } else if (p.count > 1) {
    //       sizeRem = 3.0
    //     }
    // 
    //     return {
    //       textoOriginal: p.textoOriginal,
    //       count: p.count,
    //       fontSizeRem: sizeRem.toFixed(2),
    //       colorClase: colores[idx % colores.length]
    //     }
    //   })
    // }
    nubePalabras() {
      // UI-12 (MEJ-12): mismas reglas de conteo (sin mayúsculas ni tildes), pero:
      // - ordenadas por frecuencia, con las más repetidas al centro;
      // - color según frecuencia (las más repetidas en el azul más intenso de la marca).
      if (this.respuestasTotales.length === 0) return []

      const conteo = {}
      this.respuestasTotales.forEach((item) => {
        const texto = String(item.texto || '').trim().slice(0, 20)
        if (!texto) return
        const normalizado = texto
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
        if (!conteo[normalizado]) {
          conteo[normalizado] = { clave: normalizado, textoOriginal: texto, count: 0 }
        }
        conteo[normalizado].count += 1
      })

      const palabras = Object.values(conteo).sort((a, b) => b.count - a.count || a.clave.localeCompare(b.clave))
      if (palabras.length === 0) return []

      const max = palabras[0].count
      const min = palabras[palabras.length - 1].count
      const conEstilo = palabras.map((p) => {
        const ratio = max > min ? (p.count - min) / (max - min) : 0.5
        const sizeRem = 1.9 + ratio * 3.4 // entre 1,9 y 5,3 rem
        const tramo = ratio > 0.66 ? 0 : ratio > 0.33 ? 1 : 2
        return { ...p, fontSizeRem: sizeRem.toFixed(2), color: COLORES_NUBE[tramo] }
      })

      // Más repetidas al centro: se intercalan a la izquierda y a la derecha de la primera
      const centradas = []
      conEstilo.forEach((p, idx) => {
        if (idx % 2 === 0) centradas.push(p)
        else centradas.unshift(p)
      })
      return centradas
    },
    // UI-12: reparte la nube en tres franjas para que las más repetidas queden al centro de la pantalla
    // (con varias filas, intercalar no basta: la palabra del medio de la lista queda en un borde).
    franjasNube() {
      const orden = [...this.nubePalabras].sort((a, b) => b.count - a.count || a.clave.localeCompare(b.clave))
      if (orden.length === 0) return []
      const enCentro = Math.min(3, Math.max(1, Math.ceil(orden.length / 4)))
      const centro = orden.slice(0, enCentro)
      const resto = orden.slice(enCentro)
      const arriba = resto.filter((_, i) => i % 2 === 1)
      const abajo = resto.filter((_, i) => i % 2 === 0)
      return [
        { id: 'arriba', palabras: arriba },
        { id: 'centro', palabras: centro },
        { id: 'abajo', palabras: abajo }
      ].filter((f) => f.palabras.length > 0)
    },
    // UI-12: datos de presentación
    tienePregunta() {
      return this.preguntaActual.trim().length > 0
    },
    codigoFormateado() {
      const c = String(this.codigoSala || '')
      return c.length === 6 ? `${c.slice(0, 3)} ${c.slice(3)}` : c
    },
    hostApp() {
      return typeof window !== 'undefined' ? window.location.host : ''
    },
    alumnosVisibles() {
      return this.alumnosTotales.slice(0, MAX_APODOS_VISIBLES)
    },
    alumnosOcultos() {
      return Math.max(0, this.alumnosTotales.length - MAX_APODOS_VISIBLES)
    },
    controlesVisibles() {
      return this.controlesAbiertos === null ? !this.controlConectado : this.controlesAbiertos
    },
    pasoSiguiente() {
      const mapa = { inicial: 0, lobby: 1, pregunta: 2, mostrar: 3 }
      return this.fase in mapa ? mapa[this.fase] : -1
    }
  },
  mounted() {
    // MEJ-03: avisar antes de salir si hay una actividad en marcha (sala abierta o pregunta en curso)
    this.avisoSalida = () => (['lobby', 'pregunta', 'mostrar'].includes(this.fase) ? { tipo: 'actividad' } : null)
    registrarSalida(this.avisoSalida)
    this.detectarModoDemo()
    this.conectarCanalControl()
    // UI-12: seguir el estado de pantalla completa (también si se sale con Esc)
    this.alCambiarPantallaCompleta = () => { this.enPantallaCompleta = Boolean(document.fullscreenElement) }
    document.addEventListener('fullscreenchange', this.alCambiarPantallaCompleta)
  },
  beforeUnmount() {
    liberarSalida(this.avisoSalida)
    document.removeEventListener('fullscreenchange', this.alCambiarPantallaCompleta)
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {})
    this.limpiarTimersDemo()
    this.desconectarTodo()
  },
  methods: {
    detectarModoDemo() {
      const params = new URLSearchParams(window.location.search)
      this.esDemo = params.get('demo') === '1'
    },
    // ============================================
    // CANAL DE CONTROL: leo-ideas-ctrl-<docenteId>
    // ============================================
    conectarCanalControl() {
      if (!this.docenteId || !supabase) return

      const canalNombre = `leo-ideas-ctrl-${this.docenteId}`
      this.canalControl = supabase.channel(canalNombre)

      this.canalControl
        .on('presence', { event: 'sync' }, () => {
          const state = this.canalControl.presenceState()
          let controlPresente = false
          Object.values(state).forEach((presencias) => {
            presencias.forEach((p) => {
              if (p.rol === 'control') controlPresente = true
            })
          })
          this.controlConectado = controlPresente
        })
        .on('broadcast', { event: 'cmd' }, ({ payload }) => {
          this.procesarComandoControl(payload)
        })
        .subscribe(async (status) => {
          if (status === 'SUBSCRIBED') {
            await this.canalControl.track({ rol: 'proyector' })
            this.notificarEstadoControl()
          }
        })
    },
    procesarComandoControl(payload) {
      if (!payload || !payload.accion) return

      if (payload.pregunta && typeof payload.pregunta === 'string') {
        const limpia = payload.pregunta.trim().slice(0, 120)
        if (limpia) this.preguntaActual = limpia
      }

      switch (payload.accion) {
        case 'LOBBY':
          this.iniciarLobby()
          break
        case 'PREGUNTA':
          this.lanzarPregunta()
          break
        case 'MOSTRAR':
          this.mostrarNube()
          break
        case 'FINALIZAR':
          this.finalizarActividad()
          break
      }
    },
    notificarEstadoControl() {
      if (!this.canalControl) return
      this.canalControl.send({
        type: 'broadcast',
        event: 'sync_estado',
        payload: {
          fase: this.fase,
          codigoSala: this.codigoSala,
          pregunta: this.preguntaActual,
          totalAlumnos: this.totalAlumnos,
          totalRespuestas: this.totalRespuestas
        }
      })
    },
    // ============================================
    // CANAL DE SALA: leo-ideas-sala-<codigoSala>
    // ============================================
    async conectarCanalSala() {
      if (!this.codigoSala || !supabase) return

      if (this.canalSala) {
        await supabase.removeChannel(this.canalSala)
        this.canalSala = null
      }

      const canalNombre = `leo-ideas-sala-${this.codigoSala}`
      this.canalSala = supabase.channel(canalNombre)

      this.canalSala
        .on('presence', { event: 'sync' }, () => {
          this.actualizarAlumnosPresence()
        })
        .on('presence', { event: 'join' }, () => {
          // Alumno nuevo entra: le reenviamos la fase actual
          this.retransmitirFaseSala()
        })
        .on('broadcast', { event: 'respuesta' }, ({ payload }) => {
          this.recibirRespuestaAlumno(payload)
        })
        .subscribe(async (status) => {
          if (status === 'SUBSCRIBED') {
            await this.canalSala.track({ rol: 'proyector' })
            this.retransmitirFaseSala()
          }
        })
    },
    actualizarAlumnosPresence() {
      if (!this.canalSala) return
      const state = this.canalSala.presenceState()
      const nuevos = []

      Object.values(state).forEach((presencias) => {
        presencias.forEach((p) => {
          if (p.rol !== 'proyector' && p.alias) {
            const aliasLimpio = String(p.alias).trim().slice(0, 14)
            if (aliasLimpio && !nuevos.includes(aliasLimpio)) {
              nuevos.push(aliasLimpio)
            }
          }
        })
      })

      this.alumnosReales = nuevos
      this.notificarEstadoControl()
    },
    retransmitirFaseSala() {
      if (!this.canalSala) return
      this.canalSala.send({
        type: 'broadcast',
        event: 'fase',
        payload: {
          fase: this.fase,
          pregunta: this.preguntaActual
        }
      })
    },
    recibirRespuestaAlumno(payload) {
      if (!payload || !payload.texto || !payload.token) return
      if (this.fase !== 'pregunta' && this.fase !== 'mostrar') return

      const token = String(payload.token).trim()
      const texto = String(payload.texto).trim().slice(0, 20)

      if (!token || !texto) return
      if (this.respuestasPorToken[token]) return

      this.respuestasPorToken[token] = true
      this.respuestasReales.push({ texto, token })
      this.notificarEstadoControl()
    },
    // ============================================
    // GESTIÓN DE FASES
    // ============================================
    async iniciarLobby() {
      if (!this.codigoSala) {
        this.codigoSala = String(Math.floor(100000 + Math.random() * 900000))
      }

      // MEJ-03: el alumno entra por /sala (antes era la ruta actual + ?sala=)
      const urlDestino = `${window.location.origin}${this.$router.resolve({ name: 'sala', query: { sala: this.codigoSala } }).href}`
      try {
        this.qrDataUrl = await QRCode.toDataURL(urlDestino, {
          width: 260,
          margin: 1,
          color: {
            dark: '#1e1b4b',
            light: '#ffffff'
          }
        })
      } catch (err) {
        console.error('Error generando QR:', err)
      }

      this.fase = 'lobby'
      await this.conectarCanalSala()
      this.notificarEstadoControl()
    },
    irALobbyRespaldado() {
      // UI-12: la sala se abre solo si hay una pregunta escrita (igual que en el celular)
      if (!this.tienePregunta) return
      this.iniciarLobby()
    },
    // UI-12: botón "Abrir sala" de la pantalla de reposo
    iniciarDesdeProyector() {
      if (!this.tienePregunta) return
      this.preguntaActual = this.preguntaActual.trim().slice(0, 120)
      this.iniciarLobby()
    },
    // UI-12: controles de respaldo plegables
    alternarControles() {
      this.controlesAbiertos = !this.controlesVisibles
    },
    // UI-12: pantalla completa para proyectar sin la barra del navegador
    alternarPantallaCompleta() {
      if (document.fullscreenElement) {
        if (document.exitFullscreen) document.exitFullscreen().catch(() => {})
      } else if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {})
      }
    },
    lanzarPregunta() {
      this.fase = 'pregunta'
      this.retransmitirFaseSala()
      this.notificarEstadoControl()
    },
    mostrarNube() {
      this.fase = 'mostrar'
      this.retransmitirFaseSala()
      this.notificarEstadoControl()
    },
    finalizarActividad() {
      this.fase = 'finalizada'
      this.retransmitirFaseSala()
      this.notificarEstadoControl()
    },
    reiniciarParaNuevaPregunta() {
      this.fase = 'inicial'
      this.codigoSala = ''
      this.qrDataUrl = ''
      this.alumnosReales = []
      this.alumnosSimulados = []
      this.respuestasReales = []
      this.respuestasSimuladas = []
      this.respuestasPorToken = {}
      if (this.canalSala && supabase) {
        supabase.removeChannel(this.canalSala)
        this.canalSala = null
      }
      this.notificarEstadoControl()
    },
    // ============================================
    // MODO SIMULACIÓN (?demo=1)
    // ============================================
    simularAlumnos() {
      if (this.timerDemoAlumnos) {
        clearInterval(this.timerDemoAlumnos)
        this.timerDemoAlumnos = null
      }
      const listaFicticia = [
        'Cata', 'Lucas', 'Mati', 'Valen',
        'Sofi', 'Diego', 'Nico', 'Anto',
        'Benja', 'Javi', 'Isi', 'Tomi'
      ]
      let indice = 0
      this.alumnosSimulados = []

      this.timerDemoAlumnos = setInterval(() => {
        if (indice < listaFicticia.length) {
          this.alumnosSimulados.push(listaFicticia[indice])
          indice += 1
          this.notificarEstadoControl()
        } else {
          clearInterval(this.timerDemoAlumnos)
          this.timerDemoAlumnos = null
        }
      }, 500)
    },
    simularRespuestas() {
      if (this.timerDemoRespuestas) {
        clearInterval(this.timerDemoRespuestas)
        this.timerDemoRespuestas = null
      }
      const listaRespuestas = [
        'Amistad', 'amistad', 'AMISTAD',
        'Empatía', 'empatia', 'EMPATIA',
        'Respeto', 'respeto', 'Solidaridad',
        'solidaridad', 'Compasión', 'compasion',
        'Cariño', 'cariño', 'Apoyo'
      ]
      let indice = 0
      this.respuestasSimuladas = []

      this.timerDemoRespuestas = setInterval(() => {
        if (indice < listaRespuestas.length) {
          const texto = listaRespuestas[indice]
          this.respuestasSimuladas.push({
            texto,
            token: `demo_${indice}`
          })
          indice += 1
          this.notificarEstadoControl()
        } else {
          clearInterval(this.timerDemoRespuestas)
          this.timerDemoRespuestas = null
        }
      }, 500)
    },
    limpiarTimersDemo() {
      if (this.timerDemoAlumnos) clearInterval(this.timerDemoAlumnos)
      if (this.timerDemoRespuestas) clearInterval(this.timerDemoRespuestas)
      this.timerDemoAlumnos = null
      this.timerDemoRespuestas = null
    },
    // ============================================
    // SALIDA Y CIERRE
    // ============================================
    desconectarTodo() {
      if (this.canalSala && supabase) {
        this.canalSala.send({
          type: 'broadcast',
          event: 'fase',
          payload: { fase: 'finalizada' }
        })
        supabase.removeChannel(this.canalSala)
        this.canalSala = null
      }
      if (this.canalControl && supabase) {
        supabase.removeChannel(this.canalControl)
        this.canalControl = null
      }
    },
    salirProyector() {
      // MEJ-03: ya no se desconecta aquí. Antes se avisaba a la sala que la actividad terminó
      // (desconectarTodo) y recién después se salía; ahora App/router piden confirmación primero
      // y, si se confirma, beforeUnmount llama a desconectarTodo() con el mismo resultado.
      // this.desconectarTodo()
      this.$emit('salir')
    }
  }
}
</script>

<style scoped>
/* UI-12: estilos propios del proyector (marca Leo). Sin efectos hover: la pantalla se proyecta. */
.li-proy { background: #e7f0fa; }
.li-pie { min-height: 3.5rem; }
.li-punto { width: 0.625rem; height: 0.625rem; border-radius: 9999px; background: #9aa7b8; }
.li-punto--on { background: #1f7a47; }
.li-campo {
  background: #ffffff;
  border: 2px solid #2568c4;
  border-radius: 0.875rem;
  color: #14233b;
}
.li-campo:focus { outline: 3px solid #14233b; outline-offset: 2px; }
.li-campo::placeholder { color: #8391a6; }
.li-num {
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 1.85rem;
  height: 1.85rem;
  border-radius: 9999px;
  background: #2568c4;
  color: #ffffff;
  font-family: 'Lexend', system-ui, sans-serif;
  font-weight: 700;
  font-size: 0.95rem;
}
.li-burbuja {
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-radius: 1rem;
  padding: 0.75rem 1.1rem;
  max-width: 30rem;
}
.li-chip {
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-radius: 9999px;
  padding: 0.35rem 0.95rem;
  font-family: 'Lexend', system-ui, sans-serif;
  font-weight: 600;
  font-size: 1.1rem;
  color: #14233b;
}
.li-chip--mas { background: #e4f0fb; border-color: #e4f0fb; color: #1b4f9e; }
.li-etiqueta {
  display: inline-block;
  background: #e4f0fb;
  color: #1b4f9e;
  font-family: 'Lexend', system-ui, sans-serif;
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.35rem 0.9rem;
  border-radius: 9999px;
}
.li-barra { transition: width 0.5s ease-out; }
.li-nube {
  min-height: 22rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  line-height: 1.1;
}
.li-franja {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.5rem 1.9rem;
}
.li-palabra { overflow-wrap: anywhere; }
.li-enlace {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.65rem;
  border-radius: 0.5rem;
  font-family: 'Lexend', system-ui, sans-serif;
  font-weight: 600;
  font-size: 0.9rem;
  color: #52627a;
}
.li-enlace--salir { color: #c2382d; }
.li-enlace:focus-visible, .li-paso:focus-visible { outline: 3px solid #14233b; outline-offset: 2px; }
.li-paso {
  font-family: 'Lexend', system-ui, sans-serif;
  font-weight: 600;
  font-size: 0.85rem;
  background: #ffffff;
  border: 2px solid #d9e4f1;
  color: #3a4960;
  border-radius: 0.625rem;
  padding: 0.4rem 0.75rem;
}
.li-paso--sig { border-color: #2568c4; background: #e4f0fb; color: #1b4f9e; }
.li-paso:disabled { opacity: 0.45; cursor: not-allowed; }

/* Movimiento reducido: sistema o interruptor de Ajustes */
@media (prefers-reduced-motion: reduce) {
  .li-barra { transition: none; }
}
html[data-animaciones="off"] .li-barra { transition: none; }
</style>
