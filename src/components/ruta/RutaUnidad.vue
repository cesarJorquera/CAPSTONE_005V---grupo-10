<template>
  <!-- UI-13: camino de la Unidad 1 con el estilo del resto de la app (como la Unidad 3):
       cabecera en tarjeta con Leo, barra de avance en tarjeta y pasos numerados con botón.
       El diseño anterior queda comentado al final de esta plantilla. -->
  <!-- U4-01: el mismo camino sirve a la Unidad 4 (props numero, color y bloqueada) -->
  <main class="ru1" :class="'ru1--' + color" :data-test="'ruta-unidad' + numero">
    <section class="ru1__cabecera" aria-labelledby="ru1-titulo">
      <div class="ru1__texto">
        <p class="ru1__ante">Unidad {{ numero }}</p>
        <h1 id="ru1-titulo" class="ru1__titulo">{{ unidad.titulo }}</h1>
        <p class="ru1__desc">{{ unidad.descripcion }}</p>
        <p v-if="mensaje" class="ru1__mensaje" role="status" data-test="ruta-mensaje">{{ mensaje }}</p>
      </div>
      <LeoPersonaje
        v-if="mostrarLeo"
        :estado="estadoLeo"
        :tamano="96"
        animar-al-entrar
        decorativo
        class="ru1__leo"
      />
    </section>

    <!-- Aviso de error de carga (lo entrega RutaAprendizaje) -->
    <slot name="aviso" />

    <!-- Mientras carga: la silueta del camino (UI-10), también desde RutaAprendizaje -->
    <slot v-if="cargando" name="cargando" />

    <template v-else>
      <div class="ru1__avance">
        <div class="ru1__avance-texto">
          <b>Tu avance</b>
          <span>{{ obligatoriosListos }} de {{ obligatoriosTotal }} pasos</span>
        </div>
        <LeoBarraProgreso
          :valor="obligatoriosListos"
          :maximo="Math.max(obligatoriosTotal, 1)"
          :color="color"
          :etiqueta="'Avance de la Unidad ' + numero"
        />
      </div>

      <ol class="ru1__nodos">
        <li
          v-for="(nodo, i) in nodosVisibles"
          :key="nodo.id"
          class="ru1__nodo"
          :class="['ru1__nodo--' + nodo.estado, { 'ru1__nodo--opcional': nodo.tipo === 'opcional' }]"
          :data-test="'nodo-' + nodo.id"
        >
          <span class="ru1__num" aria-hidden="true">{{ nodo.estado === 'completado' ? '✓' : String(i + 1).padStart(2, '0') }}</span>
          <div class="ru1__info">
            <span class="ru1__tipo">{{ etiquetaTipo(nodo.tipo) }}</span>
            <b>{{ nodo.titulo }}</b>
            <span v-if="nodo.tipo === 'opcional'" class="ru1__nota">Opcional · no bloquea tu avance</span>
          </div>
          <LeoEtiqueta v-if="nodo.estado === 'pronto'" tono="gris">Próximamente</LeoEtiqueta>
          <span v-else-if="nodo.estado === 'bloqueado'" class="ru1__estado">Completa el anterior</span>
          <LeoBoton
            v-else
            :variante="nodo.estado === 'completado' ? 'secundario' : 'primario'"
            tamano="compacto"
            :aria-label="textoBoton(nodo) + ': ' + nodo.titulo"
            :data-test="'abrir-' + nodo.id"
            @click="$emit('abrir', nodo.tareaId)"
          >{{ textoBoton(nodo) }}</LeoBoton>
        </li>
      </ol>
    </template>

    <!-- UI-13: diseño anterior del camino (tarjetas con emojis y bordes morados), reemplazado por el de arriba:

    <section class="max-w-xl mx-auto p-4 space-y-6">
      <header class="space-y-2">
        <h1 class="text-3xl font-extrabold text-indigo-900">{{ unidad.titulo }}</h1>
        <p class="text-lg text-gray-700">{{ unidad.descripcion }}</p>
        <div class="flex items-center gap-3">
          <div class="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              class="h-full bg-green-600 transition-all duration-300"
              :style="{ width: porcentaje + '%' }"
            ></div>
          </div>
          <span class="text-sm font-bold text-gray-700">{{ obligatoriosListos }} de {{ obligatoriosTotal }}</span>
        </div>
      </header>

      <ol class="relative space-y-4">
        <li v-for="nodo in nodos" :key="nodo.id">
          <button
            type="button"
            class="w-full flex items-center gap-4 p-4 rounded-2xl text-left"
            :class="claseTarjeta(nodo.estado)"
            :disabled="nodo.estado === 'bloqueado' || nodo.estado === 'pronto'"
            :aria-label="nodo.titulo + ': ' + textoEstado(nodo.estado)"
            @click="$emit('abrir', nodo.tareaId)"
          >
            <span
              class="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-2xl"
              :class="claseIcono(nodo.estado)"
            >{{ icono(nodo) }}</span>

            <span class="flex-1">
              <span class="block text-xs font-bold uppercase tracking-wide text-gray-500">{{ etiquetaTipo(nodo.tipo) }}</span>
              <span class="block text-lg font-bold text-gray-800">{{ nodo.titulo }}</span>
              <span class="block text-sm" :class="claseTextoEstado(nodo.estado)">{{ textoEstado(nodo.estado) }}</span>
            </span>
          </button>
        </li>
      </ol>
    </section>
    -->
  </main>

