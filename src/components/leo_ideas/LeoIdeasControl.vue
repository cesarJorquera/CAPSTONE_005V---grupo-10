<template>
  <!-- UI-12: rework UI/UX del control de Leo Ideas (celular de la docente). Las fases se muestran como pasos
       y solo la siguiente acción va destacada. El botón "← Leo Dash" propio se quitó porque la barra
       superior de la app ya trae "atrás" hacia Leo Dash (meta.atras de la ruta). -->
  <div class="max-w-md mx-auto px-4 py-5 text-left font-cuerpo text-leo-texto select-none">
    <!-- Conexión con el proyector -->
    <p class="flex items-center gap-2 mb-4 text-sm text-leo-suave" role="status">
      <span class="lc-punto" :class="{ 'lc-punto--on': proyectorConectado }" aria-hidden="true"></span>
      <template v-if="proyectorConectado">
        Proyector conectado<template v-if="codigoSala"> · sala <strong class="text-leo-tinta">{{ codigoSala }}</strong></template>
      </template>
      <template v-else>Abre Leo Ideas en el computador de la sala (Leo Aula)</template>
    </p>

    <!-- Pasos -->
    <ol class="lc-pasos mb-5" aria-label="Etapas de la actividad">
      <li
        v-for="(paso, i) in pasos"
        :key="paso"
        :class="{ 'lc-hecho': i < indicePaso, 'lc-actual': i === indicePaso }"
        :aria-current="i === indicePaso ? 'step' : null"
      >
        <span class="lc-circulo" aria-hidden="true">
          <svg v-if="i < indicePaso" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12l5 5 9-10" /></svg>
          <template v-else>{{ i + 1 }}</template>
        </span>
        {{ paso }}
      </li>
    </ol>

    <!-- Resumen en vivo -->
    <div v-if="fase !== 'reposo' && fase !== 'inicial'" class="grid grid-cols-2 gap-3 mb-4 text-center">
      <div class="lc-kpi">
        <p class="font-display font-bold text-3xl text-leo-tinta">{{ totalAlumnos }}</p>
        <p class="text-sm text-leo-suave">en la sala</p>
      </div>
      <div class="lc-kpi">
        <p class="font-display font-bold text-3xl text-leo-tinta">{{ totalRespuestas }}</p>
        <p class="text-sm text-leo-suave">respuestas</p>
      </div>
    </div>

    <!-- Pregunta -->
    <label for="pregunta-actividad" class="block mb-1.5 font-display font-semibold text-leo-tinta">Pregunta</label>
    <div class="relative mb-5">
      <textarea
        id="pregunta-actividad"
        v-model="pregunta"
        rows="3"
        maxlength="120"
        placeholder="Ej: ¿Qué palabra resume la lectura?"
        class="lc-campo w-full text-lg p-3 pb-6 resize-none"
        :disabled="fase === 'mostrar' || fase === 'pregunta'"
      ></textarea>
      <span class="absolute right-3 bottom-3 text-xs text-leo-suave">{{ pregunta.length }}/120</span>
    </div>

    <!-- Acciones: la siguiente va destacada; los botones conservan su data-test -->
    <div class="space-y-3">
      <LeoBoton v-if="fase === 'reposo' || fase === 'inicial' || fase === 'finalizada'" ancho :disabled="!puedeIniciarLobby" data-test="btn-ctrl-lobby" @click="accionLobby">
        {{ fase === 'finalizada' ? 'Abrir sala otra vez' : 'Abrir sala' }}
      </LeoBoton>
      <LeoBoton v-if="fase === 'lobby'" ancho :disabled="!puedeLanzarPregunta" data-test="btn-ctrl-pregunta" @click="accionPregunta">
        Lanzar pregunta
      </LeoBoton>
      <LeoBoton v-if="fase === 'pregunta'" ancho :disabled="!puedeMostrarNube" data-test="btn-ctrl-mostrar" @click="accionMostrar">
        Mostrar resultados
      </LeoBoton>
      <LeoBoton v-if="puedeFinalizar" variante="secundario" ancho :disabled="!puedeFinalizar" data-test="btn-ctrl-finalizar" @click="accionFinalizar">
        Finalizar actividad
      </LeoBoton>
    </div>
    <p v-if="fase === 'reposo' || fase === 'inicial'" class="mt-3 text-sm text-center text-leo-suave">
      Escribe la pregunta y abre la sala. Los pasos se habilitan en orden.
    </p>
    <p v-else-if="fase === 'finalizada'" class="mt-3 text-sm text-center text-leo-suave">
      La actividad terminó. Puedes escribir otra pregunta y abrir la sala de nuevo.
    </p>
  </div>
</template>

<script>
import { supabase } from '../../utils/supabaseClient'
import LeoBoton from '../base/LeoBoton.vue'

