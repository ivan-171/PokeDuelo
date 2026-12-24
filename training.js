(function(root){
'use strict';
const D=typeof module!=='undefined'?require('./engine.js'):root.Duel;
const puzzles=typeof module!=='undefined'?require('./training-data.json'):/*PUZZLES*/[];
const goals={mate:'Jaque mate en una',breakthrough:'La última casilla',siege:'La tercera captura',shrines:'Santuario decisivo'};
const instructions={mate:'Encuentra el único movimiento que da jaque mate.',breakthrough:'Lleva a Pikachu a una meta segura en un movimiento.',siege:'Consigue la tercera captura en un movimiento.',shrines:'Asegura los seis puntos al comenzar tu siguiente turno, haga lo que haga Rojo.'};
function position(p){let s=D.initial(p.opener,p.rule);for(let m of p.history){s=D.play(s,...m);if(!s)return null}return D.status(s).over||s.turn!=='a'?null:s}
function analyze(s,m){let n=D.play(s,...m);if(!n)return null;let st=D.status(n);if(st.over)return {next:n,win:st.winner==='a'?st.reason:null,status:st};if(s.rules==='shrines'){
 let replies=D.moves(n),outcomes=replies.map(q=>{let end=D.play(n,...q,false);return {move:q,end,status:D.status(end)}}),fails=outcomes.filter(o=>!(o.status.over&&o.status.winner==='a'&&o.status.reason==='shrines'));
 if(replies.length&&!fails.length)return{next:n,win:'shrines',replies:replies.length,example:outcomes[0]};
 return {next:n,win:null,replies:replies.length,blocked:fails[0]};
}return {next:n,win:null,status:st}}
function normalize(x){return Array.isArray(x)?puzzles.map(p=>p.id).filter(id=>x.includes(id)):[]}
const api={puzzles,goals,instructions,position,analyze,normalize};
if(typeof module!=='undefined')module.exports=api;else root.PokeTraining=api;
})(typeof globalThis!=='undefined'?globalThis:this);
