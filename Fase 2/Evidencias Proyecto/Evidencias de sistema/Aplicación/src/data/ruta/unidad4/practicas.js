// src/data/ruta/unidad4/practicas.js
// U4-01: prácticas y opcional de la Unidad 4. Sin pistas, con retroalimentación inmediata
// (conAyuda falso: al responder se muestra la respuesta correcta y su explicación).
// En cada jugada se sortean los ejercicios desde bancos (ver src/utils/practicas.js):
//  - bloques: [{ cantidad, grupos }]: de cada bloque se eligen `cantidad` grupos al azar;
//    un grupo es una lista de pasos que van juntos (por ejemplo, las preguntas de una misma columna).
// Las alternativas se mezclan al abrir la actividad, salvo las listas con `ordenFijo`.
// Solo datos. Los ids NO se cambian una vez que haya progreso guardado en Supabase.
import { COD4, ERRORES } from './codigos.js'

const HECHO_OPINION = [
  { id: 'hecho', titulo: 'Hecho' },
  { id: 'opinion', titulo: 'Opinión' }
]

// ---------- Práctica 1 (nodo 3): Separa y ordena ----------

/** Las 3 preguntas de una columna breve: tesis, argumento y clasificar sus oraciones. */
function columna(id, etiqueta, texto, tesis, argumento, fichas) {
  const cita = { etiqueta, texto }
  return [
    {
      id: id + '-tesis',
      tipo: 'elegir',
      codigo: COD4.tesis,
      ejercicio: { enunciado: '¿Cuál es la tesis de esta columna?', cita, unaColumna: true, ...tesis }
    },
    {
      id: id + '-argumento',
      tipo: 'elegir',
      codigo: COD4.argumento,
      ejercicio: { enunciado: argumento.enunciado || '¿Qué argumento usa para sostener su tesis?', cita, unaColumna: true, ...argumento }
    },
    {
      id: id + '-clasificar',
      tipo: 'clasificar',
      codigo: COD4.hecho_opinion,
      ejercicio: {
        enunciado: 'Ubica estas oraciones de la columna.',
        ayuda: 'Toca una oración y después la caja donde va.',
        fichasLargas: true,
        cajas: HECHO_OPINION,
        fichas,
        explicacion: 'Los hechos se pueden comprobar. Las opiniones, incluida la tesis, muestran lo que piensa o propone quien escribe.'
      }
    }
  ]
}

