// src/data/ruta/unidad3/caso.js
// U3-01 · Nodo 6 · El caso (desafío). 2 variantes con 4 documentos cada una; banco de 14 (10 por jugada).
// Los documentos se complementan, se actualizan o se contradicen; el alumno los cruza para
// responder una pregunta final. El dato correcto se resuelve por la fecha y por quién informa
// el cambio (decidir qué fuente es más confiable se enseña en la Unidad 4).
// La evidencia se escribe como [documento, párrafo, oración].
// Habilidades obligatorias (2 o más preguntas cada una): detalle, comparar fuentes, inferencia,
// causa y efecto, propósito, integrar información.
import { COD } from './codigos.js'

// ---------- Variante a: la salida a terreno ----------
const a = {
  id: 'u3-caso-a',
  titulo: 'La salida a terreno',
  situacion: 'Camila está en 2° medio B. Es miércoles en la noche y quiere saber cómo será la salida del jueves. Lee los cuatro documentos y luego responde.',
  documentos: [
    {
      tipo: 'Correo',
      titulo: 'Salida pedagógica al Museo Interactivo',
      meta: 'De: Dirección del liceo · Lunes 6 de octubre',
      parrafos: [
        ['Estimados apoderados y estudiantes:'],
        [
          'El jueves 9 de octubre, el 2° medio B realizará una salida pedagógica al Museo Interactivo, como parte de la unidad de Ciencias Naturales.',
          'El bus saldrá desde la puerta principal del liceo a las 9:00 horas y regresará cerca de las 14:00.',
          'Para participar, cada estudiante debe entregar la autorización firmada por su apoderado a más tardar el miércoles 8.'
        ],
        [
          'Los estudiantes deben asistir con buzo del liceo y llevar colación y agua.',
          'Atentamente, Dirección.'
        ]
      ]
    },
    {
      tipo: 'Aviso',
      titulo: '¡Atención, 2° medio B!',
      meta: 'Diario mural de la sala · Martes 7 de octubre',
      parrafos: [
        [
          'El Museo Interactivo estará cerrado esta semana por reparaciones.',
          'Por eso, la salida del jueves 9 se mantiene, pero cambia el destino: visitaremos el Planetario de la universidad.',
          'La autorización que ya entregaron sigue siendo válida.',
          'Profesora jefe, Carolina Muñoz.'
        ]
      ]
    },
    {
      tipo: 'Chat',
      titulo: 'Grupo "2°B oficial"',
      meta: 'Miércoles 8 de octubre',
      parrafos: [
        ['Diego (20:05): Oigan, ¿es verdad que hay que llevar plata para la entrada del Planetario?'],
        ['Profesora Carolina (20:31): Hola, chiquillos. La entrada es gratis para los colegios, así que no lleven dinero.'],
        [
          'Profesora Carolina (20:32): Un cambio importante: como la función del Planetario empieza a las 9:30, el bus saldrá a las 8:15 y no a las 9:00.',
          'Lleguen a las 8:00 a la puerta principal.'
        ],
        ['Tomás (20:40): ¿Y seguimos yendo con buzo?'],
        [
          'Profesora Carolina (20:41): Sí, con buzo.',
          'Y no olviden la colación: en el Planetario no hay casino.'
        ]
      ]
    },
    {
      tipo: 'Nota web',
      titulo: 'Salidas pedagógicas de octubre',
      meta: 'Sitio web del liceo · Miércoles 8 de octubre',
      parrafos: [
        [
          'Este mes, los segundos medios visitarán distintos espacios de ciencia de la ciudad.',
          'El 2° medio A irá al Museo de Historia Natural el martes 14, y el 2° medio B, al Planetario el jueves 9.',
          'Los estudiantes que no entreguen su autorización firmada deberán quedarse en el liceo trabajando en una guía.',
          'El regreso de ambas salidas está programado para las 14:00 horas.'
        ]
      ]
    }
  ]
}
a.banco = [
  {
    id: 'u3-caso-a-q01', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: 'Según el correo, ¿hasta cuándo se puede entregar la autorización?',
    opciones: ['Hasta el miércoles 8', 'Hasta el jueves 9', 'Hasta el martes 7', 'Hasta el lunes 6'],
    correcta: 0, evidencia: [[0, 1, 2]],
    explicacion: 'El correo dice que la autorización se entrega "a más tardar el miércoles 8", el día antes de la salida.'
  },
  {
    id: 'u3-caso-a-q02', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'Según la profesora, la entrada al Planetario es gratis para los colegios.',
    correcta: true, evidencia: [[2, 1, 0]],
    explicacion: 'Es verdadero. En el chat, la profesora Carolina responde a Diego que la entrada es gratis y que no lleven dinero.'
  },
  {
    id: 'u3-caso-a-q03', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿A qué hora está programado el regreso?',
    opciones: ['A las 14:00', 'A las 9:30', 'A las 8:15', 'A las 12:00'],
    correcta: 0, evidencia: [[0, 1, 1], [3, 0, 3]],
    explicacion: 'El correo y la nota web coinciden: el regreso es cerca de las 14:00. Las 9:30 es la hora de la función y las 8:15, la nueva hora de salida.'
  },
  {
    id: 'u3-caso-a-q04', habilidad: 'comparar_fuentes', codigo: COD.comparar_fuentes, tipo: 'elegir',
    enunciado: '¿Qué dato del correo cambió el aviso del diario mural?',
    opciones: ['El lugar de la visita', 'El día de la salida', 'La hora de regreso', 'La ropa que hay que llevar'],
    correcta: 0, evidencia: [[1, 0, 1]],
    explicacion: 'El correo decía Museo Interactivo; el aviso dice que la salida se mantiene, pero el destino cambia al Planetario.'
  },
  {
    id: 'u3-caso-a-q05', habilidad: 'comparar_fuentes', codigo: COD.comparar_fuentes, tipo: 'elegir',
    enunciado: '¿Qué dato del correo cambió el chat del curso?',
    opciones: ['La hora de salida del bus', 'El lugar de la visita', 'El día de la salida', 'Lo que hay que llevar de colación'],
    correcta: 0, evidencia: [[2, 2, 0]],
    explicacion: 'El correo decía que el bus salía a las 9:00; en el chat, la profesora avisa que saldrá a las 8:15. El cambio de lugar estaba en el aviso, no en el chat.'
  },
  {
    id: 'u3-caso-a-q06', habilidad: 'comparar_fuentes', codigo: COD.comparar_fuentes, tipo: 'clasificar',
    enunciado: 'Clasifica cada dato: ¿aparece en dos o más documentos, o en uno solo?',
    cajas: [{ id: 'varios', titulo: 'En dos o más documentos' }, { id: 'uno', titulo: 'En un solo documento' }],
    fichas: [
      { texto: 'La salida es el jueves 9.', caja: 'varios' },
      { texto: 'El regreso es a las 14:00.', caja: 'varios' },
      { texto: 'La entrada al Planetario es gratis.', caja: 'uno' },
      { texto: 'El 2° medio A irá al Museo de Historia Natural.', caja: 'uno' }
    ],
    evidencia: [[0, 1, 0], [1, 0, 1], [3, 0, 1], [0, 1, 1], [3, 0, 3], [2, 1, 0]],
    explicacion: 'El jueves 9 aparece en el correo, el aviso y la nota web; el regreso a las 14:00, en el correo y la nota web. La entrada gratis solo está en el chat y el 2° medio A, solo en la nota web.'
  },
  {
    id: 'u3-caso-a-q07', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: 'Si un estudiante llega a las 9:00 al liceo, como decía el correo, ¿qué le pasará probablemente?',
    opciones: [
      'Que el bus ya se habrá ido, porque ahora sale a las 8:15.',
      'Que llegará justo a tiempo para subir al bus.',
      'Que el bus lo esperará hasta que empiece la función.',
      'Que lo llevarán al Museo Interactivo.'
    ],
    correcta: 0, evidencia: [[2, 2, 0]],
    explicacion: 'La hora del correo quedó atrasada: el bus sale a las 8:15. Quien llegue a las 9:00 no alcanzará a subir.'
  },
  {
    id: 'u3-caso-a-q08', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Por qué es importante llevar colación a esta salida?',
    opciones: [
      'Porque en el Planetario no hay dónde comprar comida.',
      'Porque la salida dura hasta la noche.',
      'Porque la colación se usará en la clase de ciencias.',
      'Porque Tomás pidió que todos llevaran colación.'
    ],
    correcta: 0, evidencia: [[2, 4, 1]],
    explicacion: 'La profesora dice que en el Planetario no hay casino. Se deduce que no habrá dónde comprar comida durante la salida.'
  },
  {
    id: 'u3-caso-a-q09', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'evidencia',
    enunciado: '¿Por qué cambió el destino de la salida?',
    opciones: [
      'Porque el Museo Interactivo estará cerrado por reparaciones.',
      'Porque la función del Planetario empieza a las 9:30.',
      'Porque el 2° medio A también irá al museo.',
      'Porque el bus no estaba disponible ese día.'
    ],
    correcta: 0, evidencia: [[1, 0, 0], [1, 0, 1]],
    explicacion: 'El aviso explica que el museo estará cerrado por reparaciones y, "por eso", cambia el destino. La hora de la función explica otro cambio: el del horario del bus.'
  },
  {
    id: 'u3-caso-a-q10', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'elegir',
    enunciado: '¿Qué provocó que el bus saliera más temprano?',
    opciones: [
      'Que la función del Planetario empieza a las 9:30.',
      'Que el Museo Interactivo cerró por reparaciones.',
      'Que varios estudiantes suelen llegar tarde.',
      'Que el regreso es a las 14:00.'
    ],
    correcta: 0, evidencia: [[2, 2, 0]],
    explicacion: 'La profesora lo explica con "como": como la función empieza a las 9:30, el bus debe salir a las 8:15.'
  },
  {
    id: 'u3-caso-a-q11', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Para qué escribió Diego en el chat?',
    opciones: [
      'Para preguntar si había que llevar dinero para la entrada.',
      'Para avisar que la salida se había suspendido.',
      'Para informar el nuevo horario del bus.',
      'Para pedir que fueran con uniforme y no con buzo.'
    ],
    correcta: 0, evidencia: [[2, 0, 0]],
    explicacion: 'Diego hace una pregunta: "¿es verdad que hay que llevar plata para la entrada?". Quien informa los cambios es la profesora.'
  },
  {
    id: 'u3-caso-a-q12', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Cuál es el propósito principal del aviso del diario mural?',
    opciones: [
      'Informar que cambia el lugar de la salida.',
      'Pedir que entreguen la autorización firmada.',
      'Explicar qué se puede aprender en un planetario.',
      'Recordar que hay que llevar colación.'
    ],
    correcta: 0, evidencia: [[1, 0, 1]],
    explicacion: 'El aviso existe para comunicar un cambio: el museo está cerrado y la salida será al Planetario. Incluso aclara que la autorización ya entregada sigue sirviendo.'
  },
  {
    id: 'u3-caso-a-q13', habilidad: 'integrar', codigo: COD.integrar, tipo: 'evidencia',
    enunciado: 'Con todo lo que leíste, ¿qué debe hacer Camila el jueves 9?',
    opciones: [
      'Llegar a las 8:00 a la puerta del liceo, con buzo, colación y agua, para ir al Planetario.',
      'Llegar a las 9:00 a la puerta del liceo, con buzo y dinero, para ir al Museo Interactivo.',
      'Ir directo al Planetario a las 9:30, con uniforme, colación y la autorización firmada.',
      'Llegar a las 8:15 al liceo, con buzo y dinero para la entrada al Museo de Historia Natural.'
    ],
    correcta: 0, evidencia: [[2, 2, 1], [2, 2, 0], [1, 0, 1], [2, 4, 0]],
    explicacion: 'Hay que juntar los datos más recientes de cada documento: el lugar del aviso (Planetario), la hora del chat (llegar a las 8:00), la ropa y la colación (correo y chat) y que no se necesita dinero (chat). El Museo de Historia Natural es la salida del 2° medio A.'
  },
  {
    id: 'u3-caso-a-q14', habilidad: 'integrar', codigo: COD.integrar, tipo: 'elegir',
    enunciado: 'Si Camila solo hubiera leído el correo del lunes, ¿qué errores habría cometido?',
    opciones: [
      'Habría esperado ir al lugar equivocado y habría llegado tarde al bus.',
      'Habría olvidado llevar el buzo, la colación y el agua.',
      'No habría sabido que tenía que entregar la autorización.',
      'Habría llevado dinero que no necesitaba para la entrada.'
    ],
    correcta: 0, evidencia: [[1, 0, 1], [2, 2, 0]],
    explicacion: 'El correo tenía el destino y la hora antiguos. El buzo, la colación y la autorización sí estaban en el correo, y el correo no hablaba de dinero.'
  }
]

