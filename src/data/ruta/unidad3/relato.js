// src/data/ruta/unidad3/relato.js
// U3-01 · Nodo 4 · La historia (relato breve). 3 variantes, banco de 12 (8 por jugada).
// Habilidades obligatorias (2 preguntas cada una): secuencia, causa y efecto, inferencia, tono,
// detalle, caracterización con adjetivos (Unidad 1).
import { COD, tocar } from './codigos.js'

// ---------- Variante a: la banda en la fonda ----------
const a = {
  id: 'u3-relato-a',
  titulo: 'La segunda canción',
  parrafos: [
    [
      'Faltaban diez minutos para que la banda Los Atrasados subiera al escenario de la fonda del liceo, y Tomás no podía quedarse quieto.',
      'Golpeaba las baquetas contra sus rodillas, se arreglaba la gorra una y otra vez y miraba a cada rato el patio lleno de gente.',
      'Era la primera vez que tocaban frente a todo el liceo, y no solo frente a su curso.',
      'Su mamá y su hermana chica estaban en la primera fila, y eso lo ponía todavía más nervioso.'
    ],
    [
      'Javiera, la vocalista, en cambio, parecía tranquila.',
      'Se sentó a su lado y le recordó que habían ensayado las tres canciones durante dos meses, todos los jueves después de clases.',
      '—Si te equivocas, sigue tocando —le dijo—. Nadie se va a dar cuenta si no te detienes.',
      'Pedro, el guitarrista, callado y concentrado como siempre, afinaba su guitarra por cuarta vez.'
    ],
    [
      'Cuando el animador los presentó, el patio se llenó de aplausos.',
      'La primera canción salió mejor de lo que esperaban.',
      'Pero a la mitad de la segunda, una baqueta se le resbaló a Tomás de la mano y rodó por el escenario.',
      'Por un segundo sintió que todo el patio lo miraba.',
      'Le subió un calor a la cara y, por un instante, pensó en dejar de tocar.'
    ],
    [
      'Entonces recordó las palabras de Javiera.',
      'Sin buscar la baqueta, siguió marcando el ritmo con la que le quedaba, mientras Pedro alargaba un solo de guitarra para darle tiempo.',
      'Al final de la canción, un niño de primero básico subió corriendo al escenario y le devolvió la baqueta.',
      'El público aplaudió todavía más fuerte.'
    ],
    [
      'Esa noche, mientras guardaban los instrumentos, Tomás se dio cuenta de que ya no le temblaban las manos.',
      '—¿Cuándo es la próxima? —preguntó, sonriendo.',
      'Javiera se rió y le dijo que primero tenían que aprender una canción nueva.'
    ]
  ]
}
a.banco = [
  {
    id: 'u3-relato-a-q01', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'ordenar',
    enunciado: 'Ordena los hechos del relato.',
    elementos: [
      'Tomás espera nervioso antes de subir al escenario.',
      'Javiera le recuerda cuánto han ensayado.',
      'A Tomás se le cae una baqueta.',
      'Un niño le devuelve la baqueta.'
    ],
    evidencia: [[0, 0], [1, 1], [2, 2], [3, 2]],
    explicacion: 'Primero la espera (párrafo 1), luego el consejo de Javiera (párrafo 2), la caída de la baqueta en la segunda canción (párrafo 3) y, al final de esa canción, el niño la devuelve (párrafo 4).'
  },
  {
    id: 'u3-relato-a-q02', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'elegir',
    enunciado: '¿Qué hizo Tomás justo después de que se le cayera la baqueta?',
    opciones: [
      'Siguió tocando con la baqueta que le quedaba.',
      'Esperó a que un niño le devolviera la baqueta.',
      'Le pidió a Javiera que dejara de cantar.',
      'Se bajó del escenario a buscar la baqueta.'
    ],
    correcta: 0, evidencia: [[3, 0], [3, 1]],
    explicacion: 'Recordó el consejo de Javiera y siguió tocando sin buscar la baqueta. El niño se la devolvió recién al terminar la canción.'
  },
  {
    id: 'u3-relato-a-q03', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'evidencia',
    enunciado: '¿Por qué Pedro alargó su solo de guitarra?',
    opciones: [
      'Para darle tiempo a Tomás después de que se le cayera la baqueta.',
      'Porque el público le pidió que tocara otra canción más.',
      'Porque se dio cuenta de que había afinado mal la guitarra.',
      'Porque se le olvidó cómo terminaba la segunda canción.'
    ],
    correcta: 0, evidencia: [[3, 1]],
    explicacion: 'El párrafo 4 lo dice: Pedro alargaba el solo "para darle tiempo" a Tomás.'
  },
  {
    id: 'u3-relato-a-q04', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'elegir',
    enunciado: '¿Qué ayudó a Tomás a no detenerse cuando se le cayó la baqueta?',
    opciones: [
      'Recordar el consejo que le había dado Javiera.',
      'Que el niño le devolvió la baqueta al tiro.',
      'Que el público dejó de mirarlo enseguida.',
      'Que Pedro le prestó una baqueta de repuesto.'
    ],
    correcta: 0, evidencia: [[3, 0], [1, 2]],
    explicacion: '"Entonces recordó las palabras de Javiera": ella le había dicho que, si se equivocaba, siguiera tocando.'
  },
  {
    id: 'u3-relato-a-q05', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Cómo se sentía Tomás antes de subir al escenario?',
    opciones: ['Nervioso', 'Aburrido', 'Enojado', 'Confiado'],
    correcta: 0, evidencia: [[0, 0], [0, 1]],
    explicacion: 'El texto no usa la palabra "nervioso", pero lo muestra: no podía quedarse quieto, golpeaba las baquetas y se arreglaba la gorra una y otra vez.'
  },
  {
    id: 'u3-relato-a-q06', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'evidencia',
    enunciado: '¿Qué muestra la pregunta final de Tomás: "¿Cuándo es la próxima?"?',
    opciones: [
      'Que perdió el miedo y quiere volver a tocar.',
      'Que no sabía la fecha de la próxima fonda.',
      'Que quiere salirse de la banda.',
      'Que está molesto con Javiera.'
    ],
    correcta: 0, evidencia: [[4, 0], [4, 1]],
    explicacion: 'Ya no le temblaban las manos y pregunta sonriendo por la próxima presentación: el nervio se convirtió en ganas de repetir.'
  },
  {
    id: 'u3-relato-a-q07', habilidad: 'tono', codigo: COD.tono, tipo: 'elegir',
    enunciado: '¿Cuál es el tono del final del relato?',
    opciones: ['Alegre y satisfecho', 'Triste y desanimado', 'Tenso y amenazante', 'Burlón'],
    correcta: 0, evidencia: [[3, 3], [4, 1]],
    explicacion: 'El público aplaude más fuerte y Tomás termina sonriendo y preguntando por la próxima vez: el final es alegre.'
  },
  {
    id: 'u3-relato-a-q08', habilidad: 'tono', codigo: COD.tono, tipo: 'elegir',
    enunciado: '¿Cómo cambia el ambiente a lo largo del relato?',
    opciones: [
      'Pasa de los nervios y la tensión al alivio y la alegría.',
      'Pasa de la alegría del comienzo a la tristeza del final.',
      'Pasa de la calma del ensayo al enojo entre los músicos.',
      'Se mantiene igual de tenso desde el inicio hasta el final.'
    ],
    correcta: 0, evidencia: [[0, 0], [2, 3], [4, 0]],
    explicacion: 'Al principio hay nervios y, cuando cae la baqueta, tensión. Al final hay aplausos, sonrisas y alivio.'
  },
  {
    id: 'u3-relato-a-q09', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Cuántas canciones había ensayado la banda?',
    opciones: ['Tres', 'Dos', 'Cuatro', 'Una'],
    correcta: 0, evidencia: [[1, 1]],
    explicacion: 'Javiera le recuerda que ensayaron las tres canciones. El dos aparece por los meses de ensayo y el cuatro, por las veces que Pedro afinó.'
  },
  {
    id: 'u3-relato-a-q10', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'La banda ensayaba los viernes después de clases.',
    correcta: false, evidencia: [[1, 1]],
    explicacion: 'Es falso. Ensayaban todos los jueves después de clases.'
  },
  {
    id: 'u3-relato-a-q11', habilidad: 'caracterizacion', codigo: COD.caracterizacion, tipo: 'elegir',
    enunciado: '¿Qué adjetivo describe mejor a Javiera antes de la presentación?',
    opciones: ['Tranquila', 'Nerviosa', 'Distraída', 'Asustada'],
    correcta: 0, evidencia: [[1, 0], [1, 2]],
    explicacion: 'El texto dice que Javiera "en cambio, parecía tranquila", y además calma a Tomás con un consejo.'
  },
  {
    id: 'u3-relato-a-q12', habilidad: 'caracterizacion', codigo: COD.caracterizacion, tipo: 'tocar',
    enunciado: 'Toca los dos adjetivos que describen a Pedro.',
    ...tocar(a.parrafos[1][3], ['callado', 'concentrado']),
    evidencia: [[1, 3]],
    explicacion: '"Callado" y "concentrado" dicen cómo es Pedro. "Guitarrista" nombra lo que hace en la banda: es un sustantivo.'
  }
]