const COLUMNAS = [
  columna('u4-p1-feria', 'Columna de un vecino',
    'La feria libre de la calle Los Aromos se instala los martes y los domingos. Tiene más de 80 puestos de frutas, verduras y abarrotes. Pienso que la municipalidad debería mantenerla en ese lugar, porque es la más cercana para los adultos mayores del barrio. Además, sus precios son los más convenientes de la comuna.',
    {
      opciones: ['La municipalidad debería mantener la feria en la calle Los Aromos.', 'La feria tiene más de 80 puestos de frutas, verduras y abarrotes.', 'La feria se instala los martes y los domingos en Los Aromos.'],
      correcta: 0,
      explicacion: 'Lo que defiende es mantener la feria en ese lugar ("debería mantenerla"). Los días y los puestos son datos.'
    },
    {
      opciones: ['Que es la feria más cercana para los adultos mayores del barrio.', 'Que se instala los martes y los domingos en la calle Los Aromos.', 'Que la feria se instala solo dos días a la semana.'],
      correcta: 0,
      explicacion: 'Después de "porque" viene la razón: es la más cercana para los adultos mayores.'
    },
    [
      { texto: 'La feria se instala los martes y los domingos.', caja: 'hecho' },
      { texto: 'Tiene más de 80 puestos.', caja: 'hecho' },
      { texto: 'Sus precios son los más convenientes de la comuna.', caja: 'opinion' },
      { texto: 'La municipalidad debería mantenerla en ese lugar.', caja: 'opinion' }
    ]),
  columna('u4-p1-uniforme', 'Columna de una apoderada',
    'Desde 2025, el liceo exige uniforme completo todos los días. Según la dirección, el 70 % de los apoderados votó a favor de esa regla. Creo que el uniforme debería ser optativo, ya que comprarlo es un gasto difícil para muchas familias. Además, es incómodo en los días de calor.',
    {
      opciones: ['El uniforme debería ser optativo.', 'El 70 % de los apoderados votó a favor del uniforme.', 'El liceo exige uniforme desde 2025.'],
      correcta: 0,
      explicacion: 'Lo que defiende es que el uniforme sea optativo ("Creo que... debería"). Los otros dos son datos.'
    },
    {
      opciones: ['Que comprarlo es un gasto difícil para muchas familias.', 'Que el 70 % de los apoderados votó a favor de la regla.', 'Que el liceo exige el uniforme completo desde 2025.'],
      correcta: 0,
      explicacion: 'Después de "ya que" viene la razón: el gasto para las familias. El 70 % a favor no apoya su tesis: apoya la postura contraria.'
    },
    [
      { texto: 'Desde 2025, el liceo exige uniforme completo.', caja: 'hecho' },
      { texto: 'El 70 % de los apoderados votó a favor de esa regla.', caja: 'hecho' },
      { texto: 'El uniforme debería ser optativo.', caja: 'opinion' },
      { texto: 'El uniforme es incómodo en los días de calor.', caja: 'opinion' }
    ]),
  columna('u4-p1-plaza', 'Carta de una dirigenta vecinal',
    'La plaza Los Copihues tiene dos juegos infantiles y ningún árbol. Según midió el comité de vecinos, en verano el suelo supera los 40 grados al mediodía. La municipalidad debería plantar árboles, porque una plaza sin sombra no sirve en verano. Sería, sin duda, el mejor cambio para el barrio.',
    {
      opciones: ['La municipalidad debería plantar árboles en la plaza.', 'La plaza tiene dos juegos infantiles y ningún árbol.', 'En verano el suelo supera los 40 grados al mediodía.'],
      correcta: 0,
      explicacion: 'Lo que pide la carta es plantar árboles. Los juegos y la temperatura son datos que usa.'
    },
    {
      enunciado: '¿Qué dato usa para apoyar su tesis?',
      opciones: ['Que en verano el suelo supera los 40 grados al mediodía.', 'Que la plaza tiene dos juegos infantiles.', 'Que sería el mejor cambio para el barrio.'],
      correcta: 0,
      explicacion: 'La medición de la temperatura muestra por qué hace falta sombra. "El mejor cambio para el barrio" es una opinión, no un dato.'
    },
    [
      { texto: 'La plaza tiene dos juegos infantiles.', caja: 'hecho' },
      { texto: 'En verano el suelo supera los 40 grados al mediodía.', caja: 'hecho' },
      { texto: 'Una plaza sin sombra no sirve en verano.', caja: 'opinion' },
      { texto: 'Sería el mejor cambio para el barrio.', caja: 'opinion' }
    ]),
  columna('u4-p1-horario', 'Columna de un estudiante',
    'En el liceo, las clases empiezan a las 8:00. Un informe del departamento de orientación indica que 1 de cada 4 estudiantes llega atrasado al primer bloque. Propongo que las clases comiencen a las 8:30, ya que así más estudiantes llegarían a tiempo. Para mí, empezar tan temprano es injusto para quienes viven lejos.',
    {
      opciones: ['Las clases deberían comenzar a las 8:30.', 'Las clases empiezan a las 8:00.', '1 de cada 4 estudiantes llega atrasado.'],
      correcta: 0,
      explicacion: 'Lo que propone es cambiar el horario a las 8:30 ("Propongo que..."). Los otros dos son datos.'
    },
    {
      opciones: ['Que así más estudiantes llegarían a tiempo.', 'Que las clases empiezan a las 8:00.', 'Que el informe es del departamento de orientación.'],
      correcta: 0,
      explicacion: 'Después de "ya que" viene la razón: más estudiantes llegarían a tiempo.'
    },
    [
      { texto: 'Las clases empiezan a las 8:00.', caja: 'hecho' },
      { texto: '1 de cada 4 estudiantes llega atrasado al primer bloque.', caja: 'hecho' },
      { texto: 'Las clases deberían comenzar a las 8:30.', caja: 'opinion' },
      { texto: 'Empezar tan temprano es injusto para quienes viven lejos.', caja: 'opinion' }
    ])
]

