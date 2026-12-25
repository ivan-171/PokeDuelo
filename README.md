# PokéDuelo · 4.6

Ajedrez táctico de 6×6 para dos personas en el mismo móvil o una contra la IA. Abre `index.html` o visita [GitHub Pages](https://ivan-171.github.io/PokeDuelo/). No requiere cuenta, servidor, ni conexión después de cargar el HTML. La partida y el marcador se guardan en el navegador; empezar otra alterna quién inicia.

## Identidad visual 1.8
Interfaz de consola táctica: tablero de esmalte y marfil, paleta verde petróleo, azul y coral, amarillo para acciones primarias, tipografía Barlow Condensed para títulos y números y cuerpo de texto legible. Iconos de línea dibujados para este proyecto, corona y banderas gráficas, escudos, marcas de selección y captura redundantes. Menú de modo/rival compacto y directo, disposición de escritorio y horizontal pensada para el tablero; sprites originales intactos. Fuente Barlow Condensed bajo SIL OFL 1.1 (véase [licencia](OFL-Barlow.txt)); todo se incluye en el HTML offline. Consulta [QA V1.8](QA-v18.md).

## Menú principal
En la primera visita aparece el menú de título con la arena y sprites originales, **Jugar ahora** (Conquista local por defecto), **Elegir duelo**, Academia, reto diario, historial, reglas y opciones. Una partida existente se abre directamente al recargar; toca el título **PokéDuelo · MENÚ** para entrar y salir sin perder ninguna jugada ni ronda. Si hay un resultado final, el menú permite verlo. Durante el menú la IA se pausa y se reanuda al cerrar. Las piezas se desplazan visualmente durante una jugada, sin retrasar el motor; se respeta la preferencia de movimiento reducido. La primera jugada tiene una indicación breve en pantalla. Consulta [QA V1.9](QA-v19.md).

## Entrada de arena · 3.2
Pantalla de título con grada, banderas y perspectiva de tablero dibujadas por código; los sprites originales conservan su aspecto. Menú de navegación en lista, accesos secundarios en una regleta, partidas activa y reserva claramente identificadas. Selector de arena con números de objetivo (2 metas, 3 capturas, 6 puntos, 6 duelos), material y color propios. No cambia ninguna regla ni formato de guardado. Consulta [QA V3.2](QA-v32.md).

## Contacto y captura · 3.5
El Pokémon capturado se retira bajo la ficha que llega, sin el destello de toda la casilla. La ficha se asienta brevemente y el icono ganado en la bandeja responde al contacto. La señal de jaque solo acompaña un jaque real. Con giro automático, reducción de movimiento, cierre o cambio de tamaño se prioriza el tablero correcto; no se retrasa el turno. Consulta [QA V3.5](QA-v35.md).

## Tablero táctico · 3.4
El HUD se concentra en el turno, objetivo y capturas reales; el tablero gana espacio en móviles pequeños y conserva coordenadas incluso en horizontal y al girar. Las explicaciones de movimiento son más breves, el jaque y los turnos tienen señales de color y texto, y el cuaderno permanece a un toque. No se modifican reglas, guardados ni dificultad. Consulta [QA V3.4](QA-v34.md).

## Final de duelo · 3.3
El resultado presenta al líder del equipo ganador (o a ambos en tablas) con el color correspondiente, la causa del cierre, marcador acumulado y objetivos/capturas auténticos. La Copa muestra los seis duelos y puntos en una sola regleta, separando el vencedor de la Copa del resultado del último duelo. Conserva la revancha, revisión de jugadas, posición final, siguiente ronda y medalla cuando procede. Consulta [QA V3.3](QA-v33.md).

## Primer duelo · 3.1
Desde el menú o la guía, completa cuatro pasos sobre posiciones legales: mover Onix, capturar Alakazam, defender del jaque y alcanzar una meta. Acepta las distintas defensas legales y ambas metas. Las pistas y la repetición son opcionales; no cambia ninguna partida, Copa, reserva ni medalla. Al terminar puedes elegir modalidad y rival (Fácil sugerido). No hace falta completar la iniciación para jugar. Consulta [QA V3.1](QA-v31.md).

## Arenas y objetivos 2.0
Cada modalidad tiene su propio tablero y marco: Conquista en esmalte verde, Asedio en piedra y bronce con inlay recto, Santuarios en piedra violeta y ornamento diagonal. Las vistas previas, duelos, Academia, reto diario y revisión usan la modalidad correcta; el color de Azul y Rojo y las marcas de equipo no cambian. Las metas de Conquista se muestran mediante sus coordenadas, sin barra que sugiera una distancia de victoria falsa. Asedio y Santuarios muestran el contador exacto y fichas de progreso (3 capturas / 6 puntos); la bandeja de capturas y victorias se distingue del objetivo. El resultado muestra el progreso real de ambos lados. Consulta [QA V2.0](QA-v20.md).

## Rival local
Pulsa **Nueva partida** o el botón **2P/IA** junto al título. Elige dos jugadores o Fácil, Normal, Difícil, Muy difícil o Extremo. En modo IA controlas Azul y el rival Rojo. El marcador es independiente para cada dificultad y no afecta al modo para dos. La IA usa el mismo motor y no tiene reglas ni información adicionales.

- Fácil: evalúa una jugada, añade variación y se equivoca.
- Normal: busca hasta dos jugadas individuales, incluyendo la respuesta del rival.
- Difícil: búsqueda minimax con poda alfa-beta y profundización iterativa, hasta cuatro jugadas individuales; límite temporal para responder en móvil. 
- Local y gratuito: la búsqueda corre en un Web Worker del navegador, sin APIs ni modelos remotos. En dispositivos lentos devuelve la mejor jugada de la profundidad completada; se cancela al abrir menús o reiniciar.

## Modalidades
En **Nueva partida** se elige primero la modalidad y después el rival (dos jugadores o IA Fácil/Normal/Difícil). El marcador y las reglas de la partida existente se conservan hasta que confirmas otra.

| Modalidad | Objetivo, además del jaque mate |
|---|---|
| Conquista | Lleva a Pikachu a una de las dos metas centrales rivales sin quedar en jaque. |
| Asedio | Captura tres Pokémon que no sean el líder. |
| Santuarios | Llega a 6 puntos: los Pokémon que no sean Pikachu suman un punto por cada santuario ocupado al empezar tu turno y sin estar en jaque. El segundo en mover empieza con 2 puntos para compensar la iniciativa, de forma explícita. |

**Copa espejo:** serie de seis duelos, dos de cada modalidad, alternando quién empieza para que los dos jugadores tengan exactamente una apertura en cada regla. Victoria = 2 puntos; tablas = 1 por jugador. Gana quien sume más tras las seis partidas. La copa guarda progreso y marcadores independientes, tanto 2P como contra IA.

Los movimientos de las seis piezas y reglas de jaque son los mismos. Cada modalidad tiene su propio marcador y cada dificultad contra IA tiene marcador separado. La guía tiene pestañas Objetivo y Pokémon, miniaturas de tablero y diagramas de movimiento. Consulta [QA y equilibrio V1.3](QA-v13.md) y [auditoría de formaciones y Copa V1.4](QA-v14.md).

## Historial y revisión · 3.7
Registro visual con miniaturas auténticas de la posición final, ganador/resultado, modo, rival y causa final. La reproducción muestra el Pokémon que movió, su equipo y las consecuencias comprobadas junto a una consola de navegación con teclas Inicio/Fin y flechas. Al volver al archivo, conserva la fila que estabas consultando. El tablero de revisión gana espacio en móviles pequeños y deja de recortarse en horizontal. Consulta [QA V3.7](QA-v37.md).

Tras terminar un duelo, pulsa **Revisar partida** para avanzar o retroceder por las jugadas, ver capturas, jaques, puntos de Santuarios y resultado. **Historial** conserva las últimas 12 partidas completas en el dispositivo, incluidas las rondas nuevas de Copa. La reproducción usa el motor original y no modifica posición, progreso ni marcador. Una partida completa ya guardada de una versión anterior se rescata si sus movimientos permiten reconstruirla; no se inventan los movimientos de rondas antiguas que ya no tenían historial.
El tablero diferencia la casilla de origen (marca discontinua) y destino (marco dorado), señala capturas y suma de puntos. Consulta [QA V1.5](QA-v15.md).

## Academia de duelo · 3.6
Pantalla de disciplinas con cuatro colores y emblemas, progreso de los doce retos por ejercicio, acceso directo a la posición del día y agenda de los últimos tres días con miniaturas de sus posiciones reales. En móvil pequeño el tablero de ejercicios gana un 23% de anchura; los menús mantienen controles de al menos 44 px. Los retos, soluciones y guardados son los mismos. Consulta [QA V3.6](QA-v36.md).

En **Nueva partida → Entrenar** o desde **? → Entrenar**, resuelve 12 posiciones de partidas simuladas por el motor: tres mates en una, tres conquistas, tres terceras capturas y tres finales de santuarios. En el último grupo, la solución gana al iniciar tu siguiente turno ante cualquier respuesta legal del rival; puedes ver una respuesta de ejemplo. Cada reto tiene una única jugada ganadora dentro del horizonte comprobado. Elige Azul, toca una pieza y su destino, vuelve a intentar sin coste o pide una pista. El progreso se guarda localmente, sin afectar a la partida, Copa, historial o marcador. Consulta [QA V1.6](QA-v16.md).

## Reto diario
En Academia, abre **Reto diario**: 28 nuevas posiciones certificadas (siete por objetivo), una cada fecha local, en una rotación que no repite posición antes de completar 28 días. Hoy, ayer y anteayer se pueden jugar sin presión ni rachas. Si cambia la fecha mientras resuelves uno, conserva la posición y fecha hasta salir; repetir no duplica el logro. Guarda hasta 60 fechas superadas en el mismo dispositivo, separadas de los 12 retos de Academia, Copa y marcadores. Las flechas del teclado mueven el foco por las casillas; Enter/Espacio seleccionan. El tablero de entrenamiento horizontal tiene el objetivo y la información al lado. Consulta [QA V1.7](QA-v17.md).

## Reglamento
- Doce piezas, seis por equipo. Cada turno se mueve una pieza y se captura por sustitución. No se puede dejar al propio Pikachu en jaque.
- **Victoria:** jaque mate o cumplir el objetivo de la modalidad elegida; en Conquista, llevar tu Pikachu a una de las dos casillas centrales de la última fila rival sin quedar en jaque. Las banderas azules y rojas identifican las metas. Las partidas iniciadas en V1.0 conservan su reglamento anterior hasta la revancha. No se captura al líder directamente.
- Tablas: ahogado, tercera repetición de posición con el mismo jugador al turno, o 40 jugadas individuales consecutivas sin captura.
- Sin poderes aleatorios, tipos elementales, promoción, combos, monetización ni ventajas permanentes. Los equipos están enfrentados por simetría rotacional (180°). Las revanchas alternan la iniciativa.

| Pokémon | Movimiento | Intención táctica |
|---|---|---|
| Pikachu | Una casilla en cualquier dirección | Líder: veloz, vulnerable y condición de victoria. |
| Onix | Hasta dos casillas ortogonales, sin saltar | Controla corredores y corta avances. |
| Alakazam | Hasta tres casillas diagonales, sin saltar | Alcance psíquico, amenazas a distancia, un único color. |
| Rapidash | Dos y una perpendicular, puede saltar | Movilidad y ataques en L. |
| Scyther | Una casilla en diagonal o vertical | Esgrimista de corto alcance, útil para escoltar. |
| Gengar | Una casilla ortogonal o salto de dos en diagonal | Puede atravesar una pieza como un fantasma. |

## Proceso y criterios
Orquestación → diseño → motor → análisis de balance → interfaz → pruebas → revisión → publicación. Cada versión futura parte de una copia de la última estable y solo se publica tras validarla. No se añaden reglas por el mero hecho de añadir contenido.

Primer prototipo: únicamente mate. 180 simulaciones aleatorias: 175 tablas; 180 greedy-material: 180 tablas; 60 minimax somero: 46 tablas. Esto señalaba un problema de cierre sin peones. Se incorporó el objetivo alternativo de llegar a la última fila. Resultado histórico V1.0 (políticas adaptadas para valorar avance del líder, no comparación causal estricta):

- Aleatoria, 180 partidas: 35 victorias del primero, 49 del segundo y 96 tablas. Media 105,7 jugadas individuales.
- Greedy, 180: 94 / 86 / 0. Media 17,8.
- Minimax a dos medias jugadas, 60: 18 / 22 / 20. Media 33,5.
- Las 420 partidas y las comprobaciones dirigidas prueban propiedades del motor; no prueban optimalidad ni equilibrio perfecto. El bot no predice el comportamiento humano. Ver `test-v10-results.json` para el histórico y `test-results.json` para la versión vigente.
- V1.1: el análisis de 400 partidas por variante llevó a restringir la conquista a dos casillas centrales. Menos carreras rápidas y más jaques mate, con un pequeño aumento de tablas. Ver [auditoría de balance](BALANCE-v11.md). Se mantiene la alternancia de iniciativa; no hay prueba de equilibrio perfecto.

## Fuentes de diseño
- Jesse Schell, [The Art of Game Design: A Book of Lenses, 3.ª ed.](https://www.routledge.com/The-Art-of-Game-Design-A-Book-of-Lenses-Third-Edition/Schell/p/book/9781315208435), cap. 14: equilibrio de mecánicas; aplicado con simetría, contraestrategias e iteración.
- Katie Salen y Eric Zimmerman, [Rules of Play](https://mitpress.mit.edu/9780262240451/rules-of-play/): juego significativo; aplicado mostrando las consecuencias y las opciones de cada jugada.
- Riot Games, [Clarity in League](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/): jerarquía visual y siluetas; aplicado con tablero central, sprites reconocibles, marcas de equipo redundantes, destinos y jaque diferenciados.
- Apple, [Designing for games](https://developer.apple.com/design/human-interface-guidelines/designing-for-games/): controles táctiles legibles, adaptación a pantallas y zonas seguras. Tablero sin menús superpuestos; acciones de al menos 44 px en pantallas móviles medidas.

## Pruebas del rival
`bot-test.js` y `bot-tournament.js` verifican decisiones legales y dificultad creciente con varias aperturas. Los resultados son comparaciones entre bots, no una calificación de la fuerza frente a jugadores humanos. `bot-browser.cjs` prueba los tres niveles en cuatro tamaños de pantalla; `bot-full-game.cjs` comprueba una partida completa, cancelación de búsqueda, guardado de marcador, revancha y preservación de la partida anterior. El reglamento de Conquista de 1.1 se conserva. Los resultados de la V1.2 describen la versión histórica; las nuevas pruebas están en QA-v13.md.

## Desarrollo
`node test.js` ejecuta pruebas y simulaciones deterministas. `python build.py` requiere Pillow y compone el HTML autocontenido a partir del motor, UI, plantilla y sprites. Se incluyen sprites originales de Pokémon Blanco y Negro obtenidos de [PokéAPI/sprites](https://github.com/PokeAPI/sprites/tree/master/sprites/pokemon/versions/generation-v/black-white) (IDs 25, 95, 65, 78, 123, 94), sin alteración de sus dibujos, recortados por transparencia para ajustarlos a las fichas. Pokémon y los sprites son propiedad de sus titulares; proyecto de aficionado no oficial, no comercial. La publicación en Pages es públicamente accesible.

## Opciones 2.1
Giro por turno opcional para dos jugadores locales: el equipo que juega queda abajo; la pulsación de giro manual desactiva el automático. No se aplica contra IA, y la revisión y academia conservan Azul abajo. Contraste de tablero reforzado, movimiento reducido (también se respeta el sistema), y sonido existente. Se conservan las preferencias y las partidas. Acceso desde el menú principal. 

## Guía visual y arenario · 3.8
Guía del objetivo integrada en el marco de consola, con la condición real del duelo (incluida Conquista 1.0, Copa y arranque de Santuarios) y reglas comunes en líneas breves. Laboratorio con los seis sprites originales, rol, nombre, movimiento conciso, coordenadas y posición interactiva más grande. Primer duelo y Academia siguen accesibles desde Objetivo. Consulta [QA V3.8](QA-v38.md).

Desde **Reglas → Pokémon**, toca cualquiera de los seis sprites. El tablero de demostración permite probar un movimiento real, primero libre y luego con obstáculos. Las marcas de destino y captura provienen del mismo motor que el duelo. El aspa señala un destino que era accesible en la posición libre pero en la nueva configuración no es legal. Comprueba especialmente los saltos de Rapidash y Gengar, el bloqueo de Onix y Alakazam y la imposibilidad de meter a Pikachu en jaque. Es un escenario de enseñanza aislado con dos líderes, no una partida ni un reto con premio; repetir o cerrar no altera guardados, resultados ni progreso.

## Cuaderno de partida 2.3
Pulsa **Jugadas** en la banda de información del tablero. Puedes consultar la partida actual aunque todavía no haya terminado, ver capturas, jaques, puntos reales de Santuarios y el equipo que empezó. Las jugadas se ordenan de la última a la primera; toca cualquiera para revisar esa posición o usa «Ver inicio». El tablero de consulta es de solo lectura y no cambia marcadores, reglas, ronda de Copa ni progreso. Las partidas terminadas siguen teniendo su propio Historial.

## App web instalable 2.4
En Safari iPhone abre [PokéDuelo](https://ivan-171.github.io/PokeDuelo/), Compartir → Añadir a pantalla de inicio y, si aparece, activa Abrir como app web. En Android o escritorio usa la opción de instalación del navegador. La ayuda está en Menú → Opciones → Instalar / sin conexión. Tras abrir con internet y confirmar que figura «Listo para abrir sin conexión», podrás reabrir el juego aunque no haya red mientras el dispositivo conserve la caché. Los duelos, IA local, Academia y retos diarios no dependen de servicios externos.
El guardado sigue siendo local; la versión instalada y el navegador pueden tener guardados independientes. El HTML descargado continúa siendo totalmente autocontenido. Las actualizaciones llegan al reabrir en línea, sin recargar forzosamente ni tocar los guardados.
Fuentes: [Apple: añadir web a pantalla de inicio](https://support.apple.com/es-es/guide/iphone/iphea86e5236/ios), [Chrome: depuración de apps web](https://developer.chrome.com/docs/devtools/progressive-web-apps).

## Copias locales 2.5
En Menú → Opciones → Copias, descarga un archivo JSON de tu guardado completo (duelo, marcadores, Copa, archivo, Academia, diario y opciones). Para trasladarlo a otra instalación, abre Copias allí, importa el archivo y revisa ambos resúmenes antes de pulsar «Reemplazar guardado». El guardado del dispositivo se sustituye, no se combina; el anterior queda en una única recuperación local. Puedes descargar el actual antes de sustituirlo. No se envía nada a un servidor; tanto la exportación como la restauración funcionan offline. Solo se aceptan copias válidas y de formato compatible de hasta 256 KiB. No se exige instalar la app para jugar.

## Lectura táctica 2.6
Al tocar un Pokémon, la banda de información indica sus coordenadas, sus destinos legales y los que están bloqueados porque dejarían a Pikachu en jaque. Un candado marca estos últimos en el tablero; tocarlo explica por qué no puedes mover allí, conserva la ficha seleccionada y no consume turno. No descubre una estrategia óptima ni da consejos de IA: solo visualiza restricciones del motor existentes. En teclado, se conserva el foco de la casilla seleccionada. No cambian reglas, puntuaciones ni partidas guardadas.
Estudio de Escaramuza: no integrado; consulta [el protocolo y resultados](SKIRMISH-STUDY.md).

## Sala de partidas 2.7
Puedes tener dos partidas: una activa y otra en reserva. Desde **Nueva partida**, elige modalidad/rival. Si hay una partida o Copa en curso y la plaza está libre, «Pausar y empezar» guarda su posición exacta y abre el nuevo duelo. En el menú principal o en Elegir duelo, toca **Continuar reserva** (mini-tablero, rival, jugadas, ronda/puntos si procede): se intercambian ambas si la actual está en curso. Una Copa puede pausarse entre rondas, y la IA no juega mientras está en reserva. Si quieres una tercera con dos partidas pendientes, eliges explícitamente cuál conservar o cancelas. Una partida terminada no ocupa plaza de reserva; permanece en Historial. No se duplican marcadores, progreso ni resultados. Las copias portables versión 2 incluyen ambas plazas; se pueden importar copias de la versión 1 sin perder datos. Todo sigue guardándose localmente; si falla el almacenamiento la operación no se confirma.

## Palmarés 2.8
En el menú principal, **Medallas**, o Historial → Palmarés. Nueve insignias dibujadas para las tres arenas: gana al menos un duelo independiente contra la IA en Fácil, Normal y Difícil en cada modalidad. No se bloquea el acceso a dificultades ni se exige racha. El botón Siguiente deja preseleccionado un objetivo pendiente, pero tú confirmas la nueva partida. La primera victoria en esa combinación muestra una insignia en el resultado; al conseguir las nueve, aparece Maestro de arenas. No cambian reglas ni fuerza de piezas: la colección se deriva de las victorias acumuladas de Azul contra IA (Conquista incluye las antiguas partidas de la regla 1.0); se muestran victorias y derrotas, no porcentaje de victorias porque no se guardan las tablas acumuladas. No cuentan Copa, local ni tablas. Las victorias antiguas válidas cuentan automáticamente y las copias/restauraciones incluyen los mismos marcadores. Las insignias no tienen coste, caducidad ni ventaja en combate.

## Momentos clave 2.9
Tras acabar una partida o ronda de Copa, abre **Revisar partida → Analizar jugadas**, también desde Historial. Se reconstruye el duelo exacto y el motor enumera movimientos legales para comprobar si había un cierre inmediato (mate, conquista o tercera captura; cualquier resultado se comprueba según las reglas vigentes). Señala los cierres ejecutados y los disponibles pero no jugados, además de si se podía evitar la derrota inmediata del final. Una defensa no garantiza ganar ni evitar una derrota posterior. En Santuarios los puntos se asignan al comenzar el turno correspondiente: no se confunde una victoria rival con la del jugador que mueve. Cada momento muestra la jugada real y permite distinguir la alternativa hipotética, con origen y destino, o saltar a la repetición antes de esa jugada. Los análisis se realizan solo sobre duelos completos, en un proceso local cancelable con alternativa por lotes; se informa de cuántas posiciones se comprobaron si el cálculo queda parcial. No hay porcentaje de precisión ni evaluación de todas las estrategias, y no modifica ninguna partida, Copa, marcador, insignia ni reserva.

## Entrenamiento personal 3.0
En **Momentos clave**, toca Practicar junto a un cierre no jugado o una defensa disponible. Juegas la posición real de ese momento, del lado Azul o Rojo que correspondía. No aparece la solución hasta solicitar Pista, que marca una pieza; puedes elegir cualquier movimiento legal. El ejercicio acepta **todas** las soluciones verificadas: un cierre inmediato o una defensa que evita que el rival gane en su siguiente respuesta/inicio de turno, incluso si hay más de una. Si eliges mal, explica qué ocurrió y en una defensa puede mostrar una respuesta rival de cierre auténtica. Repite sin penalización o vuelve al análisis y a la repetición original. No genera retos en momentos sin defensa posible, no da ayuda durante una partida viva, y no modifica la partida, la Copa, el historial, los marcadores, las insignias, el diario ni la reserva. Funciona sin conexión.

## Consola de ajustes y guardado · 3.9
Preferencias agrupadas y estados visibles; instalación opcional con comprobación real del modo sin conexión. Las copias enseñan el tablero reconstruido del duelo actual y seleccionado, progreso y reserva. La acción de reemplazar se distingue del resto; descarga, cancelación y confirmación siguen visibles en pantalla pequeña. No se altera el formato de copia ni las reglas.

## Auditoría integral · 4.0
Revisión de 20 pantallas y estados en siete tamaños de ventana. Se corrigen recortes del menú y controles en horizontal, se distinguen las dos partidas reales antes de descartar una, se enfoca Cancelar por defecto y se ofrece un acceso explícito a Ver resultado en el HUD cuando termina un encuentro. Sin mecánicas nuevas. Consulta [QA V4.0](QA-v40.md).

## Controles de teclado · 4.1
Tab entra en el tablero una vez; las flechas recorren sus casillas en el sentido visual (también con giro), y Enter/Espacio seleccionan o intentan la jugada con las mismas reglas que el toque. Cuatro esquinas blancas distinguen el foco de teclado de la selección, jaque y destinos. Los tableros de práctica usan la misma navegación; la repetición sigue siendo de consulta. No cambia ninguna regla ni guardado. Consulta [QA V4.1](QA-v41.md).

## Dificultades de élite y rival teatral · 4.2
Muy difícil (hasta 6 medias jugadas, 100.000 nodos y 2,4 s) y Extremo (hasta 8, 300.000 nodos y 4,8 s) buscan más a fondo con ordenación por historial y cortes. Los límites no garantizan llegar siempre a la profundidad máxima. Los cinco niveles son locales, sin servicios externos, usan exactamente las mismas reglas y tienen marcadores independientes por arena. Las nueve medallas clásicas se conservan. El rival lanza una de 30 provocaciones al alcanzar cada tercera derrota en la misma arena y dificultad (en Copa cuentan las derrotas de esa Copa); solo aparece en un resultado de derrota contra IA. Todos los datos previos siguen disponibles: los archivos de guardado 1/2 se migran a versión 3 con los marcadores nuevos a cero. Consulta [QA V4.2](QA-v42.md).

## Liga adaptativa · 4.3
Desde el menú principal, **Liga**. Elige una de cinco divisiones (750, 1050, 1350, 1650 o 1950 Elo inicial). Juega nueve jornadas contra nueve entrenadores de distinto Elo inicial, tres duelos de cada arena. De las jornadas aún disponibles se selecciona la del rival con Elo más próximo al tuyo; cuando quedan pocos rivales puedes tener que enfrentarte a uno mucho más fuerte o débil. La dificultad se fija para todo el duelo según el Elo de ese rival. Las cuatro partidas restantes de cada jornada se simulan localmente de forma reproducible y se etiquetan como tales en el calendario. No son partidas jugadas por el usuario. Victoria 3 puntos, tablas 1; desempate por victorias, Elo y orden inicial. Elo interno (no calibrado frente a jugadores humanos), K=32. Tu equipo conserva el historial y el progreso se puede pausar en la sala de reservas. Las derrotas de Liga tienen sus propias provocaciones cada tres; no afectan a las medallas ni a los marcadores normales. La temporada funciona offline y las copias de seguridad conservan el estado íntegro de Liga. Consulta [QA 4.3](QA-v43.md).

## Ligas por arena y trayectoria · 4.4
Desde **Elegir duelo → Liga** o el menú principal, elige Mixta (orden aleatorio reproducible, exactamente tres partidas de cada arena), Conquista, Asedio o Santuarios. El nivel inicial se elige por separado; siguen siendo nueve rivales y Elo adaptativo. Las temporadas de 4.3 mantienen su antigua secuencia, sin cambiar ningún duelo. Puedes iniciar otra desde «Nueva liga» y conservar la anterior en reserva, con confirmación si ambas plazas están ocupadas. El panel muestra balance V/E/D, evolución Elo y siguiente rival con modalidad, y permite revisar cualquiera de los encuentros de la temporada desde Resultados y calendario, sin tocar tu progreso. En Opciones → App y versión puedes comprobar y aplicar actualizaciones; una respuesta obsoleta del servidor no reemplaza una versión más nueva ya guardada. Consulta [QA V4.4](QA-v44.md).

## Portada interactiva y palmarés de Liga · 4.5
La portada tiene los seis Pokémon originales animados, con sus nombres y una acción directa para practicar los movimientos de cada uno. Toca cualquier personaje para entrar al tablero de práctica; el duelo real no cambia. Jugar/Continuar, elegir duelo, Liga, Entrenar y Reto diario tienen accesos claramente separados. El primer duelo guiado sigue disponible. Una nueva apertura muestra la portada y ofrece reanudar la partida; una recarga normal conserva el tablero. Se respeta reducir movimiento.
Terminar una temporada de nueve jornadas conserva su clasificación y todos los historiales legales en el **Palmarés de Liga** (desde Liga y Medallas → Ligas). Puedes consultar las últimas 12 temporadas, filtrar por modalidad y división, comparar podios/récords y revisar movimientos de cada jornada, incluso tras iniciar otra Liga. Las copias v5 incluyen este archivo, importan v1–v4 y rescatan una temporada completa todavía presente; no se inventan datos de temporadas antiguas ya descartadas. Ningún logro da ventajas en combate. [QA V4.5](QA-v45.md).

## 4.6 — Torneo de bolsillo
Revisión visual independiente: violeta profundo, amarillo soleado, títulos en tipografía de sistema sin condensar, seis Pokémon protagonistas, navegación abierta y marcador limpio. El tablero conserva tres identidades reconocibles, con azul para Conquista, arena para Asedio y lila para Santuarios. No cambian reglas, IA, liga, sprites ni datos guardados. Consulte QA-v46.md.
