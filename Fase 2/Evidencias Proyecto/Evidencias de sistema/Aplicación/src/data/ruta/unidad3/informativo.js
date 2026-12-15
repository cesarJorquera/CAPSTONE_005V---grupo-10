// src/data/ruta/unidad3/informativo.js
// U3-01 · Nodo 2 · Para saber más (texto informativo). 3 variantes, banco de 12 (8 por jugada).
// Habilidades obligatorias (2 preguntas cada una): idea principal, idea de un párrafo, detalle,
// causa y efecto, inferencia, vocabulario en contexto.
import { COD, tocar } from './codigos.js'

const IDEA_O_DETALLE = [{ id: 'idea', titulo: 'Idea principal de un párrafo' }, { id: 'detalle', titulo: 'Detalle' }]

// ---------- Variante a: abejas ----------
const a = {
  id: 'u3-informativo-a',
  titulo: '¿Por qué las abejas son tan importantes para los cultivos?',
  parrafos: [
    [
      'Cuando una abeja visita una flor para alimentarse de su néctar, el polen se pega a los pelos de su cuerpo.',
      'Al volar a otra flor de la misma especie, parte de ese polen cae sobre ella y la fecunda.',
      'Este proceso se llama polinización, y sin él muchas plantas no podrían formar frutos ni semillas.',
      'Las abejas no lo hacen a propósito: solo buscan alimento, pero al moverse de flor en flor cumplen una tarea fundamental para la naturaleza.'
    ],
    [
      'Una gran parte de los alimentos que comemos depende, en mayor o menor medida, de la polinización que hacen los insectos.',
      'Entre ellos están las manzanas, las cerezas, los arándanos, las paltas y muchas hortalizas.',
      'Por esta razón, algunos agricultores arriendan colmenas y las instalan en sus huertos durante la floración.',
      'Hay plantas, como el trigo o el maíz, que no necesitan insectos, porque el viento transporta su polen.'
    ],
    [
      'Sin embargo, en varias partes del mundo las poblaciones de abejas han disminuido.',
      'Los científicos señalan varias causas que actúan juntas: el uso de pesticidas, la pérdida de flores silvestres, algunas enfermedades y los cambios en el clima.',
      'Cuando faltan polinizadores, los árboles frutales producen menos y sus frutos pueden ser más pequeños o deformes.',
      'Además, sin flores silvestres, las abejas tienen menos alimento en las épocas en que los cultivos no están florecidos.'
    ],
    [
      'Proteger a las abejas no es solo tarea de los agricultores.',
      'En una casa o un liceo se puede ayudar plantando flores nativas, evitando los insecticidas en el jardín y dejando un recipiente con agua y piedras para que puedan beber sin ahogarse.',
      'Son acciones pequeñas, pero, sumadas, ayudan a que estos insectos sigan haciendo un trabajo del que dependen tantos alimentos.'
    ]
  ]
}
a.banco = [
  {
    id: 'u3-informativo-a-q01', habilidad: 'idea_principal', codigo: COD.idea_principal, tipo: 'elegir',
    enunciado: '¿Cuál es la idea principal del texto?',
    opciones: [
      'Las abejas son clave para producir muchos alimentos, pero están disminuyendo y es posible ayudarlas.',
      'Las abejas se alimentan del néctar de las flores y llevan polen pegado en los pelos de su cuerpo.',
      'Algunos agricultores arriendan colmenas para que sus huertos den más frutos durante la floración.',
      'Los pesticidas son la única razón por la que hoy existen menos abejas en el mundo.'
    ],
    correcta: 0, evidencia: [[1, 0], [2, 0], [3, 0]],
    explicacion: 'El texto explica qué hacen las abejas, por qué importan para los alimentos, que están disminuyendo y cómo ayudarlas. La segunda y la tercera alternativa son detalles; la cuarta es falsa, porque el texto nombra varias causas.'
  },
  {
    id: 'u3-informativo-a-q02', habilidad: 'idea_principal', codigo: COD.idea_principal, tipo: 'elegir',
    enunciado: '¿Cuál sería el mejor título alternativo para este texto?',
    opciones: [
      'Las abejas: polinizadoras de nuestros alimentos',
      'Cómo instalar una colmena en un huerto',
      'Recetas con manzanas, cerezas y arándanos',
      'Las enfermedades más comunes de los insectos'
    ],
    correcta: 0, evidencia: [[0, 2], [1, 0]],
    explicacion: 'Un buen título resume el tema de todo el texto: el papel de las abejas en la polinización de los alimentos. Los otros títulos toman un detalle o hablan de algo que el texto no trata.'
  },
  {
    id: 'u3-informativo-a-q03', habilidad: 'idea_parrafo', codigo: COD.idea_parrafo, tipo: 'elegir',
    enunciado: '¿Cuál es la idea principal del párrafo 3?',
    opciones: [
      'Las abejas están disminuyendo por varias causas, y eso afecta a los cultivos.',
      'Los pesticidas se usan en muchos países del mundo para proteger los cultivos.',
      'Los frutos pequeños o deformes no se pueden vender en los mercados.',
      'El clima está cambiando en distintas partes del planeta.'
    ],
    correcta: 0, evidencia: [[2, 0], [2, 2]],
    explicacion: 'El párrafo 3 abre con la idea central (las abejas han disminuido) y luego da sus causas y sus efectos en los frutales. Los pesticidas y el clima son solo algunas de las causas.'
  },
  {
    id: 'u3-informativo-a-q04', habilidad: 'idea_parrafo', codigo: COD.idea_parrafo, tipo: 'clasificar',
    enunciado: 'Clasifica cada frase: ¿es la idea principal de un párrafo o es un detalle?',
    cajas: IDEA_O_DETALLE,
    fichas: [
      { texto: 'Muchos alimentos dependen de la polinización de los insectos.', caja: 'idea' },
      { texto: 'Algunos agricultores arriendan colmenas.', caja: 'detalle' },
      { texto: 'Proteger a las abejas también es tarea de las personas comunes.', caja: 'idea' },
      { texto: 'Se puede dejar agua con piedras para que las abejas beban.', caja: 'detalle' }
    ],
    evidencia: [[1, 0], [1, 2], [3, 0], [3, 1]],
    explicacion: 'Las ideas principales resumen de qué trata cada párrafo (el 2 y el 4). Las colmenas arrendadas y el agua con piedras son ejemplos que apoyan esas ideas.'
  },
  {
    id: 'u3-informativo-a-q05', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: 'Según el texto, ¿dónde se pega el polen?',
    opciones: ['En los pelos del cuerpo de la abeja', 'En las alas de la abeja', 'En el néctar de la flor', 'En las semillas de la fruta'],
    correcta: 0, evidencia: [[0, 0]],
    explicacion: 'La primera oración del texto dice que el polen se pega a los pelos del cuerpo de la abeja.'
  },
  {
    id: 'u3-informativo-a-q06', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'El texto menciona las paltas entre los alimentos que dependen de la polinización.',
    correcta: true, evidencia: [[1, 1]],
    explicacion: 'Es verdadero. Las paltas aparecen en la lista del párrafo 2, junto con las manzanas, las cerezas y los arándanos.'
  },
  {
    id: 'u3-informativo-a-q07', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'evidencia',
    enunciado: '¿Por qué algunos agricultores instalan colmenas en sus huertos?',
    opciones: [
      'Porque muchos de sus cultivos dependen de la polinización para dar frutos.',
      'Porque las abejas eliminan las plagas que dañan a los árboles frutales.',
      'Porque así producen miel para vender durante la época de floración.',
      'Porque las colmenas protegen a los árboles de los cambios del clima.'
    ],
    correcta: 0, evidencia: [[1, 0], [1, 2]],
    explicacion: '"Por esta razón" une la instalación de colmenas con la idea anterior: muchos alimentos dependen de la polinización. El texto no habla de plagas, de vender miel ni de proteger del clima.'
  },
  {
    id: 'u3-informativo-a-q08', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'elegir',
    enunciado: 'Según el texto, ¿qué pasa cuando faltan polinizadores?',
    opciones: [
      'Los árboles frutales producen menos y sus frutos pueden ser más pequeños.',
      'Las flores silvestres desaparecen poco a poco de los campos.',
      'Los agricultores dejan de usar pesticidas en sus huertos.',
      'Las abejas que quedan se enferman con más facilidad.'
    ],
    correcta: 0, evidencia: [[2, 2]],
    explicacion: 'El final del párrafo 3 dice que, cuando faltan polinizadores, los frutales producen menos y sus frutos pueden ser pequeños o deformes. Las flores silvestres y las enfermedades aparecen como causas, no como efectos.'
  },
  {
    id: 'u3-informativo-a-q09', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Para qué sirven las piedras en el recipiente con agua?',
    opciones: [
      'Para que las abejas tengan dónde pararse mientras beben.',
      'Para que el agua se mantenga fresca durante el día.',
      'Para que el viento no vuelque el recipiente.',
      'Para que las abejas encuentren polen cerca del agua.'
    ],
    correcta: 0, evidencia: [[3, 1]],
    explicacion: 'El texto dice que el agua con piedras sirve para que puedan beber sin ahogarse. Se deduce que las piedras les dan un lugar donde apoyarse.'
  },
  {
    id: 'u3-informativo-a-q10', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'evidencia',
    enunciado: '¿Qué le pasaría probablemente a un huerto de cerezos en un lugar donde casi no quedan abejas?',
    opciones: [
      'Daría menos cerezas, y algunas podrían ser pequeñas o deformes.',
      'Daría más cerezas, porque nadie se comería sus flores.',
      'Sus árboles se secarían en pocas semanas.',
      'Sus cerezas tendrían más semillas que lo normal.'
    ],
    correcta: 0, evidencia: [[2, 2], [1, 1]],
    explicacion: 'Las cerezas dependen de la polinización (párrafo 2) y, cuando faltan polinizadores, los frutales producen menos y peores frutos (párrafo 3). Juntando ambos datos se llega a la respuesta.'
  },
  {
    id: 'u3-informativo-a-q11', habilidad: 'vocabulario', codigo: COD.vocabulario, tipo: 'elegir',
    cita: { parrafo: 2, texto: 'Por esta razón, algunos agricultores arriendan colmenas y las instalan en sus huertos durante la floración.' },
    enunciado: 'En esta oración, ¿qué significa "floración"?',
    opciones: ['La época en que las plantas tienen flores', 'El momento de la cosecha', 'El riego de los árboles', 'La venta de las frutas'],
    correcta: 0, evidencia: [[1, 2]],
    explicacion: '"Floración" viene de "flor": es la época en que las plantas florecen. Tiene sentido, porque es cuando las abejas pueden polinizar.'
  },
  {
    id: 'u3-informativo-a-q12', habilidad: 'vocabulario', codigo: COD.vocabulario, tipo: 'elegir',
    cita: { parrafo: 3, texto: 'Sin embargo, en varias partes del mundo las poblaciones de abejas han disminuido.' },
    enunciado: '¿Qué palabra podría reemplazar a "disminuido" sin cambiar el sentido?',
    opciones: ['reducido', 'aumentado', 'emigrado', 'enfermado'],
    correcta: 0, evidencia: [[2, 0]],
    explicacion: '"Disminuir" es hacerse menos. "Reducido" significa lo mismo. "Aumentado" es lo contrario, y las otras dos cambian el sentido.'
  }
]

