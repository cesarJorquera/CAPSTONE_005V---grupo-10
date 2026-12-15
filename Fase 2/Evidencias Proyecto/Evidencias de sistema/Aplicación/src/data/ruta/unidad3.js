// src/data/ruta/unidad3.js
// Unidad 3 de la ruta: Lecturas completas (U3-01).
// Prueba integradora de las unidades 1 y 2: cada nodo es una lectura con varias variantes de texto
// y un banco de preguntas por variante. En cada jugada se sortea una variante y parte del banco
// (ver src/utils/lectura.js). El contenido de cada nodo está en src/data/ruta/unidad3/.
// Solo datos. Los ids NO se cambian una vez que haya progreso guardado en Supabase:
//  - nodo.id va en game_sessions.content_id
//  - variante.id va en game_sessions.details.variante
//  - pregunta.id va en game_responses.item_id
//
// Formato de una pregunta del banco:
//  { id, habilidad, codigo, tipo, enunciado, ..., evidencia, explicacion }
//  - habilidad: se usa para el sorteo (habilidades obligatorias del nodo)
//  - codigo:    assessment_code (ver unidad3/codigos.js)
//  - tipo:      'elegir' | 'vf' | 'tocar' | 'clasificar' | 'ordenar' | 'evidencia'
//  - evidencia: oraciones del texto que respaldan la respuesta, como [párrafo, oración]
//               (en 'evidencia' son las oraciones válidas; en los demás tipos se marcan en la revisión)
//  - cita:      (opcional) trozo del texto que la pregunta muestra junto al enunciado
//
// Una variante puede traer `listas`: índices de párrafos que se muestran como lista (pasos).
//
// Por tipo:
//  - elegir:     opciones (textos), correcta (índice)
//  - vf:         afirmacion, correcta (true | false)
//  - tocar:      palabras (de una oración del texto), correctas (índices); se arman con tocar()
//  - clasificar: cajas [{ id, titulo }], fichas [{ texto, caja }]
//  - ordenar:    elementos (en el orden correcto; se muestran mezclados)
//  - evidencia:  opciones, correcta, evidencia (oraciones válidas)
//
// En "El caso" (tipo 'caso'), cada variante trae `documentos` en vez de `parrafos`, y la evidencia
// se escribe como [documento, párrafo, oración].
import noticia from './unidad3/noticia.js'
import informativo from './unidad3/informativo.js'
import instructivo from './unidad3/instructivo.js'
import relato from './unidad3/relato.js'
import opinion from './unidad3/opinion.js'
import caso from './unidad3/caso.js'

export { tipoEvaluacion } from './unidad3/codigos.js'

export default {
  id: 'u3',
  gameId: 6, // fila en public.games (migración 007)
  titulo: 'Lecturas completas',
  descripcion: 'Lee textos completos y demuestra todo lo que aprendiste en las unidades 1 y 2.',
  porcentajeAprobacion: 75,

  // El orden del array es el orden del camino. Cada nodo se desbloquea al aprobar el anterior.
  // Un nodo sin variantes todavía se muestra como "Próximamente".
  nodos: [
    noticia,
    informativo,
    instructivo,
    relato,
    opinion,
    caso
  ]
}
