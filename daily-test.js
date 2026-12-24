const D=require('./engine.js'),T=require('./training.js'),assert=require('node:assert/strict');
let seen=new Set(T.puzzles.map(p=>T.position(p).b.join('|'))),moves=0,replies=0,results=[];
assert.equal(T.dailyPuzzles.length,28);assert.equal(new Set(T.dailyPuzzles.map(p=>p.id)).size,28);
for(let p of T.dailyPuzzles){let s=T.position(p);assert.ok(s);assert.equal(s.turn,'a');let board=s.b.join('|');assert.ok(!seen.has(board));seen.add(board);let winners=[],before=JSON.stringify(s);
for(let m of D.moves(s)){let n=D.play(s,...m),st=D.status(n),win=st.over&&st.winner==='a'?st.reason:null;moves++;
if(!st.over&&s.rules==='shrines'){let all=D.moves(n),evaluated=all.map(q=>D.status(D.play(n,...q)));replies+=evaluated.length;if(all.length&&evaluated.every(o=>o.over&&o.winner==='a'&&o.reason==='shrines'))win='shrines'}
let r=T.analyze(s,m);assert.equal(r.win,win);if(win)winners.push({m,win})}
assert.deepEqual(winners,[{m:p.solution,win:p.goal}]);assert.equal(JSON.stringify(s),before);assert.equal(T.analyze(s,p.solution).replies||0,p.replies);results.push({id:p.id,sourcePlies:p.history.length,moves:D.moves(s).length,goal:p.goal,solution:p.solution,replies:p.replies})}
let map={},ids=[];for(let i=0;i<365;i++){let d=new Date(2026,11,24+i,12),k=T.dateKey(d),p=T.daily(k);assert.ok(p);ids.push(p.id);map[k]=p.id;assert.equal(T.recent(k)[0].key,k)}
for(let i=0;i<ids.length-27;i++)assert.equal(new Set(ids.slice(i,i+28)).size,28);
assert.equal(Object.keys(T.normalizeDaily(map)).length,60);assert.equal(T.normalizeDaily(map)['2026-12-24'],undefined);assert.equal(T.daily('2027-02-29'),null);assert.equal(T.daily('2028-02-29')?.id!==undefined,true);assert.equal(T.daily('2026-13-01'),null);
assert.deepEqual(T.normalizeDaily({'bad':undefined,'2027-01-01':'fake'}),{});assert.deepEqual(T.normalizeDaily([]),{});
assert.equal(T.dayNumber('2027-03-29')-T.dayNumber('2027-03-28'),1);assert.equal(T.dayNumber('2027-11-01')-T.dayNumber('2027-10-31'),1);assert.deepEqual(T.recent('2027-01-01').map(d=>d.key),['2027-01-01','2026-12-31','2026-12-30']);
console.log(JSON.stringify({retos:28,moves,replies,dates:365,cycle:28,historyCap:60,results},null,2));
