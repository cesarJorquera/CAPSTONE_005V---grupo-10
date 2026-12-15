<template>
  <!-- U3-01: texto de una lectura, con párrafos numerados.
       - `seleccionable`: cada oración es un botón (respuesta con evidencia).
       - `marcadas`: oraciones destacadas (evidencia en la revisión final). -->
  <article class="lt" :class="{ 'lt--compacto': compacto }" :aria-label="'Texto: ' + variante.titulo">
    <p class="lt__tipo">{{ tipoTexto }}</p>
    <h2 class="lt__titulo">{{ variante.titulo }}</h2>
    <p v-if="variante.meta" class="lt__meta">{{ variante.meta }}</p>
    <p v-if="seleccionable" class="lt__aviso" role="status">Toca la oración que respalda tu respuesta.</p>
    <div v-for="(parrafo, p) in variante.parrafos" :key="p" class="lt__parrafo">
      <span class="lt__num" aria-hidden="true">{{ p + 1 }}</span>
      <p class="lt__texto" :class="{ 'lt__texto--lista': esLista(p) }">
        <template v-for="(oracion, o) in parrafo" :key="o"><span>
          <!-- Un <span role="button"> y no un <button>: así la oración sigue el flujo del párrafo
               (un <button> se dibuja como bloque y rompe el texto en líneas sueltas) -->
          <span
            v-if="seleccionable"
            role="button"
            tabindex="0"
            class="lt__oracion lt__oracion--boton"
            :class="{ 'lt__oracion--elegida': esElegida(p, o) }"
            :aria-pressed="esElegida(p, o) ? 'true' : 'false'"
            :aria-label="'Párrafo ' + (p + 1) + ', oración ' + (o + 1) + ': ' + oracion"
            :data-test="'oracion-' + p + '-' + o"
            @click="$emit('elegir-oracion', [p, o])"
            @keydown.enter.prevent="$emit('elegir-oracion', [p, o])"
            @keydown.space.prevent="$emit('elegir-oracion', [p, o])"
          >{{ oracion }}</span>
          <span
            v-else
            class="lt__oracion"
            :class="{ 'lt__oracion--marcada': esMarcada(p, o) }"
          >{{ oracion }}</span>
        </span>{{ ' ' }}</template>
      </p>
    </div>
  </article>
</template>

<script>
export default {
  name: 'LecturaTexto',
  props: {
    /** { titulo, parrafos: [[oración, ...], ...], listas?: [párrafos que van como lista], meta?: remitente y fecha (El caso) } */
    variante: { type: Object, required: true },
    tipoTexto: { type: String, default: '' },
    seleccionable: { type: Boolean, default: false },
    /** Oración elegida, como [párrafo, oración], o null */
    elegida: { type: Array, default: null },
    /** Oraciones a destacar, como [[párrafo, oración], ...] */
    marcadas: { type: Array, default: () => [] },
    compacto: { type: Boolean, default: false }
  },
  emits: ['elegir-oracion'],
  methods: {
    esElegida(p, o) {
      return !!this.elegida && this.elegida[0] === p && this.elegida[1] === o
    },
    /** Párrafos que se muestran como lista, una oración por línea (pasos de un instructivo) */
    esLista(p) {
      return (this.variante.listas || []).includes(p)
    },
    esMarcada(p, o) {
      return this.marcadas.some(m => m[0] === p && m[1] === o)
    }
  }
}
</script>

<style scoped>
.lt {
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-radius: 1.25rem;
  padding: 1.25rem 1.5rem;
  color: #14233b;
  font-family: 'Atkinson Hyperlegible', system-ui, sans-serif;
}
.lt__tipo {
  margin: 0;
  font: 700 0.75rem 'Lexend', system-ui, sans-serif;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #8a5a00;
}
.lt__titulo {
  margin: 0.25rem 0 0.875rem;
  font: 700 1.25rem/1.3 'Lexend', system-ui, sans-serif;
  color: #14233b;
}
.lt__meta { margin: -0.5rem 0 0.875rem; font-size: 0.9rem; color: #52627a; }
.lt__aviso {
  margin: 0 0 0.75rem;
  padding: 0.5rem 0.75rem;
  border-radius: 0.75rem;
  background: #e4f0fb;
  color: #1b4f9e;
  font-weight: 700;
  font-size: 0.95rem;
}
.lt__parrafo { display: flex; gap: 0.75rem; margin-bottom: 0.875rem; }
.lt__parrafo:last-child { margin-bottom: 0; }
.lt__num {
  flex-shrink: 0;
  width: 1.625rem;
  height: 1.625rem;
  margin-top: 0.125rem;
  border-radius: 0.5rem;
  background: #e4f0fb;
  color: #1b4f9e;
  display: grid;
  place-items: center;
  font: 700 0.8rem 'Lexend', system-ui, sans-serif;
}
.lt__texto { margin: 0; font-size: 1.0625rem; line-height: 1.7; }
.lt__oracion { border-radius: 0.25rem; }
.lt__texto--lista > span { display: block; margin-bottom: 0.375rem; }
.lt__texto--lista > span:last-child { margin-bottom: 0; }
.lt__oracion--boton {
  display: inline;
  cursor: pointer;
  border-bottom: 2px dotted #9fb3cc;
}
.lt__oracion--boton:focus-visible { outline: 3px solid #14233b; outline-offset: 2px; }
.lt__oracion--elegida,
.lt__oracion--marcada {
  background: #fff3cf;
  box-shadow: 0 0 0 2px #b07a00;
  border-bottom-color: transparent;
}
.lt--compacto { padding: 0.875rem 1rem; border-radius: 1rem; }
.lt--compacto .lt__titulo { font-size: 1.05rem; }
.lt--compacto .lt__texto { font-size: 1rem; line-height: 1.6; }
</style>
