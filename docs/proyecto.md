# Leo Perfecto — guía del proyecto y contexto técnico

> Documento canónico de producto y código. Describe el estado del repositorio al
> 5 de noviembre de 2026. Si el código cambia, actualizar esta guía en el mismo
> trabajo. No contiene credenciales ni datos reales de estudiantes.

## 1. Qué es el proyecto

Leo Perfecto es una aplicación web educativa hecha con Vue 3 para practicar
comprensión lectora y conceptos lingüísticos mediante juegos. Está pensada para
usarse principalmente desde teléfonos. La aplicación se publica como SPA en
Netlify y usa Supabase para autenticación Google y persistencia del progreso.

### Propósito actual

- El alumno ingresa con su cuenta Google.
- Cada cuenta tiene un UUID de Supabase Auth que identifica su progreso en la
  nube. El nombre visible proviene del perfil o de los metadatos de Google.
- El alumno acepta el aviso de almacenamiento educativo antes de entrar.
- Los juegos registran partidas, respuestas contestadas y si la partida se
  completó o se abandonó.
- Al recuperar una sesión o iniciar sesión, la aplicación carga el progreso de
  esa cuenta desde Supabase.
- El contenido actual de los juegos es estático y está en `src/data/`; no se
  migra a la base de datos en este alcance.

La intención pedagógica conversada es que la Unidad 1 practique conceptos
básicos que preparan para habilidades más complejas. La Unidad 2 contiene
ejercicios de comprensión lectora. Las categorías de evaluación que hoy asigna
el código son etiquetas técnicas preliminares: todavía no constituyen un modelo
pedagógico validado con la profesora.

## 2. Funcionalidades y estado

### Implementado

- Autenticación OAuth con Google vía Supabase.
- Restauración de la sesión guardada por Supabase en el navegador; no se pide
  volver a autorizar Google cada vez que se abre la app si la sesión sigue
  vigente.
- Perfil vinculado a `auth.users`, con nombre, alias público y rol.
- Cuatro experiencias de juego, reglas/instrucciones y selección de contenido.
- Persistencia en la nube de sesiones y respuestas.
- Estados de sesión `in_progress`, `completed` y `abandoned`.
- Carga de progreso del usuario al entrar/restaurar su sesión.
- RLS para aislar las partidas/respuestas del alumno.
- Prueba manual reportada por el equipo el 22-10-2026: iniciar sesión con
  Google, jugar y comprobar el registro en Supabase; abandonar una partida y
  comprobar su sesión y respuesta.

### Dashboard conectado; refinamientos locales pendientes de aplicar en Supabase

- Leo Dash consulta un snapshot agregado mediante la función
  `leer_dashboard_docente`, muestra actividad, precisión inicial, respuestas
  incorrectas, sesiones, habilidades por código de evaluación, respuestas
  recientes y resumen individual de actividad/rutas/rachas/logros derivados.
  Las respuestas recientes aparecen al final. Las barras por habilidad muestran
  precisión inicial (correctas ÷ primeras respuestas), no porcentaje de retos
  completados: por ejemplo, 4 correctas de 8 primeras respuestas equivalen a
  50% de precisión. La interfaz compara precisión inicial y estados de sesión entre
  Unidad 1 (lenguaje) y Unidad 2 (comprensión lectora), sin librería externa.
  Una suscripción Realtime solicita un nuevo snapshot tras cambios en perfiles,
  sesiones o respuestas; hay actualización manual si Realtime no está disponible.
- Los datos visibles del dashboard usan etiquetas `Jugador N`, ordenadas por
  creación de perfil; no se envían nombres ni UUID de perfiles en el resultado
  de la función. No se agregó una opción para editar alias.
- La migración `005_teacher_dashboard.sql` habilita políticas de lectura para
  docentes y la función RPC. Es un piloto global: una cuenta con `rol =
  'docente'` puede consultar a todos los perfiles con `rol = 'alumno'` y su
  propio perfil para probar sus actividades; no hay cursos ni matrículas para
  limitar el alcance. Debe aplicarse y probarse en el proyecto Supabase
  compartido. El archivo local de 005 incluye los cambios de seudónimos y
  racha; hay que volver a ejecutarlo en el proyecto compartido para que el RPC
  entregue esos datos.
- La precisión y los conteos de intentos se calculan desde las respuestas
  persistidas. Las categorías pedagógicas siguen siendo etiquetas preliminares,
  no una medición validada con la profesora. No se guardan logros como filas:
  el resumen docente estima logros a partir de sesiones, respuestas y rachas.
- `cargarProgresoNube()` filtra por el ID autenticado antes de cargar sesiones,
  incluso para una cuenta docente, para no mezclar el progreso personal con el
  acceso docente global. `PantallaProgreso.vue` calcula precisión global al
  primer intento y una racha vigente si hubo actividad hoy o ayer; sus logros
  siguen siendo derivados, no registros independientes en la base.
- “Mi progreso” y “Progreso personal” del dashboard usan las mismas tablas,
  pero no son una misma vista ni todos sus cálculos son idénticos: el dashboard
  presenta hitos estimados y conteos de ruta. La pantalla personal incluye un
  logro “Velocista” que aún no tiene una regla de tiempo implementada.

