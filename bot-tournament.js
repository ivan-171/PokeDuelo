const D=require('./engine.js'),B=require('./bot.js'),assert=require('node:assert/strict');
const rand=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
let out={};for(let pair of [['easy','normal'],['normal','hard'],['easy','hard']]){
let stats={wins:{[pair[0]]:0,[pair[1]]:0},draws:0,depths:{},maxMs:0,totalPly:0,legal:0,starts:[]};
for(let i=0;i<12;i++){
let r=rand(48203+i*49187),start=D.initial(i%2?'a':'b');
for(let j=0;j<(i%4)*2+2;j++){let ms=D.moves(start);if(D.status(start).over)break;start=D.play(start,...ms[Math.floor(r()*ms.length)])}
assert.ok(!D.status(start).over);stats.starts.push(D.key(start));
for(let swap=0;swap<2;swap++){let s=start,by={a:pair[swap],b:pair[1-swap]};for(let t=0;t<220&&!D.status(s).over;t++){let l=by[s.turn],begin=Date.now(),a=B.choose(s,l,{seed:239845+i*5917+t*991,ms:10000});stats.maxMs=Math.max(stats.maxMs,Date.now()-begin);stats.depths[l+':'+a.depth]=(stats.depths[l+':'+a.depth]||0)+1;assert.ok(a.move&&D.legal(s,a.move[0]).includes(a.move[1]));s=D.play(s,...a.move);stats.legal++}
let end=D.status(s);if(end.winner)stats.wins[by[end.winner]]++;else stats.draws++;stats.totalPly+=s.ply-start.ply;}
}
out[pair.join(' vs ')]=stats;console.log(pair.join(' vs '),JSON.stringify({...stats,starts:stats.starts.length}));}
require('fs').writeFileSync('bot-tournament-results.json',JSON.stringify(out,null,2))
