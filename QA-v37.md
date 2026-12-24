# V3.7 — Registro y repetición
## Diagnóstico
En V3.6 el historial mostraba solo texto; el tablero de revisión en 320×568 tenía 163 px, y en 844×390 quedaba parcialmente cortado al abrir. Revisar 12 registros × 3 posiciones en cuatro tamaños reproduce el problema: 36/36 posiciones en horizontal con el tablero recortado.

## Diseño
- Registro de arenas con posición final reconstruida y miniatura decorativa, resultado real por equipo (victoria/derrota contra IA o empate), modalidad/rival, jugadas y causa de cierre. No inventa datos ni cambia historial; solo se muestran registros cuya reconstrucción coincide con el resultado.
- Cuaderno conserva cronología inversa y solo consulta; marca la última jugada. Revisión muestra sprite/equipo de quien movió y texto exacto de captura, jaque, puntos y cierre. No confunde al jugador de la última jugada con el ganador: en Santuarios pueden ser distintos.
- Botones de navegación rotulados, deslizador con valor accesible y teclado Inicio/Fin y flechas; volver conduce a la fila consultada incluso en archivo largo. El análisis sigue disponible únicamente tras final, y el duelo y la reserva se preservan.
- Tablero 201/301/213/321 px frente a 163/301/193/301 en los cuatro tamaños. Tras pruebas de contenido más largo se redujo ligeramente el tablero compacto de la primera propuesta para que el deslizador de 44 px y los controles sean visibles incluso en final de Santuario. En los 144 estados medidos no hay recorte de tablero ni controles. Las casillas de repetición no son controles de movimiento.
- 74 muestras de contraste textual en resultados Azul/Rojo/tablas y controles activos, mínimo 6,61:1.

## Evidencia
- 12 registros completos (legado wide, Conquista, Asedio, Santuarios; ganadores de ambos equipos, mate, meta, captura, puntos y empate), tres posiciones de cada uno por cada tamaño. 144 posiciones comprobadas contra el motor, archivo vacío/lleno y retorno de foco por fila. 36/36 recortes horizontales anteriores frente a 0/36.
- Cuaderno: 24 recorridos, 96 jaques, 52 capturas, 64 eventos de puntos y 20 cierres comprobados en los fixtures; pausa y reanudación de IA, Copa, teclado y recarga.
- Prueba de teclado adicional descubrió que Home/End nativos no desplazaban el rango en el entorno de prueba; se añadieron teclas explícitas y se validaron inicio, fin y flechas.
- El test histórico replay-browser presupone texto no transformado por CSS, corregido en visual-replay.cjs que usa textContent. El test histórico visual-cup-replay espera que abandonar Copa destruya la anterior; desde V2.7 se puede guardar en reserva, por lo que la prueba vigente es room-cup.cjs. Se conserva el comportamiento de reserva.
- No se ha probado en iPhone físico.
- Regresión final: visual-replay.cjs, log-browser, log-flow, personal-browser, medals-browser, room-cup (seis duelos completos y arranques IA), room-backup-browser, academia, partida completa contra IA (victoria en 37 jugadas), PWA offline/actualización simulada 3.7 → 3.8. Se conservó SHA256 del motor a8afb1074b6dd2db5b8d58e31d2f03710180e8c1a0bfd15dd961547df1ec7fe3.
