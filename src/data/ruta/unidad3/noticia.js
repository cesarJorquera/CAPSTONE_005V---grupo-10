// src/data/ruta/unidad3/noticia.js
// U3-01 · Nodo 1 · La noticia. 3 variantes, banco de 10 preguntas cada una (6 por jugada).
// Habilidades obligatorias: idea principal, detalle, causa y efecto, conector (2 preguntas por habilidad).
import { COD, tocar } from './codigos.js'

// ---------- Variante a: punto limpio ----------
const a = {
  id: 'u3-noticia-a',
  titulo: 'Plaza de la comuna tendrá un punto limpio para aparatos electrónicos',
  parrafos: [
    [
      'Desde el próximo lunes, los vecinos podrán dejar celulares, cargadores, audífonos y otros aparatos electrónicos en desuso en el nuevo punto limpio de la plaza principal.',
      'El contenedor funcionará de lunes a sábado, entre las 9:00 y las 18:00 horas, y lo atenderá un monitor de la municipalidad.',
      'Los televisores, refrigeradores y lavadoras no se recibirán en este lugar, porque requieren un retiro especial que se solicita por teléfono.'
    ],
    [
      'La medida surge porque muchos de estos aparatos terminaban en la basura común.',
      'Según el municipio, las baterías y algunos componentes contienen sustancias que pueden contaminar el suelo y el agua si no se tratan de forma adecuada.',
      'Por eso, una empresa especializada retirará cada mes lo reunido y separará los materiales que se pueden reutilizar, como el cobre y el plástico.',
      'Lo que no se pueda aprovechar será llevado a un lugar autorizado para desechos peligrosos.'
    ],
    [
      'El alcalde explicó que el proyecto comenzará como un plan piloto de seis meses.',
      'Si los vecinos lo usan, se instalarán contenedores en otros dos sectores de la comuna; si no, se buscará otra forma de recolección.',
      'Los estudiantes del liceo técnico participarán en la difusión, pero no recibirán los aparatos: esa tarea corresponde solo al monitor.',
      'Quienes quieran colaborar como voluntarios pueden inscribirse en la oficina de medio ambiente.'
    ]
  ]
}
a.banco = [
  {
    id: 'u3-noticia-a-q01', habilidad: 'idea_principal', codigo: COD.idea_principal, tipo: 'elegir',
    enunciado: '¿Cuál es la idea principal de la noticia?',
    opciones: [
      'La comuna abrirá un punto limpio para reciclar aparatos electrónicos en desuso.',
      'Los estudiantes del liceo técnico recibirán aparatos electrónicos en desuso.',
      'Las baterías contienen sustancias que contaminan el suelo y el agua.',
      'El alcalde instalará contenedores en tres sectores de la comuna.'
    ],
    correcta: 0, evidencia: [[0, 0]],
    explicacion: 'Toda la noticia gira en torno al nuevo punto limpio: qué recibe, por qué se crea y cómo seguirá. La contaminación de las baterías es un detalle que explica la causa, y las otras dos alternativas cambian lo que dice el texto.'
  },
  {
    id: 'u3-noticia-a-q02', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'evidencia',
    enunciado: '¿Por qué la municipalidad creó el punto limpio?',
    opciones: [
      'Porque muchos aparatos terminaban en la basura común.',
      'Porque el alcalde quería hacer un plan piloto.',
      'Porque los estudiantes del liceo técnico lo pidieron.',
      'Porque una empresa retira cada mes lo reunido.'
    ],
    correcta: 0, evidencia: [[1, 0]],
    explicacion: 'El párrafo 2 empieza con la causa: "La medida surge porque muchos de estos aparatos terminaban en la basura común". El plan piloto y el retiro mensual son parte de cómo funcionará, no la razón por la que se creó.'
  },
  {
    id: 'u3-noticia-a-q03', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'ordenar',
    enunciado: 'Ordena lo que pasará con un celular que un vecino lleva al punto limpio.',
    elementos: [
      'El vecino lleva el celular a la plaza principal.',
      'El monitor de la municipalidad lo recibe.',
      'La empresa especializada lo retira con todo lo reunido en el mes.',
      'La empresa separa los materiales que se pueden reutilizar.'
    ],
    evidencia: [[0, 0], [0, 1], [1, 2]],
    explicacion: 'Primero el vecino lo deja en la plaza, donde lo recibe el monitor (párrafo 1). Después, cada mes, la empresa retira lo reunido y separa los materiales reutilizables (párrafo 2).'
  },
  {
    id: 'u3-noticia-a-q04', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Qué día de la semana NO se pueden dejar aparatos en el punto limpio?',
    opciones: ['El domingo', 'El sábado', 'El lunes', 'El miércoles'],
    correcta: 0, evidencia: [[0, 1]],
    explicacion: 'El texto dice que funciona "de lunes a sábado". No lo dice directamente, pero se deduce que el domingo está cerrado.'
  },
  {
    id: 'u3-noticia-a-q05', habilidad: 'conector', codigo: COD.conector, tipo: 'elegir',
    cita: { parrafo: 3, texto: 'Los estudiantes del liceo técnico participarán en la difusión, pero no recibirán los aparatos.' },
    enunciado: 'En esta oración, ¿qué indica la palabra "pero"?',
    opciones: ['Un contraste entre dos ideas', 'La causa de algo', 'Una suma de ideas parecidas', 'Una consecuencia'],
    correcta: 0, evidencia: [[2, 2]],
    explicacion: '"Pero" opone dos ideas: los estudiantes sí participan en la difusión, pero no reciben los aparatos.'
  },
  {
    id: 'u3-noticia-a-q06', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Quién recibe los aparatos en el punto limpio?',
    opciones: ['Un monitor de la municipalidad', 'Los estudiantes del liceo técnico', 'La empresa especializada', 'Los voluntarios inscritos'],
    correcta: 0, evidencia: [[0, 1], [2, 2]],
    explicacion: 'El párrafo 1 dice que el contenedor lo atiende un monitor de la municipalidad, y el párrafo 3 aclara que esa tarea corresponde solo a él. Todas las alternativas aparecen en el texto, pero con otro papel.'
  },
  {
    id: 'u3-noticia-a-q07', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'Según la noticia, en el punto limpio se pueden dejar refrigeradores.',
    correcta: false, evidencia: [[0, 2]],
    explicacion: 'Es falso. Los refrigeradores, igual que los televisores y las lavadoras, no se reciben en el punto limpio: necesitan un retiro especial que se pide por teléfono.'
  },
  {
    id: 'u3-noticia-a-q08', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'clasificar',
    enunciado: 'Clasifica cada hecho de la noticia como causa o efecto.',
    cajas: [{ id: 'causa', titulo: 'Causa' }, { id: 'efecto', titulo: 'Efecto' }],
    fichas: [
      { texto: 'Muchos aparatos terminaban en la basura común.', caja: 'causa' },
      { texto: 'La municipalidad abre un punto limpio.', caja: 'efecto' },
      { texto: 'Algunos componentes pueden contaminar el suelo y el agua.', caja: 'causa' },
      { texto: 'Lo que no se aprovecha va a un lugar para desechos peligrosos.', caja: 'efecto' }
    ],
    evidencia: [[1, 0], [1, 1], [1, 3]],
    explicacion: 'Los aparatos en la basura común explican por qué se abre el punto limpio. Como algunos componentes contaminan, lo que no se aprovecha se lleva a un lugar autorizado para desechos peligrosos.'
  },
  {
    // Antes era una pregunta de detalle (tocar "cobre" y "plástico"); se cambió a conector
    // para tener 2 preguntas por habilidad obligatoria y que el sorteo varíe entre jugadas.
    id: 'u3-noticia-a-q09', habilidad: 'conector', codigo: COD.conector, tipo: 'tocar',
    enunciado: 'Toca las palabras que muestran que lo que sigue es una consecuencia de lo anterior.',
    ...tocar(a.parrafos[1][2], ['Por', 'eso']),
    evidencia: [[1, 2]],
    explicacion: '"Por eso" indica consecuencia: como los componentes contaminan, una empresa especializada retira y separa los materiales.'
  },
  {
    // Antes era la pregunta de propósito; se cambió a idea principal por la misma razón.
    id: 'u3-noticia-a-q10', habilidad: 'idea_principal', codigo: COD.idea_principal, tipo: 'elegir',
    enunciado: '¿Cuál es el mejor resumen de la noticia?',
    opciones: [
      'La comuna abre un punto limpio para aparatos electrónicos porque terminaban en la basura; partirá como plan piloto y podría ampliarse.',
      'Un monitor municipal recibirá televisores, refrigeradores y lavadoras de lunes a sábado.',
      'Los estudiantes del liceo técnico separarán el cobre y el plástico de los aparatos que dejen los vecinos.',
      'El alcalde pidió voluntarios para limpiar la plaza principal durante seis meses.'
    ],
    correcta: 0, evidencia: [[0, 0], [1, 0], [2, 0]],
    explicacion: 'Un buen resumen junta las ideas importantes de cada párrafo: qué se abre, por qué y cómo seguirá. Las demás alternativas mezclan detalles o cambian quién hace cada cosa.'
  }
]

