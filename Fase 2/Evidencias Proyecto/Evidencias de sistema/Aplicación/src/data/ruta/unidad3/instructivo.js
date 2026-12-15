// src/data/ruta/unidad3/instructivo.js
// U3-01 · Nodo 3 · Paso a paso (instructivo). 3 variantes, banco de 11 (7 por jugada).
// Habilidades obligatorias (2 preguntas cada una): propósito, detalle, secuencia, inferencia, tipo de texto.
import { COD, tocar } from './codigos.js'

const TIPOS_TEXTO = ['Un instructivo', 'Una noticia', 'Un cuento', 'Una carta de opinión']

// ---------- Variante a: beca de alimentación ----------
const a = {
  id: 'u3-instructivo-a',
  titulo: 'Cómo postular a la Beca de Alimentación del liceo',
  listas: [1, 2],
  parrafos: [
    [
      'La Beca de Alimentación entrega desayuno y almuerzo gratis durante el año escolar a estudiantes que lo necesitan.',
      'Este año, las postulaciones se reciben entre el 1 y el 15 de marzo, y los resultados se publican el 30 de marzo en el diario mural y en la página del liceo.'
    ],
    [
      'Antes de empezar, reúne lo siguiente:',
      'El Registro Social de Hogares de tu familia, que se descarga en línea.',
      'Un certificado de alumno regular, que se pide en secretaría.',
      'Un correo electrónico que revises con frecuencia.'
    ],
    [
      'Paso 1: Pide en inspectoría el formulario de postulación o descárgalo desde la página del liceo.',
      'Paso 2: Completa el formulario con letra clara y pide a tu apoderado que lo firme.',
      'Paso 3: Adjunta los documentos de la lista anterior.',
      'Paso 4: Entrega todo en la oficina de la asistente social, de lunes a jueves entre las 8:30 y las 13:00 horas.',
      'Paso 5: Guarda el comprobante con el número de postulación que te entregarán.'
    ],
    [
      'Importante: las postulaciones incompletas o sin la firma del apoderado no serán revisadas.',
      'Si tienes dudas, escribe a la asistente social antes del 10 de marzo, para alcanzar a corregir cualquier error.',
      'Si no quedas seleccionado, puedes apelar dentro de los cinco días hábiles siguientes a la publicación de los resultados.'
    ]
  ]
}
a.banco = [
  {
    id: 'u3-instructivo-a-q01', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Para qué sirve este texto?',
    opciones: [
      'Para explicar qué hay que hacer para postular a la beca.',
      'Para convencer a los estudiantes de que es la mejor beca.',
      'Para contar cómo se creó la beca en el liceo.',
      'Para informar quiénes quedaron seleccionados este año.'
    ],
    correcta: 0, evidencia: [[2, 0], [2, 4]],
    explicacion: 'El texto da los pasos y requisitos para postular. No intenta convencer, no cuenta una historia y no publica resultados.'
  },
  {
    id: 'u3-instructivo-a-q02', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿A quién está dirigido principalmente este texto?',
    opciones: ['A los estudiantes que quieren postular', 'A la asistente social del liceo', 'A los profesores jefes', 'A la secretaría del liceo'],
    correcta: 0, evidencia: [[1, 0], [2, 0]],
    explicacion: 'El texto le habla directamente al estudiante con indicaciones como "reúne", "pide" o "completa". La asistente social y la secretaría aparecen solo como lugares donde se hace un trámite.'
  },
  {
    id: 'u3-instructivo-a-q03', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Dónde se entrega la postulación?',
    opciones: ['En la oficina de la asistente social', 'En inspectoría', 'En secretaría', 'En el diario mural'],
    correcta: 0, evidencia: [[2, 3]],
    explicacion: 'El paso 4 dice que todo se entrega en la oficina de la asistente social. En inspectoría se pide el formulario y en secretaría, el certificado.'
  },
  {
    id: 'u3-instructivo-a-q04', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'Se puede entregar la postulación un viernes en la mañana.',
    correcta: false, evidencia: [[2, 3]],
    explicacion: 'Es falso. El paso 4 dice que se entrega de lunes a jueves, entre las 8:30 y las 13:00 horas.'
  },
  {
    id: 'u3-instructivo-a-q05', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'ordenar',
    enunciado: 'Ordena los pasos para postular a la beca.',
    elementos: [
      'Pedir o descargar el formulario.',
      'Completar el formulario y conseguir la firma del apoderado.',
      'Adjuntar los documentos.',
      'Entregar todo a la asistente social.',
      'Guardar el comprobante.'
    ],
    evidencia: [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4]],
    explicacion: 'Es el orden de los pasos 1 a 5 del instructivo. Por ejemplo, no se puede guardar el comprobante antes de entregar la postulación.'
  },
  {
    id: 'u3-instructivo-a-q06', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'elegir',
    enunciado: '¿Qué debes hacer justo después de completar el formulario y conseguir la firma?',
    opciones: ['Adjuntar los documentos', 'Pedir el formulario en inspectoría', 'Guardar el comprobante', 'Escribir a la asistente social'],
    correcta: 0, evidencia: [[2, 2]],
    explicacion: 'Después del paso 2 viene el paso 3: adjuntar los documentos de la lista.'
  },
  {
    id: 'u3-instructivo-a-q07', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'evidencia',
    enunciado: 'Sofía entregó su postulación sin la firma de su apoderado. ¿Qué pasará probablemente?',
    opciones: [
      'Su postulación no será revisada.',
      'Quedará seleccionada igual, si cumple los requisitos.',
      'Le pedirán la firma cuando salgan los resultados.',
      'Podrá apelar antes de que revisen su postulación.'
    ],
    correcta: 0, evidencia: [[3, 0]],
    explicacion: 'El texto no habla de Sofía, pero sí dice que las postulaciones sin la firma del apoderado no serán revisadas. Aplicando esa regla a su caso, se deduce la respuesta.'
  },
  {
    id: 'u3-instructivo-a-q08', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Por qué conviene escribir las dudas antes del 10 de marzo?',
    opciones: [
      'Porque así queda tiempo para corregir errores antes de que cierre la postulación.',
      'Porque después de esa fecha la asistente social sale de vacaciones.',
      'Porque los resultados de la beca se publican el 10 de marzo.',
      'Porque después de esa fecha ya no se puede descargar el formulario.'
    ],
    correcta: 0, evidencia: [[3, 1], [0, 1]],
    explicacion: 'Las postulaciones cierran el 15 de marzo. Preguntar antes del 10 deja unos días para arreglar un error a tiempo, como dice el mismo texto.'
  },
  {
    id: 'u3-instructivo-a-q09', habilidad: 'tipo_texto', codigo: COD.tipo_texto, tipo: 'elegir',
    enunciado: '¿Qué tipo de texto es este?',
    opciones: TIPOS_TEXTO,
    correcta: 0, evidencia: [[2, 0]],
    explicacion: 'Es un instructivo: explica cómo hacer algo, con requisitos y pasos ordenados.'
  },
  {
    id: 'u3-instructivo-a-q10', habilidad: 'tipo_texto', codigo: COD.tipo_texto, tipo: 'elegir',
    enunciado: '¿Qué característica muestra que este texto es un instructivo?',
    opciones: [
      'Tiene pasos ordenados y verbos que dan indicaciones, como "pide" o "completa".',
      'Cuenta una historia con personajes, un problema y un final.',
      'Da la opinión de quien escribe sobre las becas.',
      'Informa sobre un hecho que ocurrió hace poco.'
    ],
    correcta: 0, evidencia: [[2, 0], [2, 1]],
    explicacion: 'Los instructivos ordenan los pasos y usan verbos que indican qué hacer. Las otras alternativas describen un cuento, una columna de opinión y una noticia.'
  },
  {
    id: 'u3-instructivo-a-q11', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Cuándo se publican los resultados?',
    opciones: ['El 30 de marzo', 'El 15 de marzo', 'El 10 de marzo', 'El 1 de marzo'],
    correcta: 0, evidencia: [[0, 1]],
    explicacion: 'El párrafo 1 dice que los resultados se publican el 30 de marzo. Las otras fechas corresponden al inicio y cierre de la postulación y al plazo para dudas.'
  }
]

