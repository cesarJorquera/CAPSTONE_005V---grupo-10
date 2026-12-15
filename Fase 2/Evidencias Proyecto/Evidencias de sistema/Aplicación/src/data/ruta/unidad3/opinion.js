// src/data/ruta/unidad3/opinion.js
// U3-01 · Nodo 5 · Mi opinión (carta o columna). 3 variantes, banco de 12 (8 por jugada).
// Habilidades obligatorias (2 preguntas cada una): propósito, tono, idea principal, detalle,
// conector en contexto, inferencia. No incluye distinguir hecho de opinión ni evaluar
// argumentos: eso se enseña en la Unidad 4.
import { COD, tocar } from './codigos.js'

// ---------- Variante a: horario de la biblioteca ----------
const a = {
  id: 'u3-opinion-a',
  titulo: 'Carta al director: una biblioteca que cierra cuando más la necesitamos',
  parrafos: [
    ['Señor director:'],
    [
      'Soy estudiante de cuarto medio y, como muchos jóvenes de la comuna, uso la Biblioteca Municipal para estudiar, porque en mi casa no tengo un lugar tranquilo ni buena conexión a internet.',
      'Sin embargo, la biblioteca cierra a las 17:00 horas de lunes a viernes y no abre los sábados.',
      'Como salgo del liceo a las 16:30, apenas alcanzo a estar media hora.',
      'Tampoco puedo quedarme en la biblioteca del liceo, porque cierra a la misma hora en que terminan las clases.'
    ],
    [
      'Este año rendiré la PAES y necesito un espacio para prepararme.',
      'No soy la única: cada tarde, cuando cierra la biblioteca, vemos a estudiantes sentados en la plaza, con los cuadernos en las rodillas, aprovechando el wifi gratuito que llega hasta ahí.',
      'Además, muchos adultos que trabajan durante el día tampoco pueden usarla, porque cuando salen del trabajo ya está cerrada.',
      'En invierno, cuando oscurece temprano y hace frío, la escena de la plaza es todavía más triste.'
    ],
    [
      'Sé que ampliar el horario tiene un costo, pero creo que hay soluciones posibles.',
      'Por ejemplo, la biblioteca podría abrir más tarde en la mañana, cuando casi no hay público, y cerrar a las 20:00 horas.',
      'También podría abrir los sábados con la ayuda de voluntarios, como ya lo hacen otras comunas.',
      'Incluso se podría preguntar a los usuarios, con una encuesta, qué horario les sirve más.'
    ],
    [
      'Una biblioteca no es solo un lugar con libros: para muchos de nosotros es la única sala de estudio que tenemos.',
      'Por eso, pido a la municipalidad que revise su horario antes de marzo.',
      'Estoy segura de que muchos vecinos apoyarían esta idea.',
      'Invertir en un lugar donde los jóvenes estudian es invertir en el futuro de la comuna.',
      'Martina Soto, estudiante del Liceo Bicentenario.'
    ]
  ]
}
a.banco = [
  {
    id: 'u3-opinion-a-q01', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Cuál es el propósito principal de la carta?',
    opciones: [
      'Pedir a la municipalidad que amplíe el horario de la biblioteca.',
      'Informar cuántos libros tiene la Biblioteca Municipal.',
      'Reclamar por el ruido que hay en la plaza de la comuna.',
      'Contar cómo se está preparando Martina para la PAES.'
    ],
    correcta: 0, evidencia: [[4, 1]],
    explicacion: 'La carta termina con una petición clara: "pido a la municipalidad que revise su horario". Todo lo anterior son razones para esa petición.'
  },
  {
    id: 'u3-opinion-a-q02', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Para qué Martina menciona a los estudiantes que estudian en la plaza?',
    opciones: [
      'Para mostrar que no es la única que necesita la biblioteca.',
      'Para reclamar porque ocupan todos los bancos de la plaza.',
      'Para recomendar el wifi gratuito que hay en la plaza.',
      'Para pedir que la municipalidad arregle la plaza.'
    ],
    correcta: 0, evidencia: [[2, 1]],
    explicacion: 'La oración empieza con "No soy la única": el ejemplo de la plaza muestra que muchos estudiantes tienen el mismo problema.'
  },
  {
    id: 'u3-opinion-a-q03', habilidad: 'tono', codigo: COD.tono, tipo: 'elegir',
    enunciado: '¿Cuál es el tono de la carta?',
    opciones: ['Respetuoso, pero firme', 'Burlón', 'Agresivo y ofensivo', 'Indiferente'],
    correcta: 0, evidencia: [[3, 0], [4, 1]],
    explicacion: 'Martina reconoce que ampliar el horario tiene un costo y propone soluciones (respetuosa), pero hace una petición clara y con plazo (firme).'
  },
  {
    id: 'u3-opinion-a-q04', habilidad: 'tono', codigo: COD.tono, tipo: 'elegir',
    cita: { parrafo: 5, texto: 'Estoy segura de que muchos vecinos apoyarían esta idea.' },
    enunciado: '¿Qué actitud muestra Martina en esta oración?',
    opciones: ['Confianza', 'Duda', 'Tristeza', 'Enojo'],
    correcta: 0, evidencia: [[4, 2]],
    explicacion: '"Estoy segura" muestra confianza en que su propuesta tendrá apoyo.'
  },
  {
    id: 'u3-opinion-a-q05', habilidad: 'idea_principal', codigo: COD.idea_principal, tipo: 'elegir',
    enunciado: '¿Cuál es la idea principal de la carta?',
    opciones: [
      'El horario de la biblioteca no sirve a estudiantes ni trabajadores, y debería ampliarse.',
      'Los estudiantes que rinden la PAES necesitan más horas de clases en sus liceos.',
      'El wifi gratuito de la plaza funciona mejor que el de la Biblioteca Municipal.',
      'Los voluntarios deberían hacerse cargo de la biblioteca durante toda la semana.'
    ],
    correcta: 0, evidencia: [[1, 1], [2, 2], [4, 1]],
    explicacion: 'Martina explica por qué el horario actual es un problema y pide ampliarlo. Las otras alternativas toman un detalle o cambian lo que dice la carta.'
  },
  {
    id: 'u3-opinion-a-q06', habilidad: 'idea_principal', codigo: COD.idea_parrafo, tipo: 'elegir',
    enunciado: '¿Qué hace Martina en el párrafo 4?',
    opciones: [
      'Propone soluciones para ampliar el horario.',
      'Explica por qué estudia en la biblioteca.',
      'Describe lo que pasa en la plaza cada tarde.',
      'Se despide y firma la carta.'
    ],
    correcta: 0, evidencia: [[3, 0], [3, 1], [3, 2]],
    explicacion: 'El párrafo 4 empieza con "creo que hay soluciones posibles" y luego da dos: cambiar el horario de la mañana y abrir los sábados con voluntarios.'
  },
  {
    id: 'u3-opinion-a-q07', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿A qué hora cierra actualmente la biblioteca de lunes a viernes?',
    opciones: ['A las 17:00', 'A las 16:30', 'A las 20:00', 'A las 18:00'],
    correcta: 0, evidencia: [[1, 1]],
    explicacion: 'Cierra a las 17:00. A las 16:30 sale Martina del liceo, y las 20:00 es el horario que ella propone.'
  },
  {
    id: 'u3-opinion-a-q08', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'Según la carta, la biblioteca abre los sábados.',
    correcta: false, evidencia: [[1, 1]],
    explicacion: 'Es falso. La carta dice que no abre los sábados; abrir ese día es una de las propuestas de Martina.'
  },
  {
    id: 'u3-opinion-a-q09', habilidad: 'conector', codigo: COD.conector, tipo: 'elegir',
    cita: { parrafo: 2, texto: 'Sin embargo, la biblioteca cierra a las 17:00 horas de lunes a viernes y no abre los sábados.' },
    enunciado: '¿Qué indica "Sin embargo" al comienzo de esta oración?',
    opciones: ['Que viene una idea que se opone a lo anterior', 'La consecuencia de lo anterior', 'Un ejemplo de lo anterior', 'Una idea que se suma a la anterior'],
    correcta: 0, evidencia: [[1, 1]],
    explicacion: 'Martina necesita la biblioteca para estudiar, "sin embargo", cierra temprano: "sin embargo" introduce un contraste, igual que "pero".'
  },
  {
    id: 'u3-opinion-a-q10', habilidad: 'conector', codigo: COD.conector, tipo: 'tocar',
    enunciado: 'Toca las palabras que muestran que la petición es consecuencia de lo que explicó antes.',
    ...tocar(a.parrafos[4][1], ['Por', 'eso']),
    evidencia: [[4, 1]],
    explicacion: '"Por eso" une la petición con la razón anterior: como la biblioteca es la única sala de estudio de muchos, pide revisar el horario.'
  },
  {
    id: 'u3-opinion-a-q11', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Por qué Martina propone que la biblioteca abra más tarde en la mañana?',
    opciones: [
      'Porque en la mañana casi no hay público, así que esas horas podrían pasarse a la tarde.',
      'Porque ella prefiere estudiar en la mañana, antes de entrar a clases en el liceo.',
      'Porque los voluntarios solo pueden trabajar en la mañana de los días de semana.',
      'Porque la municipalidad ya decidió cerrar la biblioteca en las mañanas.'
    ],
    correcta: 0, evidencia: [[3, 1], [3, 0]],
    explicacion: 'Si abre más tarde, cuando casi no va nadie, puede cerrar más tarde sin agregar tantas horas. Así responde al costo que ella misma reconoce.'
  },
  {
    id: 'u3-opinion-a-q12', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'evidencia',
    enunciado: '¿Por qué para muchos estudiantes la biblioteca es "la única sala de estudio" que tienen?',
    opciones: [
      'Porque en sus casas no tienen un lugar tranquilo ni buena conexión.',
      'Porque los liceos de la comuna no tienen salas de clases.',
      'Porque en la plaza no se puede estudiar cuando llueve.',
      'Porque la biblioteca es el único lugar con libros de la comuna.'
    ],
    correcta: 0, evidencia: [[1, 0]],
    explicacion: 'Al comienzo, Martina explica que estudia en la biblioteca porque en su casa no tiene un lugar tranquilo ni buena conexión. Muchos estudiantes están en la misma situación.'
  }
]

