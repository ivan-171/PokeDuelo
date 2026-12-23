# V1.4 — Copa espejo y auditoría de formaciones de Conquista

## Auditoría matemática
Se compararon cinco formaciones iniciales con simetría rotacional: fila (vigente), Scyther adelantado, Scyther y Onix, Scyther y Gengar, Scyther y Rapidash. En todas, ausencia de jaque o capturas en la posición inicial, mismo número de piezas y simetría de movimientos legales. 80 partidas por configuración exploratoria (400), 160 por configuración en confirmación independiente (480, fila/Scyther/Scyther+Onix), 40 por configuración con el rival del juego (200). Total 1.080. Políticas independientes: carrera, material, control y defensa; selección con dos medias jugadas y semillas emparejadas. Validación con el bot actual Fácil/Normal y aperturas variadas.

| Configuración | Tablas exploración /80 | Tablas confirmación /160 | Tablas bot /40 | Media bot |
|---|---:|---:|---:|---:|
| Fila original | 33 | 62 | 7 | 31,73 |
| Scyther adelantado | 40 | 79 | 5 | 32,02 |
| Scyther + Onix | 43 | 89 | 12 | 49,52 |
| Scyther + Gengar | 43 | — | 13 | 38,98 |
| Scyther + Rapidash | 49 | — | 8 | 43,02 |

La formación Scyther adelantado obtuvo 59 victorias del primero, 22 del segundo y 79 tablas en confirmación; en el bot produjo 8 partidas <12 jugadas frente a cero para la fila. Scyther+Onix mejoró la cercanía de victorias del primero/segundo, pero incrementó las tablas, la duración y redujo los mates; la política de carrera cayó de 18 victorias/30 derrotas en la fila a 11/28. Ningún cambio supera de manera consistente a la fila original. No se toca el motor ni la formación de ninguna modalidad. Las muestras no constituyen juego perfecto ni equivalen a humanos.

Reproducción: `node formation-audit.js 4 800`, `node formation-audit.js 8 1200 line shieldC shieldCO`, `node formation-bot.js 40 400`. Los JSON de resultados incluyen primeros movimientos, políticas, finales y ritmo.

## Copa espejo
Seis duelos: dos Conquista, dos Asedio, dos Santuarios. En cada pareja empieza una vez cada jugador. Victoria 2 puntos, tablas 1 para ambos; suma 12 puntos entre ambos al completarse seis duelos. Mayor puntuación gana, y se admite empate legítimo. La condición final es agregada y compensa la iniciativa: no se altera ninguna regla en los duelos. Modalidad local o contra cualquiera de tres dificultades. Se puede cerrar el navegador y continuar; abandonar requiere iniciar otra partida desde el selector y aparece aviso. No se mezclan marcadores de Copa con los modos existentes. Barra de 6 símbolos indica modalidad, turno de la copa y resultados.

## Pruebas
- 118 comprobaciones de Copa: alternancia exacta, victoria/empate, registro idempotente, puntuación, validación y recuperación.
- Motor de duelos byte idéntico a 1.3 (SHA256 a8afb1074b6dd2db5b8d58e31d2f03710180e8c1a0bfd15dd961547df1ec7fe3).
- 30 combinaciones de modos anteriores/rivales/pantallas continúan pasando.
- Copa completa desde posición inicial con 6 partidas mediante toques: 118 jugadas, resultado Azul 8–4 Rojo; validación de marcador previo intacto, recarga durante el duelo y tras cada resultado, avance y ausencia de duplicados. IA inicia y responde en 320, 844, 1280.
- Prueba adicional Copa contra IA Difícil, dos duelos y avance a Asedio tras ambos.
- Navegador emulado, no terminal iPhone físico.
