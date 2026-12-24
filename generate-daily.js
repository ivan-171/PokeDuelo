const D=require('./engine.js'),B=require('./bot.js'),T=require('./training.js'),fs=require('fs');
let seed=4299717;const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const kinds=['mate','breakthrough','siege','shrines'],found=Object.fromEntries(kinds.map(k=>[k,[]])),seen=new Set(T.puzzles.map(p=>D.key(T.position(p)))),seenBoards=new Set(T.puzzles.map(p=>T.position(p).b.join('|')));
for(let g=0;g<3000;g++){
 let rule=['narrow','siege','shrines'][g%3],opener=g%2?'a':'b',s=D.initial(opener,rule),history=[];
 while(!D.status(s).over&&history.length<100){
  if(s.turn==='a'&&history.length>=4&&D.moves(s).length>=4&&D.moves(s).length<=30){
   let wins=D.moves(s).map(m=>{let n=D.play(s,...m,false),st=D.status(n);if(st.over)return {m,win:st.winner==='a'?st.reason:null};if(s.rules==='shrines'&&s.hold.a>=4&&D.shrineCount(n,'a')>0){let replies=D.moves(n);if(replies.length&&replies.every(q=>{let end=D.status(D.play(n,...q,false));return end.over&&end.winner==='a'&&end.reason==='shrines'}))return {m,win:'shrines',replies:replies.length}}return {m,win:null}}).filter(q=>q.win);
   if(wins.length===1){let {m,win,replies}=wins[0], k=D.key(s),board=s.b.join('|');
    if(found[win]?.length<7&&!seen.has(k)&&!seenBoards.has(board)&&s.b.filter(Boolean).length>=4){found[win].push({id:'daily-'+win+'-'+(found[win].length+1),goal:win,opener,rule,history:history.slice(),solution:m,replies:replies||0});seen.add(k);seenBoards.add(board);console.log(win,found[win].length,g,s.ply);}
   }
  }
  let ms=D.moves(s);let m=rng()<.41?ms[Math.floor(rng()*ms.length)]:B.choose(s,'easy',{seed:Math.floor(rng()*4294967296)}).move;
  if(!m)break;history.push(m);s=D.play(s,...m);
 }
 if(Object.values(found).every(x=>x.length===7))break;
}
let puzzles=Array.from({length:7},(_,i)=>kinds.map(k=>found[k][i])).flat();if(puzzles.some(x=>!x))throw Error('Missing challenges');fs.writeFileSync('daily-data.json',JSON.stringify(puzzles,null,2)+'\n');console.log('total',puzzles.length);
