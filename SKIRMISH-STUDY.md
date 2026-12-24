# Escaramuza: protocolo previo a resultados
Baseline Conquista (6 fichas). Candidatos con 3–4 fichas, simetría rotacional, mismos movimientos y centrales, sin cambios de motor.
Exploración: 100 partidas por política y formación, con aperturas alternas, semillas emparejadas.
Políticas: uniforme aleatoria; evaluación material/progreso con captura y réplica inmediata, ruido sembrado. Confirmación: nuevas 300 semillas por política, y una tercera política más posicional si hay candidato.
Criterios previos: mediana de plies al menos 20% inferior al baseline en ambas políticas; cuota de victoria del inicial entre 45 y 55% de resueltas (al confirmar); tablas no más de 8 puntos porcentuales sobre baseline; partidas de menos de 12 plies no más del 15%; ningún tope de 240 plies; variedad de primeras jugadas/reasons. Los resultados son modelos, no jugadores reales. No publicar si no supera pauta.

## Resultado
2.200 partidas, 1.100 por política; 50 semillas por política y formación con dos orientaciones (las orientaciones reflejadas no son muestras independientes). Ninguna formación cumple el mínimo de reducción del 20% en ambas políticas. Conquista: mediana 118 plies aleatoria y 25,5 greedy; el mejor greedy reducido fue CR, 21,5 (-15,7%), con 20% de partidas <12, 20% tablas frente al 10% base y 62,5% victorias del primero entre resueltas. En AS, 61 aleatoria y 25 greedy (casi igual a Conquista), con 20% tablas greedy. No se integra Escaramuza. Los simuladores son simplificaciones, no estimaciones de duración humana. Se mantiene el motor intacto.