/** Una oración suelta: ¿hecho u opinión? */
function oracion(n, texto, esHecho, explicacion) {
  return [{
    id: 'u4-p1-o' + String(n).padStart(2, '0'),
    tipo: 'elegir',
    codigo: COD4.hecho_opinion,
    ejercicio: {
      enunciado: '¿Esta oración es un hecho o una opinión?',
      cita: { etiqueta: 'Oración', texto },
      opciones: ['Hecho', 'Opinión'],
      ordenFijo: true,
      correcta: esHecho ? 0 : 1,
      explicacion
    }
  }]
}

const ORACIONES = [
  oracion(1, 'El estadio municipal tiene capacidad para 8.000 personas.', true, 'La capacidad del estadio se puede comprobar.'),
  oracion(2, 'El estadio municipal es el lugar más entretenido de la comuna.', false, '"El más entretenido" es una valoración: otra persona podría preferir otro lugar.'),
  oracion(3, 'La micro 210 pasa cada 15 minutos por la avenida.', true, 'La frecuencia de la micro se puede comprobar con el horario o midiendo.'),
  oracion(4, 'Las micros deberían pasar más seguido en la noche.', false, '"Deberían" muestra una propuesta: es una opinión.'),
  oracion(5, 'El taller de robótica se realiza los jueves a las 16:00.', true, 'El día y la hora del taller se pueden comprobar.'),
  oracion(6, 'El taller de robótica es demasiado difícil para primero medio.', false, '"Demasiado difícil" es una valoración: a otros estudiantes les puede parecer fácil.'),
  oracion(7, 'En la última elección del centro de estudiantes votaron 412 personas.', true, 'La cantidad de votos se puede comprobar con el conteo.'),
  oracion(8, 'La lista ganadora tenía las mejores propuestas.', false, '"Las mejores" es una valoración de quien escribe.'),
  oracion(9, 'Al nivel del mar, el agua hierve a 100 grados.', true, 'Se puede comprobar midiendo la temperatura.'),
  oracion(10, 'Creo que el té es más sano que el café.', false, '"Creo" muestra que es lo que piensa quien habla.'),
  oracion(11, 'La biblioteca recibió 300 libros nuevos este año.', true, 'La cantidad de libros se puede comprobar en el registro de la biblioteca.'),
  oracion(12, 'Los libros nuevos de la biblioteca son aburridos.', false, '"Aburridos" es una valoración: a otra persona le pueden gustar.'),
  oracion(13, 'El sendero hasta la cumbre del cerro mide 3 kilómetros.', true, 'El largo del sendero se puede medir.'),
  oracion(14, 'Subir el cerro es la mejor forma de pasar un domingo.', false, '"La mejor forma" es una opinión de quien escribe.'),
  oracion(15, 'El 45 % del curso prefiere ir de paseo a la playa.', true, 'Aunque habla de gustos, el porcentaje se puede comprobar con la votación del curso.'),
  oracion(16, 'La playa es un destino mejor que la montaña.', false, '"Mejor" muestra una valoración: otra persona podría preferir la montaña.'),
  oracion(17, 'El liceo tiene un huerto con doce tipos de verduras.', true, 'Se puede comprobar visitando el huerto.'),
  oracion(18, 'Todos los liceos deberían tener un huerto.', false, '"Deberían" muestra una propuesta: es una opinión.'),
  oracion(19, 'El concierto de la banda del liceo duró dos horas.', true, 'La duración se puede comprobar con la hora de inicio y de término.'),
  oracion(20, 'El concierto fue lo mejor del aniversario.', false, '"Lo mejor" es una valoración de quien escribe.')
]

// ---------- Práctica 2 (nodo 7): Detecta la persuasión ----------

const RECURSOS = ['Un testimonio', 'Urgencia', 'Una cifra sin fuente', 'Que todos lo usan']

function aviso(n, texto, correcta, explicacion) {
  return [{
    id: 'u4-p2-a' + String(n).padStart(2, '0'),
    tipo: 'elegir',
    codigo: COD4.argumento_debil,
    ejercicio: {
      enunciado: '¿Qué recurso usa este aviso para convencer?',
      cita: { etiqueta: 'Aviso', texto },
      unaColumna: true,
      opciones: RECURSOS,
      ordenFijo: true,
      correcta,
      explicacion
    }
  }]
}

