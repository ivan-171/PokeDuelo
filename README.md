# PokéDuelo · 1.1

Ajedrez táctico de 6×6 para dos personas en el mismo móvil. Abre `index.html` o visita [GitHub Pages](https://ivan-171.github.io/PokeDuelo/). No requiere cuenta, servidor, ni conexión después de cargar el HTML. La partida y el marcador se guardan en el navegador; empezar otra alterna quién inicia.

## Reglamento
- Doce piezas, seis por equipo. Cada turno se mueve una pieza y se captura por sustitución. No se puede dejar al propio Pikachu en jaque.
- **Victoria:** jaque mate o llevar tu Pikachu a una de las dos casillas centrales de la última fila rival sin quedar en jaque. Las banderas azules y rojas identifican las metas. Las partidas iniciadas en V1.0 conservan su reglamento anterior hasta la revancha. No se captura al líder directamente.
- Tablas: ahogado, tercera repetición de posición con el mismo jugador al turno, o 40 jugadas individuales consecutivas sin captura.
- Sin poderes aleatorios, tipos elementales, promoción, combos, monetización ni ventajas permanentes. Los equipos están enfrentados por simetría rotacional (180°). Las revanchas alternan la iniciativa.

| Pokémon | Movimiento | Intención táctica |
|---|---|---|
| Pikachu | Una casilla en cualquier dirección | Líder: veloz, vulnerable y condición de victoria. |
| Onix | Hasta dos casillas ortogonales, sin saltar | Controla corredores y corta avances. |
| Alakazam | Hasta tres casillas diagonales, sin saltar | Alcance psíquico, amenazas a distancia, un único color. |
| Rapidash | Dos y una perpendicular, puede saltar | Movilidad y ataques en L. |
| Scyther | Una casilla en diagonal o vertical | Esgrimista de corto alcance, útil para escoltar. |
| Gengar | Una casilla ortogonal o salto de dos en diagonal | Puede atravesar una pieza como un fantasma. |

## Proceso y criterios
Orquestación → diseño → motor → análisis de balance → interfaz → pruebas → revisión → publicación. Cada versión futura parte de una copia de la última estable y solo se publica tras validarla. No se añaden reglas por el mero hecho de añadir contenido.

Primer prototipo: únicamente mate. 180 simulaciones aleatorias: 175 tablas; 180 greedy-material: 180 tablas; 60 minimax somero: 46 tablas. Esto señalaba un problema de cierre sin peones. Se incorporó el objetivo alternativo de llegar a la última fila. Resultado histórico V1.0 (políticas adaptadas para valorar avance del líder, no comparación causal estricta):

- Aleatoria, 180 partidas: 35 victorias del primero, 49 del segundo y 96 tablas. Media 105,7 jugadas individuales.
- Greedy, 180: 94 / 86 / 0. Media 17,8.
- Minimax a dos medias jugadas, 60: 18 / 22 / 20. Media 33,5.
- Las 420 partidas y las comprobaciones dirigidas prueban propiedades del motor; no prueban optimalidad ni equilibrio perfecto. El bot no predice el comportamiento humano. Ver `test-v10-results.json` para el histórico y `test-results.json` para la versión vigente.
- V1.1: el análisis de 400 partidas por variante llevó a restringir la conquista a dos casillas centrales. Menos carreras rápidas y más jaques mate, con un pequeño aumento de tablas. Ver [auditoría de balance](BALANCE-v11.md). Se mantiene la alternancia de iniciativa; no hay prueba de equilibrio perfecto.

## Fuentes de diseño
- Jesse Schell, [The Art of Game Design: A Book of Lenses, 3.ª ed.](https://www.routledge.com/The-Art-of-Game-Design-A-Book-of-Lenses-Third-Edition/Schell/p/book/9781315208435), cap. 14: equilibrio de mecánicas; aplicado con simetría, contraestrategias e iteración.
- Katie Salen y Eric Zimmerman, [Rules of Play](https://mitpress.mit.edu/9780262240451/rules-of-play/): juego significativo; aplicado mostrando las consecuencias y las opciones de cada jugada.
- Riot Games, [Clarity in League](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/): jerarquía visual y siluetas; aplicado con tablero central, sprites reconocibles, marcas de equipo redundantes, destinos y jaque diferenciados.
- Apple, [Designing for games](https://developer.apple.com/design/human-interface-guidelines/designing-for-games/): controles táctiles legibles, adaptación a pantallas y zonas seguras. Tablero sin menús superpuestos; acciones de al menos 44 px en pantallas móviles medidas.

## Desarrollo
`node test.js` ejecuta pruebas y simulaciones deterministas. `python build.py` requiere Pillow y compone el HTML autocontenido a partir del motor, UI, plantilla y sprites. Se incluyen sprites originales de Pokémon Blanco y Negro obtenidos de [PokéAPI/sprites](https://github.com/PokeAPI/sprites/tree/master/sprites/pokemon/versions/generation-v/black-white) (IDs 25, 95, 65, 78, 123, 94), sin alteración de sus dibujos, recortados por transparencia para ajustarlos a las fichas. Pokémon y los sprites son propiedad de sus titulares; proyecto de aficionado no oficial, no comercial. La publicación en Pages es públicamente accesible.
