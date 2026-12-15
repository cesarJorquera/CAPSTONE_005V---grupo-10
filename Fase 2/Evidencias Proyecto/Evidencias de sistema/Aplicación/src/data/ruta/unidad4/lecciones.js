// src/data/ruta/unidad4/lecciones.js
// U4-01: las 4 lecciones de la Unidad 4 (Ojo crítico). Son fijas y usan el formato de tareas de la
// Unidad 1 (TareaRunner): explicación, ejercicios con pista y reintento (conAyuda), un ejercicio
// final sin ayuda y el resumen. Desde la segunda lección se empieza con un "Recordemos".
// Las alternativas se mezclan al abrir la lección (src/utils/practicas.js), salvo las listas con
// `ordenFijo` (los cuatro errores de argumentación van siempre en el mismo orden).
// Solo datos. Los ids NO se cambian una vez que haya progreso guardado en Supabase.
//
// Nombres de personas, medios, marcas y fuentes: inventados pero verosímiles, sin chistes ni pistas
// en el nombre. La confiabilidad se decide por lo que enseña la lección (quién, cuándo, de dónde
// saca los datos y si gana algo), no por cómo suena el nombre.
import { COD4, ERRORES, tocarPalabras } from './codigos.js'

const HECHO_OPINION = [
  { id: 'hecho', titulo: 'Hecho' },
  { id: 'opinion', titulo: 'Opinión' }
]

