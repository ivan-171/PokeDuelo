# QA 2.3 — Cuaderno del duelo

- La banda de información incorpora un acceso táctil de 44px; no ocupa ninguna casilla ni sustituye la información de la última jugada.
- La lista se deriva del historial validado existente mediante PokeReplay.frames con requireComplete=false. No se guarda otro historial ni se introducen resultados artificiales. Estado inicial, lista vacía, partidas activas y finales, apertura de ambos equipos. Captura, jaque y puntos del beneficiario obtenidos del mismo motor; la revisión de posiciones es solo lectura.
- 24 recorridos (3 modalidades × 2 aperturas × 4 tamaños); verificación explícita de 52 capturas, 96 jaques, 64 eventos de puntuación y 20 finales (conteos de pruebas repetidas entre tamaños, no estadísticas de jugadores). Verifica orden, valores, regreso y estado idéntico. Revisión de posición seleccionada, primera/última y retorno al cuaderno.
- Pruebas adicionales: IA difícil pausa al consultar y reanuda al volver, Copa preservada y reentrada, Escape y foco devuelto a Jugadas. Alto contraste, giro automático, reducción de movimiento durante la prueba.
- Regresiones: cuatro tamaños de opciones/casa, 9 migraciones, 48 demos de la nueva guía, 48 Academia, cuatro diarios, Copa completa de 118 jugadas y tres variantes contra IA.
- Inspección real de capturas a 320×568, 393×852, 844×390 y 1280×900. La prueba táctil detectó que un estilo de botón presionado desplazaba el acceso al cuaderno; solucionado con posicionamiento sin transform y repetidos todos los recorridos específicos.
- Motor SHA256 idéntico a 2.2: a8afb1074b6dd2db5b8d58e31d2f03710180e8c1a0bfd15dd961547df1ec7fe3. Pruebas Chromium emulado; no iPhone físico.