### Parcial o pendiente; no presentarlo como terminado

- La pestaña de control de Leo Ideas conserva el acceso a la sesión en vivo.
- No existen cursos, matrículas, relación docente-curso ni políticas para que
  una docente consulte solo a sus estudiantes; la migración 005 concede acceso
  global de piloto a las cuentas docentes.
- `MiProgreso.vue` refresca desde la nube el avance de las unidades, pero su
  aviso de logros puede combinar el progreso local existente con las sesiones
  cloud. No se ha migrado el historial antiguo de `localStorage`.
- No se importa automáticamente el historial antiguo guardado en
  `localStorage`. El progreso nuevo se asocia a la cuenta autenticada.
- El catálogo actual etiqueta ítems como `basic_concept`, `reading_skill`,
  `text_type` u `other`; no es una validación académica de dominio.
- La Unidad 2 tiene un prototipo de ruta con siete habilidades y cuatro
  minijuegos por habilidad, con dinámicas variadas. Al abrir una habilidad, el
  estudiante entra directamente al primer reto no aprobado; los retos restantes
  se encadenan, y al terminar cada uno recibe feedback y continúa desde la misma
  experiencia. Una habilidad se marca aprobada al completar tres de sus cuatro
  minijuegos con respuesta correcta.
  Cada inicio de un minijuego crea una sesión en las tablas existentes; los
  reintentos dentro de ese minijuego se guardan como respuestas con un
  `attempt_number` creciente. Esta regla de avance es provisional y aún debe
  validarse con la profesora.
- La Unidad 2 usa `game_id = 3`, ya definido como Comprensión lectora de Unidad
  2 en la migración `003_game_progress.sql`. El código está conectado al tracker
  compartido para crear sesiones en `game_sessions`, guardar respuestas en
  `game_responses` con tipo/código de evaluación y cerrar sesiones como
  completadas o abandonadas. Esto confirma el flujo implementado en código,
  pero no confirma que las migraciones estén aplicadas en el Supabase remoto ni
  sustituye una prueba de escritura/lectura en ese entorno.
- Las cuentas con rol `docente` tienen una vista de exploración que permite
  abrir cualquier minijuego de la Unidad 2 sin guardar resultados. En
  desarrollo local, el botón de modo desarrollador también permite probarlos
  con una cuenta autenticada sin rol docente. No reemplaza las reglas de acceso
  de Supabase ni constituye una vista del dashboard.
- La exploración de todos los minijuegos con `?demoRuta2=1` o desde la acción
  docente solo está disponible para cuentas autenticadas con rol `docente`;
  desactiva el guardado y no modifica el avance del alumno. Mi Progreso muestra
  un porcentaje técnico basado en los minijuegos aprobados; no es todavía un
  indicador pedagógico validado.
- No hay ranking global implementado como requisito de esta etapa.
- No hay registro separado de visitas a la aplicación.
- El contenido administrable por la profesora pertenece a una etapa posterior.
- No se ha implementado el nuevo juego de comprensión auditiva.
- La respuesta correcta se compara en el frontend. La base de datos conserva
  el resultado informado por el cliente; no es un sistema anti-trampas.

## 3. Inicio de sesión y persistencia entre usos

1. `pant_login.vue` muestra el consentimiento y el botón de Google.
2. `authService.js` inicia OAuth. Supabase devuelve al navegador a la URL de la
   aplicación, que debe estar permitida en la configuración de redirect URLs.
3. El trigger de `profiles` crea el perfil inicial asociado al usuario Auth.
4. `App.vue` carga el perfil, define el nombre visible y pide el progreso a
   `cargarProgresoNube()`.
5. Supabase Auth guarda la sesión en el almacenamiento del navegador. Al volver
   a abrir la app en ese mismo navegador/dispositivo, `getSession()` puede
   restaurarla sin repetir el flujo Google. Al cerrar sesión o expirar la
   sesión, se vuelve a pedir autenticación.
6. En otro dispositivo, el alumno tendrá que iniciar sesión allí también. Al
   usar la misma cuenta Google, Auth identifica el mismo usuario y la app carga
   sus datos de nube.

El nombre mostrado actualmente se resuelve en este orden: `profiles.full_name`,
metadatos de Google y parte anterior a `@` del correo. Aunque `alias_publico`
está en `profiles`, el nombre visible de la aplicación no se ha cambiado para
usar el alias como identidad pública.

## 4. Datos guardados y relaciones

### `profiles`

Una fila por usuario de Supabase Auth. Columnas actuales:

| Columna | Uso |
| --- | --- |
| `id` | UUID, PK y FK a `auth.users.id`. |
| `full_name` | Nombre recibido inicialmente desde Google/perfil. |
| `alias_publico` | Alias reservado para uso público; la UI de alias aún requiere trabajo. |
| `rol` | `alumno` o `docente`; el valor predeterminado es `alumno`. |
| `created_at` | Fecha de creación del perfil. |