// ---------- Variante b: estudiar y trabajar ----------
const b = {
  id: 'u3-opinion-b',
  titulo: 'Columna: estudiar de día, trabajar de noche',
  parrafos: [
    [
      'Cada día salgo del instituto a las 18:00, tomo dos micros y entro a trabajar a un supermercado a las 19:30.',
      'Llego a mi casa pasada la medianoche y, si tengo prueba, todavía me quedan apuntes por leer.',
      'No lo cuento para que me tengan lástima: lo cuento porque en mi curso somos más de diez en la misma situación.',
      'Los fines de semana trabajo turnos completos, así que el domingo en la noche es el único momento que tengo para ponerme al día.'
    ],
    [
      'Trabajar mientras se estudia tiene cosas buenas.',
      'He aprendido a organizar mi tiempo, a atender a personas difíciles y a ser responsable con el dinero.',
      'Además, con mi sueldo puedo pagar el transporte y los materiales sin pedirle a mi familia.',
      'También me ha dado seguridad: sé que puedo resolver problemas sin que nadie me diga cómo.'
    ],
    [
      'Pero el cansancio se nota.',
      'Hay días en que me quedo dormida en la micro, y otros en que no logro concentrarme en clases.',
      'Una compañera tuvo que congelar el semestre porque reprobó dos ramos seguidos, aunque es una de las más inteligentes del curso.',
      'No es floja ni le faltan ganas: simplemente no le alcanzaban las horas del día.'
    ],
    [
      'No pido que nos hagan las cosas más fáciles.',
      'Pido que el instituto conozca nuestra realidad: que existan horarios de tutoría al mediodía, que se puedan entregar algunos trabajos en línea y que los profesores sepan que, a veces, una ausencia no es flojera.',
      'Pequeños cambios como esos harían una gran diferencia.',
      'Varios de ellos ya existen en otras sedes y casi no tienen costo.'
    ],
    [
      'Estudiar y trabajar al mismo tiempo es posible, pero no debería ser una carrera de resistencia.',
      'Si el instituto nos escucha, más estudiantes como nosotros podremos llegar a la meta.',
      'Fernanda Núñez, estudiante de Técnico en Enfermería.'
    ]
  ]
}
b.banco = [
  {
    id: 'u3-opinion-b-q01', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Para qué escribe Fernanda esta columna?',
    opciones: [
      'Para que el instituto conozca la realidad de quienes estudian y trabajan, y haga algunos cambios.',
      'Para convencer a sus compañeros de curso de que dejen sus trabajos y solo estudien.',
      'Para contar cómo es un día de trabajo en un supermercado durante la noche.',
      'Para criticar a una compañera que tuvo que congelar el semestre en el instituto.'
    ],
    correcta: 0, evidencia: [[3, 1], [4, 1]],
    explicacion: 'Fernanda cuenta su situación y termina pidiendo cambios concretos al instituto. No pide dejar de trabajar ni critica a su compañera.'
  },
  {
    id: 'u3-opinion-b-q02', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Para qué sirve el primer párrafo de la columna?',
    opciones: [
      'Para mostrar, con su propio día, el problema del que va a hablar.',
      'Para dar las razones por las que pide tutorías al mediodía.',
      'Para describir cómo funciona el supermercado donde trabaja.',
      'Para explicar cuál es el camino de su casa al instituto.'
    ],
    correcta: 0, evidencia: [[0, 0], [0, 2]],
    explicacion: 'Empieza con su rutina para que el lector entienda la situación, y aclara que no es solo suya: son más de diez en su curso.'
  },
  {
    id: 'u3-opinion-b-q03', habilidad: 'tono', codigo: COD.tono, tipo: 'elegir',
    enunciado: '¿Cuál es el tono de la columna?',
    opciones: [
      'Reflexivo y respetuoso, aunque hace una petición clara.',
      'Enojado y ofensivo con los profesores del instituto.',
      'Gracioso y burlón, como si todo fuera una broma.',
      'Triste y sin esperanza de que algo pueda cambiar.'
    ],
    correcta: 0, evidencia: [[3, 0], [4, 1]],
    explicacion: 'Fernanda reconoce lo bueno y lo difícil, aclara que no pide facilidades y termina con esperanza: "si el instituto nos escucha…".'
  },
  {
    id: 'u3-opinion-b-q04', habilidad: 'tono', codigo: COD.tono, tipo: 'elegir',
    cita: { parrafo: 1, texto: 'No lo cuento para que me tengan lástima: lo cuento porque en mi curso somos más de diez en la misma situación.' },
    enunciado: '¿Qué muestra esta oración sobre la actitud de Fernanda?',
    opciones: [
      'Que no quiere dar pena, sino mostrar un problema que afecta a varios.',
      'Que siente vergüenza de tener que trabajar mientras estudia.',
      'Que quiere que sus compañeros la feliciten por su esfuerzo.',
      'Que se burla de sus compañeros que no trabajan.'
    ],
    correcta: 0, evidencia: [[0, 2]],
    explicacion: 'Fernanda rechaza la lástima y explica su razón: es un problema que comparten más de diez estudiantes.'
  },
  {
    id: 'u3-opinion-b-q05', habilidad: 'idea_principal', codigo: COD.idea_principal, tipo: 'elegir',
    enunciado: '¿Cuál es la idea principal de la columna?',
    opciones: [
      'Trabajar y estudiar es posible, pero el instituto debería apoyar a quienes lo hacen.',
      'Trabajar de noche en un supermercado es lo más cansador que existe para un estudiante.',
      'Los estudiantes que trabajan son siempre más responsables que los que no trabajan.',
      'Las tutorías al mediodía son mejores que las que se hacen en la tarde.'
    ],
    correcta: 0, evidencia: [[4, 0], [3, 1]],
    explicacion: 'La última parte lo resume: estudiar y trabajar es posible, pero no debería ser una carrera de resistencia, y el instituto puede ayudar.'
  },
  {
    id: 'u3-opinion-b-q06', habilidad: 'idea_principal', codigo: COD.idea_parrafo, tipo: 'elegir',
    enunciado: '¿Qué título resume mejor el párrafo 2?',
    opciones: ['Lo bueno de trabajar mientras se estudia', 'El cansancio de los estudiantes', 'Lo que se le pide al instituto', 'El camino al trabajo'],
    correcta: 0, evidencia: [[1, 0]],
    explicacion: 'El párrafo 2 empieza con "Trabajar mientras se estudia tiene cosas buenas" y luego da ejemplos. El cansancio es el tema del párrafo 3.'
  },
  {
    id: 'u3-opinion-b-q07', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Dónde trabaja Fernanda?',
    opciones: ['En un supermercado', 'En un hospital', 'En el instituto', 'En una farmacia'],
    correcta: 0, evidencia: [[0, 0]],
    explicacion: 'La primera oración dice que trabaja en un supermercado. Que estudie Técnico en Enfermería no significa que trabaje en un hospital.'
  },
  {
    id: 'u3-opinion-b-q08', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'Fernanda entra a trabajar a las 19:30.',
    correcta: true, evidencia: [[0, 0]],
    explicacion: 'Es verdadero. Sale del instituto a las 18:00 y entra a trabajar a las 19:30.'
  },
  {
    id: 'u3-opinion-b-q09', habilidad: 'conector', codigo: COD.conector, tipo: 'elegir',
    cita: { parrafo: 3, texto: 'Pero el cansancio se nota.' },
    enunciado: '¿Qué indica "Pero" al comienzo del párrafo 3?',
    opciones: ['Que viene una idea que se opone a lo bueno dicho antes', 'La causa de lo que se dijo antes', 'Un ejemplo de lo que se dijo antes', 'La conclusión de la columna'],
    correcta: 0, evidencia: [[2, 0], [1, 0]],
    explicacion: 'Después de contar lo bueno de trabajar, "pero" introduce lo contrario: el cansancio.'
  },
  {
    id: 'u3-opinion-b-q10', habilidad: 'conector', codigo: COD.conector, tipo: 'tocar',
    enunciado: 'Toca la palabra que introduce la causa de que la compañera congelara el semestre.',
    ...tocar(b.parrafos[2][2], ['porque']),
    evidencia: [[2, 2]],
    explicacion: '"Porque" introduce la causa: congeló porque reprobó dos ramos seguidos. "Aunque" agrega una idea que contrasta.'
  },
  {
    id: 'u3-opinion-b-q11', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Qué quiere decir Fernanda con que estudiar y trabajar "no debería ser una carrera de resistencia"?',
    opciones: [
      'Que terminar los estudios no debería depender solo de cuánto cansancio aguanta cada uno.',
      'Que los estudiantes que trabajan deberían hacer más deporte para tener energía.',
      'Que hay que terminar la carrera lo más rápido posible para dejar de trabajar.',
      'Que el instituto debería organizar una corrida para los estudiantes.'
    ],
    correcta: 0, evidencia: [[4, 0]],
    explicacion: 'Una "carrera de resistencia" es una competencia en que gana quien aguanta más. Fernanda usa esa imagen para decir que nadie debería tener que aguantar al límite para poder titularse.'
  },
  {
    id: 'u3-opinion-b-q12', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'evidencia',
    enunciado: '¿Por qué Fernanda menciona que su compañera es "una de las más inteligentes del curso"?',
    opciones: [
      'Para mostrar que reprobó por el cansancio, no por falta de capacidad.',
      'Para felicitarla por las buenas notas que siempre saca.',
      'Para criticar a los profesores que la reprobaron.',
      'Para comparar lo que gana cada una en su trabajo.'
    ],
    correcta: 0, evidencia: [[2, 2]],
    explicacion: 'Si una de las más inteligentes reprobó, el problema no es su capacidad: es el cansancio de trabajar y estudiar, que es justo lo que trata el párrafo.'
  }
]

