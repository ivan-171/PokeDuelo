# V4.4 · Elección de arenas y experiencia de Liga

## Cambios
- Acceso a Liga visible tanto en título como en selector de duelo, con cinco opciones. La versión figura en el título.
- Cuatro modalidades de temporada: Mixta (permutación por semilla de 3 Conquista + 3 Asedio + 3 Santuarios), o nueve duelos de la arena elegida. El Elo y la selección de rival pendiente se mantienen. Cada modo permite las cinco divisiones (20 combinaciones).
- La modalidad queda fijada al crear la liga. Una temporada creada en V4.3 no contiene el campo arena y conserva su orden original de nueve jornadas. Sin cambio de esquema ni modificación de movimientos o puntos. Nueva liga usa la sala de partidas y puede guardar la anterior; si ambas plazas están ocupadas, se mantiene la confirmación existente.
- Balance y trayectoria Elo real, ficha de siguiente rival/arena/diferencia Elo, acceso a revisión de cada duelo de la temporada sin mutar el progreso, vuelta a la fila consultada. La tabla mantiene 10 participantes; no se inventan repeticiones de los otros cuatro resultados.
- Ajustes de jerarquía de navegación, paneles y distribución de controles para móviles verticales/horizontales. Actualización explícita desde Opciones → App y versión, no recarga forzada. El service worker evita que una respuesta CDN obsoleta sustituya una versión más reciente en caché.

## Pruebas
- `league-arenas-v44-test.js`: cinco temporadas completas mediante motor (45 duelos y copias), 100 semillas mixtas, 2.000 combinaciones de configuración, validación del campo y conservación del modo antiguo.
- `league-arenas-v44-browser.cjs`: 20 combinaciones de selección de arena en cinco pantallas, nivel, arranque, recuperación tras recarga, reserva de partida anterior, migración de liga sin campo arena, creación de segunda liga y vuelta a la primera.
- `league-polish-v44.cjs`: cinco pantallas, acceso directo, trayectoria, próximo rival, reconstrucción de partidas pasadas, ida/vuelta al resumen y guardado intocado.
- Regresión de V4.3: 45 duelos legales de lógica, 10 pantallas de resultado, 90 copias manipuladas rechazadas, 140 escenas de navegación en siete tamaños sin recorte de controles/tableros.
- `pwa-browser-v44.cjs`: instalación/funcionamiento sin conexión, solicitud explícita de actualización, respuesta obsoleta no baja versión, caché de otros juegos intacta, guardados y Liga offline.
- Capturas revisadas en 320×568, 393×852 y 667×375, entre otras. Pruebas Chromium emulado, no dispositivo iPhone físico; no se afirma equilibrio perfecto humano.
- Resultados: `v44-evidence.json`.
