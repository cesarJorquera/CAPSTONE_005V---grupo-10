<template>
  <!-- U3-01: una lectura de la Unidad 3 en formato prueba.
       Fases: cargando → portada → lectura → guardando → revisión (o bloqueada / error).
       - Sin pistas ni reintentos; el alumno puede volver y cambiar respuestas hasta "Terminar lectura".
       - Las respuestas se guardan todas juntas al terminar (attempt_number = 1).
       - Se aprueba con unidad3.porcentajeAprobacion (75%). -->
  <!-- U4-01: la misma pantalla juega el desafío de la Unidad 4, "El debate" (prop unidadId = 'u4'):
       las dos columnas son pestañas como los documentos de "El caso". Los textos que cambian están en `textos`. -->
  <div class="lu" :class="'lu--' + unidadId" :data-test="unidadId === 'u4' ? 'desafio-u4' : 'lectura-u3'">
    <LeoCarga v-if="fase === 'cargando'" variante="bloque" :mensaje="textos.cargando" />

    <div v-else-if="fase === 'error'" class="lu__centro">
      <LeoVacio
        tipo="error"
        :titulo="textos.error"
        texto="Revisa tu conexión e inténtalo de nuevo."
        accion="Reintentar"
        @accion="cargar"
      />
    </div>

    <div v-else-if="fase === 'bloqueada'" class="lu__centro">
      <LeoVacio
        tipo="vacio"
        :etiqueta="textos.bloqueada"
        :titulo="textos.bloqueadaTitulo"
        :texto="textos.bloqueadaTexto"
        accion="Volver al camino"
        @accion="$emit('salir')"
      />
    </div>

    <!-- ===== Portada ===== -->
    <div v-else-if="fase === 'portada'" class="lu__portada">
      <LeoPersonaje estado="explica" :tamano="150" animar-al-entrar decorativo class="lu__portada-leo" />
      <section class="lu__tarjeta" aria-labelledby="lu-titulo-portada">
        <LeoEtiqueta :tono="textos.tono">{{ esCaso ? 'Desafío final · ' + nodo.tipoTexto : 'Lectura ' + numeroNodo + ' de ' + totalLecturas + ' · ' + nodo.tipoTexto }}</LeoEtiqueta>
        <h1 id="lu-titulo-portada" class="lu__titulo">{{ variante.titulo }}</h1>
        <p class="lu__meta">{{ preguntas.length }} preguntas · unos {{ minutos }} minutos</p>
        <p v-if="esCaso && variante.situacion" class="lu__situacion">{{ variante.situacion }}</p>
        <ul class="lu__reglas">
          <li><b>Sin pistas ni segundas oportunidades.</b> Es para demostrar lo que sabes.</li>
          <li><b>{{ esCaso ? textos.documentosVisibles : 'El texto queda a la vista' }}</b> todo el tiempo.</li>
          <li><b>Puedes volver y cambiar tus respuestas</b> hasta pulsar "{{ textos.terminar }}".</li>
          <li><b>Apruebas con {{ minimo }} de {{ preguntas.length }}</b> ({{ unidad.porcentajeAprobacion }}%). Al final verás cada respuesta explicada.</li>
        </ul>
        <div class="lu__acciones">
          <LeoBoton data-test="btn-empezar-lectura" @click="empezar">{{ textos.empezar }}</LeoBoton>
          <LeoBoton variante="secundario" @click="$emit('salir')">Volver al camino</LeoBoton>
        </div>
      </section>
    </div>

    <!-- ===== Lectura y revisión ===== -->
    <div v-else class="lu__runner">
      <!-- Celular: pestañas Texto / Pregunta (o Revisión) -->
      <div class="lu__pestanas" role="tablist" aria-label="Texto y preguntas">
        <button
          type="button"
          role="tab"
          class="lu__pestana"
          :class="{ 'lu__pestana--activa': pestana === 'texto' }"
          :aria-selected="pestana === 'texto' ? 'true' : 'false'"
          data-test="pestana-texto"
          @click="pestana = 'texto'; arriba()"
        >Texto</button>
        <button
          type="button"
          role="tab"
          class="lu__pestana"
          :class="{ 'lu__pestana--activa': pestana === 'pregunta' }"
          :aria-selected="pestana === 'pregunta' ? 'true' : 'false'"
          data-test="pestana-pregunta"
          @click="pestana = 'pregunta'; arriba()"
        >{{ fase === 'revision' ? 'Revisión' : 'Pregunta ' + (indice + 1) + ' de ' + preguntas.length }}</button>
      </div>

      <div class="lu__columnas">
        <div class="lu__col-texto" :class="{ 'lu__oculta-movil': pestana !== 'texto' }">
          <!-- El caso: situación y pestañas por documento -->
          <template v-if="esCaso">
            <p class="lu__situacion">{{ variante.situacion }}</p>
            <div class="lu__docs" role="tablist" :aria-label="unidadId === 'u4' ? 'Columnas del debate' : 'Documentos del caso'">
              <button
                v-for="(doc, d) in variante.documentos"
                :key="d"
                type="button"
                role="tab"
                class="lu__doc"
                :class="{ 'lu__doc--activo': d === documentoActivo }"
                :aria-selected="d === documentoActivo ? 'true' : 'false'"
                :data-test="'documento-' + d"
                @click="documentoActivo = d"
              >
                <span class="lu__doc-tipo">{{ doc.tipo }}</span>
                <span class="lu__doc-titulo">{{ doc.titulo }}</span>
                <span v-if="documentosMarcados.includes(d)" class="lu__doc-marca">evidencia</span>
              </button>
            </div>
          </template>
          <LecturaTexto
            :variante="textoVisible"
            :tipo-texto="esCaso ? textoVisible.tipo : nodo.tipoTexto"
            :seleccionable="fase === 'lectura' && preguntaActual.tipo === 'evidencia'"
            :elegida="oracionElegidaVisible"
            :marcadas="marcadasVisibles"
            @elegir-oracion="elegirOracion"
          />
          <div v-if="fase === 'lectura'" class="lu__volver-pregunta">
            <LeoBoton ancho tamano="compacto" @click="pestana = 'pregunta'; arriba()">Ir a la pregunta</LeoBoton>
          </div>
        </div>

        <section class="lu__col-pregunta" :class="{ 'lu__oculta-movil': pestana === 'texto' }">
          <!-- Preguntas -->
          <template v-if="fase === 'lectura' || fase === 'guardando'">
            <p class="lu__numero">
              Pregunta {{ indice + 1 }} de {{ preguntas.length }}<span v-if="nombreTipo"> · {{ nombreTipo }}</span>
            </p>
            <PreguntaLectura
              :key="preguntaActual.id"
              :pregunta="preguntaActual"
              :valor="valorActual"
              :documentos="esCaso ? variante.documentos : null"
              mostrar-ir-al-texto
              @cambiar="cambiarValor"
              @ir-al-texto="pestana = 'texto'; arriba()"
            />
            <div class="lu__nav">
              <div class="lu__puntos" role="group" aria-label="Ir a una pregunta">
                <button
                  v-for="(p, i) in preguntas"
                  :key="p.id"
                  type="button"
                  class="lu__punto"
                  :class="{ 'lu__punto--actual': i === indice, 'lu__punto--respondida': i !== indice && respondida(i) }"
                  :aria-label="'Pregunta ' + (i + 1) + (respondida(i) ? ', respondida' : ', sin responder')"
                  :aria-current="i === indice ? 'step' : null"
                  @click="irA(i)"
                >{{ i + 1 }}</button>
              </div>
              <div class="lu__botones">
                <LeoBoton variante="secundario" :disabled="indice === 0 || fase === 'guardando'" @click="irA(indice - 1)">Anterior</LeoBoton>
                <LeoBoton v-if="indice < preguntas.length - 1" :disabled="fase === 'guardando'" data-test="btn-siguiente" @click="irA(indice + 1)">Siguiente</LeoBoton>
                <LeoBoton v-else :disabled="fase === 'guardando'" data-test="btn-terminar" @click="pedirTerminar">{{ textos.terminar }}</LeoBoton>
              </div>
              <button
                v-if="indice < preguntas.length - 1"
                type="button"
                class="lu__terminar"
                :disabled="fase === 'guardando'"
                data-test="btn-terminar-lectura"
                @click="pedirTerminar"
              >{{ textos.terminar }}</button>
              <p v-if="fase === 'guardando'" class="lu__estado" role="status">Guardando tus respuestas…</p>
              <div v-if="errorGuardado" class="lu__error" role="alert">
                {{ errorGuardado }}
                <LeoBoton tamano="compacto" @click="terminar">Intentar de nuevo</LeoBoton>
              </div>
            </div>
          </template>

          <!-- Revisión final -->
          <template v-else-if="fase === 'revision'">
            <div class="lu__resultado" data-test="resultado-lectura">
              <LeoPersonaje :estado="resultado.aprobada ? 'celebra' : 'animo'" :tamano="92" animar-al-entrar decorativo />
              <div>
                <LeoEtiqueta :tono="resultado.aprobada ? 'verde' : 'ambar'">{{ resultado.aprobada ? textos.aprobada : 'Todavía no apruebas' }}</LeoEtiqueta>
                <h1 class="lu__resultado-titulo">{{ resultado.correctas }} de {{ resultado.total }} correctas · {{ resultado.porcentaje }}%</h1>
                <p class="lu__resultado-texto">
                  {{ resultado.aprobada
                    ? 'Necesitabas ' + minimo + ' de ' + resultado.total + '. ¡Bien hecho!'
                    : 'Necesitas ' + minimo + ' de ' + resultado.total + '. Revisa las explicaciones y prueba con otro texto.' }}
                </p>
              </div>
            </div>
            <ul class="lu__revision">
              <li
                v-for="(p, i) in preguntas"
                :key="p.id"
                class="lu__item"
                :class="[detalle[i].correcta ? 'lu__item--bien' : 'lu__item--mal', { 'lu__item--abierto': abierta === i }]"
              >
                <button
                  type="button"
                  class="lu__item-cabecera"
                  :aria-expanded="abierta === i ? 'true' : 'false'"
                  :data-test="'revision-' + i"
                  @click="abierta = abierta === i ? null : i"
                >
                  <span class="lu__item-icono" :aria-label="detalle[i].correcta ? 'Correcta' : 'Incorrecta'">{{ detalle[i].correcta ? '✓' : '✗' }}</span>
                  <span class="lu__item-textos">
                    <span class="lu__item-hab">{{ i + 1 }} · {{ nombreHabilidad(p.habilidad) }}</span>
                    <span class="lu__item-preg">{{ p.enunciado }}</span>
                  </span>
                  <span class="lu__item-flecha" aria-hidden="true">{{ abierta === i ? '−' : '+' }}</span>
                </button>
                <div v-if="abierta === i" class="lu__item-detalle">
                  <p><b>Tu respuesta:</b> {{ detalle[i].respuesta }}</p>
                  <p v-if="!detalle[i].correcta"><b>Respuesta correcta:</b> {{ detalle[i].correctaTexto }}</p>
                  <p class="lu__explicacion">{{ p.explicacion }}</p>
                  <p v-if="p.evidencia && p.evidencia.length" class="lu__ver-texto">
                    La evidencia está marcada en el texto.
                    <button type="button" class="lu__link" @click="pestana = 'texto'">Ver en el texto</button>
                  </p>
                </div>
              </li>
            </ul>
            <div class="lu__botones">
              <LeoBoton variante="secundario" @click="$emit('salir')">Volver al camino</LeoBoton>
              <LeoBoton v-if="resultado.aprobada && siguienteNodo" data-test="btn-siguiente-lectura" @click="$emit('abrir-lectura', siguienteNodo.id)">{{ siguienteNodo.tipo === 'caso' ? 'Seguir al desafío final' : 'Seguir a la lectura ' + (numeroNodo + 1) }}</LeoBoton>
              <LeoBoton v-else-if="!resultado.aprobada" data-test="btn-otro-texto" @click="otroTexto">{{ nodo.variantes.length > 1 ? textos.otroTexto : 'Intentar de nuevo' }}</LeoBoton>
            </div>
          </template>
        </section>
      </div>
    </div>

    <!-- Aviso al terminar con preguntas sin responder -->
    <div v-if="confirmandoTermino" class="lu__modal" @click.self="confirmandoTermino = false">
      <div class="lu__modal-caja" role="alertdialog" aria-modal="true" aria-labelledby="lu-modal-titulo" aria-describedby="lu-modal-texto">
        <h2 id="lu-modal-titulo">Te {{ sinResponder === 1 ? 'falta 1 pregunta' : 'faltan ' + sinResponder + ' preguntas' }}</h2>
        <p id="lu-modal-texto">Las preguntas sin responder cuentan como incorrectas. ¿Quieres terminar igual?</p>
        <div class="lu__botones">
          <LeoBoton variante="secundario" @click="confirmandoTermino = false">Seguir respondiendo</LeoBoton>
          <LeoBoton data-test="btn-terminar-igual" @click="terminar">Terminar igual</LeoBoton>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import unidad, { tipoEvaluacion } from '@/data/ruta/unidad3.js'