// ---------- Variante b: el perro de la feria ----------
const b = {
  id: 'u3-relato-b',
  titulo: 'Canela',
  parrafos: [
    [
      'El domingo, la feria de la calle Los Aromos estaba repleta, como siempre.',
      'Doña Elena acomodaba los tomates en su puesto cuando sintió algo húmedo en el tobillo.',
      'Era un perro café, pequeño y flaco, con un collar rojo pero sin placa.',
      'Temblaba, aunque esa mañana no hacía frío.',
      'Doña Elena llevaba treinta años vendiendo en esa feria y nunca había visto a ese perro por el barrio.'
    ],
    [
      '—¿Y tú de quién eres? —le preguntó, agachándose.',
      'El perro movió la cola, pero no se alejó de su puesto en toda la mañana.',
      'Doña Elena le dio agua en un pocillo y un pedazo de pan, y le puso Canela por el color de su pelo.',
      'Varios feriantes le dijeron que lo llevara a la perrera, pero ella prefirió esperar.',
      'Cada vez que alguien se acercaba al puesto, el perro levantaba la cabeza, como si esperara a alguien en particular.'
    ],
    [
      'Cerca del mediodía, un niño de unos diez años recorría los puestos con un papel en la mano.',
      'Tenía los ojos rojos y la voz cortada.',
      'Les mostraba a todos una fotocopia con la foto de un perro y una palabra escrita con plumón: "Perdido".',
      'Cuando llegó al puesto de doña Elena, el perro salió disparado hacia él y empezó a saltarle encima.'
    ],
    [
      '—¡Toby! —gritó el niño, abrazándolo tan fuerte que casi lo bota.',
      'Se llamaba Benjamín y vivía a cinco cuadras.',
      'Le contó que Toby se había escapado el día anterior, asustado por los fuegos artificiales de un cumpleaños.',
      'Doña Elena sonrió y le regaló una bolsa de tomates para su mamá.'
    ],
    [
      'Desde ese domingo, Benjamín y Toby pasan cada semana a saludarla.',
      'Y doña Elena, aunque sabe que se llama Toby, todavía le dice Canela.',
      'A los clientes les cuenta, muy seria, que es su ayudante de los domingos.'
    ]
  ]
}
b.banco = [
  {
    id: 'u3-relato-b-q01', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'ordenar',
    enunciado: 'Ordena los hechos según los cuenta el relato.',
    elementos: [
      'El perro llega al puesto de doña Elena.',
      'Doña Elena le da agua y pan.',
      'Benjamín recorre la feria con la foto del perro.',
      'El perro corre hacia Benjamín.'
    ],
    evidencia: [[0, 1], [1, 2], [2, 0], [2, 3]],
    explicacion: 'El perro aparece en la mañana, doña Elena lo cuida, al mediodía llega Benjamín buscándolo y el perro lo reconoce.'
  },
  {
    id: 'u3-relato-b-q02', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'evidencia',
    enunciado: '¿Qué ocurrió primero en la historia, aunque el relato lo cuenta casi al final?',
    opciones: [
      'Toby se escapó, asustado por unos fuegos artificiales.',
      'Doña Elena le puso al perro el nombre de Canela.',
      'Benjamín recorrió los puestos con una fotocopia.',
      'Los feriantes le recomendaron llevarlo a la perrera.'
    ],
    correcta: 0, evidencia: [[3, 2]],
    explicacion: 'Toby se escapó "el día anterior", es decir, antes de todo lo que pasa en la feria. El relato lo cuenta después, cuando Benjamín lo explica.'
  },
  {
    id: 'u3-relato-b-q03', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'elegir',
    enunciado: '¿Por qué se escapó Toby?',
    opciones: [
      'Porque se asustó con los fuegos artificiales de un cumpleaños.',
      'Porque tenía hambre y olió los alimentos de la feria.',
      'Porque su collar no tenía una placa con su nombre.',
      'Porque Benjamín lo había dejado solo en la calle.'
    ],
    correcta: 0, evidencia: [[3, 2]],
    explicacion: 'Benjamín cuenta que Toby se escapó asustado por los fuegos artificiales de un cumpleaños.'
  },
  {
    id: 'u3-relato-b-q04', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'elegir',
    enunciado: '¿Por qué doña Elena le puso "Canela" al perro?',
    opciones: ['Por el color de su pelo', 'Porque así decía su collar', 'Porque Benjamín se lo dijo', 'Porque le gusta la canela'],
    correcta: 0, evidencia: [[1, 2]],
    explicacion: 'El párrafo 2 dice que le puso Canela por el color de su pelo. El collar no tenía placa y Benjamín llegó después.'
  },
  {
    id: 'u3-relato-b-q05', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'evidencia',
    enunciado: '¿Por qué el perro temblaba, aunque no hacía frío?',
    opciones: [
      'Porque estaba asustado después de perderse.',
      'Porque estaba enfermo de algo grave.',
      'Porque doña Elena lo había retado.',
      'Porque se había mojado en la feria.'
    ],
    correcta: 0, evidencia: [[0, 3], [3, 2]],
    explicacion: 'Si no hacía frío, el temblor tenía otra causa. Más adelante sabemos que escapó asustado y pasó la noche perdido: temblaba de miedo.'
  },
  {
    id: 'u3-relato-b-q06', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Cómo se sentía Benjamín mientras recorría los puestos?',
    opciones: ['Triste y preocupado', 'Feliz y tranquilo', 'Aburrido', 'Enojado con los feriantes'],
    correcta: 0, evidencia: [[2, 1]],
    explicacion: 'Tenía "los ojos rojos y la voz cortada": son señales de que había llorado y estaba preocupado por su perro.'
  },
  {
    id: 'u3-relato-b-q07', habilidad: 'tono', codigo: COD.tono, tipo: 'elegir',
    enunciado: '¿Cuál es el tono del momento en que Benjamín encuentra a Toby?',
    opciones: ['Emocionado y alegre', 'Triste y serio', 'Misterioso', 'Indiferente'],
    correcta: 0, evidencia: [[2, 3], [3, 0]],
    explicacion: 'El perro sale disparado, le salta encima y Benjamín lo abraza gritando su nombre: es un momento de mucha alegría.'
  },
  {
    id: 'u3-relato-b-q08', habilidad: 'tono', codigo: COD.tono, tipo: 'elegir',
    enunciado: '¿Qué tono tiene la última oración del relato?',
    opciones: ['Tierno, con un toque de humor', 'Serio y de reproche', 'Triste y nostálgico', 'De suspenso'],
    correcta: 0, evidencia: [[4, 1]],
    explicacion: 'Doña Elena sabe el nombre real del perro, pero sigue llamándolo Canela: es un gesto de cariño que da un toque gracioso al final.'
  },
  {
    id: 'u3-relato-b-q09', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿A cuántas cuadras de la feria vivía Benjamín?',
    opciones: ['A cinco', 'A diez', 'A dos', 'A tres'],
    correcta: 0, evidencia: [[3, 1]],
    explicacion: 'El párrafo 4 dice que vivía a cinco cuadras. Diez es la edad aproximada de Benjamín.'
  },
  {
    id: 'u3-relato-b-q10', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'El perro llegó con una placa que decía su nombre.',
    correcta: false, evidencia: [[0, 2]],
    explicacion: 'Es falso. Tenía un collar rojo, pero sin placa.'
  },
  {
    id: 'u3-relato-b-q11', habilidad: 'caracterizacion', codigo: COD.caracterizacion, tipo: 'tocar',
    enunciado: 'Toca los dos adjetivos que describen el tamaño y el cuerpo del perro.',
    ...tocar(b.parrafos[0][2], ['pequeño', 'flaco']),
    evidencia: [[0, 2]],
    explicacion: '"Pequeño" describe su tamaño y "flaco", su cuerpo. "Café" también es un adjetivo, pero describe su color.'
  },
  {
    id: 'u3-relato-b-q12', habilidad: 'caracterizacion', codigo: COD.caracterizacion, tipo: 'elegir',
    enunciado: '¿Qué adjetivo describe mejor a doña Elena en este relato?',
    opciones: ['Bondadosa', 'Impaciente', 'Egoísta', 'Distraída'],
    correcta: 0, evidencia: [[1, 2], [1, 3], [3, 3]],
    explicacion: 'Cuida al perro, decide esperar en vez de llevarlo a la perrera y le regala tomates a Benjamín: es bondadosa.'
  }
]

