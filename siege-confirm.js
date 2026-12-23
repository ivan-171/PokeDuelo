const D=require('./audit-engine-v13.js'),B=require('./audit-bot-v13.js'),assert=require('node:assert/strict');let stats={first:0,second:0,draw:0,totalPly:0,short:0,terminal:{},legal:0,policies:{}};
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
for(let i=0;i<160;i++){let opener=i%2?'b':'a',s=D.initial(opener,'siege'),r=rng(911979+Math.floor(i/2)*92743);for(let j=0;j<(Math.floor(i/2)%4)*2;j++){let ms=D.moves(s);if(D.status(s).over)break;s=D.play(s,...ms[Math.floor(r()*ms.length)])}
let lev=i<80?'normal':'easy';for(let t=0;t<220&&!D.status(s).over;t++){let o=B.choose(s,lev,{seed:9129+i*7967+t*173,ms:10000});assert.ok(o.move&&D.legal(s,o.move[0]).includes(o.move[1]));s=D.play(s,...o.move);stats.legal++}
let end=D.status(s),reason=end.over?end.reason:'cap';stats.terminal[reason]=(stats.terminal[reason]||0)+1;
if(!end.winner)stats.draw++;else if(end.winner===opener)stats.first++;else stats.second++;stats.totalPly+=s.ply;if(s.ply<12)stats.short++;
let ss=stats.policies[lev]||{first:0,second:0,draw:0};if(!end.winner)ss.draw++;else if(end.winner===opener)ss.first++;else ss.second++;stats.policies[lev]=ss;}
stats.avg=+(stats.totalPly/160).toFixed(2);console.log(JSON.stringify(stats));require('fs').writeFileSync('siege-confirm.json',JSON.stringify(stats,null,2))
