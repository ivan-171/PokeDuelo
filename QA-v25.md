# QA 2.5 — Copias de seguridad

- JSON versionado formato pokeduelo-save, schema 1, fecha ISO, límite 256 KiB. Validador independiente reconstruye jugadas con el motor, comprueba consistencia de Copa y resultado terminal, historial completo, IDs, preferencias, números seguros, fechas de retos y campos conocidos. No importa ni ejecuta código.
- 38 pruebas unitarias: 10 idas y vueltas (cuatro reglas incluida la antigua, dos aperturas, Copa en curso y terminal con archivo), 28 rechazos de entradas malformadas, futuras, historia ilegal, números inadecuados, campos extra/prototipo, tamaño y conflicto de datos.
- Cuatro recorridos reales con dos contextos independientes, descarga de JSON y carga del archivo, comparación antes de confirmar, cancelación, 12 rechazos de archivo en UI (JSON inválido, origen diferente, tamaño excesivo), sustitución, recuperación anterior y recarga. Incluyen Copa/Academia/diario/opciones/archivo y partida terminal; fallo de escritura simulado preserva partida original.
- Reapertura PWA offline/IA/diario y export/import offline en cuatro tamaños; update 2.5→2.6 simulado conserva partida, fallback ante error de red y caché ajena intactos. Se mantiene file://.
- 4 entradas/reentradas, 4 opciones y 9 migraciones validadas. Capturas revisadas a 320×568, 393×852, 844×390 y 1280×900. No prueba física de iPhone.
- Motor SHA256 idéntico: a8afb1074b6dd2db5b8d58e31d2f03710180e8c1a0bfd15dd961547df1ec7fe3. Nunca se transfieren datos a una API.