import {
  sortearVariante,
  sortearPreguntas,
  prepararPregunta,
  valorInicial,
  estaRespondida,
  esCorrecta,
  respuestaLegible,
  correctaLegible,
  minimoParaAprobar
} from '@/utils/lectura.js'
import { progresoUnidad3, estadoCaminoUnidad3, unidad2Aprobada, unidad3Aprobada, progresoUnidad4 } from '@/utils/progresoUnidades.js'
import { estadoDeNodos } from '../progresoRuta'
import unidad4 from '@/data/ruta/unidad4.js' // U4-01
import { cargarProgresoNube, createGameProgressTracker } from '@/utils/supabaseProgress.js'
import { registrarSalida, liberarSalida } from '@/utils/confirmarSalida.js'
import LecturaTexto from './LecturaTexto.vue'
import PreguntaLectura from './PreguntaLectura.vue'
import LeoBoton from '../../base/LeoBoton.vue'
import LeoPersonaje from '../../base/LeoPersonaje.vue'
import LeoEtiqueta from '../../base/LeoEtiqueta.vue'
import LeoCarga from '../../base/LeoCarga.vue'
import LeoVacio from '../../base/LeoVacio.vue'

const NOMBRES_HABILIDAD = {
  idea_principal: 'Idea principal',
  causa_efecto: 'Causa y efecto',
  inferencia: 'Inferencia',
  detalle_especifico: 'Detalle',
  proposito: 'Propósito',
  secuencia: 'Secuencia',
  conector: 'Conector en contexto',
  comparar_fuentes: 'Comparar fuentes',
  tono: 'Tono',
  tipo_texto: 'Tipo de texto',
  // U4-01: habilidades del desafío de la Unidad 4
  tesis: 'Tesis',
  argumento: 'Argumentos',
  hecho_opinion: 'Hecho u opinión',
  argumento_debil: 'Argumento débil',
  fuente: 'Confiabilidad de la fuente',
  comparar: 'Comparar las columnas'
}
const NOMBRES_TIPO = { evidencia: 'Respuesta con evidencia', ordenar: 'Ordenar', clasificar: 'Clasificar', tocar: 'Toca las palabras', vf: 'Verdadero o falso', semaforo: 'Semáforo de fuentes' }

