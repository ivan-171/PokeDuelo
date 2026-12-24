const D=require('./engine.js');
const fs=require('fs');
const variants={
 classic:D.order,
 OR:['O',null,'P',null,'R',null],
 AS:[null,'A','P','S',null,null],
 OA:[null,'O','P','A',null,null],
 RS:[null,'R','P','S',null,null],
 CR:[null,'C','P','R',null,null],
 OAR:['O','R','P',null,'A',null],
 ORS:['O','R','P',null,null,'S'],
 ACS:[null,'C','P','A',null,'S'],
 OCS:['O',null,'P','C',null,'S'],
 RAS:[null,'R','P',null,'A','S']
};
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function start(turn,name){let s=D.initial(turn);s.b.fill(null);variants[name].forEach((t,x)=>{if(t){s.b[30+x]='a'+t;s.b[5-x]='b'+t}});s.reps={[D.key(s)]:1};return s}
const val={P:0,O:3.4,A:3.1,R:3.3,C:1.9,S:2.9};
function ev(b,me,policy){let score=0;for(let i=0;i<36;i++){const p=b[i];if(!p)continue;const s=D.side(p),t=D.type(p),[x,y]=D.xy(i),sign=s===me?1:-1;const advance=s==='a'?5-y:y;score+=sign*(t==='P'?(policy==='position'?0.55:1.0)*advance-0.18*Math.min(Math.abs(x-2),Math.abs(x-3)):val[t]+(policy==='position'?.25:.05)*(5-Math.abs(x-2.5)-Math.abs(y-2.5)));}return score}
function pick(s,ms,r,policy,opener){const canonical=ms.map(m=>opener==='a'?m:[35-m[0],35-m[1]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(m=>opener==='a'?m:[35-m[0],35-m[1]]);if(policy==='random')return canonical[Math.floor(r()*canonical.length)];let best=-Infinity,choice;for(let m of canonical){let n=D.play(s,...m,false),win=D.objectiveWinner(n),v;if(win){v=10000}else{let replies=D.moves(n);if(!replies.length){v=D.check(n.b,n.turn)?10000:0}else{v=ev(n.b,s.turn,policy);let danger=0;for(let q of replies){let cap=n.b[q[1]];if(cap)danger=Math.max(danger,val[D.type(cap)]);if(n.b[q[0]]===n.turn+'P'&&Math.floor(q[1]/6)===(n.turn==='a'?0:5)&&[2,3].includes(q[1]%6))danger=1000;}v-=danger*(policy==='position'?1.1:.8);}}v+=r()*(policy==='position'?.65:1);if(v>best){best=v;choice=m}}return choice}
const count=+process.argv[2]||100, offset=+process.argv[3]||0, pol=(process.argv[4]||'random,greedy').split(','), names=process.argv.slice(5);let results={};
for(let name of names.length?names:Object.keys(variants)){results[name]={};for(let policy of pol){let o={first:0,second:0,draw:0,short:0,cap:0,reasons:{},firstMoves:{},plies:[]};for(let i=0;i<count;i++){const seed=(738011+(Math.floor(i/2)+offset)*22743)>>>0,r=rng(seed),opener=i%2?'b':'a';let s=start(opener,name);for(let t=0;t<240&&!D.status(s).over;t++){let ms=D.moves(s),m=pick(s,ms,r,policy,opener);if(t===0){const k=D.type(s.b[m[0]])+'-'+(opener==='a'?m[1]:35-m[1]);o.firstMoves[k]=(o.firstMoves[k]||0)+1}s=D.play(s,...m,false)}let e=D.status(s),reason=e.over?e.reason:'cap';o.reasons[reason]=(o.reasons[reason]||0)+1;if(!e.over)o.cap++;if(!e.winner)o.draw++;else if(e.winner===opener)o.first++;else o.second++;o.plies.push(s.ply);if(s.ply<12)o.short++}o.plies.sort((a,b)=>a-b);o.median=(o.plies[(count-1)>>1]+o.plies[count>>1])/2;o.firstShare=o.first/(o.first+o.second);o.q1=o.plies[Math.floor(count*.25)];o.q3=o.plies[Math.floor(count*.75)];results[name][policy]=o;console.log(name,policy,JSON.stringify({...o,plies:undefined,firstMoves:Object.keys(o.firstMoves).length}));}fs.writeFileSync('results-'+offset+'.json',JSON.stringify(results,null,2))}
