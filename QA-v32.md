# V3.2 — Entrada de arena, no nuevas mecánicas
## Diagnóstico
Se capturó V3.1 en 320×568, 393×852, 844×390 y 1280×900. La pantalla de título era un panel de botones rectangulares encima del tablero borroso. Las cuatro modalidades tenían iconos, pero no indicaban el objetivo hasta pulsar.

## Diseño y correcciones
- Se sustituyó el fondo por una entrada de arena, grada y banderas geométricas, suelo de 36 mosaicos proyectados en perspectiva, sprites oficiales ya existentes y colores de equipos. Se retiraron los marcos individuales de las acciones secundarias; se mantiene jugar/continuar como acción primaria, reserva visible y accesos de juego separados del historial y opciones. Menú de una columna en móvil, dos en apaisado/escritorio.
- Selector de modalidad en una regleta con objetivo y color (dos metas, tres capturas, seis puntos o seis duelos). El mapa y el título seleccionado comparten el material de su tablero; se mantiene el objetivo explícito, incluido el jaque mate como victoria alternativa.
- Primera inspección del móvil pequeño detectó recorte parcial de la elección de rival en Santuarios con y sin reserva. Se compactó el texto sin retirar el objetivo ni la compensación del segundo jugador; se eliminó decoración redundante y se preservaron las áreas táctiles. La validación final mide el área realmente visible dentro de la sección desplazable, no solo el rectángulo general del diálogo.

## Evidencia
- 32 combinaciones de selector (4 modalidades × 4 tamaños × con/sin reserva), más 8 menús de título. Todos los botones principales visibles sin recorte y de al menos 44×44 CSS px. Ambas partidas pendientes preservadas, reanudación exacta y sin overflow horizontal. Resultados: menu-layout-results.json.
- 93 muestras de contraste calculado del texto de los menús sobre sus fondos CSS: mínimo 4,51:1 (menu-contrast-results.json). No equivale por sí solo a una certificación de accesibilidad.
- Capturas inspeccionadas antes/después en móvil y escritorio; pruebas finales de los cuatro modos, tres dificultades, Copa, backup, prueba completa contra IA, primer duelo, navegación, retorno y PWA offline y actualización. No se añadió audio ni se modificó el motor.
- Sin pruebas sobre iPhone físico.
