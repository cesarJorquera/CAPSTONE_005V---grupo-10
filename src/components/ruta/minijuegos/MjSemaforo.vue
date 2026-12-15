<template>
  <!-- U4-01: Semáforo de fuentes en las lecciones de la Unidad 4 (TareaRunner).
       Se elige el nivel de confianza y la razón; es correcta solo si ambas lo son.
       El botón "Comprobar" usa las mismas clases que los demás minijuegos, así toma el estilo de la tarea. -->
  <div class="space-y-6">
    <p v-if="ejercicio.enunciado" class="text-xl font-semibold text-gray-800">{{ ejercicio.enunciado }}</p>
    <SemaforoFuentes
      :fuente="ejercicio.fuente"
      :razones="ejercicio.razones"
      :valor="valor"
      @cambiar="valor = $event"
    />
    <button
      type="button"
      class="w-full py-3 rounded-xl text-lg font-bold"
      :class="listo ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-400'"
      :disabled="!listo"
      @click="comprobar"
    >Comprobar</button>
  </div>
</template>

<script>
import SemaforoFuentes from '../SemaforoFuentes.vue'
import { NIVELES_FUENTE } from '@/data/ruta/unidad4/codigos.js'

export default {
  name: 'MjSemaforo',
  components: { SemaforoFuentes },
  props: {
    ejercicio: { type: Object, required: true }
  },
  emits: ['responder'],
  data() {
    return {
      valor: { nivel: null, razon: null }
    }
  },
  computed: {
    listo() {
      return this.valor.nivel !== null && this.valor.razon !== null
    }
  },
  methods: {
    comprobar() {
      if (!this.listo) return
      const e = this.ejercicio
      const nivel = NIVELES_FUENTE.find(n => n.id === this.valor.nivel)
      this.$emit('responder', {
        correcta: this.valor.nivel === e.nivel && this.valor.razon === e.correcta,
        // Se guarda en palabras: así la mezcla de las razones no cambia cómo se lee la respuesta
        respuesta: {
          nivel: nivel ? nivel.titulo : this.valor.nivel,
          razon: e.razones[this.valor.razon]
        }
      })
    }
  }
}
</script>
