<template>
  <div class="space-y-6">
    <!-- U4-01: texto que la pregunta necesita (aviso, argumento, noticia o columna). La Unidad 2 no lo usa. -->
    <div v-if="ejercicio.cita" class="mj-cita">
      <p v-if="ejercicio.cita.etiqueta" class="mj-cita__etiqueta">{{ ejercicio.cita.etiqueta }}</p>
      <p v-if="ejercicio.cita.titulo" class="mj-cita__titulo">{{ ejercicio.cita.titulo }}</p>
      <p class="mj-cita__texto">{{ ejercicio.cita.texto }}</p>
    </div>
    <p class="text-xl font-semibold text-gray-800">{{ ejercicio.enunciado }}</p>
    <RutaOracion v-if="ejercicio.palabras" :palabras="ejercicio.palabras" />

    <!-- U4-01: con alternativas largas (`unaColumna`) van una bajo otra. Antes siempre: grid grid-cols-2 gap-3 -->
    <div :class="ejercicio.unaColumna ? 'grid grid-cols-1 gap-3 mj-largas' : 'grid grid-cols-2 gap-3'">
      <button
        v-for="(opcion, i) in ejercicio.opciones"
        :key="i"
        type="button"
        :class="i === elegida
          ? 'py-3 rounded-xl border-2 border-indigo-600 bg-indigo-100 text-indigo-700 text-xl font-bold'
          : 'py-3 rounded-xl border-2 border-gray-300 bg-white text-gray-800 text-xl font-bold'"
        @click="elegida = i"
      >{{ opcion }}</button>
    </div>

    <button
      type="button"
      class="w-full py-3 rounded-xl text-lg font-bold"
      :class="elegida !== null ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-400'"
      :disabled="elegida === null"
      @click="comprobar"
    >Comprobar</button>
  </div>
</template>

<script>
import RutaOracion from '../RutaOracion.vue'

export default {
  name: 'MjElegir',
  components: { RutaOracion },
  props: {
    ejercicio: { type: Object, required: true }
  },
  emits: ['responder'],
  data() {
    return {
      elegida: null
    }
  },
  methods: {
    comprobar() {
      this.$emit('responder', {
        correcta: this.elegida === this.ejercicio.correcta,
        respuesta: this.ejercicio.opciones[this.elegida]
      })
    }
  }
}
</script>

<style scoped>
/* U4-01: texto citado (colores de la app) */
.mj-cita {
  padding: 0.875rem 1rem;
  background: #fbfcfe;
  border: 2px solid #d9e4f1;
  border-left: 6px solid #6b55c0;
  border-radius: 0.875rem;
  text-align: left;
}
.mj-cita__etiqueta { margin: 0 0 0.375rem; font: 700 0.75rem 'Lexend', system-ui, sans-serif; letter-spacing: 0.08em; text-transform: uppercase; color: #5a45a8; }
.mj-cita__titulo { margin: 0 0 0.375rem; font: 700 1.1rem 'Lexend', system-ui, sans-serif; color: #14233b; line-height: 1.3; }
.mj-cita__texto { margin: 0; font-size: 1.05rem; line-height: 1.55; color: #14233b; }
.mj-largas button { padding: 0.75rem 1rem; text-align: left; font-size: 1.05rem; font-weight: 600; line-height: 1.4; }
</style>
