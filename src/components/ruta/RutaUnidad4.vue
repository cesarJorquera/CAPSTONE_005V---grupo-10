<template>
  <!-- U4-01: Unidad 4 (Ojo crítico). Mismo camino y misma pantalla de tarea que la Unidad 1 (UI-13),
       en violeta. Lecciones fijas; prácticas y opcional armados desde sus bancos en cada jugada;
       el desafío "El debate" se abre en su propia pantalla (formato de las lecturas de la Unidad 3).
       Se abre al aprobar la Unidad 3; la cuenta docente puede entrar siempre para revisarla. -->
  <div class="text-left">
    <TareaRunner
      v-if="tareaActual"
      :key="tareaActual.id + '-' + jugada"
      :tarea="tareaActual"
      :game-id="unidad.gameId"
      color-unidad="violeta"
      @terminar="alTerminar"
      @salir="tareaActual = null"
    />

    <template v-else>
      <RutaUnidad
        :unidad="unidad"
        :nodos="nodosConEstado"
        :numero="4"
        color="violeta"
        :mensaje="mostrarLeo ? mensajeLeo : ''"
        :estado-leo="estadoPersonaje"
        :mostrar-leo="mostrarLeo"
        :cargando="cargando"
        :bloqueada="!cargando && !abierta"
        @abrir="abrirTarea"
      >
        <template #aviso>
          <div v-if="errorCarga" class="ruta-aviso">
            <LeoVacio
              tipo="error"
              compacto
              titulo="No pudimos cargar tu avance guardado"
              texto="Revisa tu conexión e inténtalo de nuevo."
              accion="Intentar de nuevo"
              data-test="ruta4-error"
              @accion="cargar"
            />
          </div>
          <p v-else-if="!cargando && esDocente" class="ruta4-docente" role="status" data-test="aviso-docente-u4">
            Cuenta docente: todos los pasos están abiertos para revisarlos. Tus respuestas se guardan igual que las de un estudiante.
          </p>
          <div v-else-if="!cargando && !abierta" class="ruta-aviso">
            <LeoVacio
              tipo="vacio"
              compacto
              etiqueta="Unidad bloqueada"
              titulo="Primero completa la Unidad 3"
              texto="Esta unidad se abre cuando apruebas todas las lecturas de la Unidad 3."
              accion="Ir a la Unidad 3"
              data-test="u4-bloqueada"
              @accion="$emit('abrir-unidad3')"
            />
          </div>
        </template>
        <template #cargando>
          <div class="ruta-silueta" aria-hidden="true" data-test="ruta4-silueta">
            <div v-for="n in 5" :key="n" class="ruta-silueta__paso">
              <span class="ruta-silueta__nodo"></span>
              <span class="ruta-silueta__lineas"><span></span><span></span></span>
            </div>
          </div>
        </template>
      </RutaUnidad>

      <div class="ruta-pie">
        <LeoBoton variante="secundario" ancho data-test="ruta4-volver" @click="$emit('salir')">Volver</LeoBoton>
      </div>
    </template>
  </div>
</template>

<script>
import TareaRunner from './TareaRunner.vue'
import RutaUnidad from './RutaUnidad.vue'
import LeoVacio from '../base/LeoVacio.vue'
import LeoBoton from '../base/LeoBoton.vue'
import { estadoDeNodos } from './progresoRuta'
import { cargarProgresoNube } from '../../utils/supabaseProgress'
import { unidad3Aprobada, progresoUnidad4 } from '../../utils/progresoUnidades'
import { armarPractica, mezclarAlternativas } from '../../utils/practicas'
import unidad4 from '../../data/ruta/unidad4'

