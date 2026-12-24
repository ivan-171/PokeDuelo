# V3.1 — Primer duelo
## Diagnóstico y diseño
El menú permitía ir directo al tablero, pero la primera explicación era una frase y la Academia exigía conocer el juego. Cambiamos la entrada inferior por una iniciación opcional, accesible también desde Reglas. No hay un modo nuevo ni concurso con puntuación. Cuatro pasos con tablero real: Onix se mueve, Onix captura, defender al líder en jaque y llevarlo a la meta. Se anticipa el objetivo, el sprite señala la pieza, la posición muestra puntos y aros del motor; el texto de ayuda es corto y específico. Al terminar se presentan las tres maneras de ganar y el selector de rival (Fácil preseleccionado, no confirmado). El jugador puede saltar la iniciación, repetir o salir en todo momento. Las partidas guardadas siguen abriéndose directamente.

## Validación de reglas
Motor sin modificaciones (SHA256 a8afb1074b6dd2db5b8d58e31d2f03710180e8c1a0bfd15dd961547df1ec7fe3). Los cuatro estados se reconstruyen desde la posición inicial con 0, 4, 2 y 66 jugadas legales, respectivamente. No se altera el guardado. Se recorrieron 47 jugadas legales (12 correctas), y los 5.137 pares ilegales de los cuatro tableros. La defensa admite las siete jugadas que salen del jaque, no solo mover Pikachu; conquista acepta ambas metas legítimas. Se conserva el resto de reglas.

## Validación de interfaz
- 320×568, 393×852, 844×390 y 1280×900: 16 lecciones completas con los tableros y controles principales visibles, pista, intento incorrecto, ambas metas, repetir y salida. Las nueve acciones de menú quedan dentro del panel con objetivos táctiles de al menos 44×44 CSS px.
- Inspección visual de capturas: primer movimiento pequeño y horizontal, victoria de Conquista y resumen de modalidades en móvil. Material/colores/tipografía y sprites de la arena, sin tarjetas web nuevas.
- Primera visita y vuelta a partida; modo Fácil sugerido sin iniciar hasta confirmación. Regreso desde reglas, teclado con flechas y foco en siguiente, cuatro intercambios con reserva e IA, ninguna mutación de partidas ni del historial.
- Pruebas existentes repetidas: menú y Copa, partida completa contra IA y reserva, medalla, archivo y práctica, Academia y diario; PWA offline (también primera lección), fallos temporales, actualización 3.1→3.2 sin recarga forzada y datos conservados.
- No se ha probado en iPhone físico.