El usuario autenticado puede leer su fila y actualizar `full_name` y
`alias_publico`. El rol no se asigna desde el frontend.

### `games`

Catálogo técnico de los juegos; su `id` lo usa `game_sessions.game_id`.

| id | code | Juego | unidad |
| --- | --- | --- | --- |
| 1 | `keyword_identification` | Identificación de conceptos clave | 1 |
| 2 | `word_classification` | Clasificación de palabras | 1 |
| 3 | `reading_comprehension` | Comprensión lectora | 2 |
| 4 | `reading_foundations_trivia` | Trivia de fundamentos | 1 |

Estos IDs son identificadores persistentes: si se agrega o renombra un juego,
mantenerlos estables o crear una migración compatible. No usar el nombre visible
como identificador.

### `game_sessions`

Una fila representa una actividad o partida de un usuario.

| Columna | Uso |
| --- | --- |
| `id` | Identificador de la sesión (bigint identity). |
| `user_id` | Usuario Auth propietario. |
| `game_id` | FK al catálogo `games`. |
| `content_id` | ID del texto, trivia o contenido, como `comp1` o `trivia1`. |
| `status` | `in_progress`, `completed` o `abandoned`. |
| `started_at`, `ended_at` | Inicio y cierre de la partida. |
| `total_questions` | Cantidad de ítems de la actividad. |
| `answered_count` | Cantidad de ítems con respuesta, calculada por trigger. |
| `correct_answers`, `score` | Resumen derivado de las respuestas registradas. |
| `details` | JSONB opcional, hoy puede guardar modo de juego. |
| `completed_at` | Fecha de cierre exitoso; nula si no se completó. |

### `game_responses`

Una fila representa una respuesta registrada a un ítem de una sesión. Si un
juego tiene varios ítems, habrá varias filas relacionadas con la misma sesión.

| Columna | Uso |
| --- | --- |
| `id` | Identificador de la respuesta. |
| `session_id` | FK a `game_sessions.id`, con borrado en cascada. |
| `item_id` | Identificador estable del ítem/pregunta dentro del contenido. |
| `attempt_number` | Número del intento para ese ítem; por defecto `1`. |
| `assessment_type` | Tipo: `basic_concept`, `reading_skill`, `text_type` u `other`. |
| `assessment_code` | Código normalizado para agrupar respuestas. |
| `answer` | Respuesta del estudiante en JSONB. |
| `is_correct` | Resultado que informa la aplicación. |
| `answered_at` | Momento en que se registró la respuesta. |

La combinación `(session_id, item_id, attempt_number)` es única. El trigger
`actualizar_resumen_sesion_juego` vuelve a calcular el resumen contando la
última respuesta por ítem. Por eso, al diseñar reintentos dentro de una misma
partida, la aplicación debe enviar un `attempt_number` creciente; actualmente
el tracker usa `response.attemptNumber || 1`, así que repetir un mismo ítem en
la misma partida sin incrementar ese número puede chocar con la restricción
única.

### Relación en breve

```text
auth.users 1 ── 1 profiles
auth.users 1 ── N game_sessions
games      1 ── N game_sessions
game_sessions 1 ── N game_responses
```

No se guardan los textos completos del juego en estas tablas. `content_id`
apunta al contenido que reside en el frontend.

## 5. Seguridad y límites de acceso

- Las tablas nuevas tienen RLS habilitado.
- El catálogo `games` puede ser leído por usuarios autenticados.
- Un alumno solo puede crear/leer sus partidas; solo puede cerrar una sesión
  propia que esté `in_progress`.
- Las respuestas solo se pueden insertar en una partida activa del mismo
  usuario. Su lectura se limita al propietario de la sesión.
- No hay permiso para que un alumno vea datos de otro alumno.
- La cuenta docente lee partidas y respuestas de todos (piloto sin cursos), pero
  desde la migración `008` ya no puede leer `profiles` directamente: el Leo Dash
  usa `leer_dashboard_docente` (SECURITY DEFINER) y muestra "Jugador N". Así el
  anonimato se cumple también en la base, no solo en la pantalla.
- Límites (`008`): tamaño máximo de `item_id`, `assessment_code`, `answer`,
  `content_id` y `details`; máximo 100 partidas nuevas por estudiante en 10 minutos
  y 500 respuestas por partida. Evitan que alguien llene el plan gratuito.
- Registro de auditoría (`008`): la tabla `registro_auditoria` guarda cambios de
  rol, cuentas eliminadas y consultas al Leo Dash (una cada 10 minutos por docente).
  No tiene permisos para la app; se revisa en el panel de Supabase.
- Cabeceras de seguridad en Netlify (`public/_headers` y `netlify.toml`):
  `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` y
  `Permissions-Policy`.
- `VUE_APP_SUPABASE_ANON_KEY` es una clave pública de cliente; RLS es la
  frontera de acceso. Nunca incluir `service_role` en el frontend.
- La conexión se configura en `.env.local` durante el desarrollo y en variables
  de entorno de Netlify para producción. `.env.local` no se documenta ni se
  versiona.