// ---------- Variante b: talleres extraprogramáticos ----------
const b = {
  id: 'u3-instructivo-b',
  titulo: 'Inscríbete en los talleres del segundo semestre',
  listas: [1],
  parrafos: [
    [
      'Este semestre el liceo ofrece seis talleres gratuitos: fútbol, teatro, robótica, huerto, música y fotografía.',
      'Cada estudiante puede inscribirse en un máximo de dos talleres, siempre que sus horarios no choquen.',
      'Las inscripciones se abren el lunes 3 de agosto a las 8:00 horas y se cierran cuando se completan los cupos.'
    ],
    [
      'Paso 1: Revisa en el diario mural los horarios y los cupos de cada taller.',
      'Paso 2: Entra a la plataforma del liceo con tu RUT y tu clave.',
      'Paso 3: Ve a la sección "Talleres" y elige hasta dos opciones.',
      'Paso 4: Presiona "Inscribir" y espera el mensaje de confirmación en la pantalla.',
      'Paso 5: Descarga la autorización, pide a tu apoderado que la firme y entrégala a tu profesor jefe dentro de esa misma semana.'
    ],
    [
      'Ten en cuenta que robótica y teatro tienen solo 15 cupos, mientras que fútbol tiene 30.',
      'Si un taller ya está lleno, la plataforma te ofrecerá quedar en lista de espera.',
      'Si no entregas la autorización a tiempo, tu cupo se liberará para otro estudiante.',
      'Recuerda que la asistencia es obligatoria: con tres faltas sin justificar, pierdes el cupo.',
      'Si quieres cambiarte de taller, puedes hacerlo solo durante las dos primeras semanas y siempre que haya cupo, avisando antes a tu profesor jefe.'
    ]
  ]
}
b.banco = [
  {
    id: 'u3-instructivo-b-q01', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Cuál es el propósito principal de este texto?',
    opciones: [
      'Explicar cómo inscribirse en los talleres y qué condiciones hay que cumplir.',
      'Contar cómo le fue al liceo en el último campeonato de fútbol escolar.',
      'Convencer a los apoderados de que paguen la inscripción de los talleres.',
      'Presentar a los profesores que dirigen cada uno de los seis talleres.'
    ],
    correcta: 0, evidencia: [[1, 0], [2, 0]],
    explicacion: 'El texto da los pasos para inscribirse y las reglas que hay que respetar. No cuenta resultados, no pide dinero (los talleres son gratuitos) ni presenta a los profesores.'
  },
  {
    id: 'u3-instructivo-b-q02', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Para qué el texto incluye el párrafo que empieza con "Ten en cuenta"?',
    opciones: [
      'Para advertir situaciones en que puedes no conseguir o perder un cupo.',
      'Para explicar cómo se entra a la plataforma del liceo con tu clave.',
      'Para describir qué actividades se hacen en cada uno de los talleres.',
      'Para anunciar los talleres nuevos que se abrirán el próximo semestre.'
    ],
    correcta: 0, evidencia: [[2, 1], [2, 2], [2, 3]],
    explicacion: 'Ese párrafo reúne advertencias: cupos limitados, lista de espera, plazo de la autorización y asistencia obligatoria.'
  },
  {
    id: 'u3-instructivo-b-q03', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿En cuántos talleres puede inscribirse como máximo cada estudiante?',
    opciones: ['Dos', 'Uno', 'Tres', 'Seis'],
    correcta: 0, evidencia: [[0, 1], [1, 2]],
    explicacion: 'El párrafo 1 y el paso 3 dicen que se puede elegir hasta dos talleres. Seis es la cantidad de talleres que ofrece el liceo.'
  },
  {
    id: 'u3-instructivo-b-q04', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'El taller de fútbol tiene menos cupos que el de robótica.',
    correcta: false, evidencia: [[2, 0]],
    explicacion: 'Es falso. Fútbol tiene 30 cupos y robótica, solo 15.'
  },
  {
    id: 'u3-instructivo-b-q05', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'ordenar',
    enunciado: 'Ordena los pasos de la inscripción.',
    elementos: [
      'Revisar horarios y cupos en el diario mural.',
      'Entrar a la plataforma con RUT y clave.',
      'Elegir los talleres en la sección "Talleres".',
      'Presionar "Inscribir" y esperar la confirmación.'
    ],
    evidencia: [[1, 0], [1, 1], [1, 2], [1, 3]],
    explicacion: 'Es el orden de los pasos 1 a 4. Por ejemplo, no se puede elegir un taller sin haber entrado antes a la plataforma.'
  },
  {
    id: 'u3-instructivo-b-q06', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'elegir',
    enunciado: '¿Cuál es el último paso de la inscripción?',
    opciones: [
      'Entregar la autorización firmada al profesor jefe',
      'Presionar "Inscribir" en la plataforma',
      'Revisar los cupos en el diario mural',
      'Esperar el mensaje de confirmación'
    ],
    correcta: 0, evidencia: [[1, 4]],
    explicacion: 'El paso 5, el último, es descargar la autorización, conseguir la firma del apoderado y entregarla al profesor jefe.'
  },
  {
    id: 'u3-instructivo-b-q07', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'evidencia',
    enunciado: 'Matías quiere inscribirse en teatro, pero entra a la plataforma recién el miércoles. ¿Qué podría pasarle?',
    opciones: [
      'Que el taller ya esté lleno y quede en lista de espera.',
      'Que la plataforma no lo deje entrar con su RUT.',
      'Que lo inscriban en fútbol de forma automática.',
      'Que deba pagar por haberse inscrito tarde.'
    ],
    correcta: 0, evidencia: [[2, 1], [0, 2]],
    explicacion: 'Las inscripciones se cierran al completarse los cupos, y teatro tiene pocos. Si ya se llenó, la plataforma le ofrecerá la lista de espera.'
  },
  {
    id: 'u3-instructivo-b-q08', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: 'Valentina quiere robótica y música, pero los dos talleres son el martes a las 16:00. ¿Qué pasará?',
    opciones: [
      'No podrá tomar ambos, porque sus horarios chocan.',
      'Podrá tomar ambos, porque son solo dos talleres.',
      'Tendrá que pagar uno de los dos talleres.',
      'Quedará en lista de espera en los dos talleres.'
    ],
    correcta: 0, evidencia: [[0, 1]],
    explicacion: 'Se pueden tomar hasta dos talleres "siempre que sus horarios no choquen". Como los dos son a la misma hora, no puede tomar ambos.'
  },
  {
    id: 'u3-instructivo-b-q09', habilidad: 'tipo_texto', codigo: COD.tipo_texto, tipo: 'elegir',
    enunciado: '¿Qué tipo de texto es este?',
    opciones: TIPOS_TEXTO,
    correcta: 0, evidencia: [[1, 0]],
    explicacion: 'Es un instructivo: indica qué hacer para lograr algo (inscribirse), con pasos en orden.'
  },
  {
    id: 'u3-instructivo-b-q10', habilidad: 'tipo_texto', codigo: COD.tipo_texto, tipo: 'elegir',
    enunciado: '¿Por qué los pasos del texto van numerados?',
    opciones: [
      'Porque hay que seguirlos en ese orden para inscribirse.',
      'Porque cada número corresponde a un taller distinto.',
      'Porque indican los días de la semana en que hay talleres.',
      'Porque muestran cuántos cupos tiene cada taller.'
    ],
    correcta: 0, evidencia: [[1, 0], [1, 4]],
    explicacion: 'En un instructivo los números marcan el orden en que se hacen las acciones.'
  },
  {
    id: 'u3-instructivo-b-q11', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Qué pasa si no entregas la autorización a tiempo?',
    opciones: ['Tu cupo se libera para otro estudiante', 'Quedas en lista de espera', 'Pierdes la clave de la plataforma', 'Te cambian a otro taller'],
    correcta: 0, evidencia: [[2, 2]],
    explicacion: 'El párrafo final dice que, si no entregas la autorización a tiempo, tu cupo se liberará para otro estudiante.'
  }
]

