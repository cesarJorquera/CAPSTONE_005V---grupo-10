# Informe de pruebas automatizadas · Leo Perfecto

Ejecución del 15 de diciembre de 2026 sobre la rama `develop`, con Node.js 22 y Chromium (Playwright 1.63).

## Resumen

| Tipo | Qué revisa | Pruebas | Resultado |
|---|---|---|---|
| Unitarias | Contenido de las 4 unidades, reglas de aprobación y desbloqueo, lógica de los ejercicios | 42 | 42 aprobadas |
| De extremo a extremo (e2e) | Recorridos reales en el navegador: acceso, roles, las 4 unidades, Leo Dash, guardado del avance y diseño adaptable | 31 | 31 aprobadas |
| **Total** | | **73** | **73 aprobadas** |

## Cómo se prueba

- **Unitarias** (`npm run test:unit`): usan el ejecutor de pruebas incluido en Node.js (`node:test`) e importan directamente el código de `src/`. No necesitan navegador ni conexión.
- **De extremo a extremo** (`npm run test:e2e`): abren la aplicación compilada en Chromium y la recorren como lo haría una persona (clics, respuestas, recargas). Un servidor local imita las respuestas de Supabase, así las pruebas no tocan la base de datos real ni usan datos personales.
- **Calidad del código**: `npm run lint` sin errores y `npm run build` exitoso.

Las instrucciones para ejecutarlas están en `pruebas-automatizadas/README.md`.

## Pruebas unitarias

### Contenido de las unidades (11)

| # | Prueba | Resultado |
|---|---|---|
| 1 | Unidad 1: 8 niveles, cada uno con su lección, y todos los ejercicios son válidos | Aprobada |
| 2 | Unidad 1: el camino termina en un desafío y tiene un nivel opcional | Aprobada |
| 3 | Unidad 2: 7 habilidades con 4 retos cada una (28 retos) | Aprobada |
| 4 | Unidad 2: todos los retos son válidos y terminan con un resumen | Aprobada |
| 5 | Unidad 3: 6 lecturas, cada una con sus variantes de texto | Aprobada |
| 6 | Unidad 3: cada pregunta acepta su respuesta correcta y la evidencia existe en el texto | Aprobada |
| 7 | Unidad 4: 8 niveles y cada uno tiene contenido | Aprobada |
| 8 | Unidad 4: lecciones y prácticas armadas son válidas | Aprobada |
| 9 | Unidad 4: "El debate" acepta cada respuesta correcta y su evidencia existe | Aprobada |
| 10 | No hay identificadores repetidos entre las 4 unidades (el progreso se guarda por id) | Aprobada |
| 11 | Cada unidad guarda su avance en un juego distinto | Aprobada |

### Reglas de avance (18)

| # | Prueba | Resultado |
|---|---|---|
| 1 | Mínimo para aprobar: 75% redondeado hacia arriba | Aprobada |
| 2 | Unidad 1: al comienzo solo el primer nivel está disponible | Aprobada |
| 3 | Unidad 1: completar un nivel abre el siguiente | Aprobada |
| 4 | Unidad 1: el nivel opcional nunca bloquea el camino | Aprobada |
| 5 | Unidad 1: el contador de pasos no cuenta el nivel opcional | Aprobada |
| 6 | Unidad 2: sin actividad no está aprobada | Aprobada |
| 7 | Unidad 2: se aprueba con 3 retos perfectos de 4 en cada habilidad | Aprobada |
| 8 | Unidad 2: no se aprueba si una habilidad tiene solo 2 retos perfectos | Aprobada |
| 9 | Unidad 2: un reto con un error no cuenta como perfecto | Aprobada |
| 10 | Unidad 3: una lectura se aprueba con 75% o más | Aprobada |
| 11 | Unidad 3: una lectura abandonada no cuenta, aunque tenga buen puntaje | Aprobada |
| 12 | Unidad 3: guarda el mejor puntaje y las versiones del texto ya vistas | Aprobada |
| 13 | Unidad 3: cada lectura se abre al aprobar la anterior | Aprobada |
| 14 | Unidad 3: la cuenta docente puede abrir todas las lecturas | Aprobada |
| 15 | Unidad 3 aprobada (abre la Unidad 4) solo con todas sus lecturas aprobadas | Aprobada |
| 16 | Unidad 4: las lecciones cuentan como hechas al terminarlas | Aprobada |
| 17 | Unidad 4: "El debate" se aprueba desde 75% | Aprobada |
| 18 | El progreso de una unidad no se mezcla con el de otra | Aprobada |

### Lógica de los ejercicios (13)

| # | Prueba | Resultado |
|---|---|---|
| 1 | Mezclar no pierde ni repite elementos | Aprobada |
| 2 | Mezclar alternativas mantiene la misma respuesta correcta | Aprobada |
| 3 | Los ejercicios con orden fijo no se mezclan | Aprobada |
| 4 | El texto de una lectura no se repite en la jugada siguiente | Aprobada |
| 5 | Primero se sortea un texto que el estudiante aún no ha leído | Aprobada |
| 6 | Cada jugada incluye las habilidades obligatorias y la cantidad justa de preguntas | Aprobada |
| 7 | Un ejercicio de ordenar nunca aparece ya ordenado | Aprobada |
| 8 | Cada pregunta de lectura acepta su respuesta correcta | Aprobada |
| 9 | Una respuesta vacía nunca cuenta como correcta ni como respondida | Aprobada |
| 10 | Una alternativa equivocada se corrige como incorrecta | Aprobada |
| 11 | Semáforo: acertar el nivel pero no la razón no basta | Aprobada |
| 12 | Saludo: primer nombre con mayúscula inicial | Aprobada |
| 13 | Tiempo transcurrido en palabras | Aprobada |