</template>

<script>
import { TIPOS_OBLIGATORIOS } from './progresoRuta'
import LeoPersonaje from '../base/LeoPersonaje.vue'
import LeoBoton from '../base/LeoBoton.vue'
import LeoEtiqueta from '../base/LeoEtiqueta.vue'
import LeoBarraProgreso from '../base/LeoBarraProgreso.vue'

const ETIQUETAS = {
  aprende: 'Aprende',
  practica: 'Práctica',
  opcional: 'Práctica opcional',
  desafio: 'Desafío'
}

// UI-13: los íconos con emoji ya no se usan (el camino muestra el número del paso o ✓).
// Se dejan comentados por si se quiere volver al diseño anterior.
// const ICONOS = {
//   aprende: '📖',
//   practica: '✏️',
//   opcional: '⭐',
//   desafio: '🏆'
// }

export default {
  name: 'RutaUnidad',
  components: { LeoPersonaje, LeoBoton, LeoEtiqueta, LeoBarraProgreso },
  props: {
    unidad: { type: Object, required: true },
    // Nodos ya calculados con estadoDeNodos() (cada uno trae `estado`).
    nodos: { type: Array, required: true },
    // UI-13: Leo y su mensaje ahora van dentro de la cabecera (antes, LeoMascota en RutaAprendizaje)
    mensaje: { type: String, default: '' },
    estadoLeo: { type: String, default: 'saluda' },
    mostrarLeo: { type: Boolean, default: true },
    cargando: { type: Boolean, default: false },
    // U4-01: número y color de la unidad ('azul' = Unidad 1, 'violeta' = Unidad 4)
    numero: { type: Number, default: 1 },
    color: { type: String, default: 'azul' },
    // U4-01: unidad todavía cerrada (falta aprobar la anterior): todos los pasos se ven bloqueados
    bloqueada: { type: Boolean, default: false }
  },
  emits: ['abrir'],
  computed: {
    // U4-01: con la unidad cerrada, todos los pasos se muestran bloqueados
    nodosVisibles() {
      if (!this.bloqueada) return this.nodos
      return this.nodos.map(n => (n.estado === 'pronto' ? n : { ...n, estado: 'bloqueado' }))
    },
    obligatorios() {
      return this.nodos.filter(n => TIPOS_OBLIGATORIOS.includes(n.tipo))
    },
    obligatoriosTotal() {
      return this.obligatorios.length
    },
    obligatoriosListos() {
      return this.obligatorios.filter(n => n.estado === 'completado').length
    },
    porcentaje() {
      if (!this.obligatoriosTotal) return 0
      return Math.round((this.obligatoriosListos / this.obligatoriosTotal) * 100)
    }
  },
  methods: {
    etiquetaTipo(tipo) {
      return ETIQUETAS[tipo] || tipo
    },
    // UI-13: texto del botón de cada paso
    textoBoton(nodo) {
      return nodo.estado === 'completado' ? 'Repetir' : 'Empezar'
    }
    // UI-13: los métodos de abajo daban el ícono, los textos de estado y las clases Tailwind del
    // diseño anterior. Ya no se usan en la plantilla; quedan comentados por si se vuelve atrás.
    // icono(nodo) {
    //   if (nodo.estado === 'completado') return '✅'
    //   if (nodo.estado === 'bloqueado') return '🔒'
    //   return ICONOS[nodo.tipo] || '📖'
    // },
    // textoEstado(estado) {
    //   if (estado === 'completado') return 'Completado · puedes repetirlo'
    //   if (estado === 'disponible') return 'Disponible · toca para empezar'
    //   if (estado === 'bloqueado') return 'Completa el anterior para desbloquear'
    //   return 'Pronto'
    // },
    // // Clases completas (no concatenadas) por el purge de Tailwind.
    // claseTarjeta(estado) {
    //   if (estado === 'disponible') return 'bg-white border-2 border-indigo-600 shadow-lg'
    //   if (estado === 'completado') return 'bg-white border-2 border-green-600'
    //   if (estado === 'bloqueado') return 'bg-gray-100 border-2 border-gray-200 opacity-75 cursor-not-allowed'
    //   return 'bg-gray-50 border-2 border-dashed border-gray-300 opacity-60 cursor-not-allowed'
    // },
    // claseIcono(estado) {
    //   if (estado === 'disponible') return 'bg-indigo-100'
    //   if (estado === 'completado') return 'bg-green-100'
    //   return 'bg-gray-200'
    // },
    // claseTextoEstado(estado) {
    //   if (estado === 'disponible') return 'text-indigo-700 font-semibold'
    //   if (estado === 'completado') return 'text-green-700'
    //   return 'text-gray-500'
    // }
  }
}
</script>

