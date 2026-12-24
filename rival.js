/* In-character competitive provocation, triggered only by real defeat milestones. */
(function(root){
'use strict';
const lines=[
'Un niño habría planteado mejor esa partida.',
'¿Tanto esfuerzo para esto?',
'Pensaba que podías dar más. Me equivoqué.',
'He visto Onix con más delicadeza táctica.',
'Lo que haces en este tablero no vale para nada.',
'Eres malísimo. Vuelve cuando hayas entrenado.',
'¿Ese era tu plan? Qué decepción.',
'Tus Pokémon merecían un entrenador mejor... en este duelo.',
'¿Eso es todo? Me estás haciendo perder el tiempo.',
'La próxima vez prueba a pensar antes de mover.',
'Menuda exhibición. De cómo no jugar.',
'¿Te explico las reglas otra vez?',
'Creía que esto era una batalla, no un tutorial.',
'Menos mal que los Pokémon no pueden presentar una queja.',
'Con semejante defensa, hasta Magikarp se habría lucido.',
'Tres derrotas más y seguimos en el mismo sitio.',
'Lo llamas estrategia. Yo lo llamo regalo.',
'¿Has venido a entrenar o a regalar victorias?',
'El tablero tiene seis filas, no seis excusas.',
'No voy a fingir que has estado cerca.',
'Si tuviera que ponerle nota a esa jugada, sería un cero.',
'Tanto esfuerzo para hacer el ridículo. Inténtalo otra vez.',
'Qué manera de desaprovechar un Alakazam.',
'Mi Pikachu ni siquiera ha sudado.',
'¿Otra derrota? Se te está dando fenomenal.',
'Un golpe de suerte habría sido mejor estrategia.',
'Quiero un rival, no un espectador.',
'Te he dado las mismas piezas. No tienes excusa.',
'Tu táctica necesita un centro Pokémon.',
'Qué pena. Hoy tampoco hay revancha digna.'
];
function taunt(q,st){
 if(q.mode!=='bot'||!st?.over||st.winner!=='b')return null;
 let p=q.rules==='wide'||q.rules==='narrow'?q.botScores?.[q.difficulty]:q.variantScores?.[q.rules]?.bot?.[q.difficulty];
 let count=q.league?q.league.results.filter(r=>r.winner==='b').length:q.cup?q.cup.results.filter(r=>r.winner==='b').length:p?.b;
 if(!Number.isSafeInteger(count)||count<3||count%3)return null;
 let level=['easy','normal','hard','expert','extreme'].indexOf(q.difficulty),rule=['narrow','siege','shrines'].indexOf(q.rules==='wide'?'narrow':q.rules);
 return {count,text:lines[(count/3-1+Math.max(0,level)*7+Math.max(0,rule)*3)%lines.length]};
}
const api={taunt,lines};if(typeof module!=='undefined')module.exports=api;else root.PokeRival=api;
})(typeof globalThis!=='undefined'?globalThis:this);
