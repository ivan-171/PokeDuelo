const D=require('./engine-shrines-prototype.js'),Old=require('./engine-1.2.js'),B=require('./bot-shrines-prototype.js'),assert=require('node:assert/strict');
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function fixture(p,turn='a',rules='narrow'){let b=Array(36).fill(null);for(let [i,t] of p)b[i]=t;return{b,turn,rules,quiet:0,ply:0,reps:{},last:null}}
let tests=0;const eq=(a,b)=>{assert.deepEqual(a,b);tests++};
let s=fixture([[32,'aP'],[30,'aO'],[31,'aR'],[33,'aC'],[34,'aA'],[35,'aS'],[3,'bP'],[24,'bC'],[7,'bO'],[11,'bR']],'a','siege');let n=D.play(s,30,24);eq(D.status(n).winner,'a');eq(D.status(n).reason,'siege');
s=fixture([[26,'aP'],[14,'aS'],[20,'aC'],[3,'bP'],[0,'bO'],[5,'bR'],[4,'bA'],[13,'bS'],[23,'bC']],'a','shrines');eq(D.status(s).over,false);let q=D.play(s,14,15);eq(D.status(q).over,false);let z=D.play(q,0,6);eq(D.status(z).reason,'shrines');eq(D.status(z).winner,'a');eq(D.status(D.reflect(z)).winner,'b');
// A leader standing on a shrine doesn't count.
s=fixture([[20,'aP'],[15,'aO'],[0,'bP'],[1,'bC']],'a','shrines');eq(D.shrineCount(s,'a'),1);eq(D.status(s).over,false);
let count=0;for(let rule of ['wide','narrow'])for(let g=0;g<60;g++){let a=Old.initial(g%2?'a':'b',rule),b=D.initial(a.turn,rule),r=rng(3911+g*97);for(let t=0;t<220;t++){eq(D.status(b),Old.status(a));eq(D.moves(b),Old.moves(a));if(D.status(b).over)break;let ms=D.moves(b),m=ms[Math.floor(r()*ms.length)];a=Old.play(a,...m);b=D.play(b,...m);eq(D.key(b),Old.key(a));count++}}
let results={legacyGames:120,legacyPlies:count,tests,modes:{}};
for(let rule of ['siege','siege4','shrines','narrow']){
let stats={first:0,second:0,draw:0,totalPly:0,short:0,terminal:{},legal:0,policies:{},startChecks:0};
for(let i=0;i<80;i++){
let opener=i%2?'b':'a',s=D.initial(opener,rule),r=rng(63191+Math.floor(i/2)*8987);eq(D.check(s.b,'a'),false);eq(D.check(s.b,'b'),false);eq(D.moves(s).map(m=>m.map(x=>35-x).join(':')).sort(),D.moves(D.reflect(s)).map(m=>m.join(':')).sort());
for(let j=0;j<(Math.floor(i/2)%4)*2;j++){let ms=D.moves(s);if(D.status(s).over)break;let m=ms[Math.floor(r()*ms.length)];s=D.play(s,...m)}
let lev=i<40?'normal':'easy',start=s.ply;for(let t=0;t<220&&!D.status(s).over;t++){let o=B.choose(s,lev,{seed:31829+i*5723+t*173,ms:10000});assert.ok(o.move&&D.legal(s,o.move[0]).includes(o.move[1]));s=D.play(s,...o.move);stats.legal++}
let end=D.status(s),reason=end.over?end.reason:'cap';stats.terminal[reason]=(stats.terminal[reason]||0)+1;
if(!end.winner)stats.draw++;else if(end.winner===opener)stats.first++;else stats.second++;stats.totalPly+=s.ply;if(s.ply<12)stats.short++;
let ss=stats.policies[lev]||{first:0,second:0,draw:0};if(!end.winner)ss.draw++;else if(end.winner===opener)ss.first++;else ss.second++;stats.policies[lev]=ss;
}
stats.avg=+(stats.totalPly/80).toFixed(2);results.modes[rule]=stats;console.log(rule,JSON.stringify(stats));}
results.tests=tests;require('fs').writeFileSync('variant-results.json',JSON.stringify(results,null,2))
