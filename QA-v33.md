# V3.3 — Resultado de arena
## Diagnóstico
Se capturaron finales auténticos de V3.2 (historias legales completas reproducidas) en 320×568, 393×852, 844×390 y 1280×900. El resultado representaba al ganador con un icono de trofeo, pero no con el equipo del juego. En móvil estrecho, la lista de una Copa completa se cortaba por la tercera ronda y hacía falta desplazarla para ver el resto.

## Solución
- Composición de arena: Pikachu como líder visual del equipo ganador, sello de corona o Copa, ambos líderes y símbolo neutral en tablas. Cabecera y texto diferenciados en victoria, derrota IA, duelo local, Copa parcial y final. No se sugiere que Pikachu haya ejecutado la jugada ganadora.
- Marcador acumulado de victorias o puntos, con nombres y colores exactos; ambas posiciones finales muestran objetivos, ubicación real del líder cuando corresponda, capturas y sprites. Se eliminó duplicación de la etiqueta de cero capturas.
- Copa: regleta de seis duelos, agrupados por modalidad, indicando resultado o pendiente. El resultado del último duelo queda separado del campeón de la Copa, que puede ser distinto. Próxima modalidad y quién empieza siguen visibles.
- El botón de insignia solo aparece al desbloquear una insignia real; acciones de revancha, revisar, ver posición, siguiente ronda y cambiar modo intactas. Sin animación automática ni audio añadido. Motor y datos sin cambios.

## Validación
- 32 resultados de partidas archivadas con reconstrucción de historias legales: ocho escenarios × cuatro tamaños. Victoria IA en Asedio y Santuarios, derrota, tablas, victoria local roja, Copa parcial, Copa completa (Azul 8–4 aunque Rojo gana el último duelo) y Copa empatada 6–6. Datos de motor comparados directamente con interfaz, seis resultados exactos, tableros y todos los botones principales visibles de ≥44×44. Regreso desde revisión y posición final con guardados intactos.
- Cuatro desbloqueos reales de insignias por jugadas legales, tres modalidades, incluida novena insignia; revisión, historial y restauración.
- Cuatro pruebas de teclado/reducción de movimiento/contraste: foco cíclico, Escape y persistencia. 72 muestras de texto calculadas, mínimo 6,62:1 en esos escenarios (no certificación completa).
- Copa de seis rondas jugadas mediante UI, partida completa IA, reserva, análisis y práctica personal, Academia/diario, PWA offline y actualización probadas. No se ha probado en iPhone físico.