## Pruebas de extremo a extremo

### Acceso y roles (6)

| Id | Prueba | Detalle | Resultado |
|---|---|---|---|
| E-01 | La página de inicio pública carga sin errores | errores de consola: 0 | Aprobada |
| E-02 | Una pantalla privada sin sesión lleva al inicio de sesión | queda en /login | Aprobada |
| E-03 | El botón de Google se habilita solo después de marcar la autorización de datos | antes: deshabilitado, después: habilitado | Aprobada |
| E-04 | La estudiante ve su saludo y las 4 unidades en Inicio | tarjetas de unidad: 1,1,1,1 | Aprobada |
| E-05 | Una estudiante no puede entrar al espacio docente | queda en /inicio | Aprobada |
| E-06 | La docente elige entre Leo Aula y Leo Dash | — | Aprobada |

### Docente (2)

| Id | Prueba | Detalle | Resultado |
|---|---|---|---|
| E-07 | Leo Dash muestra el avance del curso, incluida la Unidad 4 | errores de consola: 0 | Aprobada |
| E-08 | Leo Aula (preguntas en vivo) carga sin errores | errores de consola: 0 | Aprobada |

### Unidad 1 (5)

| Id | Prueba | Detalle | Resultado |
|---|---|---|---|
| E-09 | Al comenzar, solo el primer nivel está disponible | niveles disponibles: 1 | Aprobada |
| E-10 | Un error muestra "¡Ya casi!" con pista y sin castigo | — | Aprobada |
| E-11 | Con la respuesta correcta aparece "¡Fenomenal!" y la lección se completa | 5 de 5 ejercicios aceptados; lección completada: true | Aprobada |
| E-12 | El avance se guarda: una partida y cada respuesta | partidas: 1, respuestas: 6 | Aprobada |
| E-13 | Completar el primer nivel abre el segundo | — | Aprobada |

### Unidad 2 (1)

| Id | Prueba | Detalle | Resultado |
|---|---|---|---|
| E-14 | La Unidad 2 muestra sus 7 habilidades | habilidades visibles: 7 | Aprobada |

### Unidad 3 (5)

| Id | Prueba | Detalle | Resultado |
|---|---|---|---|
| E-15 | Sin aprobar la Unidad 2, la Unidad 3 aparece bloqueada | — | Aprobada |
| E-16 | Con la Unidad 2 aprobada se abre la primera lectura (las demás siguen bloqueadas) | lecturas disponibles: 1 | Aprobada |
| E-17 | Una lectura completa con todas las respuestas correctas queda aprobada (computador) | «Plaza de la comuna tendrá un punto limpio para aparatos electrónicos»: 6 preguntas (elegir, evidencia, clasificar, tocar) | Aprobada |
| E-18 | Se guarda una respuesta por cada pregunta de la lectura | 6 de 6 | Aprobada |
| E-19 | La misma lectura se completa en el celular, con pestañas de texto y pregunta | «Plaza de la comuna tendrá un punto limpio para aparatos electrónicos» | Aprobada |

### Unidad 4 (5)

| Id | Prueba | Detalle | Resultado |
|---|---|---|---|
| E-20 | Sin aprobar la Unidad 3, la Unidad 4 aparece bloqueada | — | Aprobada |
| E-21 | La cuenta docente puede abrir todos los niveles para revisarlos | niveles abiertos: 8 de 8 | Aprobada |
| E-22 | Con la Unidad 3 aprobada se juega y completa la primera lección de la Unidad 4 | 5 de 5 ejercicios; completada: true | Aprobada |
| E-23 | El avance de la Unidad 4 se guarda en su propio juego | — | Aprobada |
| E-24 | El desafío final "El debate" se completa y aprueba | «¿Celulares en la sala de clases?»: 10 preguntas (elegir, vf, evidencia, tocar, semaforo) | Aprobada |

### Progreso (1)

| Id | Prueba | Detalle | Resultado |
|---|---|---|---|
| E-25 | "Tu progreso" refleja lo jugado: nivel, actividades completadas y logros | actividades completadas: 49 | Aprobada |

### Diseño adaptable (3)

| Id | Prueba | Detalle | Resultado |
|---|---|---|---|
| E-26 | Sin desborde horizontal en 7 pantallas (celular de 360 px) | ninguna con desborde | Aprobada |
| E-27 | Sin desborde horizontal en 7 pantallas (tablet de 768 px) | ninguna con desborde | Aprobada |
| E-28 | Sin desborde horizontal en 7 pantallas (computador de 1366 px) | ninguna con desborde | Aprobada |

### Navegación (2)

| Id | Prueba | Detalle | Resultado |
|---|---|---|---|
| E-29 | Una dirección inexistente no deja la app en blanco | inexistente → /inicio; juego inválido → /inicio | Aprobada |
| E-31 | Cerrar sesión vuelve a la página pública | queda en / | Aprobada |

### Accesibilidad (1)

| Id | Prueba | Detalle | Resultado |
|---|---|---|---|
| E-30 | Se pueden desactivar las animaciones y la preferencia se mantiene al recargar | Activado → Desactivado | Aprobada |

## Alcance y límites

- Las pruebas e2e usan un Supabase simulado: verifican que la aplicación envía y lee los datos correctos, pero no ejecutan las políticas RLS ni las funciones SQL reales. Esas se verifican aparte, con cuentas de alumno y de docente en el proyecto de Supabase.
- El inicio de sesión con Google no se automatiza (requiere una cuenta real): las pruebas parten con una sesión simulada.
- Las preguntas en vivo de Leo Ideas usan Supabase Realtime; las pruebas solo verifican que su pantalla carga sin errores.
