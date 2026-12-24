# V3.4 — Tablero táctico
## Diagnóstico
Se capturaron las tres arenas de V3.3 en cuatro tamaños con posición inicial, ficha seleccionada y giro manual. En 320×568, con una ficha seleccionada, el pie de controles podía quedar parcialmente bajo el viewport (571 px); las casillas medían 40 px de lado. Las coordenadas estaban ocultas en pantallas bajas. El inspector variaba de altura al seleccionar según la longitud de la explicación.

## Cambios
- Regletas de equipos, controles, turno y cuaderno más compactas y coherentes con título y resultados. El color del turno y jaque refuerza el texto, no lo sustituye. Capturas reales con número visible y sprites; se conservan objetivo y marcador.
- Tablero 320×568: 44,33 px por casilla fuera de Copa (antes 40). Coordenadas en el marco compacto, también apaisado, no encima de las fichas. El tablero conserva el tamaño al seleccionar o girar.
- Descripciones tácticas breves de cada pieza sin añadir reglas. La guía mantiene el texto detallado. Las marcas de destino y las restricciones por jaque siguen calculadas por el motor intacto.
- En Copa de seis rondas, el panel extra exige 40,66 px por casilla a 320×568; todos los demás controles mantienen 44 px y son visibles. Es un compromiso de espacio, no un afirmar que todo alcanza 44 px.
- La visibilidad de las marcas de equipo de alto contraste se mantiene con 16 px y letra de 12.

## Evidencia
- 36 comparaciones antes y después en cuatro tamaños, tres arenas y tres estados. Menús principales y pie dentro del viewport. 88 comprobaciones añadidas: selección de las seis piezas en las tres arenas (72), defensa de jaque, captura, IA y Copa girada (16), con destinos, bloqueos y geometría verificados, ocho controles de HUD ≥44 px. Casillas fuera de Copa: 44,33 / 55,16 / 47,66 / 84,33 px en los cuatro tamaños.
- 24 escenarios tácticos de bloqueo por jaque y corrección, ambos equipos y tres arenas; los escenarios de prueba se aíslan entre sí para evitar una reserva producida por el fixture. Confirmación de teclado y foco. Rotación del viewport cinco veces durante selección preserva jugada y guardado.
- Auditoría de marcadores y capturas, contraste/reducción de movimiento, Copa completa, partida completa IA, Academia/diario, backup, reserva y PWA.
- No se ha probado en iPhone físico.