// ---------- Variante c: la final bajo la lluvia ----------
const c = {
  id: 'u3-relato-c',
  titulo: 'La cancha de nuestro lado',
  parrafos: [
    [
      'El día de la final del campeonato comunal amaneció con un cielo gris oscuro.',
      'A las tres de la tarde, cuando Las Gaviotas salieron a la cancha, ya llovía con fuerza y el pasto sintético estaba lleno de pozas.',
      'Antonia, la arquera, se puso los guantes con cuidado y miró al otro equipo: eran más altas y no habían perdido ningún partido en todo el año.',
      'Aun así, todas sabían que era el partido más importante que habían jugado.'
    ],
    [
      'El primer tiempo fue difícil.',
      'La pelota se frenaba en el agua y las jugadoras resbalaban a cada rato.',
      'A los quince minutos, las rivales marcaron un gol de cabeza, y la barra contraria cantó tan fuerte que Antonia casi no escuchó las instrucciones de don Hugo, el entrenador.',
      'Antes del descanso, Antonia todavía tuvo que tirarse dos veces a los pies de una delantera para evitar el segundo gol.'
    ],
    [
      'En el entretiempo, don Hugo no las retó por el gol.',
      'Les pidió que dejaran de llevar la pelota por el suelo y que la lanzaran por arriba, donde el agua no la detenía.',
      '—Ellas juegan bonito cuando la cancha está seca —dijo—. Hoy la cancha está de nuestro lado.'
    ],
    [
      'En el segundo tiempo, Las Gaviotas cambiaron su forma de jugar.',
      'Con un pase largo, Camila empató a los diez minutos, y faltando poco para el final, Rocío anotó el segundo gol después de un rebote.',
      'Las rivales atacaron desesperadas en los últimos minutos, pero Antonia, rápida y valiente, se lanzó al barro dos veces para atrapar la pelota.'
    ],
    [
      'Cuando sonó el pitazo final, nadie se acordaba de la lluvia.',
      'Empapadas y cubiertas de barro, las jugadoras levantaron la copa mientras sus familias gritaban desde las graderías.',
      'Don Hugo, con la gorra chorreando agua, solo repetía en voz baja: —Les dije que la cancha estaba de nuestro lado.'
    ]
  ]
}
c.banco = [
  {
    id: 'u3-relato-c-q01', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'ordenar',
    enunciado: 'Ordena los hechos del partido.',
    elementos: [
      'Las rivales marcan un gol de cabeza.',
      'Don Hugo les pide lanzar la pelota por arriba.',
      'Camila empata el partido.',
      'Rocío anota el segundo gol.'
    ],
    evidencia: [[1, 2], [2, 1], [3, 1]],
    explicacion: 'El gol rival es en el primer tiempo, el consejo en el entretiempo, y los goles de Camila y Rocío en el segundo tiempo, en ese orden.'
  },
  {
    id: 'u3-relato-c-q02', habilidad: 'secuencia', codigo: COD.secuencia, tipo: 'elegir',
    enunciado: '¿En qué momento cambió la forma de jugar de Las Gaviotas?',
    opciones: ['Después del entretiempo', 'Antes de que empezara el partido', 'Después del gol de Rocío', 'En los últimos minutos'],
    correcta: 0, evidencia: [[2, 0], [3, 0]],
    explicacion: 'Don Hugo les dio la indicación en el entretiempo, y en el segundo tiempo cambiaron su forma de jugar.'
  },
  {
    id: 'u3-relato-c-q03', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'evidencia',
    enunciado: '¿Por qué don Hugo pidió lanzar la pelota por arriba?',
    opciones: [
      'Porque el agua frenaba la pelota en el suelo.',
      'Porque las rivales eran más bajas que ellas.',
      'Porque Antonia quería tener menos trabajo.',
      'Porque la barra contraria cantaba muy fuerte.'
    ],
    correcta: 0, evidencia: [[2, 1], [1, 1]],
    explicacion: 'Pidió lanzarla por arriba "donde el agua no la detenía": en el suelo, la pelota se frenaba en las pozas. Además, las rivales eran más altas, no más bajas.'
  },
  {
    id: 'u3-relato-c-q04', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'elegir',
    enunciado: '¿Por qué Antonia casi no escuchó las instrucciones del entrenador?',
    opciones: [
      'Porque la barra contraria cantaba muy fuerte.',
      'Porque la lluvia caía con mucha fuerza.',
      'Porque estaba lejos del banco de su equipo.',
      'Porque tenía puestos los guantes de arquera.'
    ],
    correcta: 0, evidencia: [[1, 2]],
    explicacion: 'El párrafo 2 dice que la barra contraria cantó tan fuerte que Antonia casi no escuchó a don Hugo.'
  },
  {
    id: 'u3-relato-c-q05', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'evidencia',
    enunciado: '¿Qué quiso decir don Hugo con "Hoy la cancha está de nuestro lado"?',
    opciones: [
      'Que la lluvia perjudicaba más al otro equipo, que juega mejor en cancha seca.',
      'Que en el segundo tiempo les tocaba el lado de la cancha con menos agua.',
      'Que el árbitro del partido iba a favorecer a su equipo.',
      'Que el partido se iba a suspender por la lluvia.'
    ],
    correcta: 0, evidencia: [[2, 2]],
    explicacion: 'Don Hugo dice que las rivales juegan bonito cuando la cancha está seca. Con lluvia, ese juego no funciona y su equipo puede aprovecharlo.'
  },
  {
    id: 'u3-relato-c-q06', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Por qué el triunfo de Las Gaviotas fue tan especial?',
    opciones: [
      'Porque vencieron a un equipo que no había perdido en todo el año.',
      'Porque era el primer partido que jugaban en toda la temporada.',
      'Porque Antonia, la arquera, anotó el gol del triunfo.',
      'Porque jugaron toda la final sin su entrenador.'
    ],
    correcta: 0, evidencia: [[0, 2]],
    explicacion: 'Al inicio se cuenta que las rivales no habían perdido en todo el año. Ganarles en una final, y remontando, hace especial el triunfo.'
  },
  {
    id: 'u3-relato-c-q07', habilidad: 'tono', codigo: COD.tono, tipo: 'elegir',
    enunciado: '¿Cuál es el tono del primer tiempo del partido?',
    opciones: ['Tenso y difícil', 'Alegre y relajado', 'Gracioso', 'Tranquilo'],
    correcta: 0, evidencia: [[1, 0], [1, 2]],
    explicacion: 'El texto lo dice: "El primer tiempo fue difícil". Las jugadoras resbalan, reciben un gol y la barra rival las presiona.'
  },
  {
    id: 'u3-relato-c-q08', habilidad: 'tono', codigo: COD.tono, tipo: 'elegir',
    enunciado: '¿Qué tono tiene el final del relato?',
    opciones: ['De celebración', 'De tristeza', 'De miedo', 'De enojo'],
    correcta: 0, evidencia: [[4, 0], [4, 1]],
    explicacion: 'Las jugadoras levantan la copa y sus familias gritan desde las graderías: es un final de celebración.'
  },
  {
    id: 'u3-relato-c-q09', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Quién marcó el gol del empate?',
    opciones: ['Camila', 'Rocío', 'Antonia', 'Una jugadora rival'],
    correcta: 0, evidencia: [[3, 1]],
    explicacion: 'Camila empató a los diez minutos del segundo tiempo; Rocío marcó el segundo gol y Antonia es la arquera.'
  },
  {
    id: 'u3-relato-c-q10', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'La final empezó a las tres de la tarde.',
    correcta: true, evidencia: [[0, 1]],
    explicacion: 'Es verdadero. El párrafo 1 dice que Las Gaviotas salieron a la cancha a las tres de la tarde.'
  },
  {
    id: 'u3-relato-c-q11', habilidad: 'caracterizacion', codigo: COD.caracterizacion, tipo: 'tocar',
    enunciado: 'Toca los dos adjetivos que describen a Antonia.',
    ...tocar(c.parrafos[3][2], ['rápida', 'valiente']),
    evidencia: [[3, 2]],
    explicacion: '"Rápida" y "valiente" describen a Antonia. "Desesperadas" también es un adjetivo, pero describe a las rivales.'
  },
  {
    id: 'u3-relato-c-q12', habilidad: 'caracterizacion', codigo: COD.caracterizacion, tipo: 'elegir',
    enunciado: '¿Cómo describirías a don Hugo por lo que hace en el entretiempo?',
    opciones: [
      'Astuto, porque busca la manera de aprovechar la lluvia.',
      'Distraído, porque no presta atención al partido.',
      'Enojado, porque reta a sus jugadoras por el gol.',
      'Inseguro, porque no sabe qué decirles.'
    ],
    correcta: 0, evidencia: [[2, 0], [2, 1], [2, 2]],
    explicacion: 'No las reta: les propone un cambio que aprovecha las condiciones de la cancha. Eso muestra que es astuto.'
  }
]

export default {
  id: 'u3-relato',
  tipo: 'lectura',
  titulo: 'La historia',
  tipoTexto: 'Relato breve',
  preguntasPorJugada: 8,
  habilidadesObligatorias: ['secuencia', 'causa_efecto', 'inferencia', 'tono', 'detalle_especifico', 'caracterizacion'],
  variantes: [a, b, c]
}