// ---------- Variante c: la ciclovía ----------
const c = {
  id: 'u3-opinion-c',
  titulo: 'Carta al director: la ciclovía de avenida Las Torres',
  parrafos: [
    ['Señor director:'],
    [
      'Hace un mes se inauguró la ciclovía de avenida Las Torres, y quiero dar mi opinión como vecino que vive frente a ella desde hace veinte años.',
      'Debo reconocer que, al principio, estaba en contra: me preocupaba perder los estacionamientos frente a mi casa.',
      'También temía que las bicicletas pasaran demasiado cerca de la vereda.'
    ],
    [
      'Hoy pienso distinto.',
      'Cada mañana veo pasar a decenas de estudiantes y trabajadores en bicicleta, más seguros que antes, cuando tenían que esquivar autos y micros.',
      'Mi nieto, que antes se demoraba cuarenta minutos en micro hasta su liceo, ahora llega en veinte pedaleando.',
      'Además, la avenida tiene menos tacos en la hora punta, porque varios vecinos dejaron el auto en la casa.',
      'Incluso los comerciantes de la cuadra, que también estaban preocupados, me cuentan que ahora entran más clientes a pie y en bicicleta.'
    ],
    [
      'Sin embargo, la obra tiene un problema que se debe corregir.',
      'En la esquina con calle Los Robles, el paradero de micros quedó justo al lado de la ciclovía, y las personas que se bajan deben cruzarla sin ninguna señal.',
      'La semana pasada, una señora mayor estuvo a punto de ser atropellada por un ciclista que iba muy rápido.',
      'Los ciclistas no tienen cómo saber que alguien va a cruzar, y los peatones tampoco esperan encontrarse con una bicicleta al bajar de la micro.'
    ],
    [
      'Por eso, pido a la municipalidad que instale un paso peatonal pintado y una señal de "Ceda el paso" en ese lugar.',
      'Una ciclovía debe cuidar a los ciclistas, pero también a quienes caminan.',
      'Con ese ajuste, estoy seguro de que la avenida quedará mejor que nunca.',
      'Ojalá la solución llegue antes de que ocurra un accidente que tengamos que lamentar.',
      'Héctor Valdés, vecino de avenida Las Torres.'
    ]
  ]
}
c.banco = [
  {
    id: 'u3-opinion-c-q01', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Cuál es el propósito principal de la carta?',
    opciones: [
      'Dar su opinión sobre la ciclovía y pedir que se corrija un problema.',
      'Pedir que la municipalidad elimine la ciclovía de la avenida.',
      'Informar la fecha exacta en que se inauguró la ciclovía.',
      'Contar lo rápido que llega su nieto al liceo en bicicleta.'
    ],
    correcta: 0, evidencia: [[1, 0], [4, 0]],
    explicacion: 'Héctor dice que quiere dar su opinión y termina con una petición: un paso peatonal y una señal en el paradero. No pide eliminar la ciclovía.'
  },
  {
    id: 'u3-opinion-c-q02', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Para qué Héctor cuenta lo que le pasó a una señora mayor?',
    opciones: [
      'Para mostrar que el problema del paradero es peligroso.',
      'Para criticar a los adultos mayores que no miran al cruzar.',
      'Para pedir que se prohíba andar en bicicleta por la avenida.',
      'Para contar una anécdota graciosa de su barrio.'
    ],
    correcta: 0, evidencia: [[3, 2]],
    explicacion: 'El caso de la señora es un ejemplo que prueba que el cruce sin señal es peligroso, y prepara su petición.'
  },
  {
    id: 'u3-opinion-c-q03', habilidad: 'tono', codigo: COD.tono, tipo: 'elegir',
    enunciado: '¿Cuál es el tono de la carta?',
    opciones: [
      'Equilibrado: reconoce lo bueno y pide mejorar algo.',
      'Furioso contra los ciclistas de la comuna.',
      'Burlón con la municipalidad y sus obras.',
      'Pesimista: cree que nada va a mejorar.'
    ],
    correcta: 0, evidencia: [[2, 0], [3, 0], [4, 2]],
    explicacion: 'Héctor destaca los beneficios, señala un problema concreto y termina con optimismo: "quedará mejor que nunca".'
  },
  {
    id: 'u3-opinion-c-q04', habilidad: 'tono', codigo: COD.tono, tipo: 'elegir',
    cita: { parrafo: 2, texto: 'Debo reconocer que, al principio, estaba en contra: me preocupaba perder los estacionamientos frente a mi casa.' },
    enunciado: '¿Qué muestra esta oración sobre Héctor?',
    opciones: [
      'Que es capaz de admitir que cambió de opinión.',
      'Que sigue enojado por perder sus estacionamientos.',
      'Que no le importa lo que pase con la ciclovía.',
      'Que quiere vender su casa por culpa de la obra.'
    ],
    correcta: 0, evidencia: [[1, 1], [2, 0]],
    explicacion: '"Debo reconocer" muestra honestidad: admite que estaba en contra y, en el párrafo siguiente, dice que hoy piensa distinto.'
  },
  {
    id: 'u3-opinion-c-q05', habilidad: 'idea_principal', codigo: COD.idea_principal, tipo: 'elegir',
    enunciado: '¿Cuál es la idea principal de la carta?',
    opciones: [
      'La ciclovía ha traído beneficios, pero necesita un cruce seguro en el paradero de Los Robles.',
      'Las ciclovías siempre son peligrosas para los peatones que caminan por la avenida.',
      'El nieto de Héctor ahora se demora la mitad del tiempo en llegar a su liceo.',
      'En la hora punta hay menos tacos porque varios vecinos dejaron el auto en la casa.'
    ],
    correcta: 0, evidencia: [[2, 0], [3, 0], [4, 0]],
    explicacion: 'La carta tiene dos partes: los beneficios y el problema que hay que corregir. El nieto y los tacos son ejemplos de los beneficios.'
  },
  {
    id: 'u3-opinion-c-q06', habilidad: 'idea_principal', codigo: COD.idea_parrafo, tipo: 'elegir',
    enunciado: '¿Cuál es la idea principal del párrafo 3?',
    opciones: ['Los beneficios que ha traído la ciclovía', 'El problema del paradero de micros', 'Lo que Héctor pensaba al principio', 'Lo que se le pide a la municipalidad'],
    correcta: 0, evidencia: [[2, 0], [2, 1]],
    explicacion: 'El párrafo 3 empieza con "Hoy pienso distinto" y da los beneficios: más seguridad, viajes más cortos y menos tacos.'
  },
  {
    id: 'u3-opinion-c-q07', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Dónde está el problema que Héctor pide corregir?',
    opciones: ['En la esquina con calle Los Robles', 'Frente a la casa de Héctor', 'En la entrada del liceo de su nieto', 'En el estacionamiento de la avenida'],
    correcta: 0, evidencia: [[3, 1]],
    explicacion: 'El párrafo 4 dice que el problema está en la esquina con calle Los Robles, donde el paradero quedó al lado de la ciclovía.'
  },
  {
    id: 'u3-opinion-c-q08', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'Gracias a la ciclovía, el nieto de Héctor se demora veinte minutos en llegar a su liceo.',
    correcta: true, evidencia: [[2, 2]],
    explicacion: 'Es verdadero. Antes se demoraba cuarenta minutos en micro y ahora llega en veinte pedaleando.'
  },
  {
    id: 'u3-opinion-c-q09', habilidad: 'conector', codigo: COD.conector, tipo: 'elegir',
    cita: { parrafo: 4, texto: 'Sin embargo, la obra tiene un problema que se debe corregir.' },
    enunciado: '¿Qué indica "Sin embargo" en esta oración?',
    opciones: [
      'Que viene una idea que contrasta con los beneficios dichos antes',
      'La causa de los beneficios dichos antes',
      'Un ejemplo de los beneficios dichos antes',
      'Una idea que se suma a los beneficios'
    ],
    correcta: 0, evidencia: [[3, 0]],
    explicacion: 'Después de enumerar los beneficios, "sin embargo" anuncia lo contrario: un problema.'
  },
  {
    id: 'u3-opinion-c-q10', habilidad: 'conector', codigo: COD.conector, tipo: 'tocar',
    enunciado: 'Toca la palabra que agrega un beneficio más a los que ya se mencionaron.',
    ...tocar(c.parrafos[2][3], ['Además']),
    evidencia: [[2, 3]],
    explicacion: '"Además" suma una idea a las anteriores: aparte de la seguridad y el tiempo, hay menos tacos.'
  },
  {
    id: 'u3-opinion-c-q11', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Por qué Héctor dice que "hoy piensa distinto"?',
    opciones: [
      'Porque vio que la ciclovía trajo beneficios que no esperaba.',
      'Porque la municipalidad le devolvió sus estacionamientos.',
      'Porque se compró una bicicleta para ir al trabajo.',
      'Porque sus vecinos lo obligaron a cambiar de opinión.'
    ],
    correcta: 0, evidencia: [[2, 0], [2, 1], [2, 2]],
    explicacion: 'Después de "Hoy pienso distinto" vienen los beneficios que ha visto. De ahí se deduce que eso lo hizo cambiar de opinión.'
  },
  {
    id: 'u3-opinion-c-q12', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'evidencia',
    enunciado: '¿Por qué la ciclovía ayudó a que haya menos tacos?',
    opciones: [
      'Porque algunos vecinos cambiaron el auto por la bicicleta.',
      'Porque la ciclovía hizo más ancha la avenida.',
      'Porque las micros ahora pasan más seguido.',
      'Porque se prohibió estacionar en toda la avenida.'
    ],
    correcta: 0, evidencia: [[2, 3]],
    explicacion: 'El texto dice que varios vecinos dejaron el auto en la casa. Como hay una ciclovía, se deduce que ahora se mueven en bicicleta, y por eso circulan menos autos.'
  }
]

export default {
  id: 'u3-opinion',
  tipo: 'lectura',
  titulo: 'Mi opinión',
  tipoTexto: 'Carta o columna',
  preguntasPorJugada: 8,
  habilidadesObligatorias: ['proposito', 'tono', 'idea_principal', 'detalle_especifico', 'conector', 'inferencia'],
  variantes: [a, b, c]
}
