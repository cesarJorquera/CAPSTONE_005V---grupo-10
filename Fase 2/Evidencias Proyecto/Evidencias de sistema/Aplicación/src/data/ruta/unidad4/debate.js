// src/data/ruta/unidad4/debate.js
// U4-01 · Nodo 8 · El debate (desafío final). Formato prueba de la Unidad 3 (LecturaUnidad3):
// sin pistas, respuestas que se pueden cambiar hasta terminar, revisión al final y aprobación con 75%.
// 3 variantes (pares de columnas opuestas sobre un mismo tema); banco de 14 preguntas, 10 por jugada.
// Cada variante trae `documentos` (las dos columnas) y la evidencia se escribe como
// [documento, párrafo, oración]: documento 0 = columna A (a favor), 1 = columna B (en contra).
// Habilidades obligatorias (2 o más preguntas cada una): tesis, argumento, hecho u opinión,
// argumento débil, fuente (Semáforo) y comparar.
// Autores, medios y fuentes: inventados pero verosímiles, sin pistas en el nombre.
import { COD4 } from './codigos.js'
import { tocar } from '../unidad3/codigos.js'

const HECHO_OPINION = [{ id: 'hecho', titulo: 'Hecho' }, { id: 'opinion', titulo: 'Opinión' }]
const AYUDA_ORACIONES = 'Toca una oración y luego la caja donde va.'
const SITUACION = 'Dos columnas de opinión sobre el mismo tema, publicadas con dos días de diferencia. Puedes cambiar entre ellas cuando quieras.'

// ---------- Variante a: ¿celulares en la sala de clases? ----------
const a = {
  id: 'u4-debate-a',
  titulo: '¿Celulares en la sala de clases?',
  situacion: SITUACION,
  documentos: [
    {
      tipo: 'Columna A · A favor',
      titulo: 'El celular también es una herramienta para aprender',
      meta: 'Valentina Rojas Pérez, estudiante de 3.° medio · Revista Docencia Hoy · 2 de septiembre de 2026',
      parrafos: [
        [
          'Prohibir el celular en la sala de clases es mirar el problema al revés.',
          'El celular no distrae por sí solo: distrae cuando nadie enseña a usarlo bien.'
        ],
        [
          'Según una encuesta del Centro de Estudios de Educación Digital, realizada en marzo de 2025 a 1.200 estudiantes de 12 liceos, 7 de cada 10 usan el celular para estudiar fuera del horario de clases.',
          'En mi curso lo usamos para revisar el diccionario, sacar fotos de la pizarra y buscar datos para los trabajos.',
          'Además, todos los liceos modernos del mundo ya lo permiten.'
        ],
        [
          'Por eso propongo que el celular se permita en clases, con reglas claras que acuerde cada curso con su profesor.',
          'Creo que aprender a usarlo con responsabilidad es parte de nuestra educación.'
        ]
      ]
    },
    {
      tipo: 'Columna B · En contra',
      titulo: 'Los celulares deben quedarse en la mochila',
      meta: 'Rodrigo Muñoz Castillo, profesor de Matemática · Revista Docencia Hoy · 4 de septiembre de 2026',
      parrafos: [
        [
          'Cada vez que suena una notificación, la clase se detiene.',
          'En mis cursos lo he visto muchas veces: un estudiante mira la pantalla y pierde el hilo de la explicación.'
        ],
        [
          'Algunos dicen que el celular sirve para buscar información, pero para eso el liceo tiene computadores en la biblioteca.',
          'Un estudio publicado en 2023 por una universidad de Inglaterra, con más de 90 colegios, encontró que los estudiantes que no usan el celular en clases obtienen mejores resultados en las pruebas.',
          'Además, quienes defienden los celulares en clases son estudiantes que solo quieren jugar.'
        ],
        [
          'Por eso propongo que el celular se guarde en la mochila durante la clase y se use solo en los recreos.',
          'Las excepciones deberían ser pocas y decididas por el profesor.'
        ]
      ]
    }
  ]
}