// ---------- Variante b: la feria de emprendimiento ----------
const b = {
  id: 'u3-caso-b',
  titulo: 'La feria de emprendimiento',
  situacion: 'Camila participa en la feria con su grupo "Huerto en Casa". Es jueves en la noche y quiere tener todo claro para el viernes. Lee los cuatro documentos y luego responde.',
  documentos: [
    {
      tipo: 'Afiche',
      titulo: 'Feria de Emprendimiento Escolar',
      meta: 'Publicado en los pasillos del liceo · 3 de noviembre',
      parrafos: [
        [
          '¡Ven a conocer los proyectos de nuestros estudiantes!',
          'Viernes 21 de noviembre, de 10:00 a 13:00 horas, en el gimnasio del liceo.'
        ],
        [
          'Cada grupo recibirá una mesa y deberá traer su mantel, sus carteles y sus productos.',
          'El mejor proyecto ganará $50.000 para comprar materiales.',
          'Organiza el Centro de Alumnos.'
        ]
      ]
    },
    {
      tipo: 'Correo',
      titulo: 'Inscripción confirmada',
      meta: 'De: Centro de Alumnos · Lunes 17 de noviembre',
      parrafos: [
        [
          'Tu grupo, "Huerto en Casa" (Camila, Ignacio y Rocío), quedó inscrito en la Feria de Emprendimiento.',
          'Les corresponde el puesto número 12.'
        ],
        [
          'Los grupos deben llegar a las 9:15 para armar su puesto antes de que se abran las puertas.',
          'Si van a usar algún aparato eléctrico, recuerden traer su propia extensión.'
        ]
      ]
    },
    {
      tipo: 'Correo',
      titulo: 'Cambio de lugar de la Feria de Emprendimiento',
      meta: 'De: Inspectoría General · Jueves 20 de noviembre, 16:00',
      parrafos: [
        [
          'Debido a que el gimnasio se usará para el ensayo de la ceremonia de licenciatura, la Feria de Emprendimiento se trasladará al patio techado.',
          'El horario de la feria no cambia.'
        ],
        [
          'Los puestos del 1 al 15 se ubicarán junto a la cafetería, y los del 16 al 30, junto a la biblioteca.'
        ]
      ]
    },
    {
      tipo: 'Chat',
      titulo: 'Grupo "Huerto en Casa"',
      meta: 'Jueves 20 de noviembre',
      parrafos: [
        ['Ignacio (19:10): ¿Vieron el correo? Ahora la feria es en el patio techado.'],
        ['Rocío (19:12): Sí. Como en el patio no hay enchufes cerca, mejor no llevemos la lámpara para iluminar las plantas.'],
        ['Camila (19:15): Ok. Yo llevo el mantel y los carteles. ¿Quién lleva los almácigos?'],
        [
          'Ignacio (19:16): Yo, pero llego a las 9:30 porque tengo hora al dentista.',
          'Empiecen a armar sin mí.'
        ]
      ]
    }
  ]
}
b.banco = [
  {
    id: 'u3-caso-b-q01', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Qué número de puesto le corresponde al grupo de Camila?',
    opciones: ['El 12', 'El 15', 'El 16', 'El 30'],
    correcta: 0, evidencia: [[1, 0, 1]],
    explicacion: 'El correo del Centro de Alumnos dice que les corresponde el puesto 12. Los otros números marcan los grupos de puestos del correo de Inspectoría.'
  },
  {
    id: 'u3-caso-b-q02', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'Según el afiche, la feria dura de 10:00 a 13:00 horas.',
    correcta: true, evidencia: [[0, 0, 1]],
    explicacion: 'Es verdadero. El afiche dice de 10:00 a 13:00, y el correo de Inspectoría aclara que ese horario no cambia.'
  },
  {
    id: 'u3-caso-b-q03', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Qué ganará el mejor proyecto?',
    opciones: ['$50.000 para comprar materiales', 'Una mesa para su próximo proyecto', 'Un puesto en la cafetería', 'Una extensión eléctrica'],
    correcta: 0, evidencia: [[0, 1, 1]],
    explicacion: 'El afiche dice que el mejor proyecto ganará $50.000 para comprar materiales.'
  },
  {
    id: 'u3-caso-b-q04', habilidad: 'comparar_fuentes', codigo: COD.comparar_fuentes, tipo: 'elegir',
    enunciado: '¿Qué dato del afiche cambió el correo de Inspectoría?',
    opciones: ['El lugar de la feria', 'El horario de la feria', 'La fecha de la feria', 'El premio al mejor proyecto'],
    correcta: 0, evidencia: [[2, 0, 0]],
    explicacion: 'El afiche decía gimnasio; Inspectoría avisa que la feria se traslada al patio techado. El horario, en cambio, se mantiene.'
  },
  {
    id: 'u3-caso-b-q05', habilidad: 'comparar_fuentes', codigo: COD.comparar_fuentes, tipo: 'elegir',
    enunciado: '¿En qué coinciden el afiche y el correo de Inspectoría?',
    opciones: ['En el horario de la feria', 'En el lugar de la feria', 'En el número de puesto', 'En los materiales que hay que llevar'],
    correcta: 0, evidencia: [[2, 0, 1], [0, 0, 1]],
    explicacion: 'Inspectoría dice que el horario no cambia, así que sigue siendo el del afiche: de 10:00 a 13:00.'
  },
  {
    id: 'u3-caso-b-q06', habilidad: 'comparar_fuentes', codigo: COD.comparar_fuentes, tipo: 'clasificar',
    enunciado: '¿En qué documento aparece cada dato?',
    cajas: [{ id: 'inspectoria', titulo: 'Correo de Inspectoría' }, { id: 'chat', titulo: 'Chat del grupo' }],
    fichas: [
      { texto: 'La feria será en el patio techado.', caja: 'inspectoria' },
      { texto: 'Los puestos del 1 al 15 van junto a la cafetería.', caja: 'inspectoria' },
      { texto: 'Ignacio llegará a las 9:30.', caja: 'chat' },
      { texto: 'El grupo no llevará la lámpara.', caja: 'chat' }
    ],
    evidencia: [[2, 0, 0], [2, 1, 0], [3, 3, 0], [3, 1, 0]],
    explicacion: 'Inspectoría informa el cambio de lugar y dónde va cada puesto. En el chat, Ignacio menciona el patio, pero solo repite lo que leyó en el correo; lo propio del chat son las decisiones del grupo.'
  },
  {
    id: 'u3-caso-b-q07', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'evidencia',
    enunciado: '¿En qué parte del patio techado estará el puesto del grupo de Camila?',
    opciones: ['Junto a la cafetería', 'Junto a la biblioteca', 'Dentro del gimnasio', 'Frente a Inspectoría'],
    correcta: 0, evidencia: [[2, 1, 0], [1, 0, 1]],
    explicacion: 'Ningún documento lo dice directamente. Pero el grupo tiene el puesto 12 (Centro de Alumnos) y los puestos del 1 al 15 van junto a la cafetería (Inspectoría).'
  },
  {
    id: 'u3-caso-b-q08', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Por qué Ignacio les dice "Empiecen a armar sin mí"?',
    opciones: [
      'Porque llegará después de la hora en que hay que armar el puesto.',
      'Porque ya no quiere participar en la feria con el grupo.',
      'Porque está molesto porque no llevarán la lámpara.',
      'Porque no sabe dónde quedó el puesto del grupo.'
    ],
    correcta: 0, evidencia: [[3, 3, 0], [1, 1, 0]],
    explicacion: 'Los grupos deben llegar a las 9:15 para armar, pero Ignacio llegará a las 9:30. Por eso pide que comiencen sin él.'
  },
  {
    id: 'u3-caso-b-q09', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'evidencia',
    enunciado: '¿Por qué la feria se trasladó al patio techado?',
    opciones: [
      'Porque el gimnasio se usará para el ensayo de la licenciatura.',
      'Porque en el patio techado hay más enchufes.',
      'Porque se inscribieron demasiados grupos.',
      'Porque el Centro de Alumnos lo pidió en el afiche.'
    ],
    correcta: 0, evidencia: [[2, 0, 0]],
    explicacion: 'El correo de Inspectoría lo explica con "debido a que": el gimnasio se usará para el ensayo de la licenciatura.'
  },
  {
    id: 'u3-caso-b-q10', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'elegir',
    enunciado: '¿Por qué el grupo decidió no llevar la lámpara?',
    opciones: [
      'Porque en el patio no hay enchufes cerca.',
      'Porque la lámpara se echó a perder.',
      'Porque el afiche prohíbe usar aparatos.',
      'Porque Ignacio va a llegar tarde.'
    ],
    correcta: 0, evidencia: [[3, 1, 0]],
    explicacion: 'Rocío lo explica con "como": como en el patio no hay enchufes cerca, mejor no llevar la lámpara.'
  },
  {
    id: 'u3-caso-b-q11', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Para qué sirve el correo del Centro de Alumnos?',
    opciones: [
      'Para confirmar la inscripción del grupo y dar indicaciones para el día de la feria.',
      'Para avisar que la feria cambió de lugar por el ensayo de la licenciatura.',
      'Para invitar a toda la comunidad a visitar la feria del viernes.',
      'Para anunciar qué grupo ganó el premio al mejor proyecto.'
    ],
    correcta: 0, evidencia: [[1, 0, 0], [1, 1, 0]],
    explicacion: 'Confirma que el grupo quedó inscrito, le asigna un puesto y da indicaciones: la hora de llegada y la extensión eléctrica.'
  },
  {
    id: 'u3-caso-b-q12', habilidad: 'proposito', codigo: COD.proposito, tipo: 'elegir',
    enunciado: '¿Para qué se hizo el afiche?',
    opciones: [
      'Para invitar a la comunidad e informar los datos principales de la feria.',
      'Para avisar que la feria se trasladaba al patio techado.',
      'Para confirmar el puesto que le tocó a cada grupo.',
      'Para organizar el ensayo de la licenciatura.'
    ],
    correcta: 0, evidencia: [[0, 0, 0], [0, 0, 1]],
    explicacion: 'El afiche invita ("¡Ven a conocer…!") y da fecha, hora, lugar y reglas. El cambio de lugar llegó después, en otro documento.'
  },
  {
    id: 'u3-caso-b-q13', habilidad: 'integrar', codigo: COD.integrar, tipo: 'evidencia',
    enunciado: 'Con todo lo que leíste, ¿qué debe hacer Camila el viernes?',
    opciones: [
      'Llegar a las 9:15 al patio techado, junto a la cafetería, con el mantel y los carteles.',
      'Llegar a las 10:00 al gimnasio, con la lámpara y los almácigos para el puesto 12.',
      'Llegar a las 9:30 al patio techado, junto a la biblioteca, con una extensión eléctrica.',
      'Llegar a las 9:15 al gimnasio, al puesto 12, con el mantel y la lámpara.'
    ],
    correcta: 0, evidencia: [[1, 1, 0], [2, 0, 0], [2, 1, 0], [3, 2, 0]],
    explicacion: 'Hay que juntar la hora de llegada (Centro de Alumnos), el nuevo lugar y la ubicación del puesto (Inspectoría) y lo que Camila se comprometió a llevar (chat). Las 9:30 es la hora de Ignacio, no la de ella.'
  },
  {
    id: 'u3-caso-b-q14', habilidad: 'integrar', codigo: COD.integrar, tipo: 'elegir',
    enunciado: '¿Qué dato del afiche ya no sirve el viernes?',
    opciones: [
      'Que la feria será en el gimnasio.',
      'Que la feria empieza a las 10:00.',
      'Que cada grupo debe traer mantel y carteles.',
      'Que hay un premio al mejor proyecto.'
    ],
    correcta: 0, evidencia: [[2, 0, 0]],
    explicacion: 'El lugar cambió por el correo de Inspectoría. El horario, los materiales y el premio siguen igual.'
  }
]

export default {
  id: 'u3-caso',
  tipo: 'caso',
  titulo: 'El caso',
  tipoTexto: 'Desafío · 4 documentos',
  preguntasPorJugada: 10,
  habilidadesObligatorias: ['detalle_especifico', 'comparar_fuentes', 'inferencia', 'causa_efecto', 'proposito', 'integrar'],
  variantes: [a, b]
}
