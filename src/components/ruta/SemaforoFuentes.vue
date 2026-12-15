<template>
  <!-- U4-01: Semáforo de fuentes. Muestra una fuente y pide dos cosas: el nivel de confianza
       (Confiable, Dudosa o No confiable) y la razón. Es controlado: la respuesta vive en quien lo usa
       (`valor` = { nivel, razon }) y se cambia con el evento `cambiar`.
       Lo usan MjSemaforo (lecciones, con "Comprobar") y PreguntaLectura (desafío, formato prueba).
       Cada nivel se distingue por color, forma y texto, para no depender solo del color. -->
  <div class="sem" :class="{ 'sem--quieto': deshabilitado }">
    <article class="sem__fuente" :aria-label="'Fuente: ' + fuente.tipo">
      <p class="sem__tipo">{{ fuente.tipo }}</p>
      <dl class="sem__datos">
        <div><dt>Quién lo publica</dt><dd>{{ fuente.quien }}</dd></div>
        <div><dt>Fecha</dt><dd>{{ fuente.fecha }}</dd></div>
        <div><dt>De dónde saca los datos</dt><dd>{{ fuente.origen }}</dd></div>
      </dl>
      <p class="sem__texto">"{{ fuente.texto }}"</p>
    </article>

    <p :id="idNivel" class="sem__pregunta">1. ¿Qué tan confiable es esta fuente?</p>
    <div class="sem__niveles" role="radiogroup" :aria-labelledby="idNivel">
      <button
        v-for="n in niveles"
        :key="n.id"
        type="button"
        role="radio"
        class="sem__nivel"
        :class="['sem__nivel--' + n.id, { 'sem__nivel--elegido': nivelElegido === n.id }]"
        :aria-checked="nivelElegido === n.id ? 'true' : 'false'"
        :disabled="deshabilitado"
        :data-test="'nivel-' + n.id"
        @click="elegirNivel(n.id)"
      >
        <span class="sem__forma" aria-hidden="true"></span>
        <span class="sem__nombre">{{ n.titulo }}</span>
      </button>
    </div>

    <p :id="idRazon" class="sem__pregunta">2. ¿Por qué?</p>
    <div class="sem__razones" role="radiogroup" :aria-labelledby="idRazon">
      <button
        v-for="(r, i) in razonesVisibles"
        :key="r.indice"
        type="button"
        role="radio"
        class="sem__razon"
        :class="{ 'sem__razon--elegida': razonElegida === r.indice }"
        :aria-checked="razonElegida === r.indice ? 'true' : 'false'"
        :disabled="deshabilitado"
        :data-test="'razon-' + r.indice"
        @click="elegirRazon(r.indice)"
      >
        <span class="sem__letra" aria-hidden="true">{{ letras[i] }}</span>
        <span>{{ r.texto }}</span>
      </button>
    </div>
  </div>
</template>

<script>
import { NIVELES_FUENTE } from '@/data/ruta/unidad4/codigos.js'

let contador = 0

export default {
  name: 'SemaforoFuentes',
  props: {
    /** { tipo, quien, fecha, origen, texto } */
    fuente: { type: Object, required: true },
    razones: { type: Array, required: true },
    /** Orden en que se muestran las razones (índices originales). Sin él, el orden del dato. */
    orden: { type: Array, default: null },
    /** { nivel, razon }: nivel = 'confiable' | 'dudosa' | 'no_confiable'; razon = índice original */
    valor: { type: Object, default: null },
    deshabilitado: { type: Boolean, default: false }
  },
  emits: ['cambiar'],
  data() {
    contador++
    return {
      niveles: NIVELES_FUENTE,
      letras: ['A', 'B', 'C', 'D', 'E'],
      idNivel: 'sem-nivel-' + contador,
      idRazon: 'sem-razon-' + contador
    }
  },
  computed: {
    nivelElegido() {
      return this.valor ? this.valor.nivel : null
    },
    razonElegida() {
      return this.valor && this.valor.razon !== undefined ? this.valor.razon : null
    },
    razonesVisibles() {
      const orden = this.orden || this.razones.map((_, i) => i)
      return orden.map(i => ({ indice: i, texto: this.razones[i] }))
    }
  },
  methods: {
    elegirNivel(nivel) {
      this.$emit('cambiar', { nivel, razon: this.razonElegida })
    },
    elegirRazon(razon) {
      this.$emit('cambiar', { nivel: this.nivelElegido, razon })
    }
  }
}
</script>

