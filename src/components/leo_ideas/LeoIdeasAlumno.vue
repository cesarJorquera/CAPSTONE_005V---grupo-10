<template>
  <!-- UI-12: rework UI/UX de la pantalla del estudiante (celular, mobile-first, marca Leo). -->
  <div class="la-pant min-h-screen flex flex-col font-cuerpo text-leo-texto select-none">
    <main class="flex-1 w-full max-w-md mx-auto px-5 py-6 flex flex-col text-left">
      <!-- AVISO: ACTIVIDAD TERMINADA -->
      <section v-if="actividadTerminada" class="flex-1 flex flex-col items-center justify-center text-center">
        <LeoPersonaje :tamano="120" estado="neutro" decorativo />
        <h2 class="mt-3 font-display font-bold text-2xl text-leo-tinta">La actividad terminó</h2>
        <p class="mt-2 mb-6">La profesora cerró la sala. ¡Gracias por participar!</p>
        <LeoBoton ancho data-test="btn-volver-inicio" @click="volverAlInicio">Volver al inicio</LeoBoton>
      </section>

      <!-- 1. INGRESO -->
      <template v-else-if="!unidoASala">
        <div class="flex items-center gap-3 mt-2 mb-5">
          <LeoPersonaje :tamano="84" estado="saluda" animar-al-entrar decorativo class="flex-none" />
          <div>
            <h1 class="font-display font-bold text-2xl text-leo-tinta">Leo Ideas</h1>
            <p>{{ tieneSalaPrevia ? 'Únete a la actividad de tu clase' : 'Ingresa el código de tu clase y tu apodo' }}</p>
          </div>
        </div>

        <form class="la-tarjeta" @submit.prevent="unirse">
          <span v-if="tieneSalaPrevia" class="la-sala">Sala {{ salaActiva }}</span>

          <!-- Código (solo si no viene en el enlace) -->
          <div v-if="!tieneSalaPrevia" class="mb-4">
            <label for="campo-codigo" class="block mb-1.5 font-display font-semibold text-leo-tinta">Código de la sala (6 números)</label>
            <input
              id="campo-codigo"
              v-model="codigoIngresado"
              type="text"
              inputmode="numeric"
              autocomplete="off"
              maxlength="6"
              placeholder="000000"
              class="la-campo w-full text-center text-xl font-bold tracking-widest p-3"
              required
            />
          </div>

          <label for="campo-alias" class="block mb-1.5 font-display font-semibold text-leo-tinta">Tu apodo</label>
          <div class="relative">
            <input
              id="campo-alias"
              v-model="alias"
              type="text"
              autocomplete="off"
              maxlength="14"
              placeholder="Ej: Sofi"
              aria-describedby="ayuda-alias"
              class="la-campo w-full text-xl pl-3 pr-14 py-3"
              required
            />
            <span class="absolute right-3 bottom-2 text-xs text-leo-suave">{{ alias.length }}/14</span>
          </div>
          <p id="ayuda-alias" class="mt-2 mb-4 text-sm text-leo-suave">
            Usa un apodo: se verá en la pantalla de la sala. Tus respuestas son anónimas.
          </p>

          <p v-if="errorIngreso" class="mb-4 text-sm text-center font-semibold la-error" role="alert">{{ errorIngreso }}</p>

          <LeoBoton type="submit" ancho :disabled="!formularioValido || conectando" data-test="btn-entrar-sala">
            {{ conectando ? 'Conectando…' : 'Entrar a la sala' }}
          </LeoBoton>
        </form>
      </template>

      <!-- 2. ESPERA: la sala aún no lanza la pregunta (o el proyector todavía no aparece) -->
      <section v-else-if="fase === 'lobby'" class="flex-1 flex flex-col items-center justify-center text-center" role="status">
        <LeoPersonaje :tamano="120" estado="carga" decorativo />
        <h2 class="mt-3 font-display font-bold text-2xl text-leo-tinta">Esperando a la profesora…</h2>
        <p class="mt-2">
          Ya estás dentro, <strong class="text-leo-tinta">{{ alias }}</strong>.
          {{ esperandoProyector
            ? 'La pantalla de la sala aún no se conecta. Cuando la profesora la abra, la pregunta aparecerá aquí.'
            : 'La pregunta aparecerá aquí cuando la profesora la lance.' }}
        </p>
        <p class="la-info mt-5">Mantén esta pantalla abierta.</p>
      </section>

      <!-- 3. PREGUNTA -->
      <section v-else-if="fase === 'pregunta'" class="flex-1 flex flex-col">
        <template v-if="respuestaEnviada">
          <div class="flex-1 flex flex-col items-center justify-center text-center" role="status">
            <span class="la-ok" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12l5 5 9-10" /></svg>
            </span>
            <h2 class="mt-3 font-display font-bold text-2xl text-leo-tinta">¡Respuesta enviada!</h2>
            <p class="mt-1">Tu aporte: <strong class="text-leo-tinta">{{ textoRespuesta }}</strong></p>
            <p class="la-info mt-5">Mira la pantalla de la sala: la profesora mostrará los resultados.</p>
          </div>
        </template>
        <template v-else>
          <span class="la-etiqueta self-start">Pregunta</span>
          <h2 class="mt-3 mb-5 font-display font-bold text-2xl leading-snug text-leo-tinta">{{ preguntaActual }}</h2>
          <form class="la-tarjeta" @submit.prevent="enviarRespuesta">
            <label for="campo-respuesta" class="block mb-1.5 font-display font-semibold text-leo-tinta">Tu respuesta</label>
            <div class="relative">
              <input
                id="campo-respuesta"
                v-model="textoRespuesta"
                type="text"
                autocomplete="off"
                maxlength="20"
                placeholder="Ej: Perseverancia"
                aria-describedby="ayuda-respuesta"
                class="la-campo w-full text-xl pl-3 pr-14 py-3"
                required
              />
              <span class="absolute right-3 bottom-2 text-xs text-leo-suave">{{ textoRespuesta.length }}/20</span>
            </div>
            <p id="ayuda-respuesta" class="mt-2 mb-4 text-sm text-leo-suave">
              Una palabra o frase corta. Solo puedes enviar una respuesta.
            </p>
            <LeoBoton type="submit" ancho :disabled="!textoRespuesta.trim()" data-test="btn-enviar-respuesta">
              Enviar respuesta
            </LeoBoton>
          </form>
        </template>
      </section>

      <!-- 4. RESULTADOS: mirar la pantalla -->
      <section v-else-if="fase === 'mostrar'" class="flex-1 flex flex-col items-center justify-center text-center" role="status">
        <LeoPersonaje :tamano="120" estado="explica" decorativo />
        <h2 class="mt-3 font-display font-bold text-2xl text-leo-tinta">¡Mira la pantalla!</h2>
        <p class="mt-2">La nube de palabras de toda la clase se muestra en la pantalla de la sala.</p>
        <p class="la-info mt-5">Tu respuesta: <strong class="ml-1 text-leo-tinta">{{ textoRespuesta || 'enviada' }}</strong></p>
      </section>
    </main>
  </div>
