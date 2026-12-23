const D=require('./engine.js'),B=require('./bot.js'),assert=require('node:assert/strict');
const defs={
 line:[],
 shieldC:[[33,26]],
 shieldCO:[[33,26],[30,27]],
 shieldCS:[[33,26],[35,27]],
 shieldCR:[[33,26],[31,25]]
};
function start(opener,variant){let s=D.initial(opener,'narrow');for(let [from,to] of defs[variant]){s.b[to]=s.b[from];s.b[from]=null;s.b[35-to]=s.b[35-from];s.b[35-from]=null;}s.reps={[D.key(s)]:1};return s}
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
// independent policies and tactical evaluation, not the same bot.
let pol={race:{adv:1.55,mat:.65,cen:.03,guard:.13},material:{adv:.22,mat:1.35,cen:.04,guard:.12},control:{adv:.45,mat:.9,cen:.22,guard:.25},guard:{adv:.35,mat:.9,cen:.06,guard:.55}};
const values={P:0,O:3.4,A:3.1,R:3.3,C:1.9,S:2.9};function evalBoard(s,x,w){let v=0;for(let i=0;i<36;i++){let p=s.b[i];if(!p)continue;let [cx,cy]=D.xy(i),side=p[0],t=p[1],sign=side===x?1:-1;let adv=side==='a'?5-cy:cy;if(t==='P'){v+=sign*w.adv*(adv-.3*Math.min(Math.abs(cx-2),Math.abs(cx-3)));v+=sign*w.guard*D.targets(s.b,i).length/4;}
else{v+=sign*(w.mat*values[t]+w.cen*(5-Math.abs(cx-2.5)-Math.abs(cy-2.5)));let [kx,ky]=D.xy(s.b.indexOf(side+'P'));if(Math.max(Math.abs(cx-kx),Math.abs(cy-ky))<=1)v+=sign*w.guard*.2}}return v}
function pick(s,w,r){let ms=D.moves(s);let top=-1e9,best=ms[0];for(let m of ms){let t=D.play(s,...m,false),win=D.objectiveWinner(t);if(win?.winner===s.turn)return m;let reply=D.moves(t);if(!reply.length){let sc=D.check(t.b,t.turn)?1000:0;if(sc>top){top=sc;best=m}continue}let worst=Infinity;for(let q of reply){let b=t.b.slice();b[q[1]]=b[q[0]];b[q[0]]=null;let z={b,turn:s.turn,rules:'narrow'};let x=b.indexOf(t.turn+'P'),sc=Math.floor(x/6)===(t.turn==='a'?0:5)&&[2,3].includes(x%6)?-1000:evalBoard(z,s.turn,w);worst=Math.min(worst,sc)}worst+=r()*.06;if(worst>top){top=worst;best=m}}return best}
const sample=Number(process.argv[2]||4),offset=Number(process.argv[3]||0),selected=process.argv.slice(4),variants=selected.length?selected:Object.keys(defs);
let out={};
for(let v of variants){let i0=start('a',v),m0=D.moves(i0);assert.ok(!D.check(i0.b,'a')&&!D.check(i0.b,'b'));assert.deepEqual(D.moves(start('b',v)).map(m=>m.join(':')).sort(),m0.map(m=>m.map(x=>35-x).join(':')).sort());let agg={initial:{legal:m0.length,kingMoves:m0.filter(m=>i0.b[m[0]][1]==='P').length,captures:m0.filter(m=>i0.b[m[1]]).length},games:0,first:0,second:0,draw:0,totalPly:0,short:0,goals:0,mates:0,firstMoves:{},scores:{},policyPairs:{}};let names=Object.keys(pol);for(let n of names)agg.scores[n]={wins:0,losses:0,draws:0};
for(let i=0;i<names.length;i++)for(let j=i;j<names.length;j++){let p=names[i],q=names[j],pair={p:0,q:0,draw:0};
for(let k=0;k<sample;k++)for(let swap=0;swap<2;swap++){let r=rng(733+(k+offset)*179+i*10007+j*411),s=start('a',v),by={a:swap?q:p,b:swap?p:q};for(let t=0;t<270&&!D.status(s).over;t++){let m=pick(s,pol[by[s.turn]],r);assert.ok(D.legal(s,m[0]).includes(m[1]));if(t===0){let a=s.b[m[0]][1]+':'+m[1];agg.firstMoves[a]=(agg.firstMoves[a]||0)+1}s=D.play(s,...m,false)}
let end=D.status(s);agg.games++;agg.totalPly+=s.ply;if(s.ply<12)agg.short++;if(end.reason==='mate')agg.mates++;if(end.reason==='breakthrough')agg.goals++;
if(!end.winner){agg.draw++;agg.scores[by.a].draws++;agg.scores[by.b].draws++;pair.draw++;}else{if(end.winner==='a')agg.first++;else agg.second++;let w=by[end.winner],l=by[D.other(end.winner)];agg.scores[w].wins++;agg.scores[l].losses++;if(p===q){if(end.winner==='a')pair.p++;else pair.q++;}else if(w===p)pair.p++;else pair.q++;}}
agg.policyPairs[p+'-'+q]=pair;}
agg.avg=+(agg.totalPly/agg.games).toFixed(2);out[v]=agg;console.log(v,JSON.stringify(agg));
}
require('fs').writeFileSync('formation-'+offset+'.json',JSON.stringify(out,null,2))
