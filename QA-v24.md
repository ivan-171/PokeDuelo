# QA 2.4 — Instalación y offline

- Manifest relativo a /PokeDuelo/ con id, inicio, ámbito y modo standalone; icono vectorial original de tablero y dos líderes; PNG opacos 180, 192, 512 píxeles, manifest 192/512 con máscara y margen.
- Service worker exclusivo del proyecto: precarga HTML válido e iconos; actualización network-first en las rutas de inicio/index, conserva una copia jugable ante fallo de conexión o respuesta no válida. Sin interceptar rutas ajenas, sin tocar localStorage, sin prompts forzadas. Los nombres de caché son exclusivos del repositorio; solo se eliminan sus versiones obsoletas.
- Pruebas reales de Chromium con servidor HTTP localhost bajo /PokeDuelo/: 4 tamaños, manifest sin errores críticos, SW activo, guardado antes y después de recarga offline, jugada local, respuesta de bot y reto diario offline, recuperación de internet. Primera visita sin conexión falla honestamente; HTML file:// funciona sin intentar instalar SW.
- Actualización simulada 2.4→2.5: no recarga al instalar; la versión antigua continúa hasta recarga elegida. Nueva versión abre offline, estado idéntico. Respuesta HTML 503 no reemplaza fallback. Caché de otro juego intacta tras actualizaciones.
- Menú de opciones/instalación revisado en 320×568, 393×852, 844×390 y 1280×900. 4 recorridos de navegación y opciones offline file://; 9 migraciones.
- No se ha instalado físicamente en iPhone/Android. El navegador puede liberar espacio y los guardados de navegador/app pueden estar separados. El indicador se basa en caché real y controlador, no solo en conectividad.
- Motor idéntico (SHA256 a8afb1074b6dd2db5b8d58e31d2f03710180e8c1a0bfd15dd961547df1ec7fe3).