- El resultado correcto lo calcula el cliente web; usarlo para analítica
  formativa es posible, pero no asumir que es inviolable.

### Limitaciones conocidas (deuda técnica declarada)

| Tema | Riesgo | Mejora prevista |
| --- | --- | --- |
| La clave de Gemini (`VUE_APP_GEMINI_API_KEY`) viaja en el JavaScript del navegador | Alguien puede copiarla y gastar la cuota | Llamar a Gemini desde una Supabase Edge Function con límite por estudiante; mientras tanto, restringir la clave en Google Cloud |
| Las salas de Leo Ideas usan canales públicos de Realtime y no piden sesión | Con el código de 6 dígitos se pueden enviar respuestas sin límite | Exigir sesión y usar canales privados (Realtime Authorization) |
| `is_correct` lo calcula el navegador | Un estudiante con conocimientos técnicos puede marcar respuestas como correctas (solo afecta sus datos) | Corregir en una función del servidor si la app se usa para calificar |
| La cuenta docente ve a todos los estudiantes | Aceptable en el piloto | Tablas de cursos y matrículas |
| Tamaño del CSS (≈3,3 MB) y de `app.js` | Carga más lenta en celulares | Revisar la purga de Tailwind y dividir el código por rutas |
| Dependencias con avisos de `npm audit` | Bajo: la mayoría son de compilación o de render en servidor, que no se usa | Actualizar Vue y las herramientas de compilación en una rama de prueba |

## 6. Flujo de guardado del progreso

1. Cada componente de juego crea `createGameProgressTracker({ gameId,
   contentId, totalQuestions, mode })`.
2. El tracker inserta una fila `game_sessions` con el usuario Auth actual y
   estado inicial `in_progress`.
3. Al responder, el juego llama `record(response)`. Se inserta una fila
   `game_responses` con `itemId`, respuesta, clasificación e indicador de
   acierto.
4. Un trigger SQL recalcula `answered_count`, `correct_answers` y `score` en
   `game_sessions`.
5. Al completar, el componente llama `complete()`. Al abandonar normalmente,
   el desmontaje del juego llama `abandon()`.

Si se corta la conexión (MEJ-04), el tracker se recupera: una escritura fallida no
bloquea las siguientes, si no se pudo crear la partida se reintenta en la próxima
respuesta, y `complete()` no cierra la partida mientras quede una respuesta sin
guardar. Al reintentar, las respuestas que ya estaban guardadas devuelven `23505`
y se dan por guardadas, así que no se duplican.
6. En el siguiente ingreso/restauración de sesión, `App.vue` consulta sesiones
   y respuestas propias y arma los objetos que usa el frontend.

Si la app se cierra de forma inesperada, puede quedar una partida
`in_progress`. `cargarProgresoNube()` reconcilia sesiones del propio usuario
con más de 24 horas de antigüedad marcándolas `abandoned`; no cierra partidas
recientes, que pueden corresponder a otra pestaña o dispositivo activo.

### Qué se prueba y qué no

La prueba manual reportada verificó guardado de juego y abandono en Supabase.

`npm test` ejecuta pruebas automatizadas con `node:test`, sin dependencias nuevas
(carpeta `pruebas/`):

- `unidades.test.mjs`: valida el contenido de las 4 unidades (respuestas
  correctas en rango, evidencias que existen en el texto, sorteos) y la lógica de
  aprobación y desbloqueo (75% en lecturas y en "El debate", 3 de 4 retos por
  habilidad en la Unidad 2).
- `tracker.test.mjs`: simula caídas de red durante el guardado y comprueba que la
  partida se puede reintentar sin duplicar respuestas.

Las migraciones `001` a `008` se probaron en un PostgreSQL 16 local con un esquema
`auth` simulado: aplicación repetida, Leo Dash, límites, auditoría y que la cuenta
docente no lea `profiles`. Siguen sin pruebas automatizadas las pantallas y la
seguridad RLS contra el Supabase real.

## 7. Clasificación de conceptos/habilidades

`assessment.js` traduce datos que ya vienen en los ejercicios a pares
`assessment_type` y `assessment_code`:

- Preguntas de conceptos: `basic_concept`, por ejemplo
  `language.noun`, `language.verb`, `language.adjective`,
  `language.adverb`, `language.connector`.
- Comprensión lectora: `reading_skill`, código con prefijo `reading.` derivado
  de la habilidad que proporciona el contenido.
- Trivia: categorías de fundamentos se guardan como `basic_concept`; las
  categorías que contienen habilidades/estrategias lectoras se guardan como
  `reading_skill`.
- Valores no reconocidos de tipo de evaluación se guardan como `other`.

Estos códigos permiten agrupar respuestas para análisis futuro, pero no
definen por sí solos un KPI, una escala de dominio ni una interpretación
diagnóstica. Antes de validar los indicadores finales con la profesora hay que
acordar qué habilidades medir, el significado de cada indicador, ventanas de
tiempo y cómo presentar evidencia suficiente.

## 8. Mapa del código fuente

### Arranque y coordinación