a.banco = [
  {
    id: 'u4-debate-a-q01', habilidad: 'tesis', codigo: COD4.tesis, tipo: 'elegir',
    enunciado: '¿Qué defiende la columna A?',
    opciones: [
      'Que el celular se permita en clases, con reglas acordadas en cada curso.',
      'Que el celular se use en clases solo para revisar el diccionario.',
      'Que el celular se pueda usar en los recreos, pero no en clases.',
      'Que los profesores enseñen con el celular en vez de la pizarra.'
    ],
    correcta: 0, evidencia: [[0, 2, 0]],
    explicacion: 'La tesis está en el último párrafo: permitir el celular en clases con reglas claras. Revisar el diccionario es solo un ejemplo de uso.'
  },
  {
    id: 'u4-debate-a-q02', habilidad: 'tesis', codigo: COD4.tesis, tipo: 'elegir',
    enunciado: '¿Qué propone la columna B?',
    opciones: [
      'Que el celular se guarde en la mochila en clases y se use en los recreos.',
      'Que se prohíba llevar el celular al liceo durante toda la jornada.',
      'Que en clases se usen los computadores de la biblioteca en su lugar.',
      'Que los estudiantes silencien las notificaciones durante la clase.'
    ],
    correcta: 0, evidencia: [[1, 2, 0]],
    explicacion: 'La columna B no pide prohibir llevar el celular al liceo: propone guardarlo durante la clase y usarlo en los recreos.'
  },
  {
    id: 'u4-debate-a-q03', habilidad: 'comparar', codigo: COD4.comparar, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'Las dos columnas reconocen que el celular puede distraer en clases.',
    correcta: true, evidencia: [[0, 0, 1], [1, 0, 1]],
    explicacion: 'La columna A dice que distrae "cuando nadie enseña a usarlo bien", y la columna B, que el estudiante "pierde el hilo". Las dos aceptan que puede distraer; discrepan en qué hacer.'
  },
  {
    id: 'u4-debate-a-q04', habilidad: 'argumento', codigo: COD4.argumento, tipo: 'evidencia',
    enunciado: '¿Qué dato usa la columna A para mostrar que el celular sirve para estudiar?',
    opciones: [
      'Que 7 de cada 10 lo usan para estudiar fuera del horario de clases.',
      'Que el liceo ya tiene computadores disponibles en la biblioteca.',
      'Que cada notificación que suena detiene la clase por un momento.'
    ],
    correcta: 0, evidencia: [[0, 1, 0]],
    explicacion: 'La columna A cita la encuesta del Centro de Estudios de Educación Digital. Los computadores y las notificaciones son argumentos de la columna B.'
  },
  {
    id: 'u4-debate-a-q05', habilidad: 'argumento', codigo: COD4.argumento, tipo: 'elegir',
    enunciado: 'Algunos dicen que el celular sirve para buscar información. ¿Qué les responde la columna B?',
    opciones: [
      'Que para eso el liceo tiene computadores en la biblioteca.',
      'Que las notificaciones detienen la clase y distraen a todos.',
      'Que las excepciones deben ser pocas y decididas por el profesor.'
    ],
    correcta: 0, evidencia: [[1, 1, 0]],
    explicacion: 'La columna B responde a esa razón diciendo que la información se puede buscar en los computadores de la biblioteca.'
  },
  {
    id: 'u4-debate-a-q06', habilidad: 'hecho_opinion', codigo: COD4.hecho_opinion, tipo: 'clasificar',
    enunciado: 'Clasifica estas oraciones de las dos columnas.',
    ayuda: AYUDA_ORACIONES,
    cajas: HECHO_OPINION,
    fichas: [
      { texto: 'La encuesta se hizo a 1.200 estudiantes de 12 liceos.', caja: 'hecho' },
      { texto: 'El estudio incluyó más de 90 colegios.', caja: 'hecho' },
      { texto: 'Aprender a usar el celular con responsabilidad es parte de nuestra educación.', caja: 'opinion' },
      { texto: 'Las excepciones deberían ser pocas.', caja: 'opinion' }
    ],
    evidencia: [[0, 1, 0], [1, 1, 1], [0, 2, 1], [1, 2, 1]],
    explicacion: 'Cuántos estudiantes y colegios participaron se puede comprobar. Lo que es parte de la educación y cuántas excepciones debería haber son opiniones.'
  },
  {
    id: 'u4-debate-a-q07', habilidad: 'hecho_opinion', codigo: COD4.hecho_opinion, tipo: 'tocar',
    enunciado: 'Toca la palabra que muestra que esta oración es una opinión.',
    cita: { texto: a.documentos[0].parrafos[2][1], fuente: 'Columna A, párrafo 3' },
    ...tocar(a.documentos[0].parrafos[2][1], ['Creo']),
    evidencia: [[0, 2, 1]],
    explicacion: '"Creo" muestra que es lo que piensa quien escribe.'
  },
  {
    id: 'u4-debate-a-q08', habilidad: 'hecho_opinion', codigo: COD4.hecho_opinion, tipo: 'elegir',
    enunciado: '¿Cuál de estas oraciones de la columna B es una opinión?',
    opciones: [
      'Las excepciones deberían ser pocas y decididas por el profesor.',
      'El liceo tiene computadores para buscar información en la biblioteca.',
      'El estudio de la columna B se publicó el año 2023.'
    ],
    correcta: 0, evidencia: [[1, 2, 1]],
    explicacion: '"Deberían" muestra una propuesta. Los computadores y el año del estudio se pueden comprobar.'
  },
  {
    id: 'u4-debate-a-q09', habilidad: 'argumento_debil', codigo: COD4.argumento_debil, tipo: 'evidencia',
    enunciado: '¿Cuál de estas razones de la columna A es un argumento débil?',
    opciones: [
      'Que todos los liceos modernos del mundo ya permiten el celular.',
      'Que 7 de cada 10 estudiantes lo usan para estudiar fuera de clases.',
      'Que en su curso lo usan para revisar el diccionario y buscar datos.'
    ],
    correcta: 0, evidencia: [[0, 1, 2]],
    explicacion: '"Todos los liceos modernos del mundo" no se puede revisar, y que otros lo hagan no prueba que sea bueno: es el error de "todos lo hacen".'
  },
  {
    id: 'u4-debate-a-q10', habilidad: 'argumento_debil', codigo: COD4.argumento_debil, tipo: 'elegir',
    enunciado: '¿Qué error tiene este argumento de la columna B?',
    cita: { texto: a.documentos[1].parrafos[1][2], fuente: 'Columna B, párrafo 2' },
    opciones: [
      'Ataca a quienes opinan distinto en vez de responder a sus razones.',
      'Cree que algo es correcto solo porque mucha gente lo hace o lo piensa.',
      'Confunde una coincidencia con la causa de lo que ocurre.',
      'No tiene ningún error: es un argumento sólido.'
    ],
    correcta: 0, evidencia: [[1, 1, 2]],
    explicacion: 'En vez de responder a las razones de la columna A, descalifica a quienes las dan: ataca a la persona.'
  },
  {
    id: 'u4-debate-a-q11', habilidad: 'fuente', codigo: COD4.fuente, tipo: 'semaforo',
    enunciado: 'La columna A cita esta fuente. ¿Qué tan confiable es y por qué?',
    fuente: {
      tipo: 'Fuente citada en la columna A',
      quien: 'Centro de Estudios de Educación Digital',
      fecha: 'Marzo de 2025',
      origen: 'Encuesta a 1.200 estudiantes de 12 liceos',
      texto: '7 de cada 10 estudiantes usan el celular para estudiar fuera del horario de clases.'
    },
    nivel: 'confiable',
    razones: [
      'Dice quién hizo la encuesta, cuándo y a cuántas personas consultó.',
      'Aparece citada en una revista dedicada a temas de educación.',
      'Está de acuerdo con la postura que defiende la columna A.'
    ],
    correcta: 0, evidencia: [[0, 1, 0]],
    explicacion: 'Se sabe quién la hizo, cuándo y a cuántos estudiantes: se puede revisar. Que apoye la postura de la columna A no la hace más ni menos confiable.'
  },
  {
    id: 'u4-debate-a-q12', habilidad: 'fuente', codigo: COD4.fuente, tipo: 'semaforo',
    enunciado: 'La columna B cita esta fuente. ¿Qué tan confiable es y por qué?',
    fuente: {
      tipo: 'Fuente citada en la columna B',
      quien: 'Una universidad de Inglaterra',
      fecha: '2023',
      origen: 'Estudio con más de 90 colegios',
      texto: 'Los estudiantes que no usan el celular en clases obtienen mejores resultados en las pruebas.'
    },
    nivel: 'dudosa',
    razones: [
      'No dice qué universidad hizo el estudio ni dónde se publicó.',
      'El estudio se hizo en Inglaterra y no en un país de la región.',
      'El estudio se publicó hace algunos años, en 2023.'
    ],
    correcta: 0, evidencia: [[1, 1, 1]],
    explicacion: 'Sin el nombre de la universidad ni dónde se publicó, no se puede buscar el estudio para revisarlo: es dudosa. Que sea de otro país no es, por sí solo, una razón para desconfiar.'
  },
  {
    id: 'u4-debate-a-q13', habilidad: 'comparar', codigo: COD4.comparar, tipo: 'elegir',
    enunciado: '¿El dato de la encuesta de la columna A prueba que el celular ayuda a aprender dentro de la sala?',
    opciones: [
      'No, porque habla del uso del celular fuera del horario de clases.',
      'Sí, porque la encuesta se hizo a muchos estudiantes.',
      'Sí, porque la hizo un centro de estudios dedicado a la educación.'
    ],
    correcta: 0, evidencia: [[0, 1, 0]],
    explicacion: 'Una fuente puede ser confiable y aun así no probar la tesis. La encuesta habla de estudiar fuera de clases, no dentro de la sala.'
  },
  {
    id: 'u4-debate-a-q14', habilidad: 'comparar', codigo: COD4.comparar, tipo: 'elegir',
    enunciado: 'Si comparas las fuentes que citan, ¿qué columna entrega datos más fáciles de revisar?',
    opciones: [
      'La columna A: dice quién hizo la encuesta, cuándo y a cuántos consultó.',
      'La columna B: su estudio incluye más colegios que la encuesta de A.',
      'Las dos por igual, porque ambas citan un estudio para apoyar su idea.'
    ],
    correcta: 0, evidencia: [[0, 1, 0], [1, 1, 1]],
    explicacion: 'La columna A nombra quién hizo la encuesta; la columna B no dice qué universidad hizo su estudio. Más colegios no sirve si no se puede revisar.'
  }
]

