# Auditoría 1.1 — las metas

## Método
Cuatro políticas deterministas de evaluación (carrera, material, control/centro y defensa), búsqueda de dos medias jugadas y ruido pequeño sembrado para desempates. Todos los pares, con políticas intercambiadas y mismo conjunto de semillas. Comparación exploratoria de 160 partidas por versión seguida de 240 por versión con semillas nuevas. Se conserva el mismo motor y se cambia exclusivamente la regla de meta en la simulación; las políticas de carrera conocen las columnas válidas, como lo haría un jugador. Esta prueba evalúa bots débiles, no personas ni juego perfecto.

| Medida, 400 partidas por regla | 1.0, toda la fila | 1.1, dos centrales |
|---|---:|---:|
| Victoria del primero | 152 | 142 |
| Victoria del segundo | 136 | 130 |
| Tablas | 112 (28%) | 128 (32%) |
| Jaques mate | 133 | 193 |
| Conquista | 155 | 79 |
| Partidas de menos de 12 jugadas individuales | 19 | 9 |
| Media de jugadas individuales | 33,3 | 36,2 |
| Primero / partidas decididas | 52,8% | 52,2% |

En la muestra independiente (240), el reparto de victorias del primero y segundo pasó de 76/97 a 88/80; mate de 90 a 121; partidas cortas de 16 a 7. El efecto de la iniciativa es inestable entre semillas, no se afirma que la ventaja esté resuelta. La mejora observada es menos victorias de carrera y más mates. El control central ganó 59 de 86 partidas decididas en la muestra independiente de 1.1; frente al 54 de 96 de 1.0. Es una nueva señal a investigar, no un equilibrio perfecto. Dos metas laterales alternativas (240 partidas exploratorias) no mejoraron la iniciativa ni diversidad de la apertura; se descartan por ahora. Las 400 partidas por variante equivalen a 800 simulaciones, más 240 de la alternativa lateral.

## Decisión
1.1 conserva los movimientos originales y reduce las metas a C6/D6 para Azul y C1/D1 para Rojo. El jaque mate sigue ganando. Se mantiene la regla anterior para una partida ya iniciada; las siguientes usan las metas centrales. Esto evita invalidar partidas guardadas. Se añaden banderas con forma y color en las cuatro casillas objetivo, no un nuevo panel. Se verifica simetría y que una casilla amenazada nunca permite ganar por conquista.

## QA
- `gate-test.js`: dos metas, borde no elegible, jaque, reflexión y 100 partidas legadas / 10.217 jugadas comparadas contra el motor anterior, exactamente iguales.
- `test.js`: batería de reglas y simulaciones.
- `browser-test.cjs`: cuatro tamaños de pantalla, selección, movimiento, guardado, giro, reglas, reinicio y revancha.
- `migration-results.json`: partida previa conservada y siguiente partida con nueva regla.
- `full-game-results.json`: partida de inicio a fin en navegador emulando toque.
- `balance-audit.cjs`, `balance-discovery.json`, `balance-confirmation.json` y `balance-flank.json`: resultados de las pruebas (el script actualizado desglosa correctamente la iniciativa en enfrentamientos de política idéntica).