const AVISOS = [
  aviso(1, 'Últimas 20 unidades. Si no compras hoy, mañana ya no habrá zapatillas a este precio.', 1, 'Apura a quien lee con "últimas unidades" y "si no compras hoy": es urgencia.'),
  aviso(2, 'Nueve de cada diez dentistas recomiendan la pasta dental Brillo Max.', 2, 'Da una cifra, pero no dice quién hizo la encuesta ni a cuántos dentistas preguntó.'),
  aviso(3, '"Desde que uso esta crema, nunca más tuve problemas en la piel." Camila, 17 años.', 0, 'Una persona cuenta su experiencia: es un testimonio. Un solo caso no prueba que la crema funcione.'),
  aviso(4, 'Más de un millón de personas ya se cambiaron a la compañía Conecta. ¿Qué esperas tú?', 3, 'Intenta convencer con la cantidad de personas que ya se cambiaron: que todos lo usan.'),
  aviso(5, 'Oferta válida solo hasta el domingo a medianoche: matrícula con 50 % de descuento.', 1, 'El plazo corto busca que decidas rápido, sin pensarlo: es urgencia.'),
  aviso(6, 'El 95 % de nuestros alumnos aprueba la prueba de admisión. Inscríbete en el preuniversitario Avanza.', 2, 'La cifra la da el mismo preuniversitario y no dice cómo la calculó: es una cifra sin fuente.'),
  aviso(7, 'La capitana de la selección femenina toma esta bebida antes de cada partido. "Me da la energía que necesito", dice.', 0, 'Una deportista conocida cuenta su experiencia: es un testimonio.'),
  aviso(8, 'Todo tu curso ya tiene la aplicación Apuntes. No te quedes fuera.', 3, 'Busca convencer porque los demás ya la tienen: que todos lo usan.'),
  aviso(9, 'Con los cereales Nutrikids, los niños crecen un 30 % más sanos.', 2, 'No dice quién midió ese 30 % ni cómo se mide "más sanos": es una cifra sin fuente.'),
  aviso(10, 'Cupos limitados: solo quedan 5 lugares para el campamento de invierno.', 1, '"Solo quedan 5 lugares" presiona para inscribirse rápido: es urgencia.')
]

const ERRORES_Y_SOLIDO = [...ERRORES, 'Es un argumento sólido']

function argumento(n, texto, correcta, explicacion) {
  return [{
    id: 'u4-p2-e' + String(n).padStart(2, '0'),
    tipo: 'elegir',
    codigo: COD4.argumento_debil,
    ejercicio: {
      enunciado: '¿Qué falla en este argumento?',
      cita: { etiqueta: 'Argumento', texto },
      unaColumna: true,
      opciones: ERRORES_Y_SOLIDO,
      ordenFijo: true,
      correcta,
      explicacion
    }
  }]
}

const ARGUMENTOS = [
  argumento(1, 'Probé dos veces la comida del casino y estaba fría. La comida del casino siempre es mala.', 0, 'Con dos experiencias concluye "siempre": generaliza de más.'),
  argumento(2, 'No hay que votar por la propuesta de Martina para el aniversario: ella siempre llega tarde.', 1, 'Llegar tarde no dice nada sobre la propuesta: ataca a la persona.'),
  argumento(3, 'Esta serie tiene que ser buena: es la más vista del país.', 2, 'Que mucha gente la vea no prueba que sea buena: todos lo hacen.'),
  argumento(4, 'Cada vez que uso mi polerón azul, me va bien en las pruebas. Ese polerón me trae suerte.', 3, 'El polerón y las buenas notas coinciden, pero uno no causa lo otro.'),
  argumento(5, 'Hay que usar casco en bicicleta, porque en un accidente protege la cabeza de golpes graves.', 4, 'Da una razón comprobable que sostiene la propuesta: es un argumento sólido.'),
  argumento(6, 'Un vecino me contó que en ese barrio robaron una vez, así que es un barrio peligroso.', 0, 'Un solo caso contado por otra persona no basta para juzgar todo el barrio: generaliza de más.'),
  argumento(7, 'El profesor de Historia no sabe de deportes, así que su idea de organizar una corrida familiar es mala.', 1, 'Critica al profesor en vez de revisar su idea: ataca a la persona.'),
  argumento(8, 'Si todos mis amigos se saltan el desayuno, no debe ser tan importante.', 2, 'Que los amigos lo hagan no dice nada sobre si el desayuno importa: todos lo hacen.'),
  argumento(9, 'Desde que pusieron una máquina de café en la sala de profesores, las notas del liceo subieron. El café mejoró las notas.', 3, 'Las dos cosas ocurrieron en el mismo tiempo, pero eso no prueba que el café sea la causa.'),
  argumento(10, 'Conviene reciclar las botellas, porque el plástico tarda cientos de años en degradarse y así se reduce la basura.', 4, 'Da una razón comprobable y relacionada con la propuesta: es un argumento sólido.'),
  argumento(11, 'Leí una reseña negativa de ese restaurante, así que todos sus platos deben ser malos.', 0, 'Una sola reseña no permite juzgar todos los platos: generaliza de más.'),
  argumento(12, 'Medio curso ya se inscribió en el taller de baile, así que es el mejor taller del liceo.', 2, 'Que muchos se inscriban no prueba que sea el mejor: todos lo hacen.')
]