// ---------- Variante b: ¿tareas para la casa? ----------
const b = {
  id: 'u4-debate-b',
  titulo: '¿Tareas para la casa, sí o no?',
  situacion: SITUACION,
  documentos: [
    {
      tipo: 'Columna A · A favor',
      titulo: 'Las tareas ayudan a que lo aprendido no se olvide',
      meta: 'Patricia Soto Vergara, profesora de Lenguaje · Revista Docencia Hoy · 10 de junio de 2026',
      parrafos: [
        [
          'Una clase de 90 minutos no alcanza para practicar todo lo que se enseña.',
          'Las tareas permiten repasar en casa lo que se vio en la sala, cuando todavía está fresco.'
        ],
        [
          'Un informe del Centro de Investigación Pedagógica del Sur, publicado en 2024 y basado en los resultados de 3.000 estudiantes de enseñanza media, encontró que quienes hacían tareas cortas tres veces por semana mejoraban sus notas en Matemática.',
          'Yo misma lo he visto en mis cursos.',
          'Además, mis estudiantes que hacen todas sus tareas son los que tienen mejores notas, así que las tareas son la causa de esas notas.'
        ],
        [
          'Por eso pienso que las tareas deben mantenerse, pero cortas y bien explicadas.',
          'Una tarea de veinte minutos es suficiente para reforzar lo aprendido.'
        ]
      ]
    },
    {
      tipo: 'Columna B · En contra',
      titulo: 'Las tardes también son para descansar',
      meta: 'Matías Fernández Lagos, presidente del centro de estudiantes · Revista Docencia Hoy · 12 de junio de 2026',
      parrafos: [
        [
          'Muchos estudiantes llegan a su casa después de las 17:00 y todavía tienen que ayudar en la casa, trabajar o cuidar a sus hermanos.',
          'Para ellos, las tareas no son un repaso: son una carga que no pueden cumplir.'
        ],
        [
          'En una encuesta que hizo el centro de estudiantes a 250 compañeros del liceo, el 62 % dijo que duerme menos de siete horas por culpa de las tareas.',
          'Además, una página de internet que encontré dice que las tareas no sirven para nada.',
          'Hay que escuchar a los estudiantes, que somos los que vivimos esta realidad.'
        ],
        [
          'Por eso propongo que las tareas se reemplacen por más tiempo de práctica dentro de la clase.',
          'Creo que así todos tendrían las mismas oportunidades de aprender.'
        ]
      ]
    }
  ]
}