<style scoped>
.sem { display: flex; flex-direction: column; gap: 0.75rem; color: #14233b; font-family: 'Atkinson Hyperlegible', system-ui, sans-serif; text-align: left; }
.sem--quieto { opacity: 0.7; }
.sem__fuente {
  padding: 0.875rem 1rem;
  background: #fbfcfe;
  border: 2px solid #d9e4f1;
  border-left: 6px solid #6b55c0;
  border-radius: 0.875rem;
}
.sem__tipo { margin: 0 0 0.5rem; font: 700 0.75rem 'Lexend', system-ui, sans-serif; letter-spacing: 0.08em; text-transform: uppercase; color: #5a45a8; }
.sem__datos { margin: 0 0 0.625rem; display: grid; gap: 0.25rem; }
.sem__datos div { display: flex; flex-wrap: wrap; gap: 0.25rem 0.5rem; font-size: 0.9rem; }
.sem__datos dt { color: #52627a; }
.sem__datos dt::after { content: ':'; }
.sem__datos dd { margin: 0; font-weight: 700; color: #14233b; }
.sem__texto { margin: 0; font-size: 1.05rem; line-height: 1.5; }
.sem__pregunta { margin: 0.25rem 0 0; font: 700 1rem 'Lexend', system-ui, sans-serif; color: #14233b; }
.sem__niveles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; }
.sem__nivel {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  min-height: 5rem;
  padding: 0.625rem 0.25rem;
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-radius: 0.875rem;
  cursor: pointer;
  font: 600 0.95rem 'Lexend', system-ui, sans-serif;
  color: #14233b;
  line-height: 1.2;
}
.sem__nivel:hover:not(:disabled) { border-color: #2568c4; }
.sem__forma { display: block; width: 1.375rem; height: 1.375rem; }
.sem__nivel--confiable .sem__forma { border-radius: 50%; background: #1f7a47; }
.sem__nivel--dudosa .sem__forma {
  width: 0;
  height: 0;
  border-left: 0.75rem solid transparent;
  border-right: 0.75rem solid transparent;
  border-bottom: 1.3rem solid #b07a00;
}
.sem__nivel--no_confiable .sem__forma { border-radius: 0.2rem; background: #c2382d; }
.sem__nivel--elegido.sem__nivel--confiable { border-color: #1f7a47; background: #e3f3ea; }
.sem__nivel--elegido.sem__nivel--dudosa { border-color: #b07a00; background: #fff3cf; }
.sem__nivel--elegido.sem__nivel--no_confiable { border-color: #c2382d; background: #fbe4e2; }
.sem__nivel--elegido .sem__nombre::after { content: ' ✓'; }
.sem__razones { display: grid; gap: 0.5rem; }
.sem__razon {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem 0.875rem;
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-radius: 0.875rem;
  text-align: left;
  font-size: 1rem;
  line-height: 1.4;
  color: #14233b;
  cursor: pointer;
}
.sem__razon:hover:not(:disabled) { border-color: #2568c4; }
.sem__razon--elegida { border-color: #2568c4; background: #e4f0fb; }
.sem__letra {
  flex-shrink: 0;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 0.5rem;
  display: grid;
  place-items: center;
  background: #eef1f5;
  color: #52627a;
  font: 700 0.85rem 'Lexend', system-ui, sans-serif;
}
.sem__razon--elegida .sem__letra { background: #2568c4; color: #ffffff; }
.sem button:focus-visible { outline: 3px solid #14233b; outline-offset: 3px; }
.sem button:disabled { cursor: default; }
@media (max-width: 639px) {
  .sem__nivel { font-size: 0.85rem; min-height: 4.5rem; }
}
</style>