// ---------- Opcional (nodo 6): Titulares que engañan ----------

const OPCIONES_TITULAR = [
  'Sí, resume bien la noticia.',
  'No, exagera lo que dice la noticia.',
  'No, dice algo que la noticia no dice.'
]

function titular(n, titulo, cuerpo, correcta, explicacion) {
  return [{
    id: 'u4-t' + String(n).padStart(2, '0'),
    tipo: 'elegir',
    codigo: COD4.titulares,
    ejercicio: {
      enunciado: '¿El titular refleja bien la noticia?',
      cita: { etiqueta: 'Noticia', titulo, texto: cuerpo },
      unaColumna: true,
      opciones: OPCIONES_TITULAR,
      ordenFijo: true,
      correcta,
      explicacion
    }
  }]
}

const TITULARES = [
  titular(1, 'Suspenden las clases en tres comunas por las lluvias',
    'Debido al sistema frontal, las municipalidades de tres comunas de la región suspendieron las clases este jueves. El resto de los establecimientos funciona con normalidad.',
    0, 'El titular dice lo mismo que la noticia: se suspendieron las clases en tres comunas por la lluvia.'),
  titular(2, 'Caos total: el metro colapsa y miles quedan atrapados',
    'Una falla eléctrica detuvo durante 15 minutos la línea 2 del metro en la mañana. El servicio se normalizó a las 8:20 y no hubo personas lesionadas.',
    1, 'Fue una detención de 15 minutos, sin lesionados. "Caos total" y "miles atrapados" exageran lo ocurrido.'),
  titular(3, 'Estudio confirma que los videojuegos mejoran las notas',
    'Una encuesta a 300 estudiantes encontró que quienes juegan videojuegos de estrategia dedican más tiempo a resolver problemas. Los autores aclaran que el estudio no midió las notas.',
    2, 'La noticia dice que el estudio no midió las notas. El titular afirma algo que el estudio no dice.'),
  titular(4, 'Liceo de la comuna gana el campeonato regional de debate',
    'El equipo del liceo politécnico de la comuna obtuvo el primer lugar en el campeonato regional de debate escolar, tras vencer en la final a un colegio de la capital regional.',
    0, 'El titular resume bien la noticia: el liceo ganó el campeonato regional.'),
  titular(5, 'El precio del pan se dispara en la comuna',
    'Según un sondeo de la junta de vecinos, el kilo de pan subió 80 pesos durante el último mes en las panaderías de la comuna.',
    1, 'El pan sí subió, pero 80 pesos en un mes. "Se dispara" exagera el alza.'),
  titular(6, 'Cierran para siempre la piscina municipal',
    'La piscina municipal estará cerrada durante marzo por trabajos de mantención. Volverá a abrir en abril con el mismo horario.',
    2, 'La noticia dice que el cierre es solo durante marzo. El titular dice "para siempre", algo que la noticia no dice.'),
  titular(7, 'Vecinos inauguran un huerto comunitario en la plaza Los Robles',
    'Un grupo de vecinos inauguró el sábado un huerto comunitario en la plaza Los Robles. Lo que se coseche se usará en el comedor de la junta de vecinos.',
    0, 'El titular cuenta lo mismo que la noticia: se inauguró un huerto en esa plaza.'),
  titular(8, 'Los jóvenes abandonaron la lectura',
    'Una encuesta regional indica que el 35 % de los jóvenes de entre 15 y 19 años no leyó ningún libro durante el último año.',
    1, 'Un 35 % no leyó libros, lo que significa que la mayoría sí leyó. El titular exagera el dato.'),
  titular(9, 'Investigadores chilenos descubren la cura del resfrío',
    'Un equipo de investigadores comenzó a estudiar una molécula que podría ayudar a reducir los síntomas del resfrío. Los primeros resultados se conocerán en dos años.',
    2, 'La investigación recién comienza y no habla de una cura. El titular afirma algo que la noticia no dice.'),
  titular(10, 'Récord: la feria del libro recibe visitantes de todo el mundo',
    'La feria del libro de la comuna recibió 4.500 visitantes durante el fin de semana, la mayoría de la región. También asistieron algunos turistas de Argentina.',
    1, 'Llegaron algunos turistas de Argentina, no "de todo el mundo". El titular exagera.')
]

