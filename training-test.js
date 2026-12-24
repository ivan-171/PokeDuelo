const D=require('./engine.js'),T=require('./training.js'),assert=require('node:assert/strict');
let out=[],count=0;
assert.equal(T.puzzles.length,12);assert.equal(new Set(T.puzzles.map(p=>p.id)).size,12);
for(let p of T.puzzles){let s=T.position(p);assert.ok(s);assert.equal(s.turn,'a');let before=JSON.stringify(s),wins=[],replies=0;
for(let m of D.moves(s)){let n=D.play(s,...m),st=D.status(n),win=st.over&&st.winner==='a'?st.reason:null;
if(!st.over&&s.rules==='shrines'){let all=D.moves(n),evaluated=all.map(q=>D.status(D.play(n,...q)));replies+=evaluated.length;if(all.length&&evaluated.every(o=>o.over&&o.winner==='a'&&o.reason==='shrines'))win='shrines'}
let r=T.analyze(s,m);assert.equal(r.win,win);if(win)wins.push({m,win});count++}
assert.deepEqual(wins,[{m:p.solution,win:p.goal}]);assert.equal(JSON.stringify(s),before);
let a=T.analyze(s,p.solution);assert.equal(a.replies||0,p.replies);assert.equal(T.analyze(s,[-1,-1]),null);out.push({id:p.id,rule:p.rule,sourcePlies:p.history.length,pieces:s.b.filter(Boolean).length,legal:D.moves(s).length,repliesExamined:replies,solution:p.solution,guaranteedReplies:p.replies});}
assert.deepEqual(T.normalize(['garbage','mate-1','mate-1']),['mate-1']);assert.deepEqual(T.normalize(null),[]);
console.log(JSON.stringify({puzzles:out,legalMoves:count,replies:out.reduce((s,p)=>s+p.repliesExamined,0)},null,2))