- `src/main.js`: crea la app Vue, importa CSS global y monta `App.vue` en
  `#app`.
- `src/App.vue`: router de pantallas manual y coordinador de autenticación,
  perfil, progreso y navegación. Estado principal: `currentScreen`,
  `playerName`, IDs actuales de contenido, `completedTexts`, `showProgreso`,
  `userProgress`, `usuario`, `perfil`, indicadores y errores de carga.
  Métodos de autenticación: `iniciarAutenticacion`, `entrar`, `entrarConSesion`,
  `salir`, `volverAlLogin`, `irAlPanelDocente`. Métodos de progreso y
  navegación: `loadUserProgress`, `getNextAvailableText`, `goToWelcome`,
  `goToInstructions`, `startGame`, `goToQuestions`, `handleGame1Continue`,
  `goToDragDropRules`, `goToDragDrop`, `handleTryNextText`, `restartGame`,
  `goToProgreso`, `closeProgreso`, `handleStartGame1` a `handleStartGame4`,
  `getNextGame2Text` y `handleTryNextGame2Text`. La pantalla docente es una
  vista provisional.
- `src/components/Navbar.vue`: navegación superior; emite acciones de progreso,
  panel docente y cierre de sesión según props.
- `src/components/pant_login.vue`: vista de login; `acepta` guarda el
  consentimiento local del componente y emite `entrar-google`.
- `src/components/pant_bienvenida.vue`: bienvenida, cuenta de textos y mejor
  puntaje calculados desde sus props (`playerName`, `userProgress`,
  `completedTexts`, `nextTextId`).

### Servicios y lógica compartida

- `src/utils/supabaseClient.js`: lee `VUE_APP_SUPABASE_URL` y
  `VUE_APP_SUPABASE_ANON_KEY`; exporta `supabaseConfigurado` y `supabase`.
- `src/utils/authService.js`:
  - `entrarConGoogle()` abre OAuth.
  - `cerrarSesion()` termina la sesión.
  - `obtenerSesion()` recupera la sesión guardada.
  - `escucharCambiosDeSesion({ alEntrar, alSalir })` escucha cambios y devuelve
    función de cancelación.
  - `cargarPerfil(userId)` busca el perfil.
  - `nombreVisible(perfil, usuario)` resuelve el nombre a mostrar.
  - `esDocente(perfil)` comprueba el rol para la interfaz, no sustituye RLS.
- `src/utils/supabaseProgress.js`:
  - `requireSupabase()` verifica que el cliente exista.
  - `crearSesion({ gameId, contentId, totalQuestions, mode })` inserta una
    sesión de usuario.
  - `guardarRespuesta(sessionId, response)` inserta una respuesta.
  - `cerrarSesion(sessionId, status)` actualiza estado y fechas.
  - `createGameProgressTracker(options)` crea el objeto con `record`,
    `complete` y `abandon`; serializa escrituras pendientes.
  - `cerrarSesionesInterrumpidas(client)` marca abandonadas las sesiones
    propias abiertas por más de 24 horas.
  - `cargarProgresoNube()` descarga sesiones y respuestas y las adapta al
    formato usado por el frontend, incluyendo lista de errores.
- `src/utils/assessment.js`:
  - `toCode(value)` normaliza texto para formar códigos.
  - `keywordQuestionAssessment(question)` clasifica conceptos de Juego 1.
  - `wordSlotAssessment(slot)` clasifica espacios del Juego 2.
  - `readingQuestionAssessment(skill)` asigna código de habilidad lectora.
  - `triviaQuestionAssessment(category)` clasifica preguntas de trivia.
- `src/utils/gameManager.js`: mantiene el sistema de progreso legado y la
  selección/estadísticas del dashboard local. `UNIDADES_CONFIG` define juegos
  disponibles por unidad. `GameManager` usa `playerName` para construir
  `progressKey` de `localStorage`. Métodos: `loadProgress`,
  `saveProgress`, `getJuegosUnidad`, `getJuegosDisponibles`,
  `getJuegosPerfectos`, `seleccionarJuegoInteligente`, `saveGameResult`,
  `registrarIntento`, `generarMensajeResultado`, `getGameTitle`,
  `seleccionarJuegoAlternado`, `calcularProgresoUnidad` y `getEstadisticas`.
  `createGameManager(playerName)` crea la instancia; `validateGameData` valida
  datos de juego. No confundir este almacenamiento/local KPI legado con la
  persistencia canónica nueva de Supabase.
- `src/utils/eventBus.js`: crea y exporta `emitter` de `mitt` para eventos
  entre componentes (respuesta, feedback y fin de juego).
- `src/utils/geminiClient.js`: cliente de Google Gemini.
  `consultarIA(prompt)` llama al modelo y normaliza errores; `limpiarJSON`
  convierte respuestas JSON; `generarDiagnosticoPersonalizado(resultados)`,
  `generarEjercicioAleatorio(habilidad)` y
  `chatConversacional(mensajeUsuario, historial)` construyen funciones de
  diagnóstico, ejercicios y chat; `esAPIKeyValida()` revisa configuración.
  La clave de Gemini debe tratarse como secreta; una clave incluida en el
  bundle frontend no es un secreto seguro para producción.