// ---------- Variante b: paneles solares ----------
const b = {
  id: 'u3-informativo-b',
  titulo: '¿Cómo funcionan los paneles solares de una casa?',
  parrafos: [
    [
      'En muchos techos de Chile se ven placas oscuras y brillantes que apuntan hacia el cielo: son paneles solares fotovoltaicos.',
      'Su trabajo es transformar la luz del sol en electricidad, sin hacer ruido y sin quemar ningún combustible.',
      'Por eso se consideran una forma de energía limpia y renovable.',
      'En los últimos años, su uso ha crecido tanto en viviendas como en colegios, consultorios y edificios públicos.'
    ],
    [
      'Cada panel está formado por muchas celdas, hechas casi siempre de silicio, un material que se obtiene de la arena.',
      'Cuando la luz llega a una celda, mueve partículas muy pequeñas llamadas electrones, y ese movimiento produce una corriente eléctrica.',
      'Mientras más luz reciba el panel, más electricidad genera.',
      'Por eso se instalan inclinados y mirando hacia el norte, que en Chile es la dirección desde donde llega más luz durante el día.'
    ],
    [
      'La corriente que sale de los paneles no se puede usar directamente en los enchufes de una casa.',
      'Primero pasa por un aparato llamado inversor, que la transforma en el tipo de corriente que usan el refrigerador, el televisor o el cargador del celular.',
      'Si la casa produce más electricidad de la que ocupa, puede entregar el sobrante a la red eléctrica y recibir un descuento en su cuenta.'
    ],
    [
      'Los paneles también tienen límites.',
      'De noche no generan electricidad, y en días muy nublados producen bastante menos.',
      'Además, el polvo y las hojas acumuladas sobre ellos bloquean parte de la luz, por lo que conviene limpiarlos de vez en cuando.',
      'Aun así, en zonas con muchos días despejados, como el norte del país, pueden cubrir buena parte del consumo de un hogar.'
    ]
  ]
}
b.banco = [
  {
    id: 'u3-informativo-b-q01', habilidad: 'idea_principal', codigo: COD.idea_principal, tipo: 'elegir',
    enunciado: '¿Cuál es la idea principal del texto?',
    opciones: [
      'Los paneles solares transforman la luz del sol en electricidad para las casas, aunque tienen algunos límites.',
      'Las celdas de los paneles solares están hechas de silicio, un material que se obtiene de la arena.',
      'En el norte de Chile hay muchos más días despejados que en el resto del país durante el año.',
      'El inversor es el aparato que permite que funcionen el refrigerador y el televisor de una casa.'
    ],
    correcta: 0, evidencia: [[0, 1], [3, 0]],
    explicacion: 'El texto explica qué hacen los paneles, cómo producen electricidad, cómo llega a la casa y cuáles son sus límites. Las demás alternativas son detalles de un solo párrafo.'
  },
  {
    id: 'u3-informativo-b-q02', habilidad: 'idea_principal', codigo: COD.idea_principal, tipo: 'elegir',
    enunciado: '¿Qué pregunta responde principalmente este texto?',
    opciones: [
      '¿Cómo producen y entregan electricidad los paneles solares de una casa?',
      '¿Cuánto cuesta instalar paneles solares en el techo de una casa?',
      '¿Qué empresas fabrican los paneles solares que se usan en Chile?',
      '¿Por qué el silicio se obtiene a partir de la arena?'
    ],
    correcta: 0, evidencia: [[0, 1], [1, 1], [2, 1]],
    explicacion: 'El título y los párrafos 1 a 3 explican cómo funcionan los paneles. El texto no habla de precios ni de empresas, y el silicio es solo un detalle.'
  },
  {
    id: 'u3-informativo-b-q03', habilidad: 'idea_parrafo', codigo: COD.idea_parrafo, tipo: 'elegir',
    enunciado: '¿De qué trata principalmente el párrafo 4?',
    opciones: ['De los límites de los paneles solares', 'De cómo se fabrican las celdas', 'De los descuentos en la cuenta de la luz', 'Del clima del norte del país'],
    correcta: 0, evidencia: [[3, 0]],
    explicacion: 'El párrafo 4 empieza con su idea principal: "Los paneles también tienen límites". Lo que sigue son ejemplos: la noche, las nubes y el polvo.'
  },
  {
    id: 'u3-informativo-b-q04', habilidad: 'idea_parrafo', codigo: COD.idea_parrafo, tipo: 'elegir',
    enunciado: '¿En qué párrafo se explica cómo se produce la corriente dentro del panel?',
    opciones: ['En el párrafo 2', 'En el párrafo 1', 'En el párrafo 3', 'En el párrafo 4'],
    correcta: 0, evidencia: [[1, 1]],
    explicacion: 'El párrafo 2 describe las celdas y cómo la luz mueve los electrones para producir corriente. El párrafo 3 habla de lo que pasa después, cuando la corriente sale del panel.'
  },
  {
    id: 'u3-informativo-b-q05', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Qué aparato transforma la corriente de los paneles para usarla en la casa?',
    opciones: ['El inversor', 'La celda', 'El enchufe', 'El cargador'],
    correcta: 0, evidencia: [[2, 1]],
    explicacion: 'El párrafo 3 dice que la corriente pasa por un aparato llamado inversor, que la transforma en la corriente que usan los artefactos de la casa.'
  },
  {
    id: 'u3-informativo-b-q06', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'Según el texto, los paneles solares generan electricidad durante la noche.',
    correcta: false, evidencia: [[3, 1]],
    explicacion: 'Es falso. El párrafo 4 dice que de noche no generan electricidad.'
  },
  {
    id: 'u3-informativo-b-q07', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'evidencia',
    enunciado: '¿Por qué los paneles solares se consideran una energía limpia?',
    opciones: [
      'Porque producen electricidad sin quemar ningún combustible.',
      'Porque conviene limpiarlos de vez en cuando.',
      'Porque sus celdas están hechas a partir de arena.',
      'Porque se instalan en los techos de las casas.'
    ],
    correcta: 0, evidencia: [[0, 1], [0, 2]],
    explicacion: 'La oración "Por eso se consideran una forma de energía limpia" se apoya en la anterior: transforman la luz en electricidad sin quemar combustible.'
  },
  {
    id: 'u3-informativo-b-q08', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'clasificar',
    enunciado: 'Clasifica cada hecho como causa o efecto.',
    cajas: [{ id: 'causa', titulo: 'Causa' }, { id: 'efecto', titulo: 'Efecto' }],
    fichas: [
      { texto: 'La luz mueve los electrones de la celda.', caja: 'causa' },
      { texto: 'Se produce una corriente eléctrica.', caja: 'efecto' },
      { texto: 'El día está muy nublado.', caja: 'causa' },
      { texto: 'El panel produce bastante menos electricidad.', caja: 'efecto' }
    ],
    evidencia: [[1, 1], [3, 1]],
    explicacion: 'El movimiento de los electrones produce la corriente (párrafo 2), y las nubes hacen que el panel produzca menos (párrafo 4).'
  },
  {
    id: 'u3-informativo-b-q09', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'evidencia',
    enunciado: '¿Por qué el texto menciona que el norte del país tiene muchos días despejados?',
    opciones: [
      'Porque allí los paneles reciben más luz y pueden producir más electricidad.',
      'Porque en el norte se fabrica el silicio de las celdas.',
      'Porque en el norte las casas consumen menos electricidad.',
      'Porque en el norte no se acumula polvo sobre los paneles.'
    ],
    correcta: 0, evidencia: [[1, 2], [3, 3]],
    explicacion: 'El párrafo 2 dice que, mientras más luz reciba el panel, más electricidad genera. Con muchos días despejados hay más luz, por eso en el norte pueden cubrir buena parte del consumo.'
  },
  {
    id: 'u3-informativo-b-q10', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: 'Una familia con paneles nota que en invierno su cuenta de luz sube. Según el texto, ¿cuál es la explicación más probable?',
    opciones: [
      'En invierno hay más días nublados, así que los paneles producen menos.',
      'Los paneles dejan de funcionar cuando hace frío.',
      'El inversor solo funciona en los meses de verano.',
      'La red eléctrica no recibe electricidad en invierno.'
    ],
    correcta: 0, evidencia: [[3, 1], [1, 2]],
    explicacion: 'El texto dice que en días nublados los paneles producen bastante menos. Si producen menos, la casa necesita más electricidad de la red y la cuenta sube. El texto no dice nada del frío ni de estaciones para el inversor o la red.'
  },
  {
    id: 'u3-informativo-b-q11', habilidad: 'vocabulario', codigo: COD.vocabulario, tipo: 'elegir',
    cita: { parrafo: 3, texto: 'Si la casa produce más electricidad de la que ocupa, puede entregar el sobrante a la red eléctrica y recibir un descuento en su cuenta.' },
    enunciado: 'En esta oración, ¿qué es "el sobrante"?',
    opciones: [
      'La electricidad que la casa produce y no alcanza a usar',
      'La electricidad que le falta a la casa',
      'El dinero que se ahorra con el descuento',
      'Los paneles que no se instalaron en el techo'
    ],
    correcta: 0, evidencia: [[2, 2]],
    explicacion: '"Sobrante" es lo que sobra. Aquí es la electricidad producida de más, la que la casa no ocupa.'
  },
  {
    id: 'u3-informativo-b-q12', habilidad: 'vocabulario', codigo: COD.vocabulario, tipo: 'tocar',
    enunciado: 'Toca la palabra que significa "impiden el paso de".',
    ...tocar(b.parrafos[3][2], ['bloquean']),
    evidencia: [[3, 2]],
    explicacion: '"Bloquean" significa que impiden el paso: el polvo y las hojas no dejan pasar parte de la luz.'
  }
]

