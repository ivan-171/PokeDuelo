(function(root){
'use strict';
const D=typeof module!=='undefined'?require('./engine.js'):root.Duel;
const puzzles=typeof module!=='undefined'?require('./training-data.json'):/*PUZZLES*/[];
const dailyPuzzles=typeof module!=='undefined'?require('./daily-data.json'):/*DAILY*/[];
const goals={mate:'Jaque mate en una',breakthrough:'La última casilla',siege:'La tercera captura',shrines:'Santuario decisivo'};
const instructions={mate:'Encuentra el único movimiento que da jaque mate.',breakthrough:'Lleva a Pikachu a una meta segura en un movimiento.',siege:'Consigue la tercera captura en un movimiento.',shrines:'Asegura los seis puntos al comenzar tu siguiente turno, haga lo que haga Rojo.'};
function position(p){let s=D.initial(p.opener,p.rule);for(let m of p.history){s=D.play(s,...m);if(!s)return null}return D.status(s).over||s.turn!=='a'?null:s}
function analyze(s,m){let n=D.play(s,...m);if(!n)return null;let st=D.status(n);if(st.over)return {next:n,win:st.winner==='a'?st.reason:null,status:st};if(s.rules==='shrines'){
 let replies=D.moves(n),outcomes=replies.map(q=>{let end=D.play(n,...q,false);return {move:q,end,status:D.status(end)}}),fails=outcomes.filter(o=>!(o.status.over&&o.status.winner==='a'&&o.status.reason==='shrines'));
 if(replies.length&&!fails.length)return{next:n,win:'shrines',replies:replies.length,example:outcomes[0]};
 return {next:n,win:null,replies:replies.length,blocked:fails[0]};
}return {next:n,win:null,status:st}}
function normalize(x){return Array.isArray(x)?puzzles.map(p=>p.id).filter(id=>x.includes(id)):[]}
// Calendar days, not elapsed milliseconds: DST cannot skip or repeat a date.
const dayMS=86400000,epoch=Date.UTC(2026,11,24)/dayMS;
function dateKey(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function dayNumber(key){if(typeof key!=='string'||!/^20\d{2}-\d{2}-\d{2}$/.test(key))return null;let [y,m,d]=key.split('-').map(Number),t=Date.UTC(y,m-1,d);return new Date(t).toISOString().slice(0,10)===key?t/dayMS:null}
function dayKey(n){return new Date(n*dayMS).toISOString().slice(0,10)}
function daily(key){let n=dayNumber(key);if(n===null||!dailyPuzzles.length)return null;return dailyPuzzles[((n-epoch)%dailyPuzzles.length+dailyPuzzles.length)%dailyPuzzles.length]}
function recent(key,count=3){let n=dayNumber(key);return n===null?[]:Array.from({length:Math.min(7,Math.max(1,count))},(_,i)=>dayKey(n-i)).filter(k=>dayNumber(k)!==null).map(k=>({key:k,puzzle:daily(k)}))}
function normalizeDaily(x){if(!x||typeof x!=='object'||Array.isArray(x))return {};return Object.fromEntries(Object.keys(x).filter(k=>typeof x[k]==='string'&&daily(k)?.id===x[k]).sort().slice(-60).map(k=>[k,x[k]]))}
const api={puzzles,dailyPuzzles,goals,instructions,position,analyze,normalize,dateKey,dayNumber,daily,recent,normalizeDaily};
if(typeof module!=='undefined')module.exports=api;else root.PokeTraining=api;
})(typeof globalThis!=='undefined'?globalThis:this);