### Juegos y pantallas relacionadas

- `src/components/pant_game_1.vue`: preguntas de conceptos clave. Computed:
  texto, preguntas, pregunta actual, avance y puntaje. Métodos:
  `selectAnswer`, `nextQuestion`, `checkNextText`, `saveProgress`,
  `saveProgressLegacy`, `getOptionClass`, `getOptionBg`, `goToProgreso`,
  `irASiguienteTexto`, `savePlayerName` y `playSound`. Registra respuestas con
  evaluación de conceptos y crea/cierra una sesión.
- `src/components/pant_game_2.vue`: clasificación drag-and-drop. Mantiene
  datos del texto, espacios, palabras, intentos/vidas, progreso y tracker.
  Métodos principales: `loadTextData`, `iniciarArrastre`, `soltarPalabra`,
  `mostrarRetroalimentacion`, `verificarFinJuego`, `guardarProgresoGame2`,
  `mostrarPista`, `reiniciarJuego`, `irAMiProgreso`, `irASiguienteTexto` y
  `continuarJuego`; también gestiona sonidos, clases y animaciones.
- `src/components/pant_game_3.vue`: comprensión lectora con modos y temporizador.
  Métodos: `iniciarConModo`, `iniciarTimer`, `abandonarSesionActual`,
  `formatearTiempo`, `cargarTexto`, `seleccionarRespuesta`, `siguienteTexto`,
  `guardarProgreso`, textos/emoji de resultado, `reintentar` y `volverMenu`.
  Las respuestas se clasifican con la habilidad definida en el contenido.
- `src/components/pant_game_4.vue`: trivia de fundamentos. Estado clave:
  pregunta actual, selección, respuestas por pregunta, cantidad correcta,
  tracker y estado de resultados. Métodos: `iniciarRegistroSesion`,
  `seleccionarRespuesta`, clases de alternativas, `siguientePregunta`,
  `anteriorPregunta`, `finalizarTrivia`, mensajes/recomendaciones,
  `volverAProgreso`, `reiniciarTrivia`, `cerrarJuego` y `elegirJuego`.
- `src/components/pant_reglas_game1.vue`, `pant_reglas_game2.vue` y
  `pant_reglas_game4.vue`: instrucciones previas; emiten inicio y navegación.
- `src/components/pant_instrucciones_game3.vue`: instrucciones y selección de
  modo; métodos `seleccionarModo` e `iniciarJuego`.
- `src/components/mascota.vue`: mascota/ayuda contextual; `helpMessages`,
  `handleMascotClick`, `showHelp`, `closeHelp`, `closeInitialHelp`,
  `showFeedback`, `closeFeedback`, `animateMascot` y watcher
  `currentScreen`.
- `src/components/AsistenteIA.vue`: interfaz del asistente IA; controla
  apertura del chat, clave/configuración, generación de test, selección de
  respuestas y modales. Métodos:
  `verificarAPIKey`, `toggleChat`, `scrollToBottom`, `obtenerHora`,
  `generarTest`, `seleccionarRespuestaTest`, `cerrarModalTest`,
  `cerrarModalDiagnostico`, `seleccionarRespuestaEjercicio`,
  `verificarRespuestaEjercicio`, `cerrarModalEjercicio`.
- `src/components/MiProgreso.vue`: dashboard del alumno existente, con props
  `playerName`, `userProgress`, `isReturningUser`; mantiene estadísticas
  locales, racha, fortalezas/debilidades y `gameManager`. Computed:
  `nivel`, `nivelJugador`, `progresoTotal`, `emojiMotivacional`,
  `efectividadSegura`, `mensajeMotivacional`. Métodos:
  `loadPlayerData`, `resetearEstadisticas`, `calcularRachaDias`,
  `calcularFortalezasYDebilidades`, `getUnidadProgress`, `iniciarUnidad`,
  `handleIAAction`, `initAudio`, `playSound`. Es un dashboard de alumno, no el
  panel de profesora, y requiere revisión para depender completamente de nube.

### Contenido de `src/data/`

- `ruta/unidad2.js`: catálogo estático de las siete habilidades y sus 28
  actividades evaluables de comprensión lectora.
- `game1_texts.js`: `game1Texts`, `getTextById`, `getAllTextIds`,
  `getNextText`; textos/títulos del Juego 1.
- `quest_game_keyword.js`: `questionsByText`, `getQuestionsByTextId` y
  `questions`; banco de preguntas del Juego 1.
- `game2_texts.js`: `game2Texts`, `getGame2TextById`, `getAllGame2Texts`,
  `getNextGame2Text`, `validateGame2Text`; ejercicios, espacios y respuestas
  esperadas del drag-and-drop.
- `game3_texts.js`: `game3Texts`, `game3TextIds`, `getGame3Text`,
  `getGame3TextsByType`, `getGame3TextsByDifficulty`; textos, preguntas,
  alternativas y metadatos de evaluación.