// U4-01: datos de "El debate" con la forma de una unidad de lecturas (un solo nodo, sin siguiente)
const DESAFIO_U4 = {
  id: unidad4.id,
  gameId: unidad4.gameId,
  porcentajeAprobacion: unidad4.porcentajeAprobacion,
  nodos: [unidad4.desafio]
}

export default {
  name: 'LecturaUnidad3',
  components: { LecturaTexto, PreguntaLectura, LeoBoton, LeoPersonaje, LeoEtiqueta, LeoCarga, LeoVacio },
  props: {
    nodoId: { type: String, required: true },
    /** La cuenta docente puede abrir cualquier lectura con contenido (para revisarla) */
    esDocente: { type: Boolean, default: false },
    /** U4-01: 'u3' (lecturas de la Unidad 3) o 'u4' (desafío "El debate" de la Unidad 4) */
    unidadId: { type: String, default: 'u3' }
  },
  emits: ['salir', 'abrir-lectura'],
  data() {
    return {
      // U4-01: `unidad` pasó a ser un computed (depende de unidadId). Antes:
      // unidad,
      fase: 'cargando',
      progreso: {},
      unidad2Lista: false,
      variante: null,
      preguntas: [],
      valores: [],
      indice: 0,
      pestana: 'texto',
      tracker: null,
      cerrada: false,
      errorGuardado: '',
      confirmandoTermino: false,
      detalle: [],
      resultado: null,
      abierta: null,
      documentoActivo: 0
    }
  },
  computed: {
    // U4-01: datos de la unidad que se juega
    unidad() {
      return this.unidadId === 'u4' ? DESAFIO_U4 : unidad
    },
    // U4-01: textos que cambian entre las lecturas de la Unidad 3 y el desafío de la Unidad 4
    textos() {
      if (this.unidadId === 'u4') {
        return {
          cargando: 'Preparando el desafío…',
          error: 'No pudimos preparar el desafío',
          bloqueada: 'Desafío bloqueado',
          bloqueadaTitulo: this.anteriorLista ? 'Primero completa los pasos anteriores' : 'Primero completa la Unidad 3',
          bloqueadaTexto: this.anteriorLista
            ? 'El desafío se abre al terminar las lecciones y prácticas de la Unidad 4.'
            : 'La Unidad 4 se abre cuando apruebas todas las lecturas de la Unidad 3.',
          tono: 'violeta',
          documentosVisibles: 'Las dos columnas quedan a la vista',
          empezar: 'Empezar desafío',
          terminar: 'Terminar desafío',
          aprobada: 'Desafío aprobado',
          otroTexto: 'Intentar con otro tema'
        }
      }
      return {
        cargando: 'Preparando tu lectura…',
        error: 'No pudimos preparar la lectura',
        bloqueada: 'Lectura bloqueada',
        bloqueadaTitulo: this.anteriorLista ? 'Primero aprueba la lectura anterior' : 'Primero completa la Unidad 2',
        bloqueadaTexto: this.anteriorLista
          ? 'Las lecturas se abren en orden, al aprobar la anterior.'
          : 'La Unidad 3 pone a prueba lo que aprendiste en las unidades 1 y 2.',
        tono: 'ambar',
        documentosVisibles: 'Los documentos quedan a la vista',
        empezar: 'Empezar lectura',
        terminar: 'Terminar lectura',
        aprobada: 'Lectura aprobada',
        otroTexto: 'Intentar con otro texto'
      }
    },
    // U4-01: ¿está aprobada la unidad anterior? (Unidad 2 para las lecturas, Unidad 3 para el debate)
    anteriorLista() {
      return this.unidad2Lista
    },
    nodo() {
      return this.unidad.nodos.find(n => n.id === this.nodoId)
    },
    /** "El caso": varios documentos en pestañas, evidencia como [documento, párrafo, oración] */
    esCaso() {
      // U4-01: "El debate" también trae documentos (las dos columnas). Antes: this.nodo.tipo === 'caso'
      return !!this.nodo && (this.nodo.tipo === 'caso' || this.nodo.tipo === 'debate')
    },
    /** Lo que se muestra en el panel del texto: la lectura, o el documento elegido del caso */
    textoVisible() {
      return this.esCaso ? this.variante.documentos[this.documentoActivo] : this.variante
    },
    oracionElegidaVisible() {
      if (this.fase !== 'lectura' || !this.valorActual || !this.valorActual.oracion) return null
      const oracion = this.valorActual.oracion
      if (!this.esCaso) return oracion
      return oracion[0] === this.documentoActivo ? oracion.slice(1) : null
    },
    marcadasVisibles() {
      if (!this.esCaso) return this.marcadas
      return this.marcadas.filter(m => m[0] === this.documentoActivo).map(m => m.slice(1))
    },
    documentosMarcados() {
      return this.esCaso ? [...new Set(this.marcadas.map(m => m[0]))] : []
    },
    numeroNodo() {
      return this.unidad.nodos.indexOf(this.nodo) + 1
    },
    totalLecturas() {
      return this.unidad.nodos.filter(n => n.tipo === 'lectura').length
    },
    siguienteNodo() {
      const siguiente = this.unidad.nodos[this.numeroNodo]
      return siguiente && siguiente.variantes.length ? siguiente : null
    },
    minimo() {
      return minimoParaAprobar(this.preguntas.length, this.unidad.porcentajeAprobacion)
    },
    minutos() {
      return Math.max(5, Math.round(this.preguntas.length * 1.5))
    },
    preguntaActual() {
      return this.preguntas[this.indice]
    },
    valorActual() {
      return this.valores[this.indice]
    },
    nombreTipo() {
      return NOMBRES_TIPO[this.preguntaActual.tipo] || ''
    },
    sinResponder() {
      return this.preguntas.filter((_, i) => !this.respondida(i)).length
    },
    marcadas() {
      if (this.fase !== 'revision' || this.abierta === null) return []
      return this.preguntas[this.abierta].evidencia || []
    }
  },
  watch: {
    // En "El caso", al abrir una pregunta de la revisión se muestra el documento de su evidencia
    abierta(i) {
      if (!this.esCaso || i === null) return
      const evidencia = this.preguntas[i].evidencia || []
      if (evidencia.length) this.documentoActivo = evidencia[0][0]
    }
  },
  created() {
    this.cargar()
  },
  mounted() {
    registrarSalida(this.avisoSalida)
  },
  beforeUnmount() {
    liberarSalida(this.avisoSalida)
    // Si sale a mitad de la lectura, la sesión queda abandonada (sin respuestas guardadas).
    this.cerrar('abandon')
  },
  methods: {
    avisoSalida() {
      // U4-01: el desafío de la Unidad 4 tiene su propio texto de aviso
      if (this.fase !== 'lectura') return null
      return { tipo: this.unidadId === 'u4' ? 'desafio' : 'lectura' }
    },
    async cargar() {
      this.fase = 'cargando'
      if (!this.nodo || !this.nodo.variantes.length) {
        this.$emit('salir')
        return
      }
      let sesiones = []
      try {
        sesiones = await cargarProgresoNube()
      } catch (error) {
        console.error('No se pudo cargar el progreso de la Unidad 3:', error)
        this.fase = 'error'
        return
      }
      // U4-01: "El debate" se abre con la Unidad 3 aprobada y los pasos anteriores de la Unidad 4 hechos
      if (this.unidadId === 'u4') {
        const p4 = progresoUnidad4(sesiones)
        this.progreso = { [unidad4.desafio.id]: p4.desafio }
        this.unidad2Lista = unidad3Aprobada(sesiones) // aquí "anterior" es la Unidad 3
        const nodoCamino = estadoDeNodos(unidad4.nodos, p4.completadas).find(n => n.tareaId === unidad4.desafio.id)
        const abiertoU4 = this.esDocente || (this.unidad2Lista && nodoCamino && nodoCamino.estado !== 'bloqueado')
        if (!abiertoU4) {
          this.fase = 'bloqueada'
          return
        }
        this.prepararJugada()
        return
      }
      this.progreso = progresoUnidad3(sesiones)
      this.unidad2Lista = unidad2Aprobada(sesiones)
      const camino = estadoCaminoUnidad3(this.progreso, this.esDocente)
      const estado = camino.find(n => n.id === this.nodoId).estado
      const abierta = this.esDocente || (this.unidad2Lista && (estado === 'disponible' || estado === 'aprobada'))
      if (!abierta) {
        this.fase = 'bloqueada'
        return
      }
      this.prepararJugada()
    },
    prepararJugada() {
      const p = this.progreso[this.nodoId] || {}
      this.variante = sortearVariante(this.nodo, p.variantesVistas || [], p.ultimaVariante)
      this.preguntas = sortearPreguntas(this.nodo, this.variante).map(pregunta => prepararPregunta(pregunta))
      this.valores = this.preguntas.map(pregunta => valorInicial(pregunta))
      this.indice = 0
      this.pestana = 'texto'
      this.tracker = null
      this.cerrada = false
      this.errorGuardado = ''
      this.detalle = []
      this.resultado = null
      this.abierta = null
      this.documentoActivo = 0
      this.fase = 'portada'
    },
    empezar() {
      // La sesión se crea al empezar (queda "en curso"); las respuestas se guardan al terminar.
      this.tracker = createGameProgressTracker({
        gameId: this.unidad.gameId,
        contentId: this.nodo.id,
        totalQuestions: this.preguntas.length,
        mode: 'ruta',
        details: { variante: this.variante.id }
      })
      this.fase = 'lectura'
      this.pestana = 'texto'
      this.arriba()
    },
    respondida(i) {
      return estaRespondida(this.preguntas[i], this.valores[i])
    },
    cambiarValor(valor) {
      this.valores[this.indice] = valor
    },
    elegirOracion(oracion) {
      const actual = this.valores[this.indice] || { opcion: null, oracion: null }
      const completa = this.esCaso ? [this.documentoActivo, ...oracion] : oracion
      this.valores[this.indice] = { ...actual, oracion: completa }
    },
    irA(i) {
      if (i < 0 || i >= this.preguntas.length) return
      this.indice = i
      this.pestana = 'pregunta'
      this.arriba()
    },
    pedirTerminar() {
      if (this.sinResponder > 0) {
        this.confirmandoTermino = true
        return
      }
      this.terminar()
    },
    terminar() {
      this.confirmandoTermino = false
      this.detalle = this.preguntas.map((pregunta, i) => ({
        correcta: esCorrecta(pregunta, this.valores[i]),
        respuesta: respuestaLegible(pregunta, this.valores[i], this.esCaso ? this.variante.documentos : null),
        correctaTexto: correctaLegible(pregunta, this.esCaso ? this.variante.documentos : null)
      }))
      this.guardar()
    },
    async guardar() {
      this.fase = 'guardando'
      this.errorGuardado = ''
      try {
        if (this.tracker) {
          for (let i = 0; i < this.preguntas.length; i++) {
            const pregunta = this.preguntas[i]
            await this.tracker.record({
              itemId: pregunta.id,
              isCorrect: this.detalle[i].correcta,
              attemptNumber: 1,
              assessmentType: tipoEvaluacion(pregunta.codigo),
              assessmentCode: pregunta.codigo,
              answer: {
                tipo: pregunta.tipo,
                respuesta: this.detalle[i].respuesta,
                valor: this.valores[i] === undefined ? null : this.valores[i]
              }
            })
          }
        }
        await this.cerrar('complete')
      } catch (error) {
        console.error('No se pudieron guardar las respuestas de la lectura:', error)
        this.errorGuardado = 'No pudimos guardar tus respuestas. Revisa tu conexión y vuelve a intentarlo.'
        this.fase = 'lectura'
        return
      }
      const correctas = this.detalle.filter(d => d.correcta).length
      const total = this.preguntas.length
      this.resultado = {
        correctas,
        total,
        porcentaje: Math.round((correctas / total) * 100),
        aprobada: correctas >= this.minimo
      }
      // La variante cuenta como vista para la próxima jugada
      const p = this.progreso[this.nodoId]
      if (p) {
        if (!p.variantesVistas.includes(this.variante.id)) p.variantesVistas.push(this.variante.id)
        p.ultimaVariante = this.variante.id
        if (this.resultado.aprobada) p.aprobada = true
      }
      this.fase = 'revision'
      this.pestana = 'pregunta'
      this.arriba()
      // Se abre la primera incorrecta para empezar a revisar por ahí
      const primeraMal = this.detalle.findIndex(d => !d.correcta)
      this.abierta = primeraMal === -1 ? null : primeraMal
    },
    async cerrar(tipo) {
      if (!this.tracker || this.cerrada) return
      try {
        await (tipo === 'complete' ? this.tracker.complete() : this.tracker.abandon())
        this.cerrada = true
      } catch (error) {
        if (tipo === 'complete') throw error
        console.error('No se pudo marcar la lectura como abandonada:', error)
      }
    },
    otroTexto() {
      this.prepararJugada()
      this.arriba()
    },
    /** Al cambiar de pregunta o de fase, volver arriba (en celular el texto es largo) */
    arriba() {
      if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo(0, 0)
    },
    nombreHabilidad(id) {
      return NOMBRES_HABILIDAD[id] || id
    }
  }
}
</script>

