/* Guided orientation: four real positions replayed from the engine's initial board. */
(function(root){
'use strict';
const D=typeof module!=='undefined'?require('./engine.js'):root.Duel;
const lessons=[
 {id:'move',title:'Tu primer movimiento',type:'O',history:[],prompt:'Toca a Onix azul y elige una casilla iluminada.',hint:'Onix avanza hasta dos casillas en línea recta.',success:'¡En marcha! Un movimiento por turno.'},
 {id:'capture',title:'Atrapa al rival',type:'O',history:[[31,27],[1,6],[30,18],[3,10]],prompt:'Tu Onix puede capturar a Alakazam. Selecciónalo y toca la ficha roja.',hint:'La captura ocupa la casilla rival. El aro marca el destino.',success:'¡Captura! Alakazam sale del tablero.'},
 {id:'check',title:'Protege a Pikachu',type:'P',history:[[35,21],[1,22]],prompt:'¡Jaque! Pon a salvo a Pikachu antes de hacer otra cosa.',hint:'Mueve a Pikachu a un punto verde. También puedes defender con otra pieza.',success:'¡A salvo! El jaque desaparece.'},
 {id:'goal',title:'Cruza la meta',type:'P',history:[[33,28],[4,8],[31,18],[2,7],[18,26],[7,14],[34,20],[8,21],[32,31],[14,19],[20,34],[1,15],[28,23],[19,13],[23,17],[21,34],[35,29],[15,10],[29,15],[0,6],[15,29],[34,26],[29,28],[26,22],[17,22],[13,19],[28,29],[5,11],[22,28],[19,26],[31,26],[3,2],[28,23],[11,23],[26,33],[10,25],[29,23],[25,18],[33,27],[6,20],[27,22],[2,8],[23,9],[8,7],[9,15],[18,3],[15,16],[7,0],[30,24],[0,6],[24,12],[6,7],[16,15],[20,19],[15,9],[3,8],[9,8],[7,12],[22,16],[12,13],[8,18],[19,20],[16,9],[20,14],[18,19],[13,19]],prompt:'Conquista: lleva a Pikachu a una de las dos banderas de arriba.',hint:'Pikachu debe llegar a la meta sin quedar en jaque.',success:'¡Victoria! Pikachu ha llegado a salvo.'}
];
function position(index){let l=lessons[index];if(!l)return null;let s=D.initial('a','narrow');for(let m of l.history){s=D.play(s,...m);if(!s)return null}return s.turn==='a'&&!D.status(s).over?s:null;}
function attempt(index,s,i,j){let l=lessons[index],post=l&&s&&D.play(s,i,j);if(!post)return null;let st=D.status(post),p=s.b[i],ok=l.id==='move'?p==='aO':l.id==='capture'?p==='aO'&&post.last.capture==='bA':l.id==='check'?!D.check(post.b,'a'):st.over&&st.reason==='breakthrough'&&st.winner==='a';
return{ok,post,st,feedback:ok?l.success:l.id==='move'?'Movimiento válido. Para esta prueba, usa Onix.':l.id==='capture'?'Movimiento válido, pero falta la captura. Busca a Alakazam rojo.':'Movimiento válido, pero no llega a la meta. Prueba una bandera.'};}
function solutions(index){let s=position(index);return s?D.moves(s).filter(m=>attempt(index,s,...m)?.ok):[];}
const api={lessons,position,attempt,solutions};if(typeof module!=='undefined')module.exports=api;else root.PokeInitiation=api;
})(typeof globalThis!=='undefined'?globalThis:this);