- `game4_trivia.js`: `triviaPreguntas`, `getAllTriviaPreguntas`,
  `getPreguntaById`, `getPreguntasPorCategoria`,
  `getPreguntasAleatorias`; banco de trivia.
- `test_diagnostico.js`: objeto `testDiagnostico` para preguntas diagnósticas.

### Assets y configuración

- `src/assets/main.css`: importación/configuración CSS global y Tailwind.
- `src/assets/animations.css`: animaciones compartidas.
- `src/assets/icons/` y `src/assets/img/`: imágenes visuales de la app/juegos.
- `public/`: HTML base y recursos públicos estáticos.
- `package.json`: Vue 3, Supabase JS, Gemini, Mitt, Vue CLI y scripts.
- `netlify.toml`: build `npm run build`, publicación `dist`, servidor local y
  fallback SPA a `index.html`.
- `.env.example`: plantilla sin secretos; conservarla.
- `.env.local`: variables locales; no publicar ni copiar valores en tickets,
  documentación o chats.

## 9. Desarrollo local y validación

Requisitos prácticos: Node.js y npm compatibles con Vue CLI 5.

```powershell
npm install
Copy-Item .env.example .env.local
# Completar .env.local con la URL y anon key del proyecto Supabase.
npm run serve
```

Scripts disponibles:

```powershell
npm run lint
npm test
npm run build
```

Para producción, configurar en Netlify las variables `VUE_APP_SUPABASE_URL`,
`VUE_APP_SUPABASE_ANON_KEY` y, solo si se usa el asistente IA,
`VUE_APP_GEMINI_API_KEY`. No poner claves privadas en Vue. OAuth requiere que
la URL de publicación esté configurada en Supabase Auth, tanto como Site URL
como en Redirect URLs cuando corresponda.

La URL de producción reportada por el equipo es
<https://frabjous-mooncake-af96b6.netlify.app/>. Si se cambia el nombre del
sitio en Netlify, actualizar esta referencia, los enlaces compartidos/QR y las
URLs autorizadas de Supabase Auth.

## 10. Historial de persistencia y migraciones Supabase

El repositorio incluye:

- `supabase/migrations/001_profiles.sql`: perfil enlazado con Auth, políticas
  propias, actualización de alias/nombre y trigger de creación de perfil.
- `supabase/migrations/002_game_sessions.sql`: esquema inicial de sesiones,
  índices, RLS y permisos de propietario.
- `supabase/migrations/003_game_progress.sql`: catálogo, estado de sesión,
  respuestas individuales, clasificación, trigger de resumen y políticas.

Según confirmación del equipo el 22-10-2026, se ejecutaron `002_game_sessions`
y `003_game_progress` en Supabase; se crearon tablas/columnas y la prueba manual
de juego y abandono guardó datos correctamente. `profiles` ya existía antes;
que `001_profiles.sql` esté en el repositorio no prueba que se haya ejecutado
esa migración en el proyecto compartido. Antes de modificar el esquema,
comparar el estado remoto con los archivos y crear una migración nueva; no
volver a ejecutar a ciegas scripts sobre un proyecto compartido.

Migraciones posteriores:

- `004_ruta_aprendizaje.sql`: juego 5 (ruta de la Unidad 1).
- `005_teacher_dashboard.sql`: rol docente, políticas de lectura y función
  `leer_dashboard_docente`.
- `006_teacher_dashboard_daily_activity.sql`: actividad diaria del Leo Dash.
- `007_unidades_3_y_4.sql`: juegos 6 (Unidad 3) y 7 (Unidad 4); en el Leo Dash
  esos juegos se aprueban con 75% o más.
- `008_seguridad_y_auditoria.sql`: anonimato en la base, límites y registro de
  auditoría (ver sección 5).

Estado conocido al 14-12-2026:

| Migración | Supabase de pruebas (`leo-perfecto2`) | Supabase real |
| --- | --- | --- |
| 001–006 | Ejecutadas | Ejecutadas (la 005 estaba en una versión anterior; la 007 la reemplaza) |
| 007 | Ejecutada el 14-12-2026 | Pendiente: ejecutar antes de publicar las Unidades 3 y 4 |
| 008 | Pendiente | Pendiente |

Commits de trabajo publicados en `feature/cesar`:

- `5e0ab67` — propuesta inicial de persistencia de intentos.
- `265c18d` — esquema/flujo de sesiones y respuestas por ítem.

El estado de rama y cualquier cambio local deben comprobarse con `git status`;
esta guía no registra ni publica commits.

## 11. Refinamiento actual de las tarjetas BD y PR

Estas son decisiones de alcance; ajustar los estados en Trello sin atribuir
trabajo que no se implementó:

| Tarjeta | Resultado/definición | Estado recomendado |
| --- | --- | --- |
| BD-01 | Proyecto Supabase compartido y funcional; publicar URL y clave publishable/anon por canal seguro. Nunca compartir `service_role`. | Hecha al confirmar acceso del equipo. Sin commit específico. |
| BD-02 | Aplicar perfiles existentes y migraciones `002` (sesiones) y `003` (catálogo, respuestas, estados, trigger y RLS). No incluye migrar textos ni añadir campos personales/ranking. | Hecha según aplicación y prueba manual reportadas. Commits `5e0ab67`, `265c18d`. |
| BD-03 | Seed de textos estáticos. No se hizo ni se requiere para la persistencia actual; reevaluar si se necesita contenido editable por docente. | Cancelada/fuera del sprint, no marcar como hecha. |
| BD-04 | Contrato técnico: una partida en `game_sessions`, respuestas individuales en `game_responses`, estados completada/abandonada y clasificación preliminar. No equivale a modelo pedagógico validado. | Hecha para los juegos actuales. Commit `265c18d`. |
| BD-05 | Medir actividad con sesiones y respuestas, incluyendo precisión al primer intento, habilidades técnicas, actividad reciente y resúmenes derivados. No persiste logros ni visitas. | Primera versión aplicada y reportada operativa. Reaplicar `005_teacher_dashboard.sql` para las etiquetas anónimas y la racha corregida. |
| PR-01 | Los juegos crean sesiones y registran respuestas en Supabase; completar o abandonar conserva el estado y respuestas existentes. | Hecha según prueba manual reportada. Commits `5e0ab67`, `265c18d`. |
| PR-02 | El progreso nuevo se descarga al restaurar/iniciar la sesión de la cuenta. El historial antiguo de `localStorage` no se importó. | Hecha para descarga nueva; migración histórica excluida. Commit `265c18d`. |
| PR-03 | Ranking global eliminado del alcance. | Cancelada; sin commit. |
| PR-04 | Alinear el progreso personal y de rutas con datos de nube; logros derivados, sin tabla propia. | `PantallaProgreso.vue` usa sesiones y respuestas cloud; `MiProgreso.vue` refresca el avance de rutas, pero su aviso de logros aún puede combinar datos locales/cloud. Parcial. |
| PR-05 | Puntaje compuesto originalmente asociado al ranking global. | Cancelada; sin commit. |

No se migraron los logros como registros independientes a Supabase. La pantalla
personal y el dashboard docente derivan algunos logros de sesiones/respuestas;
el aviso de logros de Inicio aún incluye la lógica local existente. Las partidas
permiten contar actividad y abandonos; no registran un ingreso sin actividad.

La primera versión de `005_teacher_dashboard.sql` se aplicó al proyecto
Supabase compartido. La versión actualizada debe ejecutarse de nuevo para que
la RPC incluya la cuenta docente autenticada como cuenta de prueba. El usuario
reportó que ya ve métricas de alumnos; falta confirmar la actividad propia y la
recepción de cambios Realtime. El acceso es global hasta implementar cursos y
matrículas.

### Texto de evidencia sugerido para BD-02 / BD-04 / PR-01

> Se aplicaron `002_game_sessions.sql` y `003_game_progress.sql` al proyecto
> Supabase compartido. Se probó con Google una partida con respuestas y una
> partida abandonada; ambas se reflejaron en `game_sessions` y las respuestas
> contestadas en `game_responses`. El progreso se identifica por la cuenta
> autenticada. Esta validación es manual y no reemplaza una prueba de aislamiento
> entre dos cuentas. No se migraron textos estáticos ni logros independientes.

## 12. Trazabilidad y sprint review

Para cada tarjeta terminada, mantener el hilo de evidencia:

1. Trello: objetivo, criterios de aceptación, estado y bloqueos.
2. Git: commit y PR que cambiaron el código, cuando corresponda.
3. Funcionalidad: demostración en la aplicación o consulta técnica verificable.

En el review, mostrar login, registrar una partida, mostrar las respuestas y
demostrar el abandono. Distinguir el código del dashboard de su despliegue:
la versión actualizada de `005_teacher_dashboard.sql` requiere reaplicación y
prueba en Supabase.
También faltan validar KPIs pedagógicos, limitar acceso por cursos/matrículas y
terminar de alinear los logros locales. Una tarjeta configurada o un commit por
sí solos no prueban que una función esté terminada.

## 13. Guía de contexto para otra IA

Al pedir cambios, indicar:

1. Leer primero este documento y luego inspeccionar el código actual involucrado;
   este documento es contexto, no reemplaza la fuente real del código.
2. No imprimir ni solicitar valores de `.env.local`, tokens, correos reales ni
   datos de estudiantes.
3. Mantener estables `games.id`, `assessment_type` y códigos ya persistidos, o
   proponer migración explícita si cambian.
4. No afirmar que el dashboard está operativo en Supabase hasta aplicar y
   probar `005_teacher_dashboard.sql`; tampoco afirmar que existen acceso por
   cursos, KPIs pedagógicos definitivos, migración total del progreso local o
   validación segura del puntaje.
5. Preservar RLS; validar acceso con cuenta propia y ajena antes de abrir
   permisos. La anon key es pública; `service_role` nunca va al frontend.
6. Mantener contenido estático en `src/data/` salvo que una historia aprobada
   cambie el alcance.
7. Al cambiar código, actualizar esta guía solo en secciones afectadas y
   ejecutar lint/build o la validación específica.