export default {
  // ===================== 1. ¿HECHO U OPINIÓN? =====================
  'u4-hecho-opinion': {
    id: 'u4-hecho-opinion',
    titulo: '¿Hecho u opinión?',
    codigo: COD4.hecho_opinion,
    assessmentType: 'reading_skill',
    minutos: 5,
    pasos: [
      {
        id: 'u4-hecho-opinion-p1',
        tipo: 'explica',
        ejercicio: {
          texto: 'Un hecho es algo que se puede comprobar: con un documento, una medición, una foto o preguntando a quien estuvo ahí. Una opinión muestra lo que alguien piensa, siente o valora, y otra persona podría pensar distinto. "El liceo tiene 32 salas" es un hecho. "El liceo es demasiado grande" es una opinión.'
        }
      },
      {
        id: 'u4-hecho-opinion-p2',
        tipo: 'explica',
        ejercicio: {
          texto: 'Las opiniones suelen tener marcas: creo, pienso, debería, lo mejor, lo peor y adjetivos que valoran, como increíble o aburrido. En esta oración están destacadas.',
          palabras: ['Creo', 'que', 'la', 'nueva', 'plaza', 'es', 'lo', 'mejor', 'que', 'le', 'ha', 'pasado', 'al', 'barrio', '.'],
          evidencia: [0, 6, 7]
        }
      },
      {
        id: 'u4-hecho-opinion-p3',
        tipo: 'elegir',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Cuál de estas oraciones es un hecho?',
          unaColumna: true,
          opciones: [
            'La biblioteca abre a las 8:30.',
            'La biblioteca es el lugar más agradable del liceo.',
            'Deberían abrir la biblioteca los sábados.',
            'Creo que la biblioteca tiene muy pocos libros.'
          ],
          correcta: 0,
          pista: 'Busca la oración que podrías comprobar mirando el horario.',
          explicacion: 'El horario de apertura se puede comprobar. Las otras dicen lo que alguien piensa o propone.'
        }
      },
      {
        id: 'u4-hecho-opinion-p4',
        tipo: 'tocar',
        conAyuda: true,
        ejercicio: {
          enunciado: 'Toca las 2 palabras que muestran una opinión.',
          ...tocarPalabras('Pienso que el festival comenzó tarde y fue aburrido.', ['Pienso', 'aburrido']),
          pista: 'Busca la palabra que muestra que alguien está pensando y la que valora el festival.',
          explicacion: '"Pienso" y "aburrido" muestran la opinión de quien habla. Que comenzó tarde se puede comprobar con la hora.'
        }
      },
      {
        id: 'u4-hecho-opinion-p5',
        tipo: 'clasificar',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Hecho u opinión? Ubica cada oración.',
          ayuda: 'Toca una oración y después la caja donde va.',
          fichasLargas: true,
          cajas: HECHO_OPINION,
          fichas: [
            { texto: 'La feria se instala los domingos en la calle Los Aromos.', caja: 'hecho' },
            { texto: 'La feria tiene las mejores frutas de la comuna.', caja: 'opinion' },
            { texto: 'La entrada al museo es gratuita los domingos.', caja: 'hecho' },
            { texto: 'Los domingos hay demasiada gente en la feria.', caja: 'opinion' }
          ],
          pista: 'Pregúntate: ¿esto se puede comprobar o es lo que alguien piensa? Ojo con palabras como "mejores" y "demasiada".',
          explicacion: 'Los días y el precio de la entrada se pueden comprobar. "Las mejores frutas" y "demasiada gente" son valoraciones.'
        }
      },
      {
        id: 'u4-hecho-opinion-p6',
        tipo: 'vf',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Verdadero o falso?',
          afirmacion: '"Más de la mitad del curso votó por ir al museo" es una opinión, porque habla de lo que prefieren los estudiantes.',
          correcta: false,
          pista: '¿Se puede comprobar contando los votos?',
          explicacion: 'Es un hecho: se puede comprobar contando los votos, aunque hable de lo que prefieren las personas.'
        }
      },
      {
        id: 'u4-hecho-opinion-p7',
        tipo: 'elegir',
        ejercicio: {
          enunciado: '¿Cuál de estas oraciones de la noticia es una opinión?',
          cita: {
            etiqueta: 'Noticia',
            texto: 'El municipio instaló 40 bancas nuevas en la plaza. Las obras terminaron el viernes. Según una vecina, ahora la plaza es mucho más acogedora.'
          },
          unaColumna: true,
          opciones: [
            'El municipio instaló 40 bancas nuevas en la plaza.',
            'Las obras terminaron el viernes.',
            'Ahora la plaza es mucho más acogedora.'
          ],
          correcta: 2,
          explicacion: '"Más acogedora" es una valoración: otra persona podría pensar distinto. La cantidad de bancas y el día en que terminaron las obras se pueden comprobar.'
        }
      },
      {
        id: 'u4-hecho-opinion-resumen',
        tipo: 'resumen',
        ejercicio: {
          puntos: [
            'Un hecho se puede comprobar; una opinión muestra lo que alguien piensa o valora.',
            'Marcas de opinión: creo, pienso, debería, lo mejor, lo peor y adjetivos que valoran.',
            'Un dato con números o fechas suele ser un hecho, aunque hable de gustos o de elecciones.'
          ]
        }
      }
    ]
  },

  // ===================== 2. ¿QUÉ DEFIENDE? =====================
  'u4-tesis': {
    id: 'u4-tesis',
    titulo: '¿Qué defiende?',
    codigo: COD4.tesis,
    assessmentType: 'reading_skill',
    minutos: 5,
    pasos: [
      {
        id: 'u4-tesis-recordemos',
        tipo: 'vf',
        conAyuda: true,
        recordemos: true,
        codigo: COD4.hecho_opinion,
        ejercicio: {
          enunciado: '¿Verdadero o falso?',
          afirmacion: '"Deberían alargar el recreo" es un hecho.',
          correcta: false,
          pista: '¿Se puede comprobar o es una propuesta de alguien?',
          explicacion: '"Deberían" es una marca de opinión: es una propuesta, no algo que se pueda comprobar.'
        }
      },
      {
        id: 'u4-tesis-p1',
        tipo: 'explica',
        ejercicio: {
          texto: 'Quien escribe para convencer tiene una postura: lo que defiende. Esa postura se llama tesis. Para sostenerla, entrega razones, que se llaman argumentos. Por ejemplo: "El liceo debería tener un huerto" es la tesis, y "así aprenderíamos ciencias con plantas reales" es un argumento.'
        }
      },
      {
        id: 'u4-tesis-p2',
        tipo: 'explica',
        ejercicio: {
          texto: 'Palabras como porque, ya que y por eso suelen unir la tesis con sus argumentos.',
          palabras: ['Deberían', 'alargar', 'el', 'recreo', ',', 'porque', 'veinte', 'minutos', 'no', 'alcanzan', 'para', 'almorzar', '.'],
          evidencia: [5]
        }
      },
      {
        id: 'u4-tesis-p3',
        tipo: 'elegir',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Cuál es la tesis de la carta?',
          cita: {
            etiqueta: 'Carta al director',
            texto: 'Señor director: los paraderos de la avenida Central necesitan techo. En invierno, quienes esperan la micro se mojan por completo, y muchos son adultos mayores. Además, el sol del verano hace muy difícil esperar sin sombra.'
          },
          unaColumna: true,
          opciones: [
            'Los paraderos de la avenida Central necesitan techo.',
            'En invierno, quienes esperan la micro se mojan.',
            'Muchos de los que esperan son adultos mayores.'
          ],
          correcta: 0,
          pista: 'La tesis es lo que la carta pide o defiende; lo demás son razones.',
          explicacion: 'La carta pide techo para los paraderos: esa es su tesis. La lluvia, el sol y los adultos mayores son las razones que da.'
        }
      },
      {
        id: 'u4-tesis-p4',
        tipo: 'elegir',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Cuál de estas oraciones es un argumento de la carta?',
          cita: {
            etiqueta: 'Carta al director',
            texto: 'Señor director: los paraderos de la avenida Central necesitan techo. En invierno, quienes esperan la micro se mojan por completo, y muchos son adultos mayores. Además, el sol del verano hace muy difícil esperar sin sombra.'
          },
          unaColumna: true,
          opciones: [
            'El sol del verano hace muy difícil esperar sin sombra.',
            'Los paraderos de la avenida Central necesitan techo.',
            'Las micros pasan cada diez minutos por la avenida.'
          ],
          correcta: 0,
          pista: 'Un argumento es una razón que la carta da para convencer. Una de las alternativas es la tesis y otra no aparece en la carta.',
          explicacion: 'El sol del verano es una razón para poner techo. "Necesitan techo" es la tesis, y la frecuencia de las micros no aparece en la carta.'
        }
      },
      {
        id: 'u4-tesis-p5',
        tipo: 'clasificar',
        conAyuda: true,
        ejercicio: {
          enunciado: 'Separa la tesis de sus argumentos.',
          ayuda: 'Toca una oración y después la caja donde va.',
          fichasLargas: true,
          cajas: [
            { id: 'tesis', titulo: 'Tesis' },
            { id: 'argumento', titulo: 'Argumento' }
          ],
          fichas: [
            { texto: 'La sala de computación debería abrir en los recreos.', caja: 'tesis' },
            { texto: 'Muchos estudiantes no tienen computador en la casa.', caja: 'argumento' },
            { texto: 'Así podrían terminar sus trabajos a tiempo.', caja: 'argumento' },
            { texto: 'Los equipos pasan apagados la mitad del día.', caja: 'argumento' }
          ],
          pista: 'Hay una sola tesis: lo que se propone. Las demás oraciones son razones para hacerlo.',
          explicacion: 'La tesis es abrir la sala en los recreos. Que falten computadores en las casas, terminar a tiempo los trabajos y los equipos apagados son argumentos.'
        }
      },
      {
        id: 'u4-tesis-p6',
        tipo: 'tocar',
        conAyuda: true,
        ejercicio: {
          enunciado: 'Toca las 2 palabras que unen la tesis con su argumento.',
          ...tocarPalabras('El municipio debe arreglar la cancha, ya que los niños juegan entre piedras.', ['ya', 'que']),
          pista: 'Busca la expresión que significa lo mismo que "porque".',
          explicacion: '"Ya que" funciona como "porque": une la tesis (arreglar la cancha) con su razón (los niños juegan entre piedras).'
        }
      },
      {
        id: 'u4-tesis-p7',
        tipo: 'elegir',
        ejercicio: {
          enunciado: '¿Qué defiende quien escribe?',
          cita: {
            etiqueta: 'Columna de opinión',
            texto: 'Cada año, el liceo organiza una gira de estudios a la que solo puede ir la mitad del curso, porque es cara. Propongo que ese dinero se use en salidas más cortas, para que todos puedan participar. Una visita a un museo o a un parque nacional cuesta mucho menos y no deja a nadie afuera.'
          },
          unaColumna: true,
          opciones: [
            'Que el dinero de la gira se use en salidas cortas para todo el curso.',
            'Que la gira de estudios es cara y solo puede ir la mitad del curso.',
            'Que un museo o un parque nacional cuestan menos que una gira.'
          ],
          correcta: 0,
          explicacion: 'La tesis es la propuesta: usar el dinero en salidas para todos. Que la gira es cara y que un museo cuesta menos son argumentos.'
        }
      },
      {
        id: 'u4-tesis-resumen',
        tipo: 'resumen',
        ejercicio: {
          puntos: [
            'La tesis es lo que defiende quien escribe.',
            'Los argumentos son las razones que sostienen la tesis.',
            'Palabras como porque, ya que y por eso suelen unir la tesis con sus argumentos.'
          ]
        }
      }
    ]
  },

  // ===================== 4. ¿ARGUMENTO SÓLIDO O DÉBIL? =====================
  'u4-argumentos': {
    id: 'u4-argumentos',
    titulo: '¿Argumento sólido o débil?',
    codigo: COD4.argumento_debil,
    assessmentType: 'reading_skill',
    minutos: 6,
    pasos: [
      {
        id: 'u4-argumentos-recordemos',
        tipo: 'vf',
        conAyuda: true,
        recordemos: true,
        codigo: COD4.tesis,
        ejercicio: {
          enunciado: '¿Verdadero o falso?',
          afirmacion: 'En "Hay que reciclar, porque la basura contamina", la tesis es "la basura contamina".',
          correcta: false,
          pista: '¿Qué parte es lo que se propone y qué parte es la razón?',
          explicacion: 'La tesis es "hay que reciclar". "La basura contamina" es el argumento: viene después de "porque".'
        }
      },
      {
        id: 'u4-argumentos-p1',
        tipo: 'explica',
        ejercicio: {
          texto: 'Un argumento es sólido cuando da una razón que se puede revisar y que de verdad sostiene la tesis: un dato, un ejemplo comprobable o una consecuencia clara. Es débil cuando la razón no sostiene la tesis, aunque suene convincente.'
        }
      },
      {
        id: 'u4-argumentos-p2',
        tipo: 'explica',
        ejercicio: {
          texto: 'Cuatro errores frecuentes. Generalizar de más: sacar una regla de uno o pocos casos. Atacar a la persona: criticar a quien opina en vez de su idea. Todos lo hacen: creer que algo es correcto porque mucha gente lo hace o lo piensa. Confundir coincidencia con causa: creer que una cosa provoca otra solo porque ocurrieron juntas.'
        }
      },
      {
        id: 'u4-argumentos-p3',
        tipo: 'elegir',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Qué error tiene este argumento?',
          cita: { etiqueta: 'Argumento', texto: 'Mi primo se compró un celular de esa marca y se le echó a perder en un mes. Todos los celulares de esa marca son malos.' },
          unaColumna: true,
          opciones: ERRORES,
          ordenFijo: true,
          correcta: 0,
          pista: '¿Cuántos casos revisó antes de sacar la conclusión?',
          explicacion: 'Saca una conclusión sobre todos los celulares de la marca a partir de uno solo: generaliza de más.'
        }
      },
      {
        id: 'u4-argumentos-p4',
        tipo: 'elegir',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Qué error tiene este argumento?',
          cita: { etiqueta: 'Argumento', texto: 'No le hagan caso a la propuesta del centro de alumnos sobre el reciclaje: su presidente ni siquiera tiene buenas notas.' },
          unaColumna: true,
          opciones: ERRORES,
          ordenFijo: true,
          correcta: 1,
          pista: '¿Critica la propuesta o a quien la hace?',
          explicacion: 'Las notas del presidente no dicen nada sobre si la propuesta de reciclaje es buena: ataca a la persona en vez de su idea.'
        }
      },
      {
        id: 'u4-argumentos-p5',
        tipo: 'elegir',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Qué error tiene este argumento?',
          cita: { etiqueta: 'Argumento', texto: 'Desde que el equipo usa camisetas nuevas, ganó tres partidos seguidos. Las camisetas nuevas hacen que juegue mejor.' },
          unaColumna: true,
          opciones: ERRORES,
          ordenFijo: true,
          correcta: 3,
          pista: 'Que dos cosas pasen al mismo tiempo, ¿prueba que una provoca la otra?',
          explicacion: 'Las camisetas y los triunfos coincidieron, pero eso no prueba que las camisetas sean la causa: confunde coincidencia con causa.'
        }
      },
      {
        id: 'u4-argumentos-p6',
        tipo: 'elegir',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Qué error tiene este argumento?',
          cita: { etiqueta: 'Argumento', texto: 'Hay que comprar esas zapatillas: en el liceo ya las tiene casi todo el curso.' },
          unaColumna: true,
          opciones: ERRORES,
          ordenFijo: true,
          correcta: 2,
          pista: '¿La razón habla de las zapatillas o de cuánta gente las tiene?',
          explicacion: 'Que mucha gente las tenga no dice nada sobre si son buenas o si las necesitas: es el error de "todos lo hacen".'
        }
      },
      {
        id: 'u4-argumentos-p7',
        tipo: 'vf',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Verdadero o falso?',
          afirmacion: '"Hay que lavarse las manos antes de comer, porque así se eliminan gérmenes que causan enfermedades" es un argumento débil.',
          correcta: false,
          pista: '¿La razón se puede comprobar? ¿Sostiene de verdad la propuesta?',
          explicacion: 'Es un argumento sólido: da una razón que se puede comprobar y que sí sostiene la propuesta.'
        }
      },
      {
        id: 'u4-argumentos-p8',
        tipo: 'elegir',
        ejercicio: {
          enunciado: '¿Qué error tiene este argumento?',
          cita: { etiqueta: 'Argumento', texto: 'Les pregunté a 15 compañeros del curso y a ninguno le interesa el teatro. Al liceo no le interesa tener un taller de teatro, así que no vale la pena abrirlo.' },
          unaColumna: true,
          opciones: ERRORES,
          ordenFijo: true,
          correcta: 0,
          explicacion: 'Pregunta a 15 compañeros de un curso y saca una conclusión sobre todo el liceo: generaliza de más.'
        }
      },
      {
        id: 'u4-argumentos-resumen',
        tipo: 'resumen',
        ejercicio: {
          puntos: [
            'Un argumento sólido da una razón que se puede revisar y que sostiene la tesis.',
            'Errores frecuentes: generalizar de más, atacar a la persona, "todos lo hacen" y confundir coincidencia con causa.',
            'Un argumento puede sonar convincente y aun así ser débil.'
          ]
        }
      }
    ]
  },

  // ===================== 5. ¿LE CREO A ESTA FUENTE? =====================
  'u4-fuentes': {
    id: 'u4-fuentes',
    titulo: '¿Le creo a esta fuente?',
    codigo: COD4.fuente,
    assessmentType: 'reading_skill',
    minutos: 6,
    pasos: [
      {
        id: 'u4-fuentes-recordemos',
        tipo: 'elegir',
        conAyuda: true,
        recordemos: true,
        codigo: COD4.argumento_debil,
        ejercicio: {
          enunciado: '¿Qué error tiene este argumento?',
          cita: { etiqueta: 'Argumento', texto: 'Esa influencer recomienda el suplemento y tiene un millón de seguidores, así que tiene que funcionar.' },
          unaColumna: true,
          opciones: ERRORES,
          ordenFijo: true,
          correcta: 2,
          pista: '¿La razón habla del suplemento o de cuánta gente sigue a quien lo recomienda?',
          explicacion: 'Tener muchos seguidores no prueba que el suplemento funcione: es el error de "todos lo hacen".'
        }
      },
      {
        id: 'u4-fuentes-p1',
        tipo: 'explica',
        ejercicio: {
          texto: 'Antes de creerle a una fuente, hazle cuatro preguntas. ¿Quién lo dice y sabe del tema? ¿Cuándo lo publicó? ¿De dónde saca sus datos? ¿Gana algo si le crees? Una fuente es confiable cuando responde bien a las cuatro.'
        }
      },
      {
        id: 'u4-fuentes-p2',
        tipo: 'explica',
        ejercicio: {
          texto: 'Una fuente es dudosa cuando le falta información para revisarla: no sabemos quién la escribió, cuándo, o de dónde salen sus datos. Es no confiable cuando hay razones claras para desconfiar: quien la publica gana algo con que le creas, exagera o contradice a fuentes serias. En los ejercicios, elige primero el nivel y después la razón.'
        }
      },
      {
        id: 'u4-fuentes-p3',
        tipo: 'semaforo',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Qué tan confiable es esta fuente y por qué?',
          fuente: {
            tipo: 'Publicación en redes sociales',
            quien: '@vidasana.tips',
            fecha: 'Hace 3 días',
            origen: 'No lo menciona',
            texto: 'Tomar agua fría después de almuerzo hace mal para la digestión. Compártelo con tu familia.'
          },
          nivel: 'dudosa',
          razones: [
            'No dice de dónde saca el dato.',
            'Es una publicación de hace pocos días.',
            'Habla de un tema de salud.'
          ],
          correcta: 0,
          pista: 'Revisa qué responde la fuente a la pregunta: ¿de dónde saca sus datos?',
          explicacion: 'Sin saber de dónde sale el dato, no se puede revisar: es dudosa. Para creerle, habría que buscarlo en una fuente de salud seria.'
        }
      },
      {
        id: 'u4-fuentes-p4',
        tipo: 'semaforo',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Qué tan confiable es esta fuente y por qué?',
          fuente: {
            tipo: 'Informe municipal',
            quien: 'Departamento de Medio Ambiente de la municipalidad',
            fecha: 'Mayo de 2026',
            origen: 'Mediciones en 12 puntos de la comuna durante 2025',
            texto: 'En las horas punta, el ruido en la avenida principal supera los 70 decibeles.'
          },
          nivel: 'confiable',
          razones: [
            'Dice quién midió, cuándo y dónde.',
            'Usa números y unidades de medida.',
            'Es un informe de varias páginas.'
          ],
          correcta: 0,
          pista: 'Hazle las cuatro preguntas: ¿quién?, ¿cuándo?, ¿de dónde saca los datos?, ¿gana algo?',
          explicacion: 'Se sabe quién hizo las mediciones, cuándo y dónde, y la municipalidad no gana nada con el resultado: es confiable. Usar números, por sí solo, no hace confiable a una fuente.'
        }
      },
      {
        id: 'u4-fuentes-p5',
        tipo: 'semaforo',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Qué tan confiable es esta fuente y por qué?',
          fuente: {
            tipo: 'Artículo en el sitio de una marca',
            quien: 'Sitio oficial de la bebida VitaPower',
            fecha: 'Junio de 2026',
            origen: 'Un estudio encargado por la misma marca',
            texto: 'Un estudio demuestra que la bebida VitaPower mejora la concentración de los estudiantes en un 40 %.'
          },
          nivel: 'no_confiable',
          razones: [
            'Quien lo publica gana dinero si le crees.',
            'Da un porcentaje muy exacto: un 40 %.',
            'Habla de la concentración de estudiantes.'
          ],
          correcta: 0,
          pista: 'Piensa en la última pregunta: ¿quien lo publica gana algo si le crees?',
          explicacion: 'La marca vende la bebida y pagó el estudio: tiene interés en que le creas. Por eso no es confiable, aunque dé un porcentaje.'
        }
      },
      {
        id: 'u4-fuentes-p6',
        tipo: 'vf',
        conAyuda: true,
        ejercicio: {
          enunciado: '¿Verdadero o falso?',
          afirmacion: 'Si una noticia se comparte miles de veces, es más confiable.',
          correcta: false,
          pista: '¿Compartir algo lo vuelve verdadero?',
          explicacion: 'Que algo se comparta mucho no lo hace verdadero. Hay que revisar quién lo dice, cuándo y de dónde saca sus datos.'
        }
      },
      {
        id: 'u4-fuentes-p7',
        tipo: 'semaforo',
        ejercicio: {
          enunciado: '¿Qué tan confiable es esta fuente y por qué?',
          fuente: {
            tipo: 'Noticia en un diario digital',
            quien: 'Catalina Herrera Soto, periodista de El Mirador Regional',
            fecha: '12 de agosto de 2026',
            origen: 'Registro de matrícula del Ministerio de Educación y entrevistas a tres directores',
            texto: 'La matrícula de los liceos técnicos de la región aumentó un 8 % respecto del año pasado.'
          },
          nivel: 'confiable',
          razones: [
            'Dice quién escribe, cuándo y de dónde saca los datos.',
            'La publica un diario digital conocido de la región.',
            'La noticia habla de liceos técnicos de la región.'
          ],
          correcta: 0,
          explicacion: 'Se sabe quién escribe, cuándo, y que los datos vienen del registro oficial de matrícula y de entrevistas: es confiable. Que sea un diario digital no basta por sí solo.'
        }
      },
      {
        id: 'u4-fuentes-resumen',
        tipo: 'resumen',
        ejercicio: {
          puntos: [
            'Pregúntate quién lo dice, cuándo, de dónde saca sus datos y si gana algo con que le creas.',
            'Dudosa: le falta información para revisarla. No confiable: hay razones claras para desconfiar.',
            'Que algo se comparta mucho o use números no lo hace confiable.'
          ]
        }
      }
    ]
  }
}
