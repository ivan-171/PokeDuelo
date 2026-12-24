# PokéDuelo 4.3 · Liga adaptativa

## Diseño
- 10 participantes y 9 jornadas: calendario circular de Berger, 45 parejas únicas, sin rival repetido. El orden de las jornadas no es fijo: se escoge el rival pendiente cuyo Elo se aproxima más al del jugador tras la jornada anterior.
- Cinco divisiones con Elo nominal 750/1050/1350/1650/1950; rivales con diferentes escalones (-350 a +350), repartidos por semilla. Umbrales de búsqueda 900/1200/1500/1800: Fácil/Normal/Difícil/Muy difícil/Extremo respectivamente. No son Elo humanos calibrados. Después de empezar no se cambia la dificultad ni la formación. 
- Tres Conquista, tres Asedio y tres Santuarios, iniciativa alternada. Cada jornada tiene el combate real y otros cuatro simulados, distinguidos en el calendario. Simulación determinista según fuerza relativa, probabilidad de tablas y semilla; no inventa jugadas de los rivales.
- Elo suma cero con esperanza logística estándar y K=32, puntos 3/1/0. Desempate por victorias, Elo y orden inicial. 
- Jornada concluida conserva el historial de jugadas real; se reconstruye y verifica antes de importar. Se persiste semilla, división, jornada y resultados, no una tabla mutable. Reserva y partida activa mantienen mecanismo de elección explícita si hay dos partidas en curso. Schema4 acepta copias 1/2/3, añade Liga opcional; límite de copia ampliado a 1 MiB para temporadas extensas. Las victorias, derrotas y provocaciones de Liga son independientes de marcadores normales/Copa, sin alterar medallas. Las provocaciones se repiten solo al consultar el mismo resultado, no se incrementa el contador al recargar.
- Diseño de consola: división con sprite, clasificación de 10, barra de nueve jornadas, rival y Elo, cambios de puntuación, podio, menú de resultados, scroll accesible y acciones fijas. En orientación horizontal tabla al lado de rival. 

## Validación
- `node league-v43-test.js`: 45 parejas únicas, 45 partidas completas con historiales legales (cinco temporadas), 45 comprobaciones de adaptación por Elo, 45 copias de ida y vuelta, 90 corrupciones rechazadas, conservación de Elo, tres migraciones, tres hitos de provocaciones.
- `league-v43-season.cjs`: nueve duelos reales completos contra el worker en Chromium, desde el menú hasta el podio; 6 victorias y 3 derrotas, Elo 750 → 796, 9 rivales diferentes, 36 resultados simulados etiquetados y 9 historiales archivados. Recarga tras cada resultado, revisión, copia descargada, sin cambiar marcadores normales ni partida anterior. La prueba automatiza la selección de movimientos del jugador; no mide diversión humana.
- `league-v43-browser.cjs`: cinco tamaños (320×568, 393×852, 667×375, 844×390, 1280×900), cinco divisiones seleccionables, jugada real de IA, reload, reserva de duel previo y recuperación exacta.
- `league-v43-results.cjs`: 10 vistas de resultado (hito de derrota y clasificación final en cinco tamaños), historiales legales, acciones visibles, tabla y calendario desplazables.
- `pwa-browser-v43.cjs`: siete tamaños, PWA, funcionamiento offline, migración de caché aislada, prueba de liga offline y conservación de estado.
- Regresiones: auditoría integrada V4.0 (140 escenas, siete tamaños, controles y tableros sin recortes); Copa de seis partidas; copias/recuperación en cuatro tamaños; 450 hitos de provocaciones existentes, migraciones y medallas. 
- Evidence: `v43-evidence.json`. Capturas inspeccionadas visualmente en 320, 393, 667 y 1280 px.
- Limitación: navegador emulado, no iPhone físico. No se garantiza balance competitivo para humanos; el Elo es una escala de fuerza local. Los modelos IA de élite tienen presupuesto de búsqueda acotado, no profundidad garantizada.

Reproducir: `python build.py`; para pruebas browser, Node con Playwright y Chromium, variable `CHROMIUM_PATH`.
