const D=require('./engine.js'), B=require('./bot.js'), fs=require('fs');
let seed=7312701;const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
let found={mate:[],breakthrough:[],siege:[],shrines:[]}, seen=new Set(), roles={};
function candidates(s){return D.moves(s).map(m=>{let n=D.play(s,...m,false),st=D.status(n);if(st.over)return {m,win:st.winner===s.turn?st.reason:null};if(s.rules==='shrines'&&s.hold.a>=4&&D.shrineCount(n,'a')>0){let replies=D.moves(n);if(replies.length&&replies.every(q=>{let end=D.status(D.play(n,...q,false));return end.over&&end.winner==='a'&&end.reason==='shrines'}))return {m,win:'shrines',replies:replies.length}}return {m,win:null}})}
for(let g=0;g<3000;g++){
 let rule=['narrow','siege','shrines'][g%3],opener=g%2?'a':'b',s=D.initial(opener,rule),history=[];
 while(!D.status(s).over&&history.length<100){
  if(s.turn==='a'&&history.length>=4&&D.moves(s).length>=4){
   let wins=candidates(s).filter(q=>q.win);
   if(wins.length===1){let {m,win,replies}=wins[0], k=D.key(s), t=s.b[m[0]][1];
    if(found[win]?.length<3&&!seen.has(k)&&(!roles[win+'-'+t]||win==='breakthrough'||g>150)){found[win].push({id:win+'-'+(found[win].length+1),goal:win,opener,rule,history:history.slice(),solution:m,replies:replies||0});seen.add(k);roles[win+'-'+t]=1;console.log(win,found[win].length,'game',g,'ply',s.ply,t);}
   }
  }
  let ms=D.moves(s);let m=rng()<.37?ms[Math.floor(rng()*ms.length)]:B.choose(s,'easy',{seed:Math.floor(rng()*4294967296)}).move;
  if(!m)break;history.push(m);s=D.play(s,...m);
 }
 if(Object.values(found).every(x=>x.length===3))break;
}
let puzzles=Object.values(found).flat();fs.writeFileSync('training-data.json',JSON.stringify(puzzles,null,2)+'\n');console.log('total',puzzles.length);