b.banco = [
  {
    id: 'u4-debate-b-q01', habilidad: 'tesis', codigo: COD4.tesis, tipo: 'elegir',
    enunciado: '¿Qué defiende la columna A?',
    opciones: [
      'Que las tareas se mantengan, pero cortas y bien explicadas.',
      'Que las clases duren más de 90 minutos para practicar más.',
      'Que las tareas se hagan dentro de la clase y no en la casa.',
      'Que los estudiantes practiquen Matemática todos los días.'
    ],
    correcta: 0, evidencia: [[0, 2, 0]],
    explicacion: 'La tesis está en el último párrafo: mantener las tareas, cortas y bien explicadas.'
  },
  {
    id: 'u4-debate-b-q02', habilidad: 'tesis', codigo: COD4.tesis, tipo: 'elegir',
    enunciado: '¿Qué propone la columna B?',
    opciones: [
      'Que las tareas se cambien por más práctica dentro de la clase.',
      'Que los estudiantes duerman al menos siete horas cada noche.',
      'Que el centro de estudiantes haga más encuestas sobre tareas.',
      'Que las tareas duren veinte minutos como máximo.'
    ],
    correcta: 0, evidencia: [[1, 2, 0]],
    explicacion: 'La columna B propone cambiar las tareas por práctica en clases. Las tareas de veinte minutos son la propuesta de la columna A.'
  },
  {
    id: 'u4-debate-b-q03', habilidad: 'comparar', codigo: COD4.comparar, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'Las dos columnas consideran importante practicar lo que se enseña.',
    correcta: true, evidencia: [[0, 0, 0], [1, 2, 0]],
    explicacion: 'La columna A quiere practicar en casa y la columna B, dentro de la clase. Están de acuerdo en practicar; discrepan en dónde.'
  },
  {
    id: 'u4-debate-b-q04', habilidad: 'argumento', codigo: COD4.argumento, tipo: 'evidencia',
    enunciado: '¿Qué dato usa la columna A para defender las tareas?',
    opciones: [
      'Que quienes hacían tareas cortas mejoraban sus notas en Matemática.',
      'Que muchos estudiantes llegan a su casa después de las 17:00.',
      'Que una tarea de veinte minutos basta para reforzar lo aprendido.'
    ],
    correcta: 0, evidencia: [[0, 1, 0]],
    explicacion: 'El dato viene del informe que cita la columna A. Que una tarea de veinte minutos sea suficiente es una opinión, no un dato.'
  },
  {
    id: 'u4-debate-b-q05', habilidad: 'argumento', codigo: COD4.argumento, tipo: 'elegir',
    enunciado: '¿Por qué, según la columna B, las tareas son una carga para muchos estudiantes?',
    opciones: [
      'Porque en la tarde deben ayudar en la casa, trabajar o cuidar hermanos.',
      'Porque las clases de 90 minutos son muy largas y cansan a todos.',
      'Porque las tareas que dan los profesores son demasiado largas.'
    ],
    correcta: 0, evidencia: [[1, 0, 0]],
    explicacion: 'La columna B explica que muchos estudiantes tienen otras obligaciones en la tarde.'
  },
  {
    id: 'u4-debate-b-q06', habilidad: 'hecho_opinion', codigo: COD4.hecho_opinion, tipo: 'clasificar',
    enunciado: 'Clasifica estas oraciones de las dos columnas.',
    ayuda: AYUDA_ORACIONES,
    cajas: HECHO_OPINION,
    fichas: [
      { texto: 'El informe se basó en los resultados de 3.000 estudiantes.', caja: 'hecho' },
      { texto: 'La encuesta del centro de estudiantes se hizo a 250 compañeros.', caja: 'hecho' },
      { texto: 'Una tarea de veinte minutos es suficiente para reforzar lo aprendido.', caja: 'opinion' },
      { texto: 'Así todos tendrían las mismas oportunidades de aprender.', caja: 'opinion' }
    ],
    evidencia: [[0, 1, 0], [1, 1, 0], [0, 2, 1], [1, 2, 1]],
    explicacion: 'El tamaño del informe y de la encuesta se puede comprobar. Lo que es suficiente y lo que pasaría con las oportunidades son opiniones.'
  },
  {
    id: 'u4-debate-b-q07', habilidad: 'hecho_opinion', codigo: COD4.hecho_opinion, tipo: 'tocar',
    enunciado: 'Toca las 2 palabras que muestran que esta oración es una opinión.',
    cita: { texto: b.documentos[0].parrafos[2][0], fuente: 'Columna A, párrafo 3' },
    ...tocar(b.documentos[0].parrafos[2][0], ['pienso', 'deben']),
    evidencia: [[0, 2, 0]],
    explicacion: '"Pienso" muestra que es lo que cree quien escribe y "deben" muestra una propuesta.'
  },
  {
    id: 'u4-debate-b-q08', habilidad: 'hecho_opinion', codigo: COD4.hecho_opinion, tipo: 'elegir',
    enunciado: '¿Cuál de estas oraciones de la columna B es un hecho?',
    opciones: [
      'El 62 % de los encuestados dijo dormir menos de siete horas.',
      'Hay que escuchar a los estudiantes, que viven esta realidad.',
      'Así todos tendrían las mismas oportunidades de aprender.'
    ],
    correcta: 0, evidencia: [[1, 1, 0]],
    explicacion: 'Lo que respondieron en la encuesta se puede comprobar. Las otras dos son opiniones de quien escribe.'
  },
  {
    id: 'u4-debate-b-q09', habilidad: 'argumento_debil', codigo: COD4.argumento_debil, tipo: 'evidencia',
    enunciado: '¿Cuál de estas razones de la columna A es un argumento débil?',
    opciones: [
      'Que sus alumnos con todas las tareas hechas tienen mejores notas gracias a ellas.',
      'Que una clase de 90 minutos no alcanza para practicar todo lo que se enseña.',
      'Que el informe se basó en los resultados de 3.000 estudiantes de enseñanza media.'
    ],
    correcta: 0, evidencia: [[0, 1, 2]],
    explicacion: 'Que las dos cosas ocurran en los mismos estudiantes no prueba que las tareas causen las buenas notas: confunde coincidencia con causa.'
  },
  {
    id: 'u4-debate-b-q10', habilidad: 'argumento_debil', codigo: COD4.argumento_debil, tipo: 'elegir',
    enunciado: '¿Qué error tiene este argumento de la columna A?',
    cita: { texto: b.documentos[0].parrafos[1][2], fuente: 'Columna A, párrafo 2' },
    opciones: [
      'Confunde coincidencia con causa.',
      'Ataca a la persona.',
      'Cree que algo es correcto porque mucha gente lo hace.',
      'No tiene ningún error.'
    ],
    correcta: 0, evidencia: [[0, 1, 2]],
    explicacion: 'Puede haber otras razones para esas notas, como el tiempo que tienen para estudiar. La coincidencia no prueba la causa.'
  },
  {
    id: 'u4-debate-b-q11', habilidad: 'fuente', codigo: COD4.fuente, tipo: 'semaforo',
    enunciado: 'La columna A cita esta fuente. ¿Qué tan confiable es y por qué?',
    fuente: {
      tipo: 'Fuente citada en la columna A',
      quien: 'Centro de Investigación Pedagógica del Sur',
      fecha: '2024',
      origen: 'Resultados de 3.000 estudiantes de enseñanza media',
      texto: 'Quienes hacían tareas cortas tres veces por semana mejoraban sus notas en Matemática.'
    },
    nivel: 'confiable',
    razones: [
      'Dice quién hizo el informe, cuándo y con cuántos estudiantes.',
      'Lo cita una profesora con experiencia en sus cursos.',
      'Habla de las notas de los estudiantes en Matemática.'
    ],
    correcta: 0, evidencia: [[0, 1, 0]],
    explicacion: 'Se sabe quién hizo el informe, cuándo y con qué datos: se puede revisar. Que lo cite una profesora no basta por sí solo.'
  },
  {
    id: 'u4-debate-b-q12', habilidad: 'fuente', codigo: COD4.fuente, tipo: 'semaforo',
    enunciado: 'La columna B cita esta fuente. ¿Qué tan confiable es y por qué?',
    fuente: {
      tipo: 'Fuente citada en la columna B',
      quien: 'Una página de internet',
      fecha: 'No la menciona',
      origen: 'No lo menciona',
      texto: 'Las tareas no sirven para nada.'
    },
    nivel: 'no_confiable',
    razones: [
      'No dice quién lo escribió y exagera al decir "para nada".',
      'Es una página de internet y no un libro impreso.',
      'Está en contra de las tareas, igual que la columna B.'
    ],
    correcta: 0, evidencia: [[1, 1, 1]],
    explicacion: 'No se sabe quién la escribió ni de dónde saca la idea, y además exagera ("no sirven para nada"): no es confiable. Estar en internet, por sí solo, no es el problema.'
  },
  {
    id: 'u4-debate-b-q13', habilidad: 'comparar', codigo: COD4.comparar, tipo: 'elegir',
    enunciado: '¿Qué columna apoya mejor su postura con datos que se pueden revisar?',
    opciones: [
      'La columna A, porque cita un informe con autor, año y cantidad de estudiantes.',
      'La columna B, porque su encuesta la hizo el centro de estudiantes.',
      'Ninguna, porque las dos son columnas de opinión y no informes.'
    ],
    correcta: 0, evidencia: [[0, 1, 0], [1, 1, 0], [1, 1, 1]],
    explicacion: 'Las dos son columnas de opinión, pero se apoyan en datos distintos. La encuesta de la columna B también es un dato, aunque más pequeño, y además se apoya en una página que no se puede revisar.'
  },
  {
    id: 'u4-debate-b-q14', habilidad: 'argumento_debil', codigo: COD4.argumento_debil, tipo: 'evidencia',
    enunciado: '¿Qué razón de la columna B se apoya en algo que no se puede revisar?',
    opciones: [
      'Que una página de internet dice que las tareas no sirven para nada.',
      'Que el 62 % dijo dormir menos de siete horas por culpa de las tareas.',
      'Que muchos estudiantes llegan a su casa después de las 17:00.'
    ],
    correcta: 0, evidencia: [[1, 1, 1]],
    explicacion: 'No dice qué página es ni quién la escribió, así que no se puede revisar. La encuesta, en cambio, dice a cuántos compañeros se preguntó.'
  }
]

