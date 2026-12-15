/**
 * ============================================
 * CLIENTE DE LEOIA
 * ============================================
 * MEJ-05: LeoIA ya no llama a Gemini desde el navegador. Llama a la Edge Function
 * `leo-ia` de Supabase (supabase/functions/leo-ia), que:
 *  - guarda la clave de Gemini como secreto del servidor,
 *  - responde solo a usuarios con sesión iniciada,
 *  - aplica un cupo diario por estudiante (migración 009),
 *  - envía las reglas de Leo como systemInstruction, separadas del texto del estudiante.
 * Antes se usaba VUE_APP_GEMINI_API_KEY, que quedaba visible en el JavaScript.
 */

import { supabase, supabaseConfigurado } from './supabaseClient'

/** Largo máximo de un mensaje del chat (la Edge Function acepta hasta 6.000 caracteres en total) */
export const LARGO_MAXIMO_MENSAJE = 500
/** Mensajes anteriores que se envían como contexto del chat */
const MENSAJES_DE_CONTEXTO = 6

/**
 * Consultar a LeoIA (Gemini, a través de la Edge Function `leo-ia`)
 * @param {string} prompt - Texto a enviar
 * @param {'chat'|'diagnostico'|'ejercicio'} tipo - Qué se le pide a LeoIA
 * @returns {Promise<string>} - Respuesta de la IA
 */
export async function consultarIA(prompt, tipo = 'chat') {
  if (!supabaseConfigurado) {
    throw new Error('LeoIA no está disponible: falta configurar Supabase.')
  }

  const { data, error } = await supabase.functions.invoke('leo-ia', {
    body: { tipo, prompt }
  })

  if (error) {
    // La Edge Function responde {"error": "..."} con un mensaje para el estudiante
    let mensaje = 'LeoIA no pudo responder. Intenta de nuevo en un momento.'
    try {
      const cuerpo = error.context && typeof error.context.json === 'function'
        ? await error.context.json()
        : null
      if (cuerpo && cuerpo.error) mensaje = cuerpo.error
    } catch (e) {
      // La respuesta no traía JSON: se usa el mensaje general
    }
    console.error('LeoIA:', error)
    throw new Error(mensaje)
  }

  const texto = data && typeof data.texto === 'string' ? data.texto.trim() : ''
  if (!texto) {
    throw new Error('LeoIA devolvió una respuesta vacía. Intenta de nuevo.')
  }
  return texto
}

/**
 * Función auxiliar para limpiar y parsear respuestas JSON de Gemini
 * @param {string} respuesta - Respuesta cruda de Gemini
 * @returns {object} - Objeto JSON parseado
 */
function limpiarJSON(respuesta) {
  try {
    // Validar que la respuesta no esté vacía
    if (!respuesta || respuesta.trim().length === 0) {
      throw new Error('Respuesta vacía de la IA');
    }
    
    // Remover markdown code blocks si existen
    let textoLimpio = respuesta.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
    
    // Buscar el JSON en la respuesta (con búsqueda más flexible)
    const jsonMatch = textoLimpio.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const jsonString = jsonMatch[0];
      return JSON.parse(jsonString);
    }
    
    // Si no hay match, intentar parsear directo
    return JSON.parse(textoLimpio);
  } catch (error) {
    console.error('❌ Error al parsear JSON de Gemini:', error);
    console.error('📄 Respuesta recibida:', respuesta);
    
    // Intentar extraer y mostrar la posición del error
    if (error.message.includes('position')) {
      const posMatch = error.message.match(/position (\d+)/);
      if (posMatch) {
        const pos = parseInt(posMatch[1]);
        const inicio = Math.max(0, pos - 50);
        const fin = Math.min(respuesta.length, pos + 50);
        console.error('🔍 Contexto del error:', respuesta.substring(inicio, fin));
      }
    }
    
    throw new Error('La IA generó una respuesta mal formada. Por favor, intenta de nuevo.');
  }
}

/**
 * Generar diagnóstico personalizado basado en respuestas del test
 * @param {object} resultados - {correctas, incorrectas, habilidadesEvaluadas}
 * @returns {Promise<object>} - Diagnóstico generado por IA
 */