<style scoped>
/* UI-13: mismo lenguaje visual que el camino de la Unidad 3, con el azul de la Unidad 1 */
.ru1 {
  max-width: 48rem;
  margin: 0 auto;
  color: #3a4960;
  font-family: 'Atkinson Hyperlegible', system-ui, sans-serif;
  text-align: left;
}
.ru1__cabecera {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-left: 8px solid #2568c4;
  border-radius: 1.25rem;
}
.ru1__texto { min-width: 0; }
.ru1__ante { margin: 0; font: 700 0.8rem 'Lexend', system-ui, sans-serif; letter-spacing: 0.12em; text-transform: uppercase; color: #1b4f9e; }
.ru1__titulo { margin: 0.125rem 0 0.375rem; font: 700 1.75rem 'Lexend', system-ui, sans-serif; color: #14233b; }
.ru1__desc { margin: 0; max-width: 36rem; line-height: 1.45; }
.ru1__mensaje {
  margin: 0.75rem 0 0;
  padding: 0.5rem 0.875rem;
  border-radius: 0.875rem;
  background: #e4f0fb;
  color: #1b4f9e;
  font-weight: 700;
  line-height: 1.4;
}
.ru1__leo { flex-shrink: 0; }
.ru1__avance {
  margin: 0.75rem 0;
  padding: 0.75rem 1.125rem;
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-radius: 1rem;
}
.ru1__avance-texto { display: flex; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.5rem; color: #14233b; font-size: 0.95rem; }
.ru1__nodos { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.5rem; }
.ru1__nodo {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  min-height: 4.25rem;
  padding: 0.5rem 1rem;
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-radius: 1rem;
}
.ru1__num {
  flex-shrink: 0;
  width: 2.375rem;
  height: 2.375rem;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #eef1f5;
  color: #52627a;
  font: 700 0.9rem 'Lexend', system-ui, sans-serif;
}
.ru1__info { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.ru1__tipo { font: 700 0.72rem 'Lexend', system-ui, sans-serif; letter-spacing: 0.1em; text-transform: uppercase; color: #52627a; }
.ru1__info b { font: 700 1.02rem 'Lexend', system-ui, sans-serif; color: #14233b; }
.ru1__nota { font-size: 0.85rem; color: #52627a; }
.ru1__estado { font: 600 0.82rem 'Lexend', system-ui, sans-serif; color: #52627a; text-align: right; }
.ru1__nodo--disponible { border-color: #2568c4; }
.ru1__nodo--disponible .ru1__num { background: #e4f0fb; color: #1b4f9e; }
.ru1__nodo--completado .ru1__num { background: #dff1e6; color: #1f7a47; }
.ru1__nodo--bloqueado,
.ru1__nodo--pronto { background: #f5f7fa; }
.ru1__nodo--bloqueado .ru1__info b,
.ru1__nodo--pronto .ru1__info b { color: #52627a; }
.ru1__nodo--opcional { border-style: dashed; }

/* U4-01: Unidad 4 en violeta */
.ru1--violeta .ru1__cabecera { border-left-color: #6b55c0; }
.ru1--violeta .ru1__ante { color: #5a45a8; }
.ru1--violeta .ru1__mensaje { background: #ece8fa; color: #5a45a8; }
.ru1--violeta .ru1__nodo--disponible { border-color: #6b55c0; }
.ru1--violeta .ru1__nodo--disponible .ru1__num { background: #ece8fa; color: #5a45a8; }

@media (max-width: 639px) {
  .ru1__leo { display: none; }
  .ru1__titulo { font-size: 1.5rem; }
  .ru1__nodo { padding: 0.5rem 0.75rem; gap: 0.625rem; }
}
</style>
