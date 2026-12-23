const D=require('./engine.js'),B=require('./bot.js'),assert=require('node:assert/strict');
const defs={line:[],shieldC:[[33,26]],shieldCO:[[33,26],[30,27]],shieldCS:[[33,26],[35,27]],shieldCR:[[33,26],[31,25]]};
function start(opener,v){let s=D.initial(opener,'narrow');for(let [f,t] of defs[v]){s.b[t]=s.b[f];s.b[f]=null;s.b[35-t]=s.b[35-f];s.b[35-f]=null}s.reps={[D.key(s)]:1};return s}
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
let count=Number(process.argv[2]||24),offset=Number(process.argv[3]||0),selected=process.argv.slice(4),out={};
for(let v of selected.length?selected:Object.keys(defs)){let stats={first:0,second:0,draw:0,totalPly:0,short:0,terminal:{},legal:0,firstMoves:{},policies:{}};
for(let i=0;i<count;i++){let opener=i%2?'b':'a',s=start(opener,v),r=rng(731919+(Math.floor(i/2)+offset)*22743);let prep=i<4?0:(Math.floor(i/2)%4)*2;
for(let j=0;j<prep&&!D.status(s).over;j++){let ms=D.moves(s);s=D.play(s,...ms[Math.floor(r()*ms.length)])}
let levels=i<count/2?['normal','normal']:['easy','normal'],by={a:levels[Math.floor(i/2)%2],b:levels[1-Math.floor(i/2)%2]},pattern=levels.join('-');
for(let t=0;t<220&&!D.status(s).over;t++){let o=B.choose(s,by[s.turn],{seed:19129+(i+offset*11)*5711+t*173,ms:10000});assert.ok(o.move&&D.legal(s,o.move[0]).includes(o.move[1]));if(s.ply===0){let a=s.b[o.move[0]][1]+':'+o.move[1];stats.firstMoves[a]=(stats.firstMoves[a]||0)+1}s=D.play(s,...o.move);stats.legal++}
let end=D.status(s),reason=end.over?end.reason:'cap';stats.terminal[reason]=(stats.terminal[reason]||0)+1;
if(!end.winner)stats.draw++;else if(end.winner===opener)stats.first++;else stats.second++;stats.totalPly+=s.ply;if(s.ply<12)stats.short++;
let ps=stats.policies[pattern]||{first:0,second:0,draw:0};if(!end.winner)ps.draw++;else if(end.winner===opener)ps.first++;else ps.second++;stats.policies[pattern]=ps;}
stats.avg=+(stats.totalPly/count).toFixed(2);out[v]=stats;console.log(v,JSON.stringify(stats))}
require('fs').writeFileSync('formation-bot-'+offset+'.json',JSON.stringify(out,null,2))
