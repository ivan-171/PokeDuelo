/* A replay-derived exercise, isolated from the real game and save. */
(function(root){
'use strict';
const D=typeof module!=='undefined'?require('./engine.js'):root.Duel;
const R=typeof module!=='undefined'?require('./replay.js'):root.PokeReplay;
const A=typeof module!=='undefined'?require('./tactics.js'):root.PokeTactics;
const same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function create(entry,index,kind){
 const frames=R.validated(entry);
 if(!frames||!Number.isInteger(index)||index<0||index>=entry.history.length||!['missed','defense'].includes(kind))return null;
 const start=frames[index],actual=entry.history[index].slice();let solutions;
 if(kind==='missed'){solutions=A.winningMoves(start).map(x=>x.move);if(!solutions.length||solutions.some(m=>same(m,actual)))return null;}
 else{const proof=A.defensiveOpportunity(frames,entry.history);if(!proof||proof.kind!=='defense'||proof.index!==index)return null;solutions=D.moves(start).filter(m=>!A.permitsImmediateLoss(start,m));if(!solutions.length||solutions.some(m=>same(m,actual)))return null;}
 return {start,index,kind,team:start.turn,solutions:solutions.map(x=>x.slice()),actual}
}
function attempt(challenge,i,j){
 if(!challenge||!Number.isInteger(i)||!Number.isInteger(j)||!D.legal(challenge.start,i).includes(j))return null;
 const post=D.play(challenge.start,i,j),status=D.status(post),ok=challenge.solutions.some(m=>m[0]===i&&m[1]===j);let feedback,reply=null;
 if(challenge.kind==='missed'){feedback=ok?'win':status.over&&status.winner===D.other(challenge.team)?'rivalWins':status.over&&!status.winner?'draw':'notWin'}
 else if(ok){feedback=status.over?(status.winner===challenge.team?'win':'drawDefense'):'defended'}
 else{feedback=status.over?'rivalWins':'replyWins';const wins=status.over?[]:A.winningMoves(post);if(wins.length){const m=wins[0];reply={move:m.move.slice(),reason:m.reason,state:D.play(post,...m.move)}}}
 return {ok,feedback,post,status,reply,move:[i,j]}
}
const api={create,attempt};if(typeof module!=='undefined')module.exports=api;else root.PokePersonal=api;
})(typeof globalThis!=='undefined'?globalThis:this);
