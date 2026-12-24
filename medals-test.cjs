const assert=require('node:assert/strict'),M=require('./medals.js'),P=require('./backup.js'),V1=require('./backup-v25.js'),{fixture}=require('./backup-test.js');
const zero=()=>{let q=fixture();q.botScores=Object.fromEntries(M.levels.map(l=>[l,{a:0,b:0}]));for(let r of ['siege','shrines'])q.variantScores[r].bot=Object.fromEntries(M.levels.map(l=>[l,{a:0,b:0}]));return q};
const scores=(q,r,l)=>r==='narrow'?q.botScores[l]:q.variantScores[r].bot[l];let n=0;
if(require.main===module){
function test(fn){fn();n++}
test(()=>{let c=M.collection(zero());assert.equal(c.total,0);assert.equal(c.next.id,'narrow-easy');assert.equal(c.entries.length,9)});
for(let r of M.modes)for(let l of M.levels){
let q=zero(),a=structuredClone(q);scores(a,r,l).a=1;let ctx={rule:r,level:l,mode:'bot',cup:null,winner:'a'};
test(()=>{assert.equal(M.collection(a).total,1);assert.equal(M.newlyEarned(q,a,ctx).id,r+'-'+l)});
test(()=>assert.equal(M.newlyEarned(q,a,{...ctx,cup:{}}),null));
test(()=>assert.equal(M.newlyEarned(q,a,{...ctx,mode:'local'}),null));
test(()=>assert.equal(M.newlyEarned(q,a,{...ctx,winner:'b'}),null));
test(()=>assert.equal(M.newlyEarned(q,a,{...ctx,winner:null}),null));
test(()=>{let b=structuredClone(a);scores(b,r,l).a=2;assert.equal(M.newlyEarned(a,b,ctx),null);assert.equal(M.collection(b).total,1)});
test(()=>{let b=structuredClone(q);scores(b,r,l).b=5;assert.equal(M.collection(b).total,0);assert.equal(M.collection(b).entries.find(e=>e.id===r+'-'+l).losses,5)});
test(()=>{let b=P.decode(P.encode(a)).data;assert.deepEqual(M.collection(b),M.collection(a));let c=P.decode(V1.encode(a)).data;assert.deepEqual(M.collection(c),M.collection(a))});
}
test(()=>{let q=zero();for(let r of M.modes)for(let l of M.levels)scores(q,r,l).a=1000000000;let c=M.collection(q);assert(c.complete);assert.equal(c.total,9);assert.equal(c.next,null)});
test(()=>{let q=zero(),a=structuredClone(q);a.botScores.hard.a=1;assert.equal(M.newlyEarned(q,a,{rule:'wide',level:'hard',mode:'bot',winner:'a'}).id,'narrow-hard')});
test(()=>{let q=zero();q.scores.a=999;q.variantScores.siege.local.a=999;assert.equal(M.collection(q).total,0)});
test(()=>{let q=zero();q.botScores.easy.a=-1;q.botScores.normal.a=Infinity;q.botScores.hard.a='2';assert.equal(M.collection(q).total,0)});
test(()=>assert.equal(M.collection(fixture()).total,9));
console.log(JSON.stringify({tests:n,allNineCombinations:true,legacyAndCurrentCopies:true},null,2));
}
module.exports={zero};