// ---------- Variante b: temporal ----------
const b = {
  id: 'u3-noticia-b',
  titulo: 'Temporal obliga a suspender las clases y habilitar albergues en la comuna',
  parrafos: [
    [
      'Las clases de todos los colegios de la comuna se suspendieron este jueves por el sistema frontal que afecta a la zona central desde el miércoles en la noche.',
      'La medida se anunció a las 7:00 horas, después de que el río Claro subiera más de un metro durante la madrugada.',
      'El Liceo Bicentenario, que funciona como albergue, tampoco recibirá estudiantes el viernes.'
    ],
    [
      'La municipalidad habilitó dos albergues: el gimnasio del Liceo Bicentenario y la sede vecinal de Villa Los Aromos.',
      'Hasta el mediodía habían llegado 46 personas, en su mayoría familias del sector La Vega, cuyas casas están junto al río.',
      'En los albergues se entregan frazadas, comida caliente y atención de enfermería.',
      'Una de las vecinas albergadas contó que el agua entró a su casa cerca de las cinco de la mañana y que alcanzó a salir solo con sus documentos.'
    ],
    [
      'La lluvia también provocó cortes de luz en cerca de 3.000 hogares, porque la caída de árboles dañó el tendido eléctrico.',
      'La empresa eléctrica espera reponer el servicio durante la tarde, aunque advirtió que algunos sectores rurales podrían esperar hasta el sábado.',
      'Además, el paso bajo nivel de avenida Central quedó cerrado por la acumulación de agua.',
      'Las autoridades pidieron a los vecinos no salir de sus casas si no es necesario y llamar a los números de emergencia solo en casos urgentes.'
    ]
  ]
}
b.banco = [
  {
    id: 'u3-noticia-b-q01', habilidad: 'idea_principal', codigo: COD.idea_principal, tipo: 'elegir',
    enunciado: '¿Cuál es la idea principal de la noticia?',
    opciones: [
      'Un temporal obligó a suspender clases y habilitar albergues, y causó otros problemas en la comuna.',
      'El río Claro subió más de un metro durante la madrugada del jueves.',
      'La empresa eléctrica ya repuso la luz en todos los hogares de la comuna.',
      'Cuarenta y seis familias perdieron sus casas en el sector La Vega.'
    ],
    correcta: 0, evidencia: [[0, 0], [1, 0], [2, 0]],
    explicacion: 'La noticia cuenta los efectos del temporal: clases suspendidas, albergues, cortes de luz y calles cerradas. La crecida del río es un detalle; las otras dos alternativas dicen cosas que el texto no afirma.'
  },
  {
    id: 'u3-noticia-b-q02', habilidad: 'idea_principal', codigo: COD.idea_parrafo, tipo: 'elegir',
    enunciado: '¿Qué título le pondrías al párrafo 2?',
    opciones: ['Albergues para las familias afectadas', 'Cortes de luz en la comuna', 'La suspensión de las clases', 'El trabajo de la empresa eléctrica'],
    correcta: 0, evidencia: [[1, 0]],
    explicacion: 'El párrafo 2 explica cuáles son los albergues, quiénes llegaron y qué se entrega en ellos. Los cortes de luz y la empresa eléctrica están en el párrafo 3, y las clases en el párrafo 1.'
  },
  {
    id: 'u3-noticia-b-q03', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Cuántas personas habían llegado a los albergues hasta el mediodía?',
    opciones: ['46', '3.000', '2', '7'],
    correcta: 0, evidencia: [[1, 1]],
    explicacion: 'El párrafo 2 dice que hasta el mediodía habían llegado 46 personas. Los otros números también aparecen en el texto, pero se refieren a otras cosas: hogares sin luz, cantidad de albergues y la hora del anuncio.'
  },
  {
    id: 'u3-noticia-b-q04', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'Según la noticia, en los albergues hay atención de enfermería.',
    correcta: true, evidencia: [[1, 2]],
    explicacion: 'Es verdadero. El párrafo 2 dice que en los albergues se entregan frazadas, comida caliente y atención de enfermería.'
  },
  {
    id: 'u3-noticia-b-q05', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'evidencia',
    enunciado: '¿Por qué se cortó la luz en cerca de 3.000 hogares?',
    opciones: [
      'Porque la caída de árboles dañó el tendido eléctrico.',
      'Porque el río Claro subió más de un metro.',
      'Porque el paso bajo nivel se llenó de agua.',
      'Porque los albergues ocuparon mucha electricidad.'
    ],
    correcta: 0, evidencia: [[2, 0]],
    explicacion: 'La causa aparece en la misma oración, después de "porque": la caída de árboles dañó el tendido eléctrico.'
  },
  {
    id: 'u3-noticia-b-q06', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'clasificar',
    enunciado: 'Clasifica cada hecho como causa o efecto.',
    cajas: [{ id: 'causa', titulo: 'Causa' }, { id: 'efecto', titulo: 'Efecto' }],
    fichas: [
      { texto: 'El río Claro subió más de un metro.', caja: 'causa' },
      { texto: 'Se suspendieron las clases.', caja: 'efecto' },
      { texto: 'Cayeron árboles sobre el tendido eléctrico.', caja: 'causa' },
      { texto: 'Cerca de 3.000 hogares quedaron sin luz.', caja: 'efecto' }
    ],
    evidencia: [[0, 1], [2, 0]],
    explicacion: 'La crecida del río llevó a suspender las clases, y la caída de árboles provocó los cortes de luz.'
  },
  {
    id: 'u3-noticia-b-q07', habilidad: 'conector', codigo: COD.conector, tipo: 'elegir',
    cita: { parrafo: 3, texto: 'La empresa eléctrica espera reponer el servicio durante la tarde, aunque advirtió que algunos sectores rurales podrían esperar hasta el sábado.' },
    enunciado: 'En esta oración, ¿qué indica la palabra "aunque"?',
    opciones: ['Una idea que limita lo que se dijo antes', 'La causa de algo', 'El orden en que ocurren los hechos', 'Una suma de ideas iguales'],
    correcta: 0, evidencia: [[2, 1]],
    explicacion: '"Aunque" introduce una idea que pone un límite a la anterior: la luz volvería en la tarde, pero no en todos los sectores.'
  },
  {
    id: 'u3-noticia-b-q08', habilidad: 'conector', codigo: COD.conector, tipo: 'tocar',
    enunciado: 'Toca la palabra que une el efecto con su causa en esta oración.',
    ...tocar(b.parrafos[2][0], ['porque']),
    evidencia: [[2, 0]],
    explicacion: '"Porque" introduce la causa: los cortes de luz ocurrieron porque la caída de árboles dañó el tendido eléctrico.'
  },
  {
    id: 'u3-noticia-b-q09', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Por qué la mayoría de las personas que llegaron a los albergues son del sector La Vega?',
    opciones: [
      'Porque sus casas están junto al río, que subió de nivel.',
      'Porque en ese sector se cortó la luz.',
      'Porque los albergues quedan en La Vega.',
      'Porque el paso bajo nivel está en ese sector.'
    ],
    correcta: 0, evidencia: [[1, 1], [0, 1]],
    explicacion: 'El texto no lo dice con esas palabras, pero junta dos datos: el río subió más de un metro y las casas de La Vega están junto al río. Por eso esas familias tuvieron que salir.'
  },
  {
    id: 'u3-noticia-b-q10', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'ordenar',
    enunciado: 'Ordena los hechos según cuándo ocurrieron.',
    elementos: [
      'El sistema frontal empieza a afectar a la zona.',
      'El río Claro sube más de un metro.',
      'Se anuncia la suspensión de las clases.',
      'Ya hay 46 personas en los albergues.'
    ],
    evidencia: [[0, 0], [0, 1], [1, 1]],
    explicacion: 'El frente empezó el miércoles en la noche, el río subió en la madrugada, la suspensión se anunció a las 7:00 y al mediodía ya había 46 personas en los albergues.'
  }
]