// ---------- Variante c: atrapanieblas ----------
const c = {
  id: 'u3-informativo-c',
  titulo: 'Atrapanieblas: agua que se saca de las nubes',
  parrafos: [
    [
      'En la costa del norte de Chile casi nunca llueve, pero muchas mañanas una neblina espesa sube desde el mar y cubre los cerros.',
      'Esa neblina se llama camanchaca y está formada por gotas de agua tan pequeñas que flotan en el aire.',
      'Aunque parece poca cosa, puede contener una cantidad importante de agua.',
      'Los habitantes de la zona la conocen desde hace siglos, aunque durante mucho tiempo nadie pensó en recogerla.'
    ],
    [
      'Para aprovecharla se usan los atrapanieblas: grandes mallas de plástico, parecidas a las que dan sombra en los viveros, que se instalan de manera vertical entre dos postes.',
      'Cuando el viento empuja la camanchaca contra la malla, las gotitas chocan con los hilos y se van juntando hasta formar gotas más grandes.',
      'Esas gotas, más pesadas, escurren hacia una canaleta que está en la parte de abajo y que lleva el agua a un estanque.'
    ],
    [
      'Los atrapanieblas funcionan mejor en lugares altos cerca de la costa, donde la neblina pasa con frecuencia y el viento sopla en una dirección constante.',
      'Por eso no sirven en cualquier parte: antes de instalarlos se mide durante meses cuánta agua se podría recoger.',
      'En la localidad de Chungungo, en la Región de Coquimbo, se usaron en la década de 1990 para llevar agua a sus habitantes.'
    ],
    [
      'Hoy los atrapanieblas se utilizan sobre todo para regar huertos, criar animales y hacer pequeñas plantaciones de árboles.',
      'No reemplazan a otras fuentes de agua, pero son una ayuda valiosa en zonas secas, porque no necesitan electricidad y requieren poca mantención.',
      'Además, muestran que, con ingenio, es posible aprovechar un recurso que antes pasaba frente a nosotros sin que lo usáramos.'
    ]
  ]
}
c.banco = [
  {
    id: 'u3-informativo-c-q01', habilidad: 'idea_principal', codigo: COD.idea_principal, tipo: 'elegir',
    enunciado: '¿Cuál es la idea principal del texto?',
    opciones: [
      'Los atrapanieblas permiten obtener agua de la camanchaca en zonas secas del norte de Chile.',
      'En la costa del norte de Chile casi nunca llueve durante el año.',
      'Chungungo fue el primer pueblo del mundo que tuvo agua potable.',
      'Las mallas de los viveros sirven para dar sombra a las plantas.'
    ],
    correcta: 0, evidencia: [[1, 0], [3, 1]],
    explicacion: 'Todo el texto explica cómo los atrapanieblas recogen agua de la neblina y para qué sirven. La falta de lluvia y las mallas de los viveros son detalles, y lo de Chungungo cambia lo que dice el texto.'
  },
  {
    id: 'u3-informativo-c-q02', habilidad: 'idea_principal', codigo: COD.idea_principal, tipo: 'elegir',
    enunciado: '¿Cuál de estas oraciones resume mejor el texto?',
    opciones: [
      'La camanchaca tiene agua que, con mallas especiales, se puede recoger en lugares adecuados y usar para riego y animales.',
      'La camanchaca es una lluvia muy fuerte que cae cada mañana sobre los cerros de la costa del norte del país.',
      'Los atrapanieblas reemplazaron a todas las demás fuentes de agua que había en las zonas secas del norte de Chile.',
      'Para instalar un atrapanieblas basta con tener dos postes y una malla de plástico, en cualquier lugar del país.'
    ],
    correcta: 0, evidencia: [[0, 2], [2, 0], [3, 0]],
    explicacion: 'El buen resumen junta las ideas de los cuatro párrafos. La camanchaca no es lluvia, los atrapanieblas no reemplazan otras fuentes y no sirven en cualquier lugar.'
  },
  {
    id: 'u3-informativo-c-q03', habilidad: 'idea_parrafo', codigo: COD.idea_parrafo, tipo: 'elegir',
    enunciado: '¿Cuál es la idea principal del párrafo 2?',
    opciones: [
      'Cómo un atrapanieblas recoge el agua de la neblina',
      'De qué material están hechas las mallas de los viveros',
      'Dónde conviene instalar los atrapanieblas',
      'Para qué se usa hoy el agua recogida'
    ],
    correcta: 0, evidencia: [[1, 0], [1, 1], [1, 2]],
    explicacion: 'El párrafo 2 describe el atrapanieblas y explica paso a paso cómo junta el agua. Dónde instalarlos es tema del párrafo 3 y sus usos, del párrafo 4.'
  },
  {
    id: 'u3-informativo-c-q04', habilidad: 'idea_parrafo', codigo: COD.idea_parrafo, tipo: 'clasificar',
    enunciado: 'Clasifica cada frase: ¿es la idea principal de un párrafo o es un detalle?',
    cajas: IDEA_O_DETALLE,
    fichas: [
      { texto: 'Los atrapanieblas funcionan mejor en lugares altos cerca de la costa.', caja: 'idea' },
      { texto: 'En Chungungo se usaron en la década de 1990.', caja: 'detalle' },
      { texto: 'Hoy se usan sobre todo para regar, criar animales y plantar árboles.', caja: 'idea' },
      { texto: 'Requieren poca mantención.', caja: 'detalle' }
    ],
    evidencia: [[2, 0], [2, 2], [3, 0], [3, 1]],
    explicacion: 'Las ideas principales son las que abren los párrafos 3 y 4 y resumen de qué tratan. Chungungo y la poca mantención son datos que las apoyan.'
  },
  {
    id: 'u3-informativo-c-q05', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'elegir',
    enunciado: '¿Hacia dónde escurren las gotas que se forman en la malla?',
    opciones: ['Hacia una canaleta en la parte de abajo', 'Hacia el mar', 'Hacia la parte de arriba de los postes', 'Directamente a los huertos'],
    correcta: 0, evidencia: [[1, 2]],
    explicacion: 'El párrafo 2 dice que las gotas escurren hacia una canaleta en la parte de abajo, que lleva el agua a un estanque.'
  },
  {
    id: 'u3-informativo-c-q06', habilidad: 'detalle_especifico', codigo: COD.detalle_especifico, tipo: 'vf',
    enunciado: '¿Verdadero o falso?',
    afirmacion: 'Según el texto, los atrapanieblas necesitan electricidad para funcionar.',
    correcta: false, evidencia: [[3, 1]],
    explicacion: 'Es falso. El párrafo 4 dice que son una ayuda valiosa justamente porque no necesitan electricidad.'
  },
  {
    id: 'u3-informativo-c-q07', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'evidencia',
    enunciado: '¿Por qué, antes de instalar un atrapanieblas, se mide durante meses cuánta agua se podría recoger?',
    opciones: [
      'Porque solo funcionan bien donde la neblina es frecuente y el viento es constante.',
      'Porque las mallas de plástico son muy caras y no se pueden perder.',
      'Porque en el norte del país casi nunca llueve durante el año.',
      'Porque los estanques se llenan demasiado rápido y el agua se pierde.'
    ],
    correcta: 0, evidencia: [[2, 0], [2, 1]],
    explicacion: 'La oración que empieza con "Por eso" es la consecuencia de la anterior: como funcionan mejor en lugares con neblina frecuente y viento constante, hay que comprobar antes si el lugar sirve.'
  },
  {
    id: 'u3-informativo-c-q08', habilidad: 'causa_efecto', codigo: COD.causa_efecto, tipo: 'elegir',
    enunciado: '¿Qué hace que las gotas bajen hacia la canaleta?',
    opciones: [
      'Que, al juntarse, se vuelven más grandes y pesadas.',
      'Que el viento sopla siempre hacia abajo y las empuja.',
      'Que la malla está inclinada hacia el estanque de abajo.',
      'Que el sol de la mañana las calienta y las derrite.'
    ],
    correcta: 0, evidencia: [[1, 1], [1, 2]],
    explicacion: 'Las gotitas se juntan hasta formar gotas más grandes, y esas gotas "más pesadas" escurren hacia abajo. La malla, según el texto, está vertical.'
  },
  {
    id: 'u3-informativo-c-q09', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'elegir',
    enunciado: '¿Para qué compara el texto los atrapanieblas con las mallas de los viveros?',
    opciones: [
      'Para que el lector se imagine cómo se ven.',
      'Porque se fabrican en los mismos viveros.',
      'Porque también sirven para dar sombra.',
      'Porque los viveros fueron los primeros en usarlos.'
    ],
    correcta: 0, evidencia: [[1, 0]],
    explicacion: 'La comparación ayuda a imaginar algo poco conocido a partir de algo que muchas personas han visto. El texto no dice que se fabriquen en viveros ni que den sombra.'
  },
  {
    id: 'u3-informativo-c-q10', habilidad: 'inferencia', codigo: COD.inferencia, tipo: 'evidencia',
    enunciado: '¿Qué se puede deducir sobre el agua en la costa del norte de Chile?',
    opciones: [
      'Que es escasa, por eso cualquier fuente adicional es valiosa.',
      'Que sobra en la zona, porque llueve casi todos los días del año.',
      'Que en esa zona solo se usa para criar animales y regar huertos.',
      'Que llega únicamente desde los estanques de los atrapanieblas.'
    ],
    correcta: 0, evidencia: [[0, 0], [3, 1]],
    explicacion: 'El texto dice que allí casi nunca llueve y que los atrapanieblas son una ayuda valiosa en zonas secas. Se deduce que el agua es escasa.'
  },
  {
    id: 'u3-informativo-c-q11', habilidad: 'vocabulario', codigo: COD.vocabulario, tipo: 'elegir',
    cita: { parrafo: 1, texto: '…muchas mañanas una neblina espesa sube desde el mar y cubre los cerros.' },
    enunciado: 'En este trozo, ¿qué significa "espesa"?',
    opciones: ['Densa, que deja ver poco', 'Fría y húmeda', 'Que tiene sal del mar', 'Que se mueve muy rápido'],
    correcta: 0, evidencia: [[0, 0]],
    explicacion: 'Una neblina espesa es densa, tan cargada que deja ver poco. Las otras alternativas describen cosas posibles, pero no son lo que significa "espesa".'
  },
  {
    id: 'u3-informativo-c-q12', habilidad: 'vocabulario', codigo: COD.vocabulario, tipo: 'tocar',
    enunciado: 'Toca la palabra que significa "corren o bajan deslizándose".',
    ...tocar(c.parrafos[1][2], ['escurren']),
    evidencia: [[1, 2]],
    explicacion: '"Escurren" significa que el líquido corre o baja deslizándose, como las gotas que bajan por la malla.'
  }
]

export default {
  id: 'u3-informativo',
  tipo: 'lectura',
  titulo: 'Para saber más',
  tipoTexto: 'Texto informativo',
  preguntasPorJugada: 8,
  habilidadesObligatorias: ['idea_principal', 'idea_parrafo', 'detalle_especifico', 'causa_efecto', 'inferencia', 'vocabulario'],
  variantes: [a, b, c]
}