</template>

<script>
import { supabase } from '../../utils/supabaseClient'
import LeoPersonaje from '../base/LeoPersonaje.vue'
import LeoBoton from '../base/LeoBoton.vue'

export default {
  name: 'LeoIdeasAlumno',
  components: { LeoPersonaje, LeoBoton },
  props: {
    codigoSalaInicial: {
      type: String,
      default: ''
    }
  },
  emits: ['volver-inicio'],
  data() {
    return {
      alias: '',
      codigoIngresado: '',
      unidoASala: false,
      conectando: false,
      errorIngreso: '',
      fase: 'lobby', // 'lobby' | 'pregunta' | 'mostrar'
      preguntaActual: '',
      textoRespuesta: '',
      respuestaEnviada: false,
      actividadTerminada: false,
      proyectorVisto: false,
      // UI-12: el proyector aún no aparece (se muestra "esperando", ya no "la actividad terminó")
      esperandoProyector: false,
      canalSala: null,
      timerEsperaProyector: null,
      alumnoId: `alm_${Math.random().toString(36).slice(2, 10)}`
    }
  },
  computed: {
    tieneSalaPrevia() {
      return Boolean(this.codigoSalaInicial && this.codigoSalaInicial.trim())
    },
    salaActiva() {
      return this.tieneSalaPrevia ? this.codigoSalaInicial.trim() : this.codigoIngresado.trim()
    },
    formularioValido() {
      const aliasValido = this.alias.trim().length >= 2 && this.alias.trim().length <= 14
      const codigoValido = /^\d{6}$/.test(this.salaActiva)
      return aliasValido && codigoValido
    }
  },
  beforeUnmount() {
    this.limpiarTimer()
    this.desconectarCanal()
  },
  methods: {
    async unirse() {
      this.errorIngreso = ''
      if (!/^\d{6}$/.test(this.salaActiva)) {
        this.errorIngreso = 'El código debe tener 6 números'
        return
      }
      if (!this.formularioValido || !supabase) return
      this.conectando = true

      const canalNombre = `leo-ideas-sala-${this.salaActiva}`
      this.canalSala = supabase.channel(canalNombre)

      this.canalSala
        .on('presence', { event: 'sync' }, () => {
          this.verificarPresenciaProyector()
        })
        .on('broadcast', { event: 'fase' }, ({ payload }) => {
          this.procesarCambioFase(payload)
        })
        .subscribe(async (status) => {
          if (status === 'SUBSCRIBED') {
            await this.canalSala.track({
              rol: 'alumno',
              alias: this.alias.trim().slice(0, 14),
              id: this.alumnoId
            })
            this.unidoASala = true
            this.conectando = false
            this.iniciarTimerEsperaProyector()
          } else if (status === 'CHANNEL_ERROR') {
            this.errorIngreso = 'No se pudo conectar a la sala. Revisa tu conexión.'
            this.conectando = false
          }
        })
    },
    verificarPresenciaProyector() {
      if (!this.canalSala) return
      const state = this.canalSala.presenceState()
      let hayProyector = false

      Object.values(state).forEach((presencias) => {
        presencias.forEach((p) => {
          if (p.rol === 'proyector') hayProyector = true
        })
      })

      if (hayProyector) {
        this.proyectorVisto = true
        this.esperandoProyector = false
        this.limpiarTimer()
      } else if (this.proyectorVisto) {
        // Estaba conectado y desapareció
        this.actividadTerminada = true
      }
    },
    iniciarTimerEsperaProyector() {
      this.limpiarTimer()
      // Esperar ~5 segundos para dar tiempo al primer sync
      this.timerEsperaProyector = setTimeout(() => {
        if (!this.proyectorVisto) {
          // UI-12: antes se daba por terminada la actividad si el proyector no aparecía en 5 s,
          // aunque la sala solo estuviera tardando en conectar. Ahora se sigue esperando y
          // solo termina si el proyector estuvo y se fue, o si llega la fase 'finalizada'.
          // this.actividadTerminada = true
          this.esperandoProyector = true
        }
      }, 5000)
    },
    limpiarTimer() {
      if (this.timerEsperaProyector) {
        clearTimeout(this.timerEsperaProyector)
        this.timerEsperaProyector = null
      }
    },
    procesarCambioFase(payload) {
      if (!payload) return
      if (payload.fase === 'finalizada') {
        this.actividadTerminada = true
        return
      }

      if (payload.fase) {
        if (payload.fase !== this.fase) {
          // Si cambia la fase a pregunta, resetear respuestaEnviada
          if (payload.fase === 'pregunta') {
            this.respuestaEnviada = false
            this.textoRespuesta = ''
          }
          this.fase = payload.fase
        }
      }
      if (payload.pregunta) {
        this.preguntaActual = payload.pregunta
      }
    },
    enviarRespuesta() {
      const texto = this.textoRespuesta.trim().slice(0, 20)
      if (!texto || this.respuestaEnviada || !this.canalSala) return

      // Token aleatorio único por cada pregunta, sin alias
      const token = `tok_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`

      this.canalSala.send({
        type: 'broadcast',
        event: 'respuesta',
        payload: {
          texto,
          token
        }
      })

      this.respuestaEnviada = true
    },
    volverAlInicio() {
      this.desconectarCanal()
      this.$emit('volver-inicio')
    },
    desconectarCanal() {
      if (this.canalSala && supabase) {
        supabase.removeChannel(this.canalSala)
        this.canalSala = null
      }
    }
  }
}
</script>

