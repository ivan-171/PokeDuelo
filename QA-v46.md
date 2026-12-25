# V4.6 — Torneo de bolsillo
- Nuevo lenguaje visual: sin fuentes condensadas en los títulos principales, navegación sin cuadrícula de fichas, HUD sin marcos, tablero con un único marco, paleta violeta y amarillo con acentos azul/rojo para equipos. Los seis sprites preexistentes permanecen intactos. 
- 29.442 comprobaciones del motor, sin cambios en engine.js. Liga: 2.000 configuraciones y 45 encuentros legales; palmarés: 14 temporadas, 126 duelos legales, migraciones 1–4, límite de 12, seis corruptos rechazados.
- title-v45-browser.cjs: siete tamaños y 42 prácticas de movimiento, rutas, retorno, partidas intactas.
- integrated-v40.cjs: 140 escenas, siete tamaños, sin controles/boards fuera del área y sin errores JS. Se inspeccionaron capturas de portada, tablero, selector, academia, Liga, opciones, reto y medallas.
- pwa-browser-v46.cjs: reapertura y juego offline, IA, guardado e importación, aislamiento de caché, actualización ficticia 4.7 y rechazo de versión obsoleta, reto y palmarés offline.
- Prueba en navegador emulado, no iPhone físico. El motor, reglas, contenido y esquema de guardado no se alteraron.
