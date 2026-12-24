/* Deterministic post-game, exact one-move proof. No evaluation or strategy claims. */
(function(root){
'use strict';
const D=typeof module!=='undefined'?require('./engine.js'):root.Duel;
const R=typeof module!=='undefined'?require('./replay.js'):root.PokeReplay;
const same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function winningMoves(s){if(D.status(s).over)return [];return D.moves(s).flatMap(m=>{const n=D.play(s,...m,false),st=D.status(n);return st.over&&st.winner===s.turn?[{move:m,reason:st.reason}]:[]})}
function permitsImmediateLoss(s,m){const n=D.play(s,...m,false),st=D.status(n),rival=D.other(s.turn);if(st.over)return st.winner===rival;return winningMoves(n).some(()=>n.turn===rival)}
function defensiveOpportunity(frames,history){const last=frames.at(-1),end=D.status(last);if(!end.over||!end.winner)return null;let index=history.length-1;if(frames[index].turn===end.winner)index--;if(index<0)return null;const s=frames[index],actual=history[index];if(s.turn===end.winner||!permitsImmediateLoss(s,actual))return null;const safe=D.moves(s).filter(m=>!permitsImmediateLoss(s,m));return {index,team:s.turn,actual:actual.slice(),alternative:safe[0]||null,count:safe.length,kind:safe.length?'defense':'noDefense',reason:end.reason}}
function create(entry){const frames=R.validated(entry);if(!frames)return null;const total=entry.history.length;let checked=0,done=false,events=[],counts={executed:0,missed:0},defense=null;
function advance(){if(done)return false;if(checked<total){let index=checked++,s=frames[index],actual=entry.history[index],wins=winningMoves(s);if(wins.length){const won=wins.find(t=>same(t.move,actual)),suggestion=won||wins[0],kind=won?'executed':'missed';counts[kind]++;events.push({index,team:s.turn,kind,actual:actual.slice(),alternative:suggestion.move.slice(),reason:suggestion.reason,count:wins.length})}return true}defense=defensiveOpportunity(frames,entry.history);if(defense)events.push(defense);done=true;return false}
function report(){const final=D.status(frames.at(-1));return {checked,total,complete:done,counts:{...counts},events:events.slice(),terminal:{winner:final.winner||null,reason:final.reason},defenseChecked:done}}
return {advance,report};
}
function scan(entry,{maxPositions=500,maxMs=3000}={}){const scan=create(entry);if(!scan)return null;let start=Date.now();while(scan.report().checked<maxPositions&&Date.now()-start<maxMs){if(!scan.advance())break}if(scan.report().checked===scan.report().total&&!scan.report().complete&&Date.now()-start<maxMs)scan.advance();return scan.report()}
const api={winningMoves,permitsImmediateLoss,defensiveOpportunity,create,scan};if(typeof module!=='undefined')module.exports=api;else root.PokeTactics=api;
})(typeof globalThis!=='undefined'?globalThis:this);
