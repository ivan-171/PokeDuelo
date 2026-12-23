const D=require('./engine.js'),B=require('./bot.js'),assert=require('node:assert/strict');
let rng=123;const rand=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296);
function position(p,turn='a',rules='narrow'){let b=Array(36).fill(null);for(let [i,t] of p)b[i]=t;return{b,turn,rules,quiet:0,ply:0,reps:{},last:null}}
const result={matches:{},fixtures:0,search:{},legal:0};
for(let lev of Object.keys(B.levels)){let s=position([[8,'aP'],[28,'bP']]);let m=B.choose(s,lev,{seed:7,ms:10000}).move;assert.deepEqual(m,[8,2],lev+' takes immediate central goal');result.fixtures++;
s=position([[8,'aP'],[28,'bP'],[4,'bO']]);let q=B.choose(s,lev,{seed:7,ms:10000}).move;assert.ok(D.legal(s,q[0]).includes(q[1]));assert.ok(!D.check(D.play(s,...q).b,'a'));result.fixtures++;
let t=position([[2,'aP'],[28,'bP']],'b');assert.equal(B.choose(t,lev).move,null);result.fixtures++;
let stats=[];for(let i=0;i<8;i++){let p=D.initial(i%2?'a':'b');for(let j=0;j<i*2;j++){let ms=D.moves(p);if(D.status(p).over)break;p=D.play(p,...ms[Math.floor(rand()*ms.length)])}
let begin=Date.now(),out=B.choose(p,lev,{seed:991+i,ms:10000});stats.push({ms:Date.now()-begin,depth:out.depth,nodes:out.nodes});if(out.move){assert.ok(D.legal(p,out.move[0]).includes(out.move[1]));result.legal++;}}
result.search[lev]=stats;}
for(let pair of [['easy','normal'],['normal','hard'],['easy','hard']]){
let count=Number(process.argv[2]||8),stat={wins:{[pair[0]]:0,[pair[1]]:0},draws:0,ply:0,depths:{},maxMs:0};
for(let i=0;i<count;i++){let s=D.initial(i%2===0?'a':'b'),swap=Math.floor(i/2)%2,by={a:pair[swap],b:pair[1-swap]};for(let t=0;t<220;t++){if(D.status(s).over)break;let l=by[s.turn],start=Date.now();let out=B.choose(s,l,{seed:1723+i*69+t*117,ms:10000});stat.maxMs=Math.max(stat.maxMs,Date.now()-start);assert.ok(out.move&&D.legal(s,out.move[0]).includes(out.move[1]));stat.depths[l+':'+out.depth]=(stat.depths[l+':'+out.depth]||0)+1;s=D.play(s,...out.move);result.legal++}
let end=D.status(s);if(end.winner)stat.wins[by[end.winner]]++;else stat.draws++;stat.ply+=s.ply;}
result.matches[pair.join(' vs ')]=stat;console.log(pair.join(' vs '),JSON.stringify(stat));}
require('fs').writeFileSync('bot-results.json',JSON.stringify(result,null,2))
