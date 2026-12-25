/* Offline nine-round league. Elo is an internal game rating, not a calibrated human chess rating. */
(function(root){
'use strict';
const D=typeof module!=='undefined'?require('./engine'):root.Duel;
const names=['Tú','Nerea','Bruno','Iris','Dante','Mara','Leo','Vera','Áxel','Gael'];
const portraits=['P','O','A','R','C','S','O','A','R','S'];
const levels=['easy','normal','hard','expert','extreme'],centres=[750,1050,1350,1650,1950],offsets=[-350,-245,-160,-75,0,85,170,250,350];
const rules=['narrow','siege','shrines'],arenas=['mixed',...rules];
const arenaNames={mixed:'Mixta',narrow:'Conquista',siege:'Asedio',shrines:'Santuarios'};
const exact=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
const rng=(seed,n)=>{let x=(seed^Math.imul(n+1,0x9e3779b9))>>>0;x=Math.imul(x^(x>>>16),0x21f0aaad);x=Math.imul(x^(x>>>15),0x735a2d97);return ((x^(x>>>15))>>>0)/4294967296};
function calendar(){let a=Array.from({length:10},(_,i)=>i),out=[];for(let r=0;r<9;r++){out.push(Array.from({length:5},(_,i)=>[a[i],a[9-i]]));a=[a[0],a[9],...a.slice(1,9)]}return out}
const fixtures=calendar();
function level(elo){return levels[elo<900?0:elo<1200?1:elo<1500?2:elo<1800?3:4]}
function expected(a,b){return 1/(1+10**((b-a)/400))}
function delta(a,b,score){return Math.round(32*(score-expected(a,b)))}
function initial(tier,seed){let base=centres[levels.indexOf(tier)],order=offsets.map((o,i)=>({o,key:rng(seed,i)})).sort((a,b)=>a.key-b.key);return names.map((name,id)=>({id,name,elo:id?base+order[id-1].o:base,pts:0,w:0,d:0,l:0}))}
function apply(rows,a,b,score){let x=rows[a],y=rows[b],change=delta(x.elo,y.elo,score);x.elo+=change;y.elo-=change;if(score===.5){x.d++;y.d++;x.pts++;y.pts++}else{let win=score===1?x:y,lose=score===1?y:x;win.w++;lose.l++;win.pts+=3}return change}
function choose(rows,used,seed){return fixtures.map((pairs,id)=>({id,rival:pairs[0][1]})).filter(r=>!used.includes(r.id)).sort((a,b)=>Math.abs(rows[a.rival].elo-rows[0].elo)-Math.abs(rows[b.rival].elo-rows[0].elo)||rng(seed,a.id)-rng(seed,b.id))[0]}
function arenaSchedule(arena,seed){
 if(arena===undefined)return Array.from({length:9},(_,i)=>rules[i%3]); // V4.3 saves keep exact old rotation
 if(arena!=='mixed')return Array(9).fill(arena);
 return rules.flatMap(r=>[r,r,r]).map((r,i)=>({r,key:rng(seed,i+200)})).sort((a,b)=>a.key-b.key).map(x=>x.r);
}
function infoFor(tier,seed,rows,used,arena){let c=choose(rows,used,seed);if(!c)return null;let number=used.length+1;return {round:c.id,rival:c.rival,number,opener:number%2?'a':'b',variant:arenaSchedule(arena,seed)[number-1],difficulty:level(rows[c.rival].elo),elo:rows[0].elo,rivalElo:rows[c.rival].elo,matchId:'g-l-'+seed.toString(36)+'-'+number+'-'+c.rival}}
function terminal(i,history){if(!Array.isArray(history)||history.length>500||!history.length)return null;let s=D.initial(i.opener,i.variant);for(let m of history){if(!Array.isArray(m)||m.length!==2||!m.every(n=>Number.isInteger(n)&&n>=0&&n<36))return null;s=D.play(s,...m);if(!s)return null}let st=D.status(s);return st.over?{winner:st.winner||null,reason:st.reason,ply:s.ply}:null}
function compute(l,verify=false){let rows=initial(l.tier,l.seed),used=[],events=[];for(let r of l.results){let i=infoFor(l.tier,l.seed,rows,used,l.arena);if(!i)return null;
 if(verify){if(!exact(r,['history','winner','reason','ply'])||!['a','b',null].includes(r.winner))return null;let t=terminal(i,r.history);if(!t||t.winner!==r.winner||t.reason!==r.reason||t.ply!==r.ply)return null}
 let change=apply(rows,0,i.rival,r.winner==='a'?1:r.winner==='b'?0:.5),others=[];
 for(let [a,b] of fixtures[i.round].slice(1)){let p=expected(rows[a].elo,rows[b].elo),draw=.24*(1-Math.abs(p-.5)),v=rng(l.seed,i.round*10+a),score=v<draw?.5:v<draw+(1-draw)*p?1:0;apply(rows,a,b,score);others.push({a,b,score})}
 events.push({...i,winner:r.winner,reason:r.reason,ply:r.ply,change,after:rows[0].elo,others});used.push(i.round)}
 return {rows,events,next:infoFor(l.tier,l.seed,rows,used,l.arena),standings:[...rows].sort((a,b)=>b.pts-a.pts||b.w-a.w||b.elo-a.elo||a.id-b.id)}
}
function create(tier='normal',seed=(Math.random()*4294967296)>>>0,arena='mixed'){if(!arenas.includes(arena)||!levels.includes(tier)||!Number.isInteger(seed)||seed<0||seed>4294967295)throw Error('Liga inválida');return {tier,seed,arena,round:0,results:[]}}
const complete=l=>l.results.length===9,ready=l=>l.results.length===l.round+1;
function info(l){let x=compute(l);return ready(l)?x.events[l.round]:x.next}
function record(l,st,history){if(ready(l)||complete(l)||!st?.over)return l;let t=terminal(info(l),history);if(!t||t.winner!==(st.winner||null)||t.reason!==st.reason)return l;return {...l,results:[...l.results,{...t,history:history.map(m=>m.slice())}]}}
function advance(l){return ready(l)&&!complete(l)?{...l,round:l.round+1}:l}
function validate(l){if(!exact(l,['tier','seed','round','results',...(l&&Object.hasOwn(l,'arena')?['arena']:[])])||l&&Object.hasOwn(l,'arena')&&!arenas.includes(l.arena)||!levels.includes(l.tier)||!Number.isInteger(l.seed)||l.seed<0||l.seed>4294967295||!Number.isInteger(l.round)||l.round<0||l.round>8||!Array.isArray(l.results)||![l.round,l.round+1].includes(l.results.length))return null;let c=compute(l,true);return c?{tier:l.tier,seed:l.seed,...(l.arena!==undefined?{arena:l.arena}:{}),round:l.round,results:l.results.map(r=>({...r,history:r.history.map(m=>m.slice())}))}:null}
function match(l){let i=info(l);return {opener:i.opener,rules:i.variant,history:[],mode:'bot',difficulty:i.difficulty,matchId:i.matchId,cup:null,league:l}}
function archiveInfo(id){let m=/^g-l-[a-z0-9]+-([1-9])-([1-9])$/.exec(id||'');return m?{number:+m[1],rival:+m[2]}:null}
const api={names,portraits,levels,arenas,arenaNames,arenaSchedule,fixtures,level,expected,delta,create,compute,info,record,advance,validate,match,complete,ready,archiveInfo};
if(typeof module!=='undefined')module.exports=api;else root.PokeLeague=api;
})(typeof globalThis!=='undefined'?globalThis:this);