// ---------- Variante c: ¿pase escolar gratuito todo el año? ----------
const c = {
  id: 'u4-debate-c',
  titulo: '¿Pase escolar gratuito todo el año?',
  situacion: SITUACION,
  documentos: [
    {
      tipo: 'Columna A · A favor',
      titulo: 'El pase gratuito no debería terminar en diciembre',
      meta: 'Fernanda Castro Leiva, estudiante de 4.° medio · Revista Docencia Hoy · 3 de noviembre de 2026',
      parrafos: [
        [
          'En nuestra ciudad, los estudiantes viajan gratis en micro solo de marzo a diciembre.',
          'En enero y febrero tenemos que pagar el pasaje completo, aunque muchos seguimos estudiando en cursos de verano o trabajando.'
        ],
        [
          'Según la Secretaría Regional de Transportes, en el verano de 2026 viajaron cerca de 40.000 estudiantes cada día en la región.',
          'Para una familia con dos hijos, pagar esos viajes puede costar más de 60.000 pesos al mes.',
          'Además, en otros países el transporte es gratis para todos, así que aquí también debería serlo.'
        ],
        [
          'Por eso propongo que el pase gratuito para estudiantes funcione los doce meses del año.',
          'Creo que viajar para estudiar no debería depender de la época del año.'
        ]
      ]
    },
    {
      tipo: 'Columna B · En contra',
      titulo: 'Un beneficio que hay que cuidar',
      meta: 'Jorge Valenzuela Ríos, economista · Revista Docencia Hoy · 5 de noviembre de 2026',
      parrafos: [
        [
          'El pase gratuito para estudiantes es una buena medida, pero se paga con dinero de todos.',
          'Ampliarlo a los meses de vacaciones significaría usar recursos que hoy financian otras necesidades del transporte.'
        ],
        [
          'De acuerdo con el presupuesto regional de 2026, el pase escolar cuesta alrededor de 9.000 millones de pesos al año.',
          'Sumar enero y febrero aumentaría ese gasto en casi una quinta parte.',
          'Además, desde que el pase es gratuito, las micros andan más llenas, así que el pase es la causa de que el servicio haya empeorado.'
        ],
        [
          'Por eso propongo mantener el pase gratuito durante el año escolar y ofrecer un descuento en verano a quienes demuestren que siguen estudiando.',
          'Me parece la forma más justa de cuidar un beneficio que todos valoramos.'
        ]
      ]
    }
  ]
}

