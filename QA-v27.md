# QA V2.7 — Sala de partidas
- Motor idéntico a V2.6. Dos plazas como máximo: activa y reserva; progreso común único. 
- 43 pruebas de reserva (8 migraciones schema1, 18 roundtrip, 17 rechazos), 38 pruebas generales de copia.
- Cuatro recorridos de pausa/intercambio/recarga/tercera partida con cancelación y elección, incluidas Copa activa y Copa entre rondas. Tres IA reales suspendidas y reanudadas desde menú, sin que jugasen en reserva. Fallo de escritura simulado: estado intacto. Cuatro recorridos de final y marcador único; recuperación de reserva inválida preserva activa y mensaje.
- Cuatro pantallas 320×568,393×852,844×390,1280×900. Capturas revisadas; controles de reserva y rivales visibles y ≥44 px (tolerancia subpíxel). Se compactó el selector al tener reserva en pantallas bajas. No es prueba en dispositivo físico.
- 4 exportaciones/importaciones reales con reserva, incluida recuperación de la copia previa y fallo de almacenamiento simulado. 9 formatos históricos, PWA offline con intercambio y actualización 2.7→2.8 simulada sin pérdida, caché de otro juego intacta. 48 retos Academia y una Copa completa de seis rondas, tres inicios IA. 
- 30 pruebas de modalidad/rival, incluidos tres niveles IA y guardado, con confirmación explícita de tercera partida.
