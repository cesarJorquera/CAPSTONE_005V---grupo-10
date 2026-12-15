// src/data/ruta/unidad4.js
// Unidad 4 de la ruta: Ojo crítico (U4-01).
// Camino de 8 nodos con el formato de la Unidad 1: lecciones con ayuda (aprende), prácticas y un
// opcional con ejercicios sorteados desde bancos, y el desafío final "El debate" en formato prueba
// (el de las lecturas de la Unidad 3). El contenido está en src/data/ruta/unidad4/.
// Solo datos. Los ids NO se cambian una vez que haya progreso guardado en Supabase:
//  - nodo.tareaId va en game_sessions.content_id
//  - paso.id / pregunta.id va en game_responses.item_id
//  - en el desafío, variante.id va en game_sessions.details.variante
//
// Se abre al aprobar la Unidad 3 completa (la cuenta docente puede entrar siempre).
// Lecciones, prácticas y opcional se completan al terminarlas; el desafío se aprueba con 75%.
// En el Leo Dash, toda actividad de la Unidad 4 cuenta como aprobada desde 75% (migración 007).
import lecciones from './unidad4/lecciones.js'
import practicas from './unidad4/practicas.js'
import debate from './unidad4/debate.js'

export { tipoEvaluacion } from './unidad3/codigos.js'

export default {
  id: 'u4',
  gameId: 7, // fila en public.games (migración 007)
  titulo: 'Ojo crítico',
  descripcion: 'Distingue hechos de opiniones, evalúa argumentos y decide en qué fuentes confiar.',
  porcentajeAprobacion: 75,

  // El orden del array es el orden del camino.
  // Bloquean al siguiente: aprende, practica y desafio. El opcional no bloquea.
  nodos: [
    { id: 'u4-n1', tipo: 'aprende', titulo: '¿Hecho u opinión?', tareaId: 'u4-hecho-opinion' },
    { id: 'u4-n2', tipo: 'aprende', titulo: '¿Qué defiende?', tareaId: 'u4-tesis' },
    { id: 'u4-n3', tipo: 'practica', titulo: 'Separa y ordena', tareaId: 'u4-practica1' },
    { id: 'u4-n4', tipo: 'aprende', titulo: '¿Argumento sólido o débil?', tareaId: 'u4-argumentos' },
    { id: 'u4-n5', tipo: 'aprende', titulo: '¿Le creo a esta fuente?', tareaId: 'u4-fuentes' },
    { id: 'u4-n6', tipo: 'opcional', titulo: 'Titulares que engañan', tareaId: 'u4-titulares' },
    { id: 'u4-n7', tipo: 'practica', titulo: 'Detecta la persuasión', tareaId: 'u4-practica2' },
    { id: 'u4-n8', tipo: 'desafio', titulo: 'El debate', tareaId: 'u4-debate', lectura: true }
  ],

  // Lecciones fijas (formato de la Unidad 1)
  tareas: lecciones,
  // Prácticas y opcional: se arman en cada jugada desde sus bancos (src/utils/practicas.js)
  practicas,
  // Desafío final (formato de las lecturas de la Unidad 3)
  desafio: debate
}