c.banco = [
  {
    id: 'u4-debate-c-q01', habilidad: 'tesis', codigo: COD4.tesis, tipo: 'elegir',
    enunciado: '¿Qué defiende la columna A?',
    opciones: [
      'Que el pase gratuito para estudiantes funcione los doce meses del año.',
      'Que el transporte sea gratis para todas las personas.',
      'Que los cursos de verano sean gratuitos para los estudiantes.',
      'Que las micros pasen más seguido durante enero y febrero.'
    ],
    correcta: 0, evidencia: [[0, 2, 0]],
    explicacion: 'La columna A pide el pase gratuito todo el año para estudiantes. El transporte gratis para todos solo aparece como ejemplo de otros países.'
  },
  {
    id: 'u4-debate-c-q02', habilidad: 'tesis', codigo: COD4.tesis, tipo: 'elegir',
    enunciado: '¿Qué propone la columna B?',
    opciones: [
      'Mantener el pase en el año escolar y dar un descuento en verano a quien estudie.',
      'Eliminar el pase gratuito para estudiantes y cobrar una tarifa rebajada.',
      'Aumentar el presupuesto del transporte en una quinta parte.',
      'Que los estudiantes paguen el pasaje completo durante todo el año.'
    ],
    correcta: 0, evidencia: [[1, 2, 0]],
    explicacion: 'La columna B no pide eliminar el pase: propone mantenerlo en el año escolar y dar un descuento en verano.'
  },
  {
    id: 'u4-debate-c-q03', habilidad: 'comparar', codigo: COD4.comparar, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'Las dos columnas consideran que el pase gratuito durante el año escolar es una buena medida.',
    correcta: true, evidencia: [[1, 0, 0], [0, 2, 0]],
    explicacion: 'La columna B lo dice directamente ("es una buena medida") y la columna A quiere ampliarlo. Discrepan solo en los meses de vacaciones.'
  },
  {
    id: 'u4-debate-c-q04', habilidad: 'argumento', codigo: COD4.argumento, tipo: 'evidencia',
    enunciado: '¿Qué razón da la columna A para extender el pase a enero y febrero?',
    opciones: [
      'Que muchos estudiantes siguen estudiando o trabajando en verano.',
      'Que el pase cuesta 9.000 millones de pesos al año.',
      'Que las micros andan más llenas desde que el pase es gratis.'
    ],
    correcta: 0, evidencia: [[0, 0, 1]],
    explicacion: 'La columna A explica que en verano muchos siguen estudiando o trabajando y deben pagar el pasaje completo.'
  },
  {
    id: 'u4-debate-c-q05', habilidad: 'argumento', codigo: COD4.argumento, tipo: 'elegir',
    enunciado: '¿Qué argumento usa la columna B contra la propuesta de la columna A?',
    opciones: [
      'Que ampliarlo usaría dinero que hoy financia otras necesidades.',
      'Que los estudiantes no estudian ni trabajan durante el verano.',
      'Que el pase gratuito para estudiantes es una mala medida.'
    ],
    correcta: 0, evidencia: [[1, 0, 1]],
    explicacion: 'La columna B se preocupa por el costo: ese dinero hoy financia otras necesidades. No dice que el pase sea una mala medida.'
  },
  {
    id: 'u4-debate-c-q06', habilidad: 'hecho_opinion', codigo: COD4.hecho_opinion, tipo: 'clasificar',
    enunciado: 'Clasifica estas oraciones de las dos columnas.',
    ayuda: AYUDA_ORACIONES,
    cajas: HECHO_OPINION,
    fichas: [
      { texto: 'El pase escolar cuesta alrededor de 9.000 millones de pesos al año.', caja: 'hecho' },
      { texto: 'En enero y febrero los estudiantes pagan el pasaje completo.', caja: 'hecho' },
      { texto: 'Es la forma más justa de cuidar el beneficio.', caja: 'opinion' },
      { texto: 'Viajar para estudiar no debería depender de la época del año.', caja: 'opinion' }
    ],
    evidencia: [[1, 1, 0], [0, 0, 1], [1, 2, 1], [0, 2, 1]],
    explicacion: 'El costo y lo que se paga en verano se pueden comprobar. "La forma más justa" y "no debería depender" son opiniones.'
  },
  {
    id: 'u4-debate-c-q07', habilidad: 'hecho_opinion', codigo: COD4.hecho_opinion, tipo: 'tocar',
    enunciado: 'Toca las 2 palabras que muestran que esta oración es una opinión.',
    cita: { texto: c.documentos[1].parrafos[2][1], fuente: 'Columna B, párrafo 3' },
    ...tocar(c.documentos[1].parrafos[2][1], ['parece', 'justa']),
    evidencia: [[1, 2, 1]],
    explicacion: '"Me parece" muestra que es lo que piensa quien escribe y "justa" es una valoración.'
  },
  {
    id: 'u4-debate-c-q08', habilidad: 'hecho_opinion', codigo: COD4.hecho_opinion, tipo: 'elegir',
    enunciado: '¿Cuál de estas oraciones de la columna A es un hecho?',
    opciones: [
      'En enero y febrero los estudiantes tienen que pagar el pasaje completo.',
      'Viajar para estudiar no debería depender de la época del año.',
      'Aquí también debería ser gratis, como en otros países.'
    ],
    correcta: 0, evidencia: [[0, 0, 1]],
    explicacion: 'Lo que se paga en verano se puede comprobar. Las otras dos tienen "debería": son opiniones.'
  },
  {
    id: 'u4-debate-c-q09', habilidad: 'argumento_debil', codigo: COD4.argumento_debil, tipo: 'evidencia',
    enunciado: '¿Cuál de estas razones de la columna A es un argumento débil?',
    opciones: [
      'Que en otros países el transporte es gratis para todos.',
      'Que muchos estudiantes siguen estudiando en verano.',
      'Que cerca de 40.000 estudiantes viajaron cada día en verano.'
    ],
    correcta: 0, evidencia: [[0, 1, 2]],
    explicacion: 'No dice qué países ni en qué condiciones, y que otros lo hagan no prueba que sea posible aquí: es el error de "todos lo hacen".'
  },
  {
    id: 'u4-debate-c-q10', habilidad: 'argumento_debil', codigo: COD4.argumento_debil, tipo: 'elegir',
    enunciado: '¿Qué error tiene este argumento de la columna B?',
    cita: { texto: c.documentos[1].parrafos[1][2], fuente: 'Columna B, párrafo 2' },
    opciones: [
      'Confunde coincidencia con causa.',
      'Ataca a la persona.',
      'Cree que algo es correcto porque mucha gente lo hace.',
      'No tiene ningún error.'
    ],
    correcta: 0, evidencia: [[1, 1, 2]],
    explicacion: 'Que las micros vayan más llenas desde que existe el pase no prueba que el pase sea la causa: puede haber otras razones.'
  },
  {
    id: 'u4-debate-c-q11', habilidad: 'fuente', codigo: COD4.fuente, tipo: 'semaforo',
    enunciado: 'La columna A da este dato. ¿Qué tan confiable es y por qué?',
    fuente: {
      tipo: 'Dato de la columna A',
      quien: 'La autora de la columna',
      fecha: 'Noviembre de 2026',
      origen: 'No lo menciona',
      texto: 'Para una familia con dos hijos, pagar esos viajes puede costar más de 60.000 pesos al mes.'
    },
    nivel: 'dudosa',
    razones: [
      'No explica cómo hizo el cálculo ni de dónde salen los precios.',
      'Es un número que parece demasiado alto para ser cierto.',
      'Habla solo de las familias que tienen dos hijos.'
    ],
    correcta: 0, evidencia: [[0, 1, 1]],
    explicacion: 'Puede ser cierto, pero no dice de dónde sale el cálculo, así que no se puede revisar: es dudoso. Que el número sea alto no lo hace falso.'
  },
  {
    id: 'u4-debate-c-q12', habilidad: 'fuente', codigo: COD4.fuente, tipo: 'semaforo',
    enunciado: 'La columna B cita esta fuente. ¿Qué tan confiable es y por qué?',
    fuente: {
      tipo: 'Fuente citada en la columna B',
      quien: 'Gobierno regional',
      fecha: '2026',
      origen: 'Presupuesto regional de 2026',
      texto: 'El pase escolar cuesta alrededor de 9.000 millones de pesos al año.'
    },
    nivel: 'confiable',
    razones: [
      'Es un documento oficial que dice de qué año es la cifra.',
      'Es una cifra muy grande, de miles de millones.',
      'La cita un economista, que sabe de presupuestos.'
    ],
    correcta: 0, evidencia: [[1, 1, 0]],
    explicacion: 'El presupuesto regional es un documento oficial que cualquiera puede revisar: es confiable. Que lo cite un economista no basta por sí solo.'
  },
  {
    id: 'u4-debate-c-q13', habilidad: 'comparar', codigo: COD4.comparar, tipo: 'elegir',
    enunciado: 'Las dos columnas usan cifras. ¿Cuál de estas es más fácil de revisar?',
    opciones: [
      'El costo del pase según el presupuesto regional de 2026.',
      'Lo que podría pagar al mes una familia con dos hijos.',
      'Lo que ocurre con el transporte en otros países.'
    ],
    correcta: 0, evidencia: [[1, 1, 0], [0, 1, 1], [0, 1, 2]],
    explicacion: 'El presupuesto regional dice de dónde sale la cifra. El cálculo de la familia y el ejemplo de otros países no dicen de dónde salen.'
  },
  {
    id: 'u4-debate-c-q14', habilidad: 'argumento_debil', codigo: COD4.argumento_debil, tipo: 'evidencia',
    enunciado: '¿Cuál de estas razones de la columna B es un argumento débil?',
    opciones: [
      'Que el pase empeoró el servicio, porque desde entonces las micros andan más llenas.',
      'Que sumar enero y febrero aumentaría el gasto en casi una quinta parte.',
      'Que el pase gratuito se paga con el dinero de todas las personas.'
    ],
    correcta: 0, evidencia: [[1, 1, 2]],
    explicacion: 'Las micros llenas y el pase ocurrieron al mismo tiempo, pero eso no prueba que el pase sea la causa: confunde coincidencia con causa.'
  }
]

export default {
  id: 'u4-debate',
  tipo: 'debate',
  titulo: 'El debate',
  tipoTexto: 'Desafío · 2 columnas',
  preguntasPorJugada: 10,
  habilidadesObligatorias: ['tesis', 'argumento', 'hecho_opinion', 'argumento_debil', 'fuente', 'comparar'],
  variantes: [a, b, c]
}
