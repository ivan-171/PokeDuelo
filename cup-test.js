const C=require('./cup.js'),D=require('./engine.js'),assert=require('node:assert/strict');
let count=0;const eq=(a,b)=>{assert.deepEqual(a,b);count++};
for(let first of ['a','b']){let c=C.create(first),openers={};const wins=['a','b',null,'a','b',null];
for(let r=0;r<6;r++){let i=C.info(c);eq(i.number,r+1);eq(i.opener,r%2?D.other(first):first);let k=i.variant+':'+i.opener;openers[k]=(openers[k]||0)+1;eq(C.advance(c),c);let prev=c;c=C.record(c,{over:true,winner:wins[r],reason:wins[r]?'mate':'stalemate'},r+1);eq(C.ready(c),true);eq(C.record(c,{over:true,winner:'a',reason:'mate'},9),c);eq(C.validate(JSON.parse(JSON.stringify(c))),c);eq(C.score(c).a+C.score(c).b,2*(r+1));if(r<5){eq(C.complete(c),false);c=C.advance(c);eq(c.round,r+1)}}
eq(Object.values(openers),Array(6).fill(1));eq(C.complete(c),true);eq(C.winner(c),'draw');eq(C.score(c),{a:6,b:6});eq(C.advance(c),c)}
let c=C.create();eq(C.validate({...c,round:4}),null);eq(C.record(c,{over:false},1),c);let all=C.create();for(let i=0;i<6;i++){all=C.record(all,{over:true,winner:'b',reason:'mate'},5);all=C.advance(all)}eq(C.winner(all),'b');eq(C.score(all),{a:0,b:12});
console.log(JSON.stringify({assertions:count,mirroredPairs:6,scoreTotalAtEnd:12}));