export default {
  name: 'LeoIdeasControl',
  components: { LeoBoton },
  props: {
    docenteId: {
      type: String,
      required: true
    }
  },
  emits: ['volver'],
  data() {
    return {
      fase: 'reposo', // 'reposo' | 'lobby' | 'pregunta' | 'mostrar' | 'finalizada'
      pregunta: '',
      codigoSala: '',
      totalAlumnos: 0,
      totalRespuestas: 0,
      proyectorConectado: false,
      canalControl: null,
      // UI-12: nombres de los pasos que se muestran arriba
      pasos: ['Sala', 'Pregunta', 'Resultados', 'Fin']
    }
  },
  computed: {
    // UI-12: paso actual (en reposo el paso 1 es el siguiente; al finalizar, todos quedan hechos)
    indicePaso() {
      const mapa = { reposo: 0, inicial: 0, lobby: 0, pregunta: 1, mostrar: 2, finalizada: 4 }
      return this.fase in mapa ? mapa[this.fase] : 0
    },
    puedeIniciarLobby() {
      // Habilitado si hay pregunta escrita y estamos en reposo, inicial o finalizada
      const tienePregunta = this.pregunta.trim().length > 0
      return tienePregunta && (this.fase === 'reposo' || this.fase === 'inicial' || this.fase === 'finalizada')
    },
    puedeLanzarPregunta() {
      // Habilitado solo cuando estamos en Lobby y hay pregunta
      return this.fase === 'lobby' && this.pregunta.trim().length > 0
    },
    puedeMostrarNube() {
      // Habilitado solo cuando estamos en fase de Pregunta
      return this.fase === 'pregunta'
    },
    puedeFinalizar() {
      // Habilitado cuando estamos en Mostrar o en Pregunta
      return this.fase === 'mostrar' || this.fase === 'pregunta'
    }
  },
  mounted() {
    this.conectarCanalControl()
  },
  beforeUnmount() {
    this.desconectarCanal()
  },
  methods: {
    conectarCanalControl() {
      if (!this.docenteId || !supabase) return

      const canalNombre = `leo-ideas-ctrl-${this.docenteId}`
      this.canalControl = supabase.channel(canalNombre)

      this.canalControl
        .on('presence', { event: 'sync' }, () => {
          const state = this.canalControl.presenceState()
          let encontrado = false
          Object.values(state).forEach((presencias) => {
            presencias.forEach((p) => {
              if (p.rol === 'proyector') encontrado = true
            })
          })
          this.proyectorConectado = encontrado
        })
        .on('broadcast', { event: 'sync_estado' }, ({ payload }) => {
          if (!payload) return
          if (payload.fase) this.fase = payload.fase
          if (payload.codigoSala) this.codigoSala = payload.codigoSala
          if (typeof payload.totalAlumnos === 'number') this.totalAlumnos = payload.totalAlumnos
          if (typeof payload.totalRespuestas === 'number') this.totalRespuestas = payload.totalRespuestas
          if (payload.pregunta && !this.pregunta.trim()) {
            this.pregunta = payload.pregunta
          }
        })
        .subscribe(async (status) => {
          if (status === 'SUBSCRIBED') {
            await this.canalControl.track({ rol: 'control' })
          }
        })
    },
    enviarComando(accion) {
      if (!this.canalControl) return
      this.canalControl.send({
        type: 'broadcast',
        event: 'cmd',
        payload: {
          accion,
          pregunta: this.pregunta.trim()
        }
      })
    },
    accionLobby() {
      if (!this.puedeIniciarLobby) return
      this.fase = 'lobby'
      this.enviarComando('LOBBY')
    },
    accionPregunta() {
      if (!this.puedeLanzarPregunta) return
      this.fase = 'pregunta'
      this.enviarComando('PREGUNTA')
    },
    accionMostrar() {
      if (!this.puedeMostrarNube) return
      this.fase = 'mostrar'
      this.enviarComando('MOSTRAR')
    },
    accionFinalizar() {
      if (!this.puedeFinalizar) return
      this.fase = 'finalizada'
      this.enviarComando('FINALIZAR')
    },
    desconectarCanal() {
      if (this.canalControl && supabase) {
        supabase.removeChannel(this.canalControl)
        this.canalControl = null
      }
    }
  }
}
</script>

<style scoped>
/* UI-12: estilos del control (marca Leo) */
.lc-punto { width: 0.6rem; height: 0.6rem; border-radius: 9999px; background: #c98a00; flex: none; }
.lc-punto--on { background: #1f7a47; }
.lc-pasos { list-style: none; padding: 0; display: flex; justify-content: space-between; font-size: 0.75rem; color: #52627a; }
.lc-pasos li { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 0.3rem; }
.lc-circulo {
  width: 2rem; height: 2rem; border-radius: 9999px; display: grid; place-items: center;
  background: #ffffff; border: 2px solid #d9e4f1; color: #52627a;
  font-family: 'Lexend', system-ui, sans-serif; font-weight: 700; font-size: 0.85rem;
}
.lc-actual { color: #14233b; font-weight: 700; }
.lc-actual .lc-circulo { background: #2568c4; border-color: #2568c4; color: #ffffff; }
.lc-hecho .lc-circulo { background: #1f7a47; border-color: #1f7a47; color: #ffffff; }
.lc-kpi { background: #ffffff; border: 2px solid #d9e4f1; border-radius: 1rem; padding: 0.6rem; }
.lc-campo { background: #ffffff; border: 2px solid #d9e4f1; border-radius: 0.875rem; color: #14233b; }
.lc-campo:focus { outline: 3px solid #14233b; outline-offset: 2px; border-color: #2568c4; }
.lc-campo:disabled { background: #f1f5fa; color: #52627a; }
</style>