export default {
  name: 'RutaUnidad4',
  components: { TareaRunner, RutaUnidad, LeoVacio, LeoBoton },
  props: {
    esDocente: { type: Boolean, default: false }
  },
  emits: ['salir', 'abrir-desafio', 'abrir-unidad3'],
  data() {
    return {
      unidad: unidad4,
      tareaActual: null,
      jugada: 0, // cambia en cada apertura: una práctica repetida se vuelve a sortear
      ultimoResultado: null,
      completadas: [],
      unidad3Lista: false,
      cargando: true,
      errorCarga: false
    }
  },
  computed: {
    abierta() {
      return this.esDocente || this.unidad3Lista
    },
    nodosConEstado() {
      const nodos = estadoDeNodos(this.unidad.nodos, this.completadas)
      // La cuenta docente puede abrir cualquier paso para revisarlo
      if (!this.esDocente) return nodos
      return nodos.map(n => (n.estado === 'bloqueado' ? { ...n, estado: 'disponible' } : n))
    },
    mostrarLeo() {
      return !this.errorCarga && (this.cargando || this.abierta)
    },
    estadoPersonaje() {
      if (this.cargando) return 'piensa'
      return this.ultimoResultado ? 'acierto' : 'saluda'
    },
    mensajeLeo() {
      if (this.cargando) return 'Buscando dónde quedaste…'
      if (this.ultimoResultado) {
        const { aciertos, total } = this.ultimoResultado
        return '¡Bien hecho! Respondiste ' + aciertos + ' de ' + total + '. Sigue con el próximo paso cuando quieras.'
      }
      if (this.completadas.length) return '¡Qué bueno verte de nuevo! Sigue desde donde quedaste.'
      return '¡Hola! Aquí vas a aprender a leer con ojo crítico.'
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
        this.completadas = progresoUnidad4(sesiones).completadas
        this.unidad3Lista = unidad3Aprobada(sesiones)
      } catch (error) {
        console.error('No se pudo cargar el progreso de la Unidad 4:', error)
        this.errorCarga = true
      } finally {
        this.cargando = false
        this.abrirTareaPedida()
      }
    },
    // El botón "Continuar" de Inicio llega con ?tarea=<id> para abrir ese paso directamente
    abrirTareaPedida() {
      const pedida = this.$route && this.$route.query && this.$route.query.tarea
      if (!pedida) return
      this.$router.replace({ query: {} }).catch(() => {})
      const nodo = this.nodosConEstado.find(n => n.tareaId === pedida)
      if (this.abierta && nodo && (nodo.estado === 'disponible' || nodo.estado === 'completado')) {
        this.abrirTarea(pedida)
      }
    },
    abrirTarea(tareaId) {
      const nodo = this.unidad.nodos.find(n => n.tareaId === tareaId)
      if (!nodo) return
      if (nodo.lectura) {
        this.$emit('abrir-desafio')
        return
      }
      let tarea = this.unidad.tareas[tareaId]
      if (!tarea && this.unidad.practicas[tareaId]) tarea = armarPractica(this.unidad.practicas[tareaId])
      if (!tarea) {
        console.error('La tarea no existe en los datos de la Unidad 4:', tareaId)
        return
      }
      this.ultimoResultado = null
      this.jugada++
      this.tareaActual = mezclarAlternativas(tarea)
    },
    alTerminar(resultado) {
      if (!this.completadas.includes(resultado.tareaId)) {
        this.completadas.push(resultado.tareaId)
      }
      this.ultimoResultado = resultado
      this.tareaActual = null
    }
  }
}
</script>

<style scoped>
/* Silueta del camino mientras carga (la misma de la Unidad 1) */
.ruta-silueta {
  margin-top: 0.75rem;
  padding: 1.125rem 1.25rem;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 1.125rem;
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-radius: 1rem;
}
.ruta-silueta__paso { display: flex; align-items: center; gap: 0.875rem; }
.ruta-silueta__nodo { width: 2.375rem; height: 2.375rem; border-radius: 50%; background: #e4ecf6; flex-shrink: 0; }
.ruta-silueta__lineas { flex: 1; display: flex; flex-direction: column; gap: 0.5rem; }
.ruta-silueta__lineas span { height: 0.875rem; width: 62%; border-radius: 0.375rem; background: #e4ecf6; }
.ruta-silueta__lineas span + span { height: 0.75rem; width: 40%; background: #eef3f9; }
.ruta-aviso { margin-top: 0.75rem; }
.ruta4-docente {
  margin: 0.75rem 0 0;
  padding: 0.75rem 1rem;
  border-radius: 0.875rem;
  border: 2px solid #d9e4f1;
  background: #ece8fa;
  color: #5a45a8;
  font-weight: 700;
}
.ruta-pie { max-width: 48rem; margin: 1rem auto 0; }
</style>
