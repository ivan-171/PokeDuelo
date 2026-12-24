const assert=require('node:assert/strict'),D=require('./engine.js'),I=require('./initiation.js');
let result=[];
for(let i=0;i<4;i++){let p=I.position(i),original=JSON.stringify(p),moves=D.moves(p),correct=0,invalid=0;
assert.equal(p.turn,'a');assert(!D.status(p).over);
for(let m of moves){let r=I.attempt(i,p,...m);assert.deepEqual(r.post,D.play(p,...m));let desired=i===0?p.b[m[0]]==='aO':i===1?r.post.last.capture==='bA'&&p.b[m[0]]==='aO':i===2?!D.check(r.post.b,'a'):D.status(r.post).reason==='breakthrough';assert.equal(r.ok,desired);if(r.ok)correct++}
for(let a=0;a<36;a++)for(let b=0;b<36;b++)if(!D.legal(p,a).includes(b)){assert.equal(I.attempt(i,p,a,b),null);invalid++}
assert(correct>0);assert.equal(correct,I.solutions(i).length);assert.equal(JSON.stringify(p),original);result.push({lesson:I.lessons[i].id,plies:p.ply,legal:moves.length,correct,invalid})}
assert.equal(I.position(4),null);assert.equal(I.attempt(4,I.position(0),30,18),null);assert(D.status(I.position(2)).check);assert.equal(I.solutions(3).length,2);
console.log(JSON.stringify(result,null,2))
