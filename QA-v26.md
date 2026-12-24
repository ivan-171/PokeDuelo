# QA 2.6 — Lectura táctica
- Motor idéntico byte a byte a 2.5. No se toca IA, reglas, score, historial, copia ni formatos de guardado.
- Estudio previo: 2.200 simulaciones, 10 formaciones reducidas + baseline, dos políticas. Ninguna cumple mejora prevista. Reglas sin cambios.
- 24 recorridos visuales (4 tamaños, 3 modalidades, ambas orientaciones): destinos alcanzables pero ilícitos por jaque coinciden con motor, marca visible, mensaje persistente, error no altera partida/configuración, jugada válida posterior y limpieza de marca. Foco de teclado restablecido.
- Revisión visual 320×568, 393×852, 844×390 y 1280×900. Los elementos no solapan el botón Jugadas. Son emulaciones Chromium, no un iPhone real.
- 9 recuperaciones históricas, 38 pruebas unitarias de copia, PWA offline/actualización y caché independiente, flujo de pausa/resume IA y cuaderno, retorno de foco.
- 30 variantes/rivales a través de UI, tres dificultades, reglas y persistencia superadas.
