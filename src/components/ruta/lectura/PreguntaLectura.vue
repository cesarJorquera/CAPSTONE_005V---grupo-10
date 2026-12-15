<template>
  <!-- U3-01: una pregunta de la lectura en formato prueba: no corrige al responder.
       La respuesta vive en la pantalla que la usa (`valor`) y se cambia con el evento `cambiar`,
       así el alumno puede volver a una pregunta y cambiarla hasta terminar la lectura.
       Tipos: elegir, vf, tocar, clasificar, ordenar y evidencia (paso 1 aquí; el paso 2 se hace en el texto).
       U4-01: también semaforo (desafío de la Unidad 4). -->
  <div class="pl">
    <blockquote v-if="pregunta.cita" class="pl__cita">
      "{{ pregunta.cita.texto }}"
      <span>{{ pregunta.cita.fuente || 'Párrafo ' + pregunta.cita.parrafo }}</span>
    </blockquote>
    <h2 class="pl__enunciado" :id="idEnunciado">{{ pregunta.enunciado }}</h2>
    <p v-if="pregunta.tipo === 'vf'" class="pl__afirmacion">{{ pregunta.afirmacion }}</p>

    <!-- Elegir, evidencia (paso 1) y verdadero o falso -->
    <div
      v-if="['elegir', 'evidencia', 'vf'].includes(pregunta.tipo)"
      class="pl__opciones"
      role="radiogroup"
      :aria-labelledby="idEnunciado"
    >
      <p v-if="pregunta.tipo === 'evidencia'" class="pl__paso">
        <span class="pl__paso-num" :class="{ 'pl__paso-num--hecho': opcionElegida !== null }">1</span>
        Elige tu respuesta
      </p>
      <button
        v-for="(op, i) in opcionesVisibles"
        :key="op.indice"
        type="button"
        role="radio"
        class="pl__opcion"
        :class="{ 'pl__opcion--elegida': op.indice === opcionElegida }"
        :aria-checked="op.indice === opcionElegida ? 'true' : 'false'"
        :data-test="'opcion-' + op.indice"
        @click="elegirOpcion(op.indice)"
      >
        <span class="pl__letra" aria-hidden="true">{{ letras[i] }}</span>
        <span>{{ op.texto }}</span>
      </button>
    </div>

    <!-- Evidencia (paso 2): la oración se toca en el texto -->
    <div v-if="pregunta.tipo === 'evidencia'" class="pl__evidencia" :class="{ 'pl__evidencia--lista': valor && valor.oracion }">
      <p class="pl__paso">
        <span class="pl__paso-num" :class="{ 'pl__paso-num--hecho': valor && valor.oracion }">2</span>
        Toca {{ documentos ? (esDebate ? 'en una columna' : 'en un documento') : 'en el texto' }} la oración que lo demuestra
      </p>
      <p class="pl__evidencia-estado" data-test="evidencia-estado">
        {{ valor && valor.oracion ? 'Oración elegida: ' + nombreOracion(valor.oracion, documentos) + '.' : 'Todavía no eliges una oración.' }}
      </p>
      <button v-if="mostrarIrAlTexto" type="button" class="pl__link" @click="$emit('ir-al-texto')">Elegir en el texto</button>
    </div>

    <!-- U4-01: Semáforo de fuentes (desafío de la Unidad 4). Sin corrección hasta terminar. -->
    <SemaforoFuentes
      v-if="pregunta.tipo === 'semaforo'"
      :fuente="pregunta.fuente"
      :razones="pregunta.razones"
      :orden="pregunta.orden"
      :valor="valor"
      @cambiar="$emit('cambiar', $event)"
    />

    <!-- Tocar palabras -->
    <div v-if="pregunta.tipo === 'tocar'" class="pl__palabras">
      <button
        v-for="(palabra, i) in pregunta.palabras"
        :key="i"
        type="button"
        class="pl__palabra"
        :class="{ 'pl__palabra--elegida': (valor || []).includes(i), 'pl__palabra--signo': esSigno(palabra) }"
        :disabled="esSigno(palabra)"
        :aria-pressed="(valor || []).includes(i) ? 'true' : 'false'"
        :data-test="'palabra-' + i"
        @click="alternarPalabra(i)"
      >{{ palabra }}</button>
    </div>

    <!-- Clasificar -->
    <div v-if="pregunta.tipo === 'clasificar'" class="pl__clasificar">
      <!-- U4-01: la pregunta puede traer su propia ayuda (en la Unidad 4 se clasifican oraciones). Antes era fija:
      <p class="pl__ayuda">Toca un hecho y luego la caja donde va.</p>
      -->
      <p class="pl__ayuda">{{ pregunta.ayuda || 'Toca un hecho y luego la caja donde va.' }}</p>
      <div class="pl__fichas">
        <button
          v-for="i in fichasSinUbicar"
          :key="i"
          type="button"
          class="pl__ficha"
          :class="{ 'pl__ficha--elegida': fichaElegida === i }"
          :aria-pressed="fichaElegida === i ? 'true' : 'false'"
          :data-test="'ficha-' + i"
          @click="fichaElegida = fichaElegida === i ? null : i"
        >{{ pregunta.fichas[i].texto }}</button>
        <p v-if="!fichasSinUbicar.length" class="pl__ayuda">{{ pregunta.ayuda ? 'Todas las oraciones están en una caja.' : 'Todos los hechos están en una caja.' }}</p>
      </div>
      <div class="pl__cajas">
        <div v-for="caja in pregunta.cajas" :key="caja.id" class="pl__caja" :class="{ 'pl__caja--activa': fichaElegida !== null }">
          <button type="button" class="pl__caja-titulo" :data-test="'caja-' + caja.id" @click="ubicarEnCaja(caja.id)">
            {{ caja.titulo }}
            <span v-if="fichaElegida !== null"> · toca para poner aquí</span>
          </button>
          <button
            v-for="i in fichasEn(caja.id)"
            :key="i"
            type="button"
            class="pl__ficha pl__ficha--ubicada"
            :aria-label="'Sacar de ' + caja.titulo + ': ' + pregunta.fichas[i].texto"
            @click="sacarDeCaja(i)"
          >{{ pregunta.fichas[i].texto }} <span aria-hidden="true">×</span></button>
        </div>
      </div>
    </div>

    <!-- Ordenar -->
    <div v-if="pregunta.tipo === 'ordenar'" class="pl__ordenar">
      <p class="pl__ayuda">Toca un hecho y luego el lugar donde va. Toca un lugar ocupado para vaciarlo.</p>
      <p v-if="elementosSinUbicar.length" class="pl__subtitulo">Hechos por ubicar</p>
      <div class="pl__fichas">
        <button
          v-for="i in elementosSinUbicar"
          :key="i"
          type="button"
          class="pl__ficha"
          :class="{ 'pl__ficha--elegida': fichaElegida === i }"
          :aria-pressed="fichaElegida === i ? 'true' : 'false'"
          :data-test="'elemento-' + i"
          @click="fichaElegida = fichaElegida === i ? null : i"
        >{{ pregunta.elementos[i] }}</button>
      </div>
      <p class="pl__subtitulo">Orden</p>
      <ol class="pl__lugares">
        <li v-for="(indice, pos) in lugares" :key="pos">
          <button
            type="button"
            class="pl__lugar"
            :class="{ 'pl__lugar--lleno': indice !== null, 'pl__lugar--activo': fichaElegida !== null && indice === null }"
            :data-test="'lugar-' + pos"
            @click="tocarLugar(pos)"
          >
            <span class="pl__lugar-num" aria-hidden="true">{{ pos + 1 }}</span>
            <span>{{ indice !== null ? pregunta.elementos[indice] : (fichaElegida !== null ? 'Toca aquí para ubicar el hecho elegido' : 'Lugar vacío') }}</span>
          </button>
        </li>
      </ol>
    </div>
  </div>
