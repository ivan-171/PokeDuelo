const D=require('./engine.js');
// Symmetric deterministic policy tests. No human performance inference.
const policies={race:{progress:1.55,material:.65,center:.035,safety:.15},material:{progress:.22,material:1.35,center:.04,safety:.12},control:{progress:.45,material:.9,center:.22,safety:.25},guard:{progress:.35,material:.9,center:.06,safety:.55}};
const types={P:0,O:3.4,A:3.1,R:3.3,C:1.9,S:2.9};const {side,type,other,xy,check,moves,play}=D;
function goal(s,x,variant){let p=s.b.indexOf(x+'P');if(p<0)return false;let [cx,cy]=xy(p);return cy===(x==='a'?0:5)&&(variant==='wide'||(variant==='narrow'?(cx===2||cx===3):(cx===1||cx===4)))}
function terminal(s,variant,ms){let lm=other(s.turn);if(goal(s,lm,variant)&&!check(s.b,lm))return {winner:lm,reason:'goal'};if(s.quiet>=40||s.reps[D.key(s)]>=3)return {winner:null,reason:'draw'};ms=ms||moves(s);if(!ms.length)return {winner:check(s.b,s.turn)?other(s.turn):null,reason:check(s.b,s.turn)?'mate':'stalemate'};return null}
function ev(s,x,w,variant){let v=0;for(let i=0;i<36;i++){let p=s.b[i];if(!p)continue;let [cx,cy]=xy(i),team=side(p),t=type(p),sign=team===x?1:-1;let advance=team==='a'?5-cy:cy;
if(t==='P'){// advance plus proximity to goal files in narrow variant
v+=sign*(w.progress*(advance-(variant==='wide'?0:.30*Math.min(Math.abs(cx-(variant==='narrow'?2:1)),Math.abs(cx-(variant==='narrow'?3:4))))));v+=sign*w.safety*(D.targets(s.b,i).length/4);}
else{v+=sign*(w.material*types[t]+w.center*(5-Math.abs(cx-2.5)-Math.abs(cy-2.5)));let k=s.b.indexOf(team+'P'),[kx,ky]=xy(k);if(Math.max(Math.abs(cx-kx),Math.abs(cy-ky))<=1)v+=sign*w.safety*.2;}}
return v}
function rnd(seed){return()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}
function pick(s,w,variant,r){let ms=moves(s);let scored=[];for(let m of ms){let t=play(s,...m,false),end=terminal(t,variant);if(end){scored.push([m,end.winner===s.turn?1e4:0]);continue}let replies=moves(t),worst=Infinity;
for(let q of replies){let zb=t.b.slice();zb[q[1]]=zb[q[0]];zb[q[0]]=null;let z={b:zb,turn:other(t.turn)};let e=goal(z,t.turn,variant)?-1e4:ev(z,s.turn,w,variant);if(e<worst)worst=e;}
scored.push([m,worst+r()*.06]);}scored.sort((a,b)=>b[1]-a[1]);return scored[0][0]}
let result={};
let sample=Number(process.argv[2]||4), offset=Number(process.argv[3]||0);
for(let variant of ['flank']){let agg={games:0,first:0,second:0,draw:0,totalPly:0,short:0,ends:{},scores:{},pairs:{},firstMoves:{}};for(let k of Object.keys(policies))agg.scores[k]={win:0,loss:0,draw:0};let names=Object.keys(policies);
for(let i=0;i<names.length;i++)for(let j=i;j<names.length;j++){let p=names[i],q=names[j];let pair={p:0,q:0,draw:0};for(let z=0;z<sample;z++)for(let swap=0;swap<2;swap++){let r=rnd(733+(z+offset)*179+i*10007+j*411),s=D.initial('a'),a=swap?q:p,b=swap?p:q;let did;for(let t=0;t<270;t++){did=terminal(s,variant);if(did)break;let m=pick(s,policies[s.turn==='a'?a:b],variant,r);if(t===0){let a=s.b[m[0]][1]+':'+m[1];agg.firstMoves[a]=(agg.firstMoves[a]||0)+1}let n=play(s,...m,false);if(check(n.b,s.turn))throw Error('self check');s=n;}
if(!did)did={winner:null,reason:'cap'};agg.games++;agg.totalPly+=s.ply;if(s.ply<12)agg.short++;agg.ends[did.reason]=(agg.ends[did.reason]||0)+1;
if(!did.winner){agg.draw++;agg.scores[a].draw++;agg.scores[b].draw++;pair.draw++;}else{if(did.winner==='a')agg.first++;else agg.second++;let w=did.winner==='a'?a:b,l=did.winner==='a'?b:a;agg.scores[w].win++;agg.scores[l].loss++;if(p===q){if(did.winner==='a')pair.p++;else pair.q++;}else if(w===p)pair.p++;else pair.q++;}}agg.pairs[p+' vs '+q]=pair;}
agg.avg=+(agg.totalPly/agg.games).toFixed(2);result[variant]=agg;console.log(variant,JSON.stringify(agg));}require('fs').writeFileSync('balance-flank.json',JSON.stringify(result,null,2))
