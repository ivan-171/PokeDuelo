const D=require('./engine.js'),Old=require('./engine-1.0.js'),assert=require('node:assert/strict');
function fixture(p,turn='a',rules='narrow'){let b=Array(36).fill(null);for(let [i,t] of p)b[i]=t;return{b,turn,rules,quiet:0,ply:0,reps:{},last:null}}
const play=(s,i,j)=>{let n=D.play(s,i,j);assert.ok(n);return n};
let s=fixture([[6,'aP'],[28,'bP']]);assert.equal(D.status(play(s,6,0)).over,false);
s=fixture([[8,'aP'],[28,'bP']]);assert.equal(D.status(play(s,8,2)).winner,'a');
s=fixture([[8,'aP'],[28,'bP'],[4,'bO']]);assert.ok(!D.legal(s,8).includes(2));
s=fixture([[6,'aP'],[28,'bP']],'a','wide');assert.equal(D.status(play(s,6,0)).winner,'a');
s=D.reflect(fixture([[8,'aP'],[28,'bP']]));assert.equal(D.status(play(s,27,33)).winner,'b');
let a=Old.initial(),b=D.initial('a','wide'),count=0;
for(let g=0;g<100;g++){a=Old.initial(g%2?'a':'b');b=D.initial(a.turn,'wide');for(let t=0;t<200;t++){assert.deepEqual(D.moves(b),Old.moves(a));assert.deepEqual(D.status(b),Old.status(a));if(D.status(b).over)break;let m=Old.moves(a)[(t*383+g*43)%Old.moves(a).length];a=Old.play(a,...m);b=D.play(b,...m);assert.equal(D.key(b),Old.key(a));count++}}
console.log(JSON.stringify({gateAssertions:5,legacyPlies:count,legacyGames:100}))