export async function generarDiagnosticoPersonalizado(resultados) {
  const { correctas, incorrectas, habilidadesEvaluadas } = resultados;
  const porcentaje = Math.round((correctas / (correctas + incorrectas)) * 100);
  
  // Construir resumen de habilidades
  const resumenHabilidades = habilidadesEvaluadas.map(h => 
    `- ${h.nombre}: ${h.correcta ? 'CORRECTA ✓' : 'INCORRECTA ✗'}`
  ).join('\n');
  
  const prompt = `Eres un experto en comprension lectora. Analiza estos resultados de un test diagnostico de un estudiante de educacion superior:

RESULTADOS:
- Preguntas correctas: ${correctas}/5
- Porcentaje de acierto: ${porcentaje}%
- Habilidades evaluadas:
${resumenHabilidades}

Genera un diagnostico personalizado en formato JSON:
{
  "nivel": "basico/intermedio/avanzado",
  "mensaje_motivacional": "Mensaje corto y positivo",
  "fortalezas": ["Lista de 1-2 fortalezas detectadas"],
  "areas_mejorar": ["Lista de 1-2 areas a mejorar"],
  "recomendacion_inicio": "Unidad recomendada para empezar (Unidad 1 o 2)",
  "consejo_principal": "Consejo practico y motivador"
}

Criterios de nivel:
- basico: 0-40% de acierto
- intermedio: 41-75% de acierto
- avanzado: 76-100% de acierto

Responde solo con el JSON, sin texto extra.`;
  
  try {
    const respuesta = await consultarIA(prompt, 'diagnostico');
    return limpiarJSON(respuesta);
  } catch (error) {
    console.error('❌ Error al generar diagnóstico:', error);
    throw new Error('No se pudo generar el diagnóstico. Intenta de nuevo.');
  }
}

/**
 * Generar ejercicio aleatorio
 * @param {string} habilidad - Habilidad a practicar
 * @returns {Promise<object>} - Ejercicio generado
 */
export async function generarEjercicioAleatorio(habilidad = 'comprension_general') {
  const habilidadDescripcion = {
    'idea_principal': 'identificar la idea principal',
    'inferencia': 'hacer inferencias',
    'causa_efecto': 'reconocer causa y efecto',
    'detalle_especifico': 'identificar detalles especificos',
    'secuencia': 'ordenar secuencias',
    'comprension_general': 'comprension general'
  };
  
  const prompt = `Genera un ejercicio de comprension lectora sobre ${habilidadDescripcion[habilidad]} en formato JSON.

Formato:
{
  "titulo": "Titulo del ejercicio",
  "texto": "Un parrafo de 60 palabras sobre un tema interesante",
  "pregunta": "Pregunta clara",
  "alternativas": ["Opcion A", "Opcion B", "Opcion C"],
  "respuesta_correcta": 1,
  "explicacion": "Explicacion breve",
  "habilidad": "${habilidad}"
}

Responde solo con el JSON, sin texto extra.`;
  
  try {
    const respuesta = await consultarIA(prompt, 'ejercicio');
    return limpiarJSON(respuesta);
  } catch (error) {
    console.error('❌ Error al generar ejercicio aleatorio:', error);
    throw new Error('No se pudo generar el ejercicio. Intenta de nuevo.');
  }
}

/**
 * Chat conversacional
 * @param {string} mensajeUsuario - Mensaje del usuario
 * @param {array} historial - Historial de conversación
 * @returns {Promise<string>} - Respuesta de la IA
 */
export async function chatConversacional(mensajeUsuario, historial = []) {
  // MEJ-05: las reglas de Leo viven en la Edge Function (systemInstruction).
  // Aquí solo va el contexto reciente y el mensaje, con largo limitado.
  const mensaje = String(mensajeUsuario || '').trim().slice(0, LARGO_MAXIMO_MENSAJE)
  const contexto = historial
    .slice(-MENSAJES_DE_CONTEXTO)
    .map(h => `${h.rol === 'usuario' ? 'Estudiante' : 'Leo'}: ${String(h.mensaje || '').slice(0, LARGO_MAXIMO_MENSAJE)}`)
    .join('\n')
  const prompt = (contexto ? `Conversación reciente:\n${contexto}\n\n` : '') + `Mensaje del estudiante:\n${mensaje}`

  const respuesta = await consultarIA(prompt, 'chat')
  // Limpiar cualquier formato markdown que pueda venir
  return respuesta.replace(/\*\*/g, '').replace(/\*/g, '').trim()
}

/**
 * ¿LeoIA está disponible? Desde MEJ-05 depende de Supabase (la clave de Gemini
 * está en el servidor). El nombre se mantiene para no cambiar AsistenteIA.vue.
 * @returns {boolean}
 */
export function esAPIKeyValida() {
  return supabaseConfigurado
}
