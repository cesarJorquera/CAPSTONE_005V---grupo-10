/**
 * ============================================
 * AVISOS DE CONFIRMACIÓN AL SALIR (MEJ-03)
 * ============================================
 * Antes de salir de algo en curso (un juego, una carrera de textos o una
 * actividad de LeoIdeas con estudiantes conectados) se pide confirmación, con un
 * texto que dice lo que REALMENTE pasa en el código:
 *
 *  - Juegos: salir marca la partida como abandonada y descarta su avance guardado.
 *  - Actividad de LeoIdeas (docente): al salir del proyector se avisa a la sala
 *    que terminó (fase 'finalizada') y los estudiantes conectados se quedan sin actividad.
 *
 * Cómo se usa:
 *  1. La pantalla que tiene algo en curso se registra con `registrarSalida(fn)`.
 *     `fn` devuelve `{ tipo }` (qué está en curso) o `null` si no hay nada que perder.
 *  2. El router (antes de cambiar de pantalla, incluido el botón "atrás") y
 *     "Cerrar sesión" llaman a `confirmarSiHayAvance(motivo)`.
 *  3. App.vue muestra el diálogo (ModalConfirmacion) mientras `dialogo.abierto`.
 *
 * No se usa el `confirm()` del navegador: en celular es feo y no se puede personalizar.
 */
import { reactive } from 'vue'

export const dialogo = reactive({
  abierto: false,
  titulo: '',
  mensaje: '',
  textoConfirmar: '',
  textoCancelar: ''
})

const TEXTOS = {
  juego: {
    navegar: {
      titulo: '¿Salir del juego?',
      mensaje: 'Si sales ahora, perderás el avance de esta partida.',
      textoConfirmar: 'Salir',
      textoCancelar: 'Seguir jugando'
    },
    'cerrar-sesion': {
      titulo: '¿Cerrar sesión?',
      mensaje: 'Estás en medio de una partida. Si cierras sesión ahora, perderás su avance.',
      textoConfirmar: 'Cerrar sesión',
      textoCancelar: 'Seguir jugando'
    }
  },
  carrera: {
    navegar: {
      titulo: '¿Salir del juego?',
      mensaje: 'Si sales ahora, perderás el avance de esta carrera de textos.',
      textoConfirmar: 'Salir',
      textoCancelar: 'Seguir jugando'
    },
    'cerrar-sesion': {
      titulo: '¿Cerrar sesión?',
      mensaje: 'Estás en medio de una carrera de textos. Si cierras sesión ahora, perderás su avance.',
      textoConfirmar: 'Cerrar sesión',
      textoCancelar: 'Seguir jugando'
    }
  },
  // U3-01: lectura de la Unidad 3 (las respuestas se guardan solo al pulsar "Terminar lectura")
  lectura: {
    navegar: {
      titulo: '¿Salir de la lectura?',
      mensaje: 'Tus respuestas se guardan al terminar la lectura. Si sales ahora, las perderás.',
      textoConfirmar: 'Salir',
      textoCancelar: 'Seguir leyendo'
    },
    'cerrar-sesion': {
      titulo: '¿Cerrar sesión?',
      mensaje: 'Estás en medio de una lectura. Si cierras sesión ahora, perderás tus respuestas.',
      textoConfirmar: 'Cerrar sesión',
      textoCancelar: 'Seguir leyendo'
    }
  },
  // U4-01: desafío final de la Unidad 4 ("El debate"), en formato prueba como las lecturas
  desafio: {
    navegar: {
      titulo: '¿Salir del desafío?',
      mensaje: 'Tus respuestas se guardan al terminar el desafío. Si sales ahora, las perderás.',
      textoConfirmar: 'Salir',
      textoCancelar: 'Seguir en el desafío'
    },
    'cerrar-sesion': {
      titulo: '¿Cerrar sesión?',
      mensaje: 'Estás en medio del desafío. Si cierras sesión ahora, perderás tus respuestas.',
      textoConfirmar: 'Cerrar sesión',
      textoCancelar: 'Seguir en el desafío'
    }
  },
  // UI-13: tarea de la Unidad 1. Cada respuesta se guarda al comprobarla, pero la tarea solo cuenta
  // como completada al pulsar "Terminar"; si sale antes, queda sin terminar.
  tarea: {
    navegar: {
      titulo: '¿Salir de la tarea?',
      mensaje: 'Si sales ahora, la tarea quedará sin terminar y tendrás que empezarla de nuevo.',
      textoConfirmar: 'Salir',
      textoCancelar: 'Seguir en la tarea'
    },
    'cerrar-sesion': {
      titulo: '¿Cerrar sesión?',
      mensaje: 'Estás en medio de una tarea. Si cierras sesión ahora, quedará sin terminar.',
      textoConfirmar: 'Cerrar sesión',
      textoCancelar: 'Seguir en la tarea'
    }
  },
  actividad: {
    navegar: {
      titulo: '¿Terminar la actividad?',
      mensaje: 'Si sales ahora, la actividad termina para los estudiantes conectados.',
      textoConfirmar: 'Terminar y salir',
      textoCancelar: 'Seguir en la actividad'
    },
    'cerrar-sesion': {
      titulo: '¿Cerrar sesión?',
      mensaje: 'Hay una actividad en curso. Si cierras sesión ahora, termina para los estudiantes conectados.',
      textoConfirmar: 'Cerrar sesión',
      textoCancelar: 'Seguir en la actividad'
    }
  }
}

let verificador = null // función de la pantalla actual: devuelve { tipo } o null
let resolverRespuesta = null
let omitir = false

/** La pantalla con algo en curso se registra aquí al montarse. */
export function registrarSalida(fn) {
  verificador = fn
}

/** ...y se retira al desmontarse (solo si sigue siendo la registrada). */
export function liberarSalida(fn) {
  if (verificador === fn) verificador = null
}

/** Abre el diálogo y devuelve una promesa: true = confirmó la salida, false = se quedó. */
function pedirConfirmacion(textos) {
  if (resolverRespuesta) resolverRespuesta(false) // si ya había uno abierto, ese se cancela
  Object.assign(dialogo, textos, { abierto: true })
  return new Promise(resolve => {
    resolverRespuesta = resolve
  })
}

/** La llama el diálogo al elegir una opción. */
export function responderConfirmacion(confirmo) {
  dialogo.abierto = false
  const resolver = resolverRespuesta
  resolverRespuesta = null
  if (resolver) resolver(confirmo)
}

/**
 * ¿Se puede salir? Devuelve true enseguida si no hay nada en curso;
 * si lo hay, pregunta y espera la respuesta.
 * `motivo`: 'navegar' (cambiar de pantalla / botón atrás) o 'cerrar-sesion'.
 */
export async function confirmarSiHayAvance(motivo = 'navegar') {
  const enCurso = verificador ? verificador() : null
  if (!enCurso) return true
  const textos = TEXTOS[enCurso.tipo] && TEXTOS[enCurso.tipo][motivo]
  if (!textos) return true
  return pedirConfirmacion(textos)
}

/** Mientras es true el router no pregunta (la salida ya fue confirmada o no es voluntaria). */
export function omitirConfirmacion(valor) {
  omitir = Boolean(valor)
}
export function confirmacionOmitida() {
  return omitir
}