// ---------- Variante c: mochila de emergencia ----------
const c = {
  id: 'u3-instructivo-c',
  titulo: 'Cómo preparar una mochila de emergencia',
  listas: [1],
  parrafos: [
    [
      'En un país con terremotos, incendios forestales e inundaciones, tener una mochila de emergencia lista puede hacer una gran diferencia.',
      'La idea es que contenga lo necesario para que tu familia pueda arreglárselas durante las primeras 72 horas después de una emergencia.'
    ],
    [
      'Paso 1: Elige una mochila resistente, cómoda y fácil de tomar.',
      'Paso 2: Guarda agua embotellada y alimentos que no necesiten refrigeración ni cocción, como galletas, barras de cereal y conservas con abre fácil.',
      'Paso 3: Agrega una linterna, una radio a pilas, pilas de repuesto y un silbato.',
      'Paso 4: Suma un botiquín básico, los medicamentos que usa tu familia y fotocopias de los documentos importantes dentro de una bolsa plástica.',
      'Paso 5: Incluye ropa de abrigo, una manta y artículos de aseo personal.',
      'Paso 6: Escribe en una tarjeta los teléfonos de tus familiares y el punto de encuentro acordado.'
    ],
    [
      'Cuando la mochila esté lista, déjala en un lugar cerca de la salida, donde todos en la casa sepan encontrarla.',
      'Revísala cada seis meses: los alimentos, el agua y los medicamentos vencen, y las pilas pierden carga con el tiempo.',
      'Una buena idea es hacer la revisión en marzo y septiembre, para que coincida con el inicio de clases y con Fiestas Patrias.',
      'No olvides que la mochila es solo una parte de la preparación: también es importante conocer las vías de evacuación de tu barrio.'
    ]
  ]
}
c.banco = [
  {
    id: 'u3-instructivo-c-q01', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Cuál es el propósito del texto?',
    opciones: [
      'Enseñar a armar y mantener una mochila para emergencias.',
      'Informar sobre el último terremoto ocurrido en Chile.',
      'Vender mochilas resistentes para casos de emergencia.',
      'Explicar por qué ocurren los terremotos en el país.'
    ],
    correcta: 0, evidencia: [[1, 0], [2, 1]],
    explicacion: 'El texto indica qué guardar, dónde dejar la mochila y cada cuánto revisarla. No informa sobre un terremoto, no vende nada ni explica sus causas.'
  },
  {
    id: 'u3-instructivo-c-q02', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Para qué sirve el primer párrafo del texto?',
    opciones: [
      'Para explicar por qué es importante tener la mochila y para qué sirve.',
      'Para dar el primer paso de la preparación de la mochila.',
      'Para describir cómo se apaga un incendio forestal.',
      'Para dar los teléfonos de emergencia del país.'
    ],
    correcta: 0, evidencia: [[0, 0], [0, 1]],
    explicacion: 'El primer párrafo presenta el tema: por qué conviene tener la mochila y que debe cubrir las primeras 72 horas. Los pasos empiezan en la lista que sigue.'
  },
  {
    id: 'u3-instructivo-c-q03', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Cada cuánto tiempo hay que revisar la mochila?',
    opciones: ['Cada seis meses', 'Cada año', 'Cada 72 horas', 'Cada mes'],
    correcta: 0, evidencia: [[2, 1]],
    explicacion: 'El último párrafo dice que se revisa cada seis meses. Las 72 horas son el tiempo que debe cubrir la mochila, no la frecuencia de revisión.'
  },
  {
    id: 'u3-instructivo-c-q04', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'El texto recomienda guardar alimentos que necesiten refrigeración.',
    correcta: false, evidencia: [[1, 1]],
    explicacion: 'Es falso. El paso 2 pide alimentos que NO necesiten refrigeración ni cocción.'
  },
  {
    id: 'u3-instructivo-c-q05', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Dónde conviene dejar la mochila cuando está lista?',
    opciones: ['Cerca de la salida, donde todos sepan encontrarla', 'Dentro del clóset de un dormitorio', 'En el auto de la familia', 'En la casa de un vecino'],
    correcta: 0, evidencia: [[2, 0]],
    explicacion: 'El texto dice que se deje cerca de la salida y en un lugar que todos en la casa conozcan.'
  },
  {
    id: 'u3-instructivo-c-q06', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'ordenar',
    enunciado: 'Ordena estos pasos según el instructivo.',
    elementos: [
      'Elegir una mochila resistente.',
      'Guardar agua y alimentos.',
      'Agregar linterna, radio y silbato.',
      'Sumar el botiquín y los documentos.'
    ],
    evidencia: [[1, 0], [1, 1], [1, 2], [1, 3]],
    explicacion: 'Corresponde a los pasos 1 a 4. Primero se elige la mochila; después se van agregando las cosas.'
  },
  {
    id: 'u3-instructivo-c-q07', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'elegir',
    enunciado: '¿Qué hay que hacer después de armar la mochila completa?',
    opciones: [
      'Dejarla cerca de la salida y revisarla cada seis meses.',
      'Comprar una mochila resistente y cómoda.',
      'Guardar las galletas y las conservas.',
      'Escribir la tarjeta con los teléfonos.'
    ],
    correcta: 0, evidencia: [[2, 0], [2, 1]],
    explicacion: 'El último párrafo empieza con "Cuando la mochila esté lista": indica lo que viene después de los seis pasos.'
  },
  {
    id: 'u3-instructivo-c-q08', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'evidencia',
    enunciado: '¿Por qué el texto recomienda alimentos que no necesiten cocción?',
    opciones: [
      'Porque en una emergencia puede no haber gas ni electricidad para cocinar.',
      'Porque los alimentos sin cocción son siempre más baratos.',
      'Porque los alimentos sin cocción son los más nutritivos.',
      'Porque la mochila no tiene espacio para una olla.'
    ],
    correcta: 0, evidencia: [[1, 1], [0, 1]],
    explicacion: 'El texto no lo explica, pero la mochila es para las horas después de una emergencia, cuando es probable que no se pueda cocinar.'
  },
  {
    id: 'u3-instructivo-c-q09', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Para qué sirve guardar las fotocopias de los documentos en una bolsa plástica?',
    opciones: ['Para protegerlas del agua y la humedad', 'Para que no se vean desde afuera', 'Para que pesen menos', 'Para entregarlas en el punto de encuentro'],
    correcta: 0, evidencia: [[1, 3]],
    explicacion: 'En una inundación o con lluvia el papel se moja. La bolsa plástica lo protege, aunque el texto no lo diga directamente.'
  },
  {
    id: 'u3-instructivo-c-q10', habilidad: 'tipo_texto', codigo: COD.tipo_texto, tipo: 'elegir',
    enunciado: '¿Qué tipo de texto es este?',
    opciones: TIPOS_TEXTO,
    correcta: 0, evidencia: [[1, 0]],
    explicacion: 'Es un instructivo: enseña a hacer algo mediante pasos numerados.'
  },
  {
    id: 'u3-instructivo-c-q11', habilidad: 'tipo_texto', codigo: COD.tipo_texto, tipo: 'tocar',
    enunciado: 'Toca el verbo que le da una instrucción al lector.',
    ...tocar(c.parrafos[1][0], ['Elige']),
    evidencia: [[1, 0]],
    explicacion: '"Elige" es un verbo que da una orden o indicación. Los instructivos usan muchos verbos así: guarda, agrega, suma, incluye, escribe.'
  }
]

export default {
  id: 'u3-instructivo',
  tipo: 'lectura',
  titulo: 'Paso a paso',
  tipoTexto: 'Instructivo',
  preguntasPorJugada: 7,
  habilidadesObligatorias: ['proposito', 'detalle_especifico', 'secuencia', 'inferencia', 'tipo_texto'],
  variantes: [a, b, c]
}
