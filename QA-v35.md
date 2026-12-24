# V3.5 — Contacto de combate
## Observación antes/después
Captura legal Onix A3 → A5 de Alakazam. En V3.4 la víctima desaparecía al confirmar y toda la casilla aumentaba el brillo; no había lectura del contacto. En V3.5 el sprite de la víctima permanece durante la primera parte del desplazamiento y sale en 160 ms bajo la ficha que llega (210 ms totales con asentamiento). Se inspeccionaron imágenes a 0, 90, 145 y 205 ms y comparó la misma posición V3.4 a 90 ms. No se utiliza destello de fondo. La bandeja de capturas responde al sprite exacto, y la señal del turno solo se anima si hay jaque. Los puntos de santuario conservan el indicador real existente.

## Seguridad de la interacción
El motor, guardado, marcador, turno y entradas no esperan a que termine la animación. Sin animación de desplazamiento si el tablero se gira al mover, se pide movimiento reducido o acaba el duelo. El mero sprite transitorio no es una ficha, no captura eventos y no figura en accesibilidad; se elimina al terminar, al seleccionar, abrir menú o variar tamaño. El resultado final sigue siendo inmediato. No se modifica audio, reglas, IA ni formato de guardado.

## Evidencia
- 40 escenarios nuevos en cuatro tamaños (320×568, 393×852, 844×390 y 1280×900), incluyendo captura real, selección inmediata, menú, rotación, giro automático, preferencias de movimiento reducido del juego y sistema, jaque real, jugada sin captura y respuesta natural de IA. Comparación de estado exacta con motor, sprite correcto y limpieza de animaciones. Tamaño de casillas igual a V3.4.
- Baseline reproducible en `motion-before-v35.cjs` (requiere el index de V3.4 como baseline-index.html). Resultados en `motion-results.json` y `motion-before-results.json`.
- El indicador de puntos se verificó con `feedback-test.cjs`.
- Pruebas de navegador Chromium emulado; no iPhone físico.
- Regresión completa: HUD (88 situaciones), 24 restricciones tácticas, orientación, opciones/teclado, seis duelos de Copa, backup/restauración, partida real completa contra IA (victoria en 29 jugadas, archivo, medalla, análisis, reserva, Academia, diario), PWA (offline y actualización simulada 3.5 → 3.6), y pruebas del motor. El motor conserva SHA256 a8afb1074b6dd2db5b8d58e31d2f03710180e8c1a0bfd15dd961547df1ec7fe3.
