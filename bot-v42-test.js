const assert=require('node:assert/strict'),D=require('./engine'),B=require('./bot'),R=require('./replay'),S=require('./backup'),F=require('./tactics-fixtures.json'),T=require('./rival');
const rows=[];
for(let rule of ['narrow','siege','shrines']){
 let s=D.initial('a',rule);
 for(let i=0;i<12&&!D.status(s).over;i++){if([0,5,10].includes(i)){let row={rule,ply:s.ply,levels:{}};for(let l of ['hard','expert','extreme']){let start=Date.now(),r=B.choose(s,l,{seed:170+i});assert(D.moves(s).some(m=>m[0]===r.move[0]&&m[1]===r.move[1]));row.levels[l]={depth:r.depth,nodes:r.nodes,ms:Date.now()-start,move:r.move,score:r.score}}rows.push(row)}let m=B.choose(s,'normal',{seed:190+i,ms:1500}).move;s=D.play(s,...m)}
}
assert(rows.some(r=>r.levels.expert.depth>r.levels.hard.depth));
assert(rows.some(r=>r.levels.extreme.depth>r.levels.expert.depth));
console.log(JSON.stringify(rows,null,2))
