const assert=require('node:assert/strict'), D=require('./engine.js');
const {initial,reflect,moves,legal,targets,play,status,check,key}=D;
let assertions=0; const ok=(x,msg)=>{assert.ok(x,msg);assertions++};const eq=(a,b,msg)=>{assert.deepEqual(a,b,msg);assertions++};
function fixture(p,turn='a'){let b=Array(36).fill(null);for(let [i,t] of p)b[i]=t;return {b,turn,quiet:0,ply:0,reps:{},last:null}}
const rot=ms=>ms.map(([a,b])=>[35-a,35-b].join(':')).sort();
let s=initial();eq(s.b.filter(Boolean).length,12);eq(moves(s).length,17);ok(!status(s).over);
eq(rot(moves(s)),moves(reflect(s)).map(m=>m.join(':')).sort(),'symmetry');
let f=fixture([[35,'aP'],[0,'bP'],[14,'aO'],[15,'aC'],[8,'bS']]);
ok(targets(f.b,14).includes(8));ok(!targets(f.b,14).includes(2));ok(!targets(f.b,14).includes(16));
f=fixture([[35,'aP'],[0,'bP'],[14,'aR'],[15,'aC'],[8,'bS']]);ok(targets(f.b,14).includes(22));ok(!targets(f.b,14).includes(15));
f=fixture([[35,'aP'],[0,'bP'],[14,'aS'],[21,'aC'],[28,'bO']]);ok(targets(f.b,14).includes(28));ok(!targets(f.b,14).includes(21));
f=fixture([[32,'aP'],[0,'bP'],[26,'aC'],[20,'bO']]);ok(!legal(f,26).includes(25));ok(!check(f.b,'a'));ok(!play(f,0,1));
f=fixture([[1,'aP'],[30,'bP']],'b');eq(status(f).reason,'breakthrough');
f=initial();f.quiet=40;eq(status(f).reason,'quiet');f.quiet=0;f.reps[key(f)]=3;eq(status(f).reason,'repetition');
f=fixture([[0,'bP'],[14,'aP'],[13,'aC'],[2,'aO']], 'b');ok(status(f).over);eq(status(f).reason,'mate');
let seed=17;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const values={P:100,O:3.4,A:3.1,R:3.3,C:1.9,S:2.9};function evalBoard(s,side){let v=0;for(let i=0;i<36;i++){let p=s.b[i];if(!p)continue;let sign=p[0]===side?1:-1;let [x,y]=D.xy(i);v+=sign*(values[p[1]]+(p[1]==='P'?0.45*(p[0]==='a'?5-y:y):0.03*(5-Math.abs(x-2.5)-Math.abs(y-2.5))));}return v;}
function pick(s,mode){let ms=moves(s);if(mode===0)return ms[Math.floor(rnd()*ms.length)];let best=-1e9, m=ms[0];for(let q of ms){let t=play(s,...q,false),score=evalBoard(t,s.turn)+0.05*rnd();if(Math.floor(t.b.indexOf(s.turn+'P')/6)===(s.turn==='a'?0:5)&&[2,3].includes(t.b.indexOf(s.turn+'P')%6))score+=1000;if(mode>=2){let replies=moves(t);if(status(t).over){score=status(t).winner===s.turn?1000:0;}else if(!replies.length){if(check(t.b,t.turn))score+=1000;else score=0;}else score=Math.min(...replies.map(x=>(function(z){return Math.floor(z.b.indexOf(t.turn+'P')/6)===(t.turn==='a'?0:5)&&[2,3].includes(z.b.indexOf(t.turn+'P')%6)?-1000:evalBoard(z,s.turn)})(play(t,...x,false))))+0.08*rnd();}if(score>best){best=score;m=q}}return m}
let summary={};for(let mode of [0,1,2]){let stats={first:0,second:0,draw:0,totalPly:0,max:0,end:{},movesBy:{}};let count=mode===2?60:180;for(let g=0;g<count;g++){let opener=g%2?'b':'a',s=initial(opener);let end;for(let t=0;t<400;t++){end=status(s);if(end.over)break;let q=pick(s,mode);let next=play(s,...q,false);ok(!check(next.b,s.turn),'no self-check');if(mode===0&&t<12)eq(rot(moves(s)),moves(reflect(s)).map(m=>m.join(':')).sort(),'reachable symmetry');let k=s.b[q[0]][1];stats.movesBy[k]=(stats.movesBy[k]||0)+1;s=next}
if(!end.over){stats.end.cap=(stats.end.cap||0)+1;stats.draw++}else{stats.end[end.reason]=(stats.end[end.reason]||0)+1;if(end.winner===opener)stats.first++;else if(end.winner)stats.second++;else stats.draw++;}
stats.totalPly+=s.ply;stats.max=Math.max(stats.max,s.ply)}
stats.avgPly=+(stats.totalPly/count).toFixed(1);summary[mode]=stats}
console.log(JSON.stringify({assertions,summary},null,2))
