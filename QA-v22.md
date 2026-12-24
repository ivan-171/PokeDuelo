# QA 2.2 — Arenario de práctica

- Sustituye la lista de diagramas estáticos por seis sprites seleccionables y un tablero de 6×6 de práctica. Dos posiciones sintéticas válidas por Pokémon, libres de jaque inicial y no terminales, con dos líderes. Destinos calculados por D.legal y jugadas por D.play.
- 12 posiciones verificadas frente a resultados esperados explícitos, incluidos captura real, bloqueo ortogonal y diagonal, salto en L y diagonal, jaque del líder, restricción de Scyther; 48 recorridos interactivos en cuatro tamaños (320×568, 393×852, 844×390, 1280×900). Selección, captura, repetición y estado/guardado idéntico al volver.
- Cuatro configuraciones de contraste, movimiento reducido, orientación de duelo invertida (práctica no se invierte), controles y cuadrícula visibles, teclado y regreso con Escape. IA pausada mientras se consulta la guía y reanudada al cerrar.
- Regresiones: cuatro opciones y giros, cuatro entradas/reentradas, 9 migraciones, 12 objetivos/terminal/revisión, Copa completa de 118 jugadas con giro automático más tres variantes IA, 48 retos de Academia, 4 diarios.
- Revisión de capturas a 320/393/844/1280. La primera versión de la guía cortaba parte del tablero en pantallas bajas; se refinó la disposición y se verificó la visibilidad de cuadrícula, selector, leyenda, controles y respuesta. Chromium emulado; no prueba de hardware iPhone.
- Sin cambios al motor ni a las reglas (SHA256 a8afb1074b6dd2db5b8d58e31d2f03710180e8c1a0bfd15dd961547df1ec7fe3).