<style scoped>
.lu {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  color: #3a4960;
  font-family: 'Atkinson Hyperlegible', system-ui, sans-serif;
  text-align: left;
}
.lu__centro { max-width: 36rem; margin: 2rem auto; }

/* Portada */
.lu__portada { display: flex; flex-direction: column; align-items: center; gap: 1rem; padding: 1rem 0 2rem; }
.lu__tarjeta {
  max-width: 40rem;
  padding: 1.5rem;
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-radius: 1.375rem;
}
.lu__titulo { margin: 0.75rem 0 0.25rem; font: 700 1.6rem/1.25 'Lexend', system-ui, sans-serif; color: #14233b; }
.lu__meta { margin: 0 0 0.875rem; color: #52627a; }
.lu__reglas { margin: 0 0 1.25rem; padding-left: 1.25rem; display: grid; gap: 0.5rem; line-height: 1.45; }
.lu__reglas b { color: #14233b; }
.lu__acciones { display: flex; flex-wrap: wrap; gap: 0.75rem; }

/* El caso */
.lu__situacion {
  margin: 0 0 0.75rem;
  padding: 0.75rem 1rem;
  border-left: 4px solid #b07a00;
  border-radius: 0.75rem;
  background: #fffaf0;
  color: #14233b;
  line-height: 1.45;
}
.lu__docs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.375rem; margin-bottom: 0.75rem; }
.lu__doc {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.125rem;
  min-height: 3.25rem;
  padding: 0.5rem 0.75rem;
  border: 2px solid #d9e4f1;
  border-radius: 0.75rem;
  background: #ffffff;
  text-align: left;
  cursor: pointer;
}
.lu__doc-tipo { font: 700 0.7rem 'Lexend', system-ui, sans-serif; letter-spacing: 0.08em; text-transform: uppercase; color: #8a5a00; }
.lu__doc-titulo { font: 600 0.9rem/1.25 'Lexend', system-ui, sans-serif; color: #14233b; }
.lu__doc-marca { font: 700 0.7rem 'Lexend', system-ui, sans-serif; color: #8a5a00; background: #fff3cf; border-radius: 999px; padding: 0.05rem 0.5rem; }
.lu__doc--activo { border-color: #2568c4; background: #e4f0fb; }
/* U4-01: en el desafío de la Unidad 4, las pestañas de las columnas en violeta */
.lu--u4 .lu__doc--activo { border-color: #6b55c0; background: #ece8fa; }
/* U4-01: acentos de la Unidad 4 en violeta (en la Unidad 3 son ámbar). La evidencia marcada sigue en ámbar. */
.lu--u4 .lu__situacion { background: #f7f5fd; border-left-color: #6b55c0; }
.lu--u4 .lu__doc-tipo { color: #5a45a8; }
.lu--u4 :deep(.lt__tipo) { color: #5a45a8; }

/* Runner */
.lu__pestanas {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.25rem;
  padding: 0.25rem;
  margin-bottom: 0.75rem;
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-radius: 0.875rem;
}
.lu__pestana {
  min-height: 2.75rem;
  border: 0;
  border-radius: 0.625rem;
  background: transparent;
  font: 600 0.95rem 'Lexend', system-ui, sans-serif;
  color: #52627a;
  cursor: pointer;
}
.lu__pestana--activa { background: #2568c4; color: #ffffff; }
.lu__columnas { display: grid; gap: 1.25rem; }
.lu__oculta-movil { display: none; }
.lu__volver-pregunta { margin-top: 0.75rem; }
.lu__col-pregunta {
  padding: 1.25rem;
  background: #ffffff;
  border: 2px solid #d9e4f1;
  border-radius: 1.25rem;
  min-width: 0;
}
.lu__numero { margin: 0 0 0.5rem; font: 600 0.8rem 'Lexend', system-ui, sans-serif; text-transform: uppercase; letter-spacing: 0.05em; color: #52627a; }
.lu__nav { margin-top: 1.25rem; }
.lu__puntos { display: flex; flex-wrap: wrap; gap: 0.375rem; margin-bottom: 0.75rem; }
.lu__punto {
  width: 2rem;
  height: 2rem;
  border: 2px solid #d9e4f1;
  border-radius: 50%;
  background: #ffffff;
  font: 700 0.8rem 'Lexend', system-ui, sans-serif;
  color: #52627a;
  cursor: pointer;
}
.lu__punto--respondida { background: #d3e4f7; border-color: #d3e4f7; color: #1b4f9e; }
.lu__punto--actual { background: #2568c4; border-color: #2568c4; color: #ffffff; }
.lu__botones { display: flex; gap: 0.625rem; flex-wrap: wrap; }
.lu__botones > * { flex: 1 1 10rem; }
.lu__terminar {
  width: 100%;
  margin-top: 0.625rem;
  min-height: 2.75rem;
  border: 2px dashed #b9c8da;
  border-radius: 0.75rem;
  background: transparent;
  font: 600 0.95rem 'Lexend', system-ui, sans-serif;
  color: #14233b;
  cursor: pointer;
}
.lu__estado { margin: 0.75rem 0 0; font-weight: 700; color: #1b4f9e; }
.lu__error {
  display: grid;
  gap: 0.5rem;
  margin-top: 0.75rem;
  padding: 0.75rem;
  border: 2px solid #c2382d;
  border-radius: 0.75rem;
  background: #fdf1f0;
  color: #8f2a22;
  font-weight: 700;
}

/* Revisión */
.lu__resultado { display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; }
.lu__resultado-titulo { margin: 0.375rem 0 0.125rem; font: 700 1.35rem 'Lexend', system-ui, sans-serif; color: #14233b; }
.lu__resultado-texto { margin: 0; }
.lu__revision { list-style: none; margin: 0 0 1rem; padding: 0; display: grid; gap: 0.375rem; }
.lu__item { border: 2px solid #d9e4f1; border-radius: 0.875rem; background: #ffffff; }
.lu__item--abierto.lu__item--mal { border-color: #c2382d; }
.lu__item--abierto.lu__item--bien { border-color: #1f7a47; }
.lu__item-cabecera {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 0;
  background: none;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.lu__item-icono { flex-shrink: 0; width: 1.75rem; height: 1.75rem; border-radius: 50%; display: grid; place-items: center; font-weight: 700; }
.lu__item--bien .lu__item-icono { background: #dff1e6; color: #1f7a47; }
.lu__item--mal .lu__item-icono { background: #fbe4e2; color: #c2382d; }
.lu__item-textos { flex: 1; display: flex; flex-direction: column; }
.lu__item-hab { font: 600 0.72rem 'Lexend', system-ui, sans-serif; text-transform: uppercase; letter-spacing: 0.05em; color: #52627a; }
.lu__item-preg { font-weight: 700; color: #14233b; }
.lu__item-flecha { font: 700 1.1rem 'Lexend', system-ui, sans-serif; color: #52627a; }
.lu__item-detalle { padding: 0 0.75rem 0.75rem 3.25rem; }
.lu__item-detalle p { margin: 0.25rem 0; }
.lu__item-detalle b { color: #14233b; }
.lu__explicacion { padding: 0.5rem 0.625rem; border-radius: 0.625rem; background: #f3f6fa; line-height: 1.45; }
.lu__ver-texto { font-size: 0.9rem; color: #52627a; }
.lu__link { border: 0; background: none; padding: 0; font: 600 0.9rem 'Lexend', system-ui, sans-serif; color: #1b4f9e; text-decoration: underline; cursor: pointer; }

/* Modal */
.lu__modal {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 1rem;
  background: rgba(20, 35, 59, 0.55);
}
.lu__modal-caja { width: 100%; max-width: 28rem; padding: 1.5rem; border-radius: 1rem; background: #ffffff; }
.lu__modal-caja h2 { margin: 0 0 0.5rem; font: 700 1.25rem 'Lexend', system-ui, sans-serif; color: #14233b; }
.lu__modal-caja p { margin: 0 0 1.25rem; }

.lu button:focus-visible { outline: 3px solid #14233b; outline-offset: 2px; }

/* Escritorio: texto y pregunta lado a lado, sin pestañas */
@media (min-width: 1024px) {
  .lu { padding: 1.25rem 1.5rem; }
  .lu__pestanas, .lu__volver-pregunta { display: none; }
  .lu__columnas { grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); align-items: start; }
  .lu__oculta-movil { display: block; }
  .lu__col-texto { position: sticky; top: 1rem; }
  .lu__portada { flex-direction: row; justify-content: center; padding-top: 3rem; }
  .lu__modal { align-items: center; }
}
</style>
