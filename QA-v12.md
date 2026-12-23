# V1.2 — rival de tres niveles

- Motor de reglas idéntico a 1.1; no se modificó ninguna pieza ni condición de victoria.
- Fácil: selección con material/avance, ruido y errores deliberados. Normal: minimax 2 jugadas individuales; Difícil: poda alfa-beta y profundización iterativa hasta 4, limitada a 950 ms de búsqueda, con respuesta de la mejor profundidad completada. Mismo generador legal para los dos jugadores. El presupuesto se reduce si no funciona Web Worker.
- `bot-test.js`: 9 posiciones dirigidas (meta disponible, jaque y posición acabada), 866 movimientos legales verificados y 24 partidas desde la formación inicial.
- `bot-tournament.js`: 12 aperturas legales preseeded, ambos lados para cada par, 72 partidas en total. Normal venció a Fácil 24/24; Difícil venció a Normal 20/24 y empató 4; Difícil venció a Fácil 24/24. 2.306 movimientos legales comprobados. Máximo observado de cálculo: 570 ms (máquina de prueba, no iPhone real). Resultados no equivalen a Elo ni certifican nivel humano.
- QA navegador: cuatro pantallas (320/393/844/1280), tres dificultades en cada una, movimiento humano + una respuesta de bot legal, recarga, cambio a modo local sin bot, Worker comprobado, dificultad fácil profundidad 1, normal profundidad 2, difícil profundidad 4.
- Partida completa con toque: 46 jugadas, ganó Difícil por conquista; abrir las reglas detuvo el cálculo, reanudar funcionó, marcador local 3-2 preservado, marcador IA separado, recarga conservó resultado, el rival abrió la revancha.
- El modo está dentro de Nueva partida (y acceso directo 2P/IA). Cambiar el modo o nivel requiere pulsar Empezar partida; no interrumpe por error el juego actual si se cancela.
- El código del rival es local: no usa una API externa, suscripción ni cuota de IA de ChatGPT.
