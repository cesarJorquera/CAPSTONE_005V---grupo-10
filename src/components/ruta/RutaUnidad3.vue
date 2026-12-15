<template>
  <!-- U3-01: camino de la Unidad 3 (Lecturas completas).
       Se abre al aprobar la Unidad 2; la cuenta docente puede entrar siempre para revisarla.
       Cada lectura se desbloquea al aprobar la anterior (75%). -->
  <main class="ru3" data-test="ruta-unidad3">
    <section class="ru3__cabecera" aria-labelledby="ru3-titulo">
      <div>
        <p class="ru3__ante">Unidad 3</p>
        <h1 id="ru3-titulo" class="ru3__titulo">{{ unidad.titulo }}</h1>
        <p class="ru3__desc">{{ unidad.descripcion }} Aquí no hay pistas.</p>
      </div>
      <LeoPersonaje estado="saluda" :tamano="96" animar-al-entrar decorativo class="ru3__leo" />
    </section>

    <LeoCarga v-if="cargando" variante="bloque" mensaje="Cargando tu avance…" />

    <LeoVacio
      v-else-if="errorCarga"
      tipo="error"
      compacto
      titulo="No pudimos cargar tu avance"
      texto="Revisa tu conexión y vuelve a intentarlo."
      accion="Reintentar"
      @accion="cargar"
    />

    <template v-else>
      <p v-if="esDocente" class="ru3__aviso" role="status" data-test="aviso-docente">
        Cuenta docente: todas las lecturas con contenido están abiertas para revisarlas. Tus respuestas se guardan igual que las de un estudiante.
      </p>

      <LeoVacio
        v-if="!abierta"
        tipo="vacio"
        compacto
        etiqueta="Unidad bloqueada"
        titulo="Primero completa la Unidad 2"
        texto="Esta unidad pone a prueba lo que aprendiste en las unidades 1 y 2. Se abre cuando apruebas todas las habilidades de la Unidad 2."
        accion="Ir a la Unidad 2"
        data-test="u3-bloqueada"
        @accion="$emit('abrir-unidad2')"
      />

      <div class="ru3__avance">
        <div class="ru3__avance-texto">
          <b>Tu avance</b>
          <span>{{ aprobadas }} de {{ conContenido }} {{ conContenido === 1 ? 'lectura aprobada' : 'lecturas aprobadas' }}</span>
        </div>
        <LeoBarraProgreso :valor="aprobadas" :maximo="Math.max(conContenido, 1)" color="ambar" etiqueta="Avance de la Unidad 3" />
      </div>

      <ol class="ru3__nodos">
        <li
          v-for="(nodo, i) in camino"
          :key="nodo.id"
          class="ru3__nodo"
          :class="'ru3__nodo--' + estadoVisible(nodo)"
          :data-test="'nodo-' + nodo.id"
        >
          <span class="ru3__num" aria-hidden="true">{{ estadoVisible(nodo) === 'aprobada' ? '✓' : String(i + 1).padStart(2, '0') }}</span>
          <div class="ru3__info">
            <b>{{ nodo.titulo }}</b>
            <span>{{ nodo.tipoTexto }}<template v-if="nodo.progreso.mejorPuntaje !== null"> · tu mejor resultado: {{ nodo.progreso.mejorPuntaje }}%</template></span>
          </div>
          <LeoEtiqueta v-if="estadoVisible(nodo) === 'pronto'" tono="gris">Próximamente</LeoEtiqueta>
          <span v-else-if="estadoVisible(nodo) === 'bloqueada'" class="ru3__estado">Completa la anterior</span>
          <LeoBoton
            v-else
            :variante="estadoVisible(nodo) === 'aprobada' ? 'secundario' : 'primario'"
            tamano="compacto"
            :aria-label="textoBoton(nodo) + ': ' + nodo.titulo"
            :data-test="'abrir-' + nodo.id"
            @click="$emit('abrir-lectura', nodo.id)"
          >{{ textoBoton(nodo) }}</LeoBoton>
        </li>
      </ol>
    </template>
  </main>
</template>

<script>
import unidad from '@/data/ruta/unidad3.js'
import { cargarProgresoNube } from '@/utils/supabaseProgress.js'
import { progresoUnidad3, estadoCaminoUnidad3, unidad2Aprobada } from '@/utils/progresoUnidades.js'
import LeoBoton from '../base/LeoBoton.vue'
import LeoPersonaje from '../base/LeoPersonaje.vue'
import LeoEtiqueta from '../base/LeoEtiqueta.vue'
import LeoBarraProgreso from '../base/LeoBarraProgreso.vue'
import LeoCarga from '../base/LeoCarga.vue'
import LeoVacio from '../base/LeoVacio.vue'

