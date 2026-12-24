/* Local tactical search. Same legal move generator for humans and bots. */
(function(root){
'use strict';
const D=typeof module!=='undefined'?require('./engine.js'):root.Duel;
const values={P:0,O:340,A:310,R:330,C:210,S:300};
const levels={easy:{depth:1,nodes:300,ms:100},normal:{depth:2,nodes:2500,ms:300},hard:{depth:4,nodes:18000,ms:950},expert:{depth:6,nodes:100000,ms:2400},extreme:{depth:8,nodes:300000,ms:4800}};
const name={easy:'Fácil',normal:'Normal',hard:'Difícil',expert:'Muy difícil',extreme:'Extremo'};
const MATE=100000;
function evaluate(s,player){let v=0;for(let i=0;i<36;i++){let p=s.b[i];if(!p)continue;let t=p[1],side=p[0],sgn=side===player?1:-1,[x,y]=D.xy(i),adv=side==='a'?5-y:y;
if(t==='P'){let gate=s.rules==='wide'?0:Math.min(Math.abs(x-2),Math.abs(x-3));v+=sgn*((s.rules==='wide'||s.rules==='narrow'||!s.rules)?adv*36-gate*11:0);let potential=D.targets(s.b,i).length;v+=sgn*potential*2;}
else{v+=sgn*(values[t]+(5-Math.abs(x-2.5)-Math.abs(y-2.5))*7);let k=s.b.indexOf(side+'P');if(k>=0){let [kx,ky]=D.xy(k);if(Math.max(Math.abs(x-kx),Math.abs(y-ky))===1)v+=sgn*7;}}
}if(s.rules==='siege')v+=(D.captures(s,player)-D.captures(s,D.other(player)))*80;if(s.rules==='shrines'){let a=D.shrineCount(s,player),b=D.shrineCount(s,D.other(player));v+=(a-b)*185;v+=((s.hold?.[player]||0)-(s.hold?.[D.other(player)]||0))*245;}return v}
function outcome(s,ms){let win=D.objectiveWinner(s);if(win)return win.winner;
if(!ms.length)return D.check(s.b,s.turn)?D.other(s.turn):'draw';
if(s.quiet>=40||s.reps[D.key(s)]>=3)return 'draw';return null}
function choose(s,difficulty='normal',options={}){
let level=levels[difficulty]||levels.normal, seed=(options.seed??Math.floor(Math.random()*4294967296))>>>0;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
let ms=D.moves(s);if(outcome(s,ms)||!ms.length)return {move:null,depth:0,nodes:0};
let advanced=difficulty==='expert'||difficulty==='extreme',killers=[],history=Object.create(null);let nodes=0, deadline=Date.now()+(options.ms??level.ms), budget=options.nodes??level.nodes, aborted=false;
function guard(){if(++nodes>budget||((nodes&63)===0&&Date.now()>deadline)){aborted=true;throw Error('budget')}}
function order(st,list,preferred,ply=0){return list.map(m=>{let captured=st.b[m[1]],val=captured?values[captured[1]]*2:0;if(st.b[m[0]][1]==='P')val+=15*((st.turn==='a'?-1:1)*(Math.floor(m[1]/6)-Math.floor(m[0]/6)));if(advanced){let k=m.join(',');if(killers[ply]===k)val+=500;val+=Math.min(450,history[st.turn+':'+k]||0)}if(preferred&&m[0]===preferred[0]&&m[1]===preferred[1])val+=100000;return {m,val}}).sort((a,b)=>b.val-a.val).map(x=>x.m)}
function search(st,depth,alpha,beta,ply){guard();let list=D.moves(st),end=outcome(st,list);if(end)return end==='draw'?0:(end===st.turn?MATE-ply:-MATE+ply);if(!depth)return evaluate(st,st.turn);
let best=-Infinity;for(let m of order(st,list,null,ply)){let n=D.play(st,...m,false),v=-search(n,depth-1,-beta,-alpha,ply+1);if(v>best)best=v;if(v>alpha)alpha=v;if(alpha>=beta){if(advanced&&!st.b[m[1]]){let k=m.join(',');killers[ply]=k;history[st.turn+':'+k]=(history[st.turn+':'+k]||0)+depth*depth*8}break;}}return best;}
if(difficulty==='easy'){
// Mostly plausible moves, but occasionally overlooks threats and sacrifices.
let scored=ms.map(m=>{let n=D.play(s,...m,false),end=outcome(n,D.moves(n));return {m,val:end===s.turn?MATE:end==='draw'?0:evaluate(n,s.turn)+rnd()*320}}).sort((a,b)=>b.val-a.val);
let win=scored.find(x=>x.val>=MATE);let pick=win||((rnd()<.30)?scored[Math.floor(rnd()*scored.length)]:scored[0]);return {move:pick.m,depth:1,nodes:scored.length,score:pick.val};
}
let best=ms[0],completed=0,score=-Infinity;
try{for(let depth=1;depth<=level.depth;depth++){let bestNow=best,top=-Infinity,alpha=-Infinity;
for(let m of order(s,ms,best)){let n=D.play(s,...m,false),v=-search(n,depth-1,-Infinity,-alpha,1);if(v>top){top=v;bestNow=m}if(v>alpha)alpha=v;}
best=bestNow;score=top;completed=depth;if(Math.abs(score)>MATE-100)break;if(Date.now()>deadline)break;}}
catch(e){if(!aborted)throw e;}
return {move:best,depth:completed,nodes,score};
}
let api={choose,levels,name,evaluate};
if(typeof module!=='undefined')module.exports=api;else root.PokeBot=api;
})(typeof globalThis!=='undefined'?globalThis:this);
