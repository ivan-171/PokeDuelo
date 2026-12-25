# V4.5 · Portada interactiva y palmarés de Liga

## Experiencia
- Los seis sprites originales en dos filas, con plataforma, nombres reconocibles y animación de reposo escalonada. No se han cambiado los personajes. Visual de arena ya existente, no imagen generada. Toque sobre cada uno abre directamente su laboratorio de movimiento legal con un botón de retorno a portada; no cambia el duelo activo ni reserva. Animación reducida cuando se pide.
- Jerarquía: Continuar/Jugar es acción principal, cuatro caminos claros (Elegir duelo, Liga, Entrenar, Reto diario), utilidades bajo ellos y enseñanza «Aprende a jugar». Aparece la portada al abrir una sesión nueva aunque exista duelo y permite volver a él; recargar conserva el tablero, sin expulsión durante un movimiento.
- Temporadas archivadas de forma atómica en el mismo guardado al completar jornada 9. Conserva 12 últimas completas, incluidos historiales, clasificación reconstruida y fecha de registro. Semilla única local, deduplicación al recargar, rescate de la última Liga antigua completa si sigue presente. No afecta a partidas activas ni medallas clásicas. Récords calculados sobre las temporadas conservadas, filtro por división para el Elo. Se preservan ambas plazas de juego.
- Copias esquema5 compatibles con 1/2/3/4, JSON compacto y límite de 1 MiB. Validación estricta de temporadas completas con secuencia legal, no se rellena información faltante.

## Pruebas
- `title-v45-browser.cjs`: 7 pantallas, seis personajes visibles, 42 laboratorios reales, rutas, retorno y guardado intocado, con/sin movimiento reducido.
- `title-entry-v45.cjs`: inicio real con partida guardada muestra portada, botón Continuar restaura tablero, recarga directa conserva el estado.
- `season-hall-v45-test.js`: 14 temporadas completas, 126 duelos legales, cap 12, filtros, duplicados y 6 corrupciones rechazadas, migraciones 1–4.
- `season-finish-v45.cjs`: entrada en jornada 9 una jugada antes del final legal; movimiento mediante UI archiva exactamente una vez, conserva historial, recarga y nueva liga.
- `season-hall-v45-browser.cjs`: 5 tamaños, recuperación de temporada antigua y deduplicación, filtro, consulta de posición, vuelta a clasificación real, nueva liga sin pérdida, desde Medallas, exportación/importación.
- Regresiones integradas: 140 escenas, siete tamaños, cuatro modalidades de Liga, 10 vistas de resultado, guardado y medallas. `pwa-browser-v45.cjs` comprueba offline, actualización, cache obsoleta, archivo de Liga offline y aislamiento de otros juegos.
- Validado en navegador Chromium y capturas visuales a 320, 393 y 667 px entre otros. No se afirma prueba en dispositivo físico ni usabilidad infantil formal.

Evidencia: `v45-evidence.json`.