// ---------- Variante c: taller de bicicletas ----------
const c = {
  id: 'u3-noticia-c',
  titulo: 'Estudiantes de un liceo técnico reparan gratis las bicicletas de sus vecinos',
  parrafos: [
    [
      'Cada sábado de noviembre, estudiantes de tercero medio de la especialidad de mecánica del Liceo Técnico Los Andes reparan sin costo las bicicletas de los vecinos de la población El Esfuerzo.',
      'La iniciativa, llamada "Taller Rodante", funciona en la multicancha del sector entre las 10:00 y las 14:00 horas.',
      'Los vecinos solo deben llevar su bicicleta, porque los repuestos los aporta una ferretería de la comuna.'
    ],
    [
      'La idea nació en una clase de proyectos, cuando el curso notó que muchas personas del barrio usan la bicicleta para ir al trabajo, pero no tienen dinero para arreglarla.',
      'El profesor Rodrigo Pizarro explicó que el taller también sirve para que los estudiantes practiquen lo que aprenden en clases con problemas reales.',
      'En las primeras tres jornadas, el grupo reparó 58 bicicletas, la mayoría con frenos gastados o cadenas cortadas.'
    ],
    [
      'Algunos vecinos se quedan mirando el trabajo y aprenden a hacer arreglos sencillos, como parchar un neumático.',
      'Por eso, los estudiantes prepararon una guía ilustrada con cinco reparaciones básicas, que regalan a cada persona que atienden.',
      'El liceo espera repetir la experiencia el próximo año en otras dos poblaciones, aunque eso dependerá de conseguir más donaciones de repuestos.',
      'Mientras tanto, el taller seguirá atendiendo hasta el último sábado de noviembre, y los vecinos que no alcancen a llevar su bicicleta pueden anotarse en una lista de espera.'
    ]
  ]
}
c.banco = [
  {
    id: 'u3-noticia-c-q01', habilidad: 'idea_principal', codigo: COD.idea_principal, tipo: 'elegir',
    enunciado: '¿Cuál es la idea principal de la noticia?',
    opciones: [
      'Estudiantes de mecánica reparan gratis las bicicletas de su barrio y, de paso, practican lo que aprenden.',
      'Una ferretería de la comuna regala repuestos para que los vecinos arreglen solos sus bicicletas.',
      'Los vecinos de la población El Esfuerzo aprendieron a parchar los neumáticos de sus bicicletas.',
      'El liceo abrirá este mes talleres de bicicletas en otras dos poblaciones de la comuna.'
    ],
    correcta: 0, evidencia: [[0, 0], [1, 1]],
    explicacion: 'La noticia trata del Taller Rodante: quiénes reparan, para quién y qué ganan con eso. La ferretería y el parche de neumáticos son detalles, y los talleres en otras poblaciones son solo una esperanza para el próximo año.'
  },
  {
    id: 'u3-noticia-c-q02', habilidad: 'idea_principal', codigo: COD.idea_parrafo, tipo: 'elegir',
    enunciado: '¿De qué trata principalmente el párrafo 2?',
    opciones: [
      'De cómo nació la idea y lo que ha logrado el taller.',
      'De lo que deben llevar los vecinos al taller.',
      'De los planes del liceo para el próximo año.',
      'De cómo se hizo la guía ilustrada.'
    ],
    correcta: 0, evidencia: [[1, 0], [1, 2]],
    explicacion: 'El párrafo 2 cuenta el origen del taller (una clase de proyectos), para qué sirve a los estudiantes y cuántas bicicletas han reparado.'
  },
  {
    id: 'u3-noticia-c-q03', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Quién aporta los repuestos para las reparaciones?',
    opciones: ['Una ferretería de la comuna', 'Los mismos vecinos', 'El Liceo Técnico Los Andes', 'El profesor Rodrigo Pizarro'],
    correcta: 0, evidencia: [[0, 2]],
    explicacion: 'El párrafo 1 dice que los repuestos los aporta una ferretería de la comuna; por eso los vecinos solo llevan su bicicleta.'
  },
  {
    id: 'u3-noticia-c-q04', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'El Taller Rodante funciona todos los días de noviembre.',
    correcta: false, evidencia: [[0, 0]],
    explicacion: 'Es falso. El taller funciona cada sábado de noviembre, no todos los días.'
  },
  {
    id: 'u3-noticia-c-q05', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'evidencia',
    enunciado: '¿Por qué el curso decidió crear el taller?',
    opciones: [
      'Porque muchos vecinos usan la bicicleta para trabajar y no tienen dinero para arreglarla.',
      'Porque una ferretería de la comuna les ofreció regalar repuestos para bicicletas.',
      'Porque necesitaban sacarse una buena nota en la clase de proyectos de su curso.',
      'Porque los vecinos les pidieron aprender a parchar los neumáticos de sus bicicletas.'
    ],
    correcta: 0, evidencia: [[1, 0]],
    explicacion: 'El párrafo 2 explica que la idea nació cuando el curso notó que muchos vecinos usan la bicicleta para ir al trabajo, pero no tienen dinero para arreglarla.'
  },
  {
    id: 'u3-noticia-c-q06', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'elegir',
    enunciado: '¿Qué llevó a los estudiantes a preparar una guía ilustrada?',
    opciones: [
      'Que algunos vecinos miraban el trabajo y aprendían arreglos sencillos.',
      'Que no alcanzaban los repuestos donados para arreglar todas las bicicletas que llegaban.',
      'Que el profesor les pidió entregar un trabajo escrito sobre el taller.',
      'Que muchas de las bicicletas que llegaban tenían los frenos gastados.'
    ],
    correcta: 0, evidencia: [[2, 0], [2, 1]],
    explicacion: 'La oración de la guía empieza con "Por eso", que la une con la anterior: como algunos vecinos aprendían mirando, los estudiantes hicieron una guía para enseñar reparaciones básicas.'
  },
  {
    id: 'u3-noticia-c-q07', habilidad: 'conector', codigo: COD.conector, tipo: 'tocar',
    enunciado: 'Toca las palabras que muestran que lo que sigue es una consecuencia de lo anterior.',
    ...tocar(c.parrafos[2][1], ['Por', 'eso']),
    evidencia: [[2, 1]],
    explicacion: '"Por eso" indica consecuencia: la guía es el resultado de que los vecinos quisieran aprender.'
  },
  {
    id: 'u3-noticia-c-q08', habilidad: 'conector', codigo: COD.conector, tipo: 'elegir',
    cita: { parrafo: 2, texto: '…muchas personas del barrio usan la bicicleta para ir al trabajo, pero no tienen dinero para arreglarla.' },
    enunciado: 'En este trozo, ¿qué une la palabra "pero"?',
    opciones: [
      'Dos ideas que se oponen',
      'Una causa y su efecto',
      'Dos acciones que pasan al mismo tiempo',
      'Una idea y un ejemplo de ella'
    ],
    correcta: 0, evidencia: [[1, 0]],
    explicacion: '"Pero" une ideas que se oponen: necesitan la bicicleta para trabajar, pero no pueden pagar su arreglo.'
  },
  {
    id: 'u3-noticia-c-q09', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Qué se puede deducir de los estudiantes que participan en el taller?',
    opciones: [
      'Que ya saben algo de mecánica por lo que aprenden en su especialidad.',
      'Que trabajan los fines de semana en la ferretería que aporta los repuestos.',
      'Que todos viven en la población El Esfuerzo, cerca de la multicancha.',
      'Que reciben un pago de los vecinos por cada bicicleta que reparan.'
    ],
    correcta: 0, evidencia: [[0, 0], [1, 1]],
    explicacion: 'El texto dice que son de la especialidad de mecánica y que practican lo que aprenden en clases. No dice que trabajen en la ferretería, que vivan allí ni que les paguen: las reparaciones son sin costo.'
  },
  {
    id: 'u3-noticia-c-q10', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Para qué se escribió principalmente esta noticia?',
    opciones: [
      'Para dar a conocer una iniciativa de estudiantes que ayuda a su barrio.',
      'Para enseñar a reparar bicicletas paso a paso.',
      'Para pedir a los vecinos que donen sus bicicletas.',
      'Para criticar el precio de los repuestos.'
    ],
    correcta: 0, evidencia: [[0, 0]],
    explicacion: 'Una noticia informa sobre un hecho. Aquí se informa sobre el Taller Rodante; no enseña reparaciones (eso lo hace la guía de los estudiantes), ni pide donaciones de bicicletas, ni critica precios.'
  }
]

export default {
  id: 'u3-noticia',
  tipo: 'lectura',
  titulo: 'La noticia',
  tipoTexto: 'Noticia',
  preguntasPorJugada: 6,
  habilidadesObligatorias: ['idea_principal', 'detalle_especifico', 'causa_efecto', 'conector'],
  variantes: [a, b, c]
}
