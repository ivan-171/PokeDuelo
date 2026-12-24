# V3.9 · auditoría de ajustes y guardado
- Antes: en 844×390, el botón de reemplazo quedaba parcialmente fuera del panel. Los ajustes parecían una lista separada del lenguaje visual del juego; la comparación de copias era exclusivamente textual.
- Ahora: ajustes agrupados, contraste de estados activos, dos tableros reconstruidos mediante el mismo replay del motor, acciones de exportar/cancelar/reemplazar visibles independientemente del desplazamiento de la comparación. Reemplazar es coral, no el dorado de las acciones normales. La recuperación no se promete hasta comprobarla.
- Pruebas a 320×568, 393×852, 844×390 y 1280×900: `settings-v39.cjs` comprobó 28 controles de ajustes, 12 de confirmación y 432 celdas de miniaturas reconstruidas. Vista previa y cancelación no modifican el guardado. `room-backup-browser.cjs`: 4 descargas/importaciones/restauraciones, 12 entradas no válidas rechazadas, error de escritura simulado y recuperación del estado anterior; Copa, reserva, Academia, diario y archivo se mantienen. `options-browser.cjs`: preferencias, giro automático, IA y persistencia. `pwa-browser-v39.cjs`: recarga offline real, actualizaciones, guardado y caché ajena intactos.
- Pruebas Chromium y simulación móvil, no iPhone físico. No se cambian motor, bot, reglas, almacenamiento, validación ni efectos de audio.

- Contraste calculado en 72 muestras: mínimo 7,01:1; umbral 4,5:1.