// ---------- Prácticas ----------

export default {
  'u4-practica1': {
    id: 'u4-practica1',
    titulo: 'Separa y ordena',
    codigo: COD4.hecho_opinion,
    assessmentType: 'reading_skill',
    minutos: 7,
    intro: {
      id: 'u4-practica1-intro',
      texto: 'En esta práctica no hay pistas: al responder verás la respuesta correcta y su explicación. Primero vas a leer una columna breve y a separar su tesis, sus argumentos, sus hechos y sus opiniones. Después, oraciones sueltas.'
    },
    bloques: [
      { cantidad: 1, grupos: COLUMNAS },
      { cantidad: 6, grupos: ORACIONES }
    ],
    resumen: {
      id: 'u4-practica1-resumen',
      puntos: [
        'La tesis es lo que defiende quien escribe, y también es una opinión.',
        'Los argumentos pueden apoyarse en hechos que se pueden comprobar.',
        'Un dato sobre gustos o votaciones sigue siendo un hecho si se puede comprobar.'
      ]
    }
  },

  'u4-titulares': {
    id: 'u4-titulares',
    titulo: 'Titulares que engañan',
    codigo: COD4.titulares,
    assessmentType: 'reading_skill',
    minutos: 4,
    intro: {
      id: 'u4-titulares-intro',
      texto: 'El titular es lo primero que leemos, y a veces exagera o afirma algo que la noticia no dice. Lee cada titular junto con su noticia y decide si la refleja bien.'
    },
    bloques: [
      { cantidad: 4, grupos: TITULARES }
    ],
    resumen: {
      id: 'u4-titulares-resumen',
      puntos: [
        'Antes de compartir una noticia, lee más que el titular.',
        'Palabras como "caos", "récord" o "para siempre" pueden exagerar lo que pasó.',
        'Compara el titular con los datos de la noticia: cifras, fechas y lo que dicen los involucrados.'
      ]
    }
  },

  'u4-practica2': {
    id: 'u4-practica2',
    titulo: 'Detecta la persuasión',
    codigo: COD4.argumento_debil,
    assessmentType: 'reading_skill',
    minutos: 7,
    intro: {
      id: 'u4-practica2-intro',
      texto: 'Los avisos usan recursos para convencer sin dar buenas razones. Un testimonio: alguien cuenta su experiencia. Urgencia: te apuran para que decidas sin pensar. Una cifra sin fuente: un número que no dice quién lo midió. Que todos lo usan: te convencen porque otros ya lo hacen. Después de los avisos vienen argumentos: decide qué error tienen o si son sólidos.'
    },
    bloques: [
      { cantidad: 4, grupos: AVISOS },
      { cantidad: 5, grupos: ARGUMENTOS }
    ],
    resumen: {
      id: 'u4-practica2-resumen',
      puntos: [
        'Testimonios, urgencia, cifras sin fuente y "todos lo usan" convencen sin dar buenas razones.',
        'Un argumento sólido da una razón que se puede revisar y que sostiene la propuesta.',
        'Cuando algo intenta convencerte, pregúntate qué razón te está dando de verdad.'
      ]
    }
  }
}
