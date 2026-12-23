# V1.3 — tres modalidades, guía y selector de partida

## Investigación y decisión
1.728 partidas simuladas de exploración, confirmación y prueba final. Políticas Fácil y Normal, aperturas con semillas y alternancia de lados; en prueba final adicional, emparejamientos Normal/Difícil y Fácil/Normal. Las simulaciones no miden fuerza de jugadores humanos ni juego perfecto.

- Asedio: captura de 3 frente a 4. En exploración (80 cada una) 3 produjo 34/35 victorias primero/segundo, 11 tablas y 27,8 jugadas; 4 produjo 26/39, 15 tablas y 36,1 jugadas. Se eligió 3 por ritmo y reparto. Confirmación independiente 160 (77/58/25); prueba final mixta 24 (11/11/2). Total para 3: 122/104/38, 264 partidas: 54,0% de victorias del primero entre decididas.
- Santuarios: controlar los dos simultáneamente durante un turno generó 32 tablas de 80. Se cambió a puntos por control persistente. Se compararon metas 5 y 6 y compensaciones de 0, 1 y 2 puntos iniciales al segundo. Con meta 6 y +2, 160 partidas independientes de la comparación: 82/77/1, frente a 95/63/2 con +1. Prueba final mixta: 11/13/0. Total variante final 184: 93/90/1, 50,8% de victorias del primero entre decididas. Es una estimación con incertidumbre y posible selección de parámetros; no una prueba matemática de equilibrio. Se alterna la iniciativa en revanchas.
- Conquista mantiene exactamente sus reglas 1.0/1.1/1.2. Se comprobaron 120 partidas, 13.284 jugadas comparadas contra el motor anterior, mismos movimientos y finales.

Los datos completos están en `balance-v13.json`. Para reproducir las simulaciones: `variant-test.js` (prototipo inicial), `variant-hold-test.js` (puntos 5/6), `shrine-balance.js 80 20 0,1,2` y `shrine-balance.js 160 200 0,1`, `shrine-balance-6.js 160 200 1` y `shrine-balance-6.js 160 500 1,2`, `siege-confirm.js`, `final-variant-test.js`. Los motores experimentales se guardan por separado y no forman parte del juego.

## Interfaz
Separación modalidad/rival, tres pestañas con símbolo y minitablero de reglas, victoria por mate común indicada, elección IA con 3 dificultades, botón de inicio siempre visible en modal compacto, guía Objetivo/Pokémon con diagramas. En Santuarios los dos objetivos son visibles y se distingue la posesión; los puntos se muestran junto al jugador. Asedio muestra las capturas hacia 3. No se alteró el conjunto de sprites. 
## Validación
- 30 combinaciones en cuatro tamaños de pantalla, selección de modo/rival, jugada humana y respuesta IA legal cuando procede, marcas del tablero, consulta de reglas y recarga.
- dos recorridos completos de partida contra IA Difícil, Asedio y Santuarios, con toque emulado. Victoria registrada en marcador nuevo, marcador local/IA anterior intacto y posición final restaurada.
- La regla vigente y los marcadores se guardan por modalidad. En Santuarios la repetición incluye puntos, de modo que no se declaran tablas mientras haya progreso.
- No se ha probado en iPhone físico. 