export default {
  name: 'RutaUnidad3',
  components: { LeoBoton, LeoPersonaje, LeoEtiqueta, LeoBarraProgreso, LeoCarga, LeoVacio },
  props: {
    esDocente: { type: Boolean, default: false }
  },
  emits: ['abrir-lectura', 'abrir-unidad2', 'salir'],
  data() {
    return {
      unidad,
      cargando: true,
      errorCarga: false,
      progreso: {},
      unidad2Lista: false
    }
  },
  computed: {
    abierta() {
      return this.esDocente || this.unidad2Lista
    },
    camino() {
      return estadoCaminoUnidad3(this.progreso, this.esDocente)
    },
    conContenido() {
      return unidad.nodos.filter(n => n.variantes.length).length
    },
    aprobadas() {
      return this.camino.filter(n => n.estado === 'aprobada').length
    }
  },
  created() {
    this.cargar()
  },
  methods: {
    async cargar() {
      this.cargando = true
      this.errorCarga = false
      try {
        const sesiones = await cargarProgresoNube()
        this.progreso = progresoUnidad3(sesiones)
        this.unidad2Lista = unidad2Aprobada(sesiones)
      } catch (error) {
        console.error('No se pudo cargar el progreso de la Unidad 3:', error)
        this.errorCarga = true
      } finally {
        this.cargando = false
      }
    },
    /** Con la unidad cerrada (Unidad 2 sin aprobar) todo se ve bloqueado. */
    estadoVisible(nodo) {
      if (nodo.estado === 'pronto') return 'pronto'
      if (!this.abierta) return 'bloqueada'
      return nodo.estado
    },
    textoBoton(nodo) {
      if (nodo.estado === 'aprobada') return 'Repetir'
      return nodo.progreso.intentos ? 'Intentar de nuevo' : 'Empezar'
    }
  }
}
</script>

<style scoped>
.ru3 {
  max-width: 56rem;
  margin: 0 auto;
  padding: 1rem;
  color: #3a4960;
  font-family: 'Atkinson Hyperlegible', system-ui, sans-serif;
  text-align: left;
}
.ru3__cabecera {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-left: 8px solid #b07a00;
  border-radius: 1.25rem;
}
.ru3__ante { margin: 0; font: 700 0.8rem 'Lexend', system-ui, sans-serif; letter-spacing: 0.12em; text-transform: uppercase; color: #8a5a00; }
.ru3__titulo { margin: 0.125rem 0 0.375rem; font: 700 1.75rem 'Lexend', system-ui, sans-serif; color: #14233b; }
.ru3__desc { margin: 0; max-width: 36rem; line-height: 1.45; }
.ru3__leo { flex-shrink: 0; }
.ru3__aviso {
  margin: 0.75rem 0 0;
  padding: 0.75rem 1rem;
  border-radius: 0.875rem;
  border: 2px solid #d9e4f1;
  background: #e4f0fb;
  color: #1b4f9e;
  font-weight: 700;
}
.ru3__avance {
  margin: 0.75rem 0;
  padding: 0.75rem 1.125rem;
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-radius: 1rem;
}
.ru3__avance-texto { display: flex; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.5rem; color: #14233b; font-size: 0.95rem; }
.ru3__nodos { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.5rem; }
.ru3__nodo {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  min-height: 4rem;
  padding: 0.5rem 1rem;
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-radius: 1rem;
}
.ru3__num {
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
.ru3__info { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.ru3__info b { font: 700 1.02rem 'Lexend', system-ui, sans-serif; color: #14233b; }
.ru3__info span { font-size: 0.875rem; color: #52627a; }
.ru3__estado { font: 600 0.82rem 'Lexend', system-ui, sans-serif; color: #52627a; text-align: right; }
.ru3__nodo--disponible { border-color: #b07a00; }
.ru3__nodo--disponible .ru3__num { background: #fff3cf; color: #8a5a00; }
.ru3__nodo--aprobada .ru3__num { background: #dff1e6; color: #1f7a47; }
.ru3__nodo--bloqueada,
.ru3__nodo--pronto { background: #f5f7fa; }
.ru3__nodo--bloqueada .ru3__info b,
.ru3__nodo--pronto .ru3__info b { color: #52627a; }

@media (max-width: 639px) {
  .ru3__leo { display: none; }
  .ru3__titulo { font-size: 1.5rem; }
}
@media (min-width: 1024px) {
  .ru3 { padding: 1.25rem 1.5rem; }
}
</style>