</template>

<script>
import { nombreOracion } from '@/utils/lectura.js'
import SemaforoFuentes from '../SemaforoFuentes.vue' // U4-01

const SIGNOS = /^[.,;:!?¡¿"()«»-]+$/

export default {
  name: 'PreguntaLectura',
  components: { SemaforoFuentes },
  props: {
    /** Pregunta preparada (con `orden` mezclado; ver prepararPregunta en utils/lectura.js) */
    pregunta: { type: Object, required: true },
    valor: { type: [Object, Array, Number, Boolean], default: null },
    /** En celular el texto está en otra pestaña: botón para ir a elegir la oración */
    mostrarIrAlTexto: { type: Boolean, default: false },
    /** En "El caso": documentos de la variante, para nombrar la oración elegida */
    documentos: { type: Array, default: null }
  },
  emits: ['cambiar', 'ir-al-texto'],
  data() {
    return {
      letras: ['A', 'B', 'C', 'D', 'E', 'F'],
      fichaElegida: null
    }
  },
  computed: {
    // U4-01: en "El debate" los documentos son columnas
    esDebate() {
      return String(this.pregunta.id || '').startsWith('u4-debate')
    },
    idEnunciado() {
      return 'enunciado-' + this.pregunta.id
    },
    opcionesVisibles() {
      if (this.pregunta.tipo === 'vf') {
        return [{ indice: true, texto: 'Verdadero' }, { indice: false, texto: 'Falso' }]
      }
      const orden = this.pregunta.orden || this.pregunta.opciones.map((_, i) => i)
      return orden.map(i => ({ indice: i, texto: this.pregunta.opciones[i] }))
    },
    opcionElegida() {
      if (this.pregunta.tipo === 'evidencia') return this.valor ? this.valor.opcion : null
      return this.valor
    },
    fichasSinUbicar() {
      const orden = this.pregunta.orden || this.pregunta.fichas.map((_, i) => i)
      const ubicacion = this.valor || {}
      return orden.filter(i => ubicacion[i] === undefined)
    },
    lugares() {
      const n = this.pregunta.elementos ? this.pregunta.elementos.length : 0
      const actual = Array.isArray(this.valor) ? this.valor : []
      return Array.from({ length: n }, (_, i) => (actual[i] === undefined ? null : actual[i]))
    },
    elementosSinUbicar() {
      if (this.pregunta.tipo !== 'ordenar') return []
      const orden = this.pregunta.orden || this.pregunta.elementos.map((_, i) => i)
      return orden.filter(i => !this.lugares.includes(i))
    }
  },
  watch: {
    'pregunta.id'() {
      this.fichaElegida = null
    }
  },
  methods: {
    nombreOracion,
    esSigno(palabra) {
      return SIGNOS.test(palabra)
    },
    elegirOpcion(indice) {
      if (this.pregunta.tipo === 'evidencia') {
        this.$emit('cambiar', { opcion: indice, oracion: this.valor ? this.valor.oracion : null })
      } else {
        this.$emit('cambiar', indice)
      }
    },
    alternarPalabra(i) {
      const actual = Array.isArray(this.valor) ? [...this.valor] : []
      const pos = actual.indexOf(i)
      if (pos === -1) actual.push(i)
      else actual.splice(pos, 1)
      this.$emit('cambiar', actual)
    },
    ubicarEnCaja(idCaja) {
      if (this.fichaElegida === null) return
      this.$emit('cambiar', { ...(this.valor || {}), [this.fichaElegida]: idCaja })
      this.fichaElegida = null
    },
    fichasEn(idCaja) {
      const ubicacion = this.valor || {}
      return this.pregunta.fichas.map((_, i) => i).filter(i => ubicacion[i] === idCaja)
    },
    sacarDeCaja(i) {
      const nueva = { ...(this.valor || {}) }
      delete nueva[i]
      this.$emit('cambiar', nueva)
    },
    tocarLugar(pos) {
      const nuevos = [...this.lugares]
      if (nuevos[pos] !== null) {
        // Lugar ocupado: se vacía (el hecho vuelve a "Hechos por ubicar")
        nuevos[pos] = null
        this.$emit('cambiar', nuevos)
        return
      }
      if (this.fichaElegida === null) return
      nuevos[pos] = this.fichaElegida
      this.fichaElegida = null
      this.$emit('cambiar', nuevos)
    }
  }
}
</script>

<style scoped>
.pl { color: #14233b; font-family: 'Atkinson Hyperlegible', system-ui, sans-serif; }
.pl__cita {
  margin: 0 0 0.875rem;
  padding: 0.625rem 0.875rem;
  border-left: 4px solid #b07a00;
  border-radius: 0.625rem;
  background: #fffaf0;
  font-size: 1rem;
  line-height: 1.5;
}
.pl__cita span { display: block; margin-top: 0.25rem; font-size: 0.8rem; color: #52627a; }
.pl__enunciado { margin: 0 0 0.875rem; font: 700 1.3rem/1.3 'Lexend', system-ui, sans-serif; color: #14233b; }
.pl__afirmacion {
  margin: 0 0 0.875rem;
  padding: 0.75rem 1rem;
  border-radius: 0.875rem;
  background: #f3f6fa;
  font-size: 1.05rem;
  line-height: 1.5;
}
.pl__opciones { display: grid; gap: 0.5rem; }
.pl__opcion {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  min-height: 3rem;
  padding: 0.625rem 0.875rem;
  border: 2px solid #d9e4f1;
  border-radius: 0.875rem;
  background: #ffffff;
  color: #14233b;
  font: inherit;
  font-size: 1.02rem;
  line-height: 1.35;
  text-align: left;
  cursor: pointer;
}
.pl__letra {
  flex-shrink: 0;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 0.5rem;
  background: #eef1f5;
  color: #52627a;
  display: grid;
  place-items: center;
  font: 700 0.85rem 'Lexend', system-ui, sans-serif;
}
.pl__opcion--elegida { border-color: #2568c4; background: #e4f0fb; }
.pl__opcion--elegida .pl__letra { background: #2568c4; color: #ffffff; }
.pl__paso { display: flex; align-items: center; gap: 0.5rem; margin: 0.25rem 0 0.25rem; font: 600 0.95rem 'Lexend', system-ui, sans-serif; }
.pl__paso-num {
  width: 1.625rem;
  height: 1.625rem;
  border-radius: 50%;
  background: #eef1f5;
  color: #52627a;
  display: grid;
  place-items: center;
  font-size: 0.8rem;
}
.pl__paso-num--hecho { background: #1f7a47; color: #ffffff; }
.pl__evidencia {
  margin-top: 0.875rem;
  padding: 0.625rem 0.875rem;
  border: 2px solid #2568c4;
  border-radius: 0.875rem;
  background: #e4f0fb;
}
.pl__evidencia--lista { border-color: #d9e4f1; background: #ffffff; }
.pl__evidencia-estado { margin: 0.25rem 0 0; font-size: 0.95rem; color: #3a4960; }
.pl__link {
  margin-top: 0.5rem;
  padding: 0.25rem 0;
  border: 0;
  background: none;
  font: 600 0.95rem 'Lexend', system-ui, sans-serif;
  color: #1b4f9e;
  text-decoration: underline;
  cursor: pointer;
}
.pl__palabras { display: flex; flex-wrap: wrap; gap: 0.125rem 0.25rem; padding: 0.75rem; border: 2px solid #d9e4f1; border-radius: 0.875rem; background: #ffffff; }
.pl__palabra {
  padding: 0.25rem 0.4rem;
  border: 2px solid transparent;
  border-radius: 0.5rem;
  background: none;
  font: inherit;
  font-size: 1.05rem;
  color: #14233b;
  cursor: pointer;
}
.pl__palabra--elegida { border-color: #2568c4; background: #e4f0fb; }
.pl__palabra--signo { padding-left: 0; padding-right: 0; margin-left: -0.3rem; cursor: default; }
.pl__ayuda { margin: 0 0 0.5rem; font-size: 0.95rem; color: #52627a; }
.pl__subtitulo { margin: 0.5rem 0 0.375rem; font: 700 0.75rem 'Lexend', system-ui, sans-serif; text-transform: uppercase; letter-spacing: 0.06em; color: #52627a; }
.pl__fichas { display: flex; flex-direction: column; gap: 0.375rem; margin-bottom: 0.5rem; }
.pl__ficha {
  padding: 0.5rem 0.75rem;
  border: 2px solid #d9e4f1;
  border-radius: 0.75rem;
  background: #ffffff;
  font: inherit;
  font-size: 0.98rem;
  color: #14233b;
  text-align: left;
  cursor: pointer;
}
.pl__ficha--elegida { border-color: #2568c4; background: #e4f0fb; }
.pl__ficha--ubicada { width: 100%; margin-top: 0.375rem; background: #f3f6fa; }
.pl__cajas { display: grid; gap: 0.5rem; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); }
.pl__caja { border: 2px solid #d9e4f1; border-radius: 0.875rem; padding: 0.5rem; background: #ffffff; }
.pl__caja--activa { border-color: #2568c4; }
.pl__caja-titulo {
  width: 100%;
  padding: 0.375rem;
  border: 0;
  background: none;
  font: 700 1rem 'Lexend', system-ui, sans-serif;
  color: #14233b;
  text-align: left;
  cursor: pointer;
}
.pl__caja-titulo span { font: 400 0.85rem 'Atkinson Hyperlegible', system-ui, sans-serif; color: #1b4f9e; }
.pl__lugares { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.375rem; }
.pl__lugar {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
  min-height: 2.75rem;
  padding: 0.375rem 0.75rem;
  border: 2px dashed #b9c8da;
  border-radius: 0.75rem;
  background: transparent;
  font: inherit;
  font-size: 0.95rem;
  color: #52627a;
  text-align: left;
  cursor: pointer;
}
.pl__lugar--lleno { border-style: solid; border-color: #d9e4f1; background: #ffffff; color: #14233b; }
.pl__lugar--activo { border-color: #2568c4; background: #f3f8fd; }
.pl__lugar-num {
  flex-shrink: 0;
  width: 1.625rem;
  height: 1.625rem;
  border-radius: 50%;
  background: #eef1f5;
  display: grid;
  place-items: center;
  font: 700 0.8rem 'Lexend', system-ui, sans-serif;
  color: #52627a;
}
.pl button:focus-visible { outline: 3px solid #14233b; outline-offset: 2px; }
</style>
