# V3.8 — Guía visual
## Diagnóstico
Se reprodujeron tres problemas de V3.7: muestra de Conquista 1.0 con dos metas aunque la regla antigua admitía toda la fila; contenido del laboratorio cortado en 320×568, 393×852 y 844×390; objetivos con mucho desplazamiento vertical (hasta 278 px en horizontal). El antiguo test lab-layout.cjs fallaba en 320×568. Primer duelo ya funcionaba y estaba visualmente bien estructurado; no se reescribió.

## Solución
- Objetivo muestra condición real, tablero ilustrativo de la modalidad, ronda de Copa si procede y cinco reglas comunes resumidas. El modo antiguo wide muestra las seis metas de cada equipo y la descripción correcta, sin alterar su juego; Conquista nueva mantiene dos, Santuarios dos zonas y compensación de 2 puntos para el segundo. Jaque mate exige jaque sin jugada legal del rival.
- En Pokémon, los seis sprites y el nombre completo del seleccionado, su función, descripción y número de movimientos reales; coordenadas A–F y 6–1, tablero interactivo libre/obstáculos. Se concentra el área de práctica; los accesos Primer duelo/Academia están en la pestaña Objetivo y permanecen disponibles desde el menú principal. Sin nueva mecánica, premio ni audio.
- Controles de navegación y selección >=44 px en los tamaños probados; las casillas del laboratorio compacto son menores (unos 29 px), reflejo de la pantalla pequeña y presencia de explicación. El tablero gana anchura: 177/259/193/285 px frente a 160/239/148/239. Las 36 escenas con recorte de alguna parte del laboratorio pasan a cero. Las 20 vistas de objetivo no necesitan scroll frente a hasta 278 px antes (medición en viewport emulado).
- 295 muestras de contraste textual calculado; mínimo 6,76:1. Capturas antes/después inspeccionadas.

## Evidencia
- 20 vistas de objetivo (wide, narrow, siege, shrines y Copa en cuatro tamaños), más 48 escenarios de laboratorio (seis especies × dos posiciones × cuatro tamaños): destinos ajustados al motor, controles y secciones visibles, configuración intacta.
- 48 resoluciones de laboratorio con movimientos/capturas auténticos, repetición y prueba de alto contraste, orientación fija de entrenamiento, teclado; pausa y reanudación de bot. Primer duelo: cuatro pasos en cuatro tamaños, soluciones alternativas aceptadas, retorno al juego y guardado intacto.
- No se ha probado iPhone físico.
- Regresión: partida completa contra IA (victoria en 35 jugadas), revisión/archivo, Copa completa, Academia y diario, copia/reserva, PWA offline y actualización simulada 3.8 → 3.9. Motor intacto SHA256 a8afb1074b6dd2db5b8d58e31d2f03710180e8c1a0bfd15dd961547df1ec7fe3.