<style scoped>
/* UI-12: estilos de la pantalla del estudiante (marca Leo) */
.la-pant { background: #e7f0fa; }
.la-tarjeta { background: #ffffff; border: 1px solid #d9e4f1; border-radius: 1.25rem; padding: 1.1rem; }
.la-sala {
  display: inline-block; margin-bottom: 0.9rem; padding: 0.25rem 0.7rem; border-radius: 9999px;
  background: #e4f0fb; color: #1b4f9e; font-family: 'Lexend', system-ui, sans-serif; font-weight: 700; font-size: 0.85rem;
}
.la-etiqueta {
  display: inline-block; padding: 0.3rem 0.8rem; border-radius: 9999px; background: #e4f0fb; color: #1b4f9e;
  font-family: 'Lexend', system-ui, sans-serif; font-weight: 700; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase;
}
.la-campo { background: #ffffff; border: 2px solid #d9e4f1; border-radius: 0.875rem; color: #14233b; }
.la-campo:focus { outline: 3px solid #14233b; outline-offset: 2px; border-color: #2568c4; }
.la-campo::placeholder { color: #8391a6; }
.la-info { background: #ffffff; border-radius: 0.875rem; padding: 0.65rem 0.9rem; font-size: 0.95rem; color: #14233b; }
.la-ok { width: 4rem; height: 4rem; border-radius: 9999px; display: grid; place-items: center; background: #dff1e6; color: #1f7a47; }
.la-error { color: #c2382d; }
</style>
