/* PokéDuelo – motor independiente de interfaz. */
(function(root){
'use strict';
const N=6, types=['P','O','A','R','C','S'], order=['O','R','P','C','A','S'];
const names={P:'Pikachu',O:'Onix',A:'Alakazam',R:'Rapidash',C:'Scyther',S:'Gengar'};
const ids={P:25,O:95,A:65,R:78,C:123,S:94};
const info={P:'Líder · una casilla en cualquier dirección.',O:'Terremoto · hasta 2 casillas en línea recta, sin saltar.',A:'Psíquico · hasta 3 casillas en diagonal, sin saltar.',R:'Galope · salta 2 casillas y 1 perpendicular (en L).',C:'Cuchillada · una casilla en diagonal o vertical.',S:'Sombra · una casilla recta o atraviesa 2 en diagonal.'};
const orth=[[1,0],[-1,0],[0,1],[0,-1]],diag=[[1,1],[-1,1],[1,-1],[-1,-1]],all=orth.concat(diag),knight=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
const side=p=>p&&p[0], type=p=>p&&p[1], other=s=>s==='a'?'b':'a', xy=i=>[i%N,Math.floor(i/N)], pos=(x,y)=>y*N+x, inside=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
function initial(turn='a',rules='narrow'){let b=Array(36).fill(null);order.forEach((t,x)=>{b[pos(x,5)]='a'+t;b[pos(5-x,0)]='b'+t});let s={b,turn,rules,...(rules==='shrines'||rules==='shrines6'?{hold:{a:0,b:0}}:{}),quiet:0,ply:0,reps:{},last:null};s.reps[key(s)]=1;return s}
function key(s){return s.turn+'|'+s.b.map(p=>p||'--').join('')+((s.rules==='shrines'||s.rules==='shrines6')?'|'+(s.hold?.a||0)+','+(s.hold?.b||0):'')}
function targets(b,i){const p=b[i];if(!p)return [];const [x,y]=xy(i),s=side(p),t=type(p);let out=[];
function step(dx,dy,limit=1){for(let d=1;d<=limit;d++){const xx=x+dx*d,yy=y+dy*d;if(!inside(xx,yy))break;const j=pos(xx,yy);if(side(b[j])===s)break;out.push(j);if(b[j])break;}}
function jump(dx,dy){let xx=x+dx,yy=y+dy;if(inside(xx,yy)&&side(b[pos(xx,yy)])!==s)out.push(pos(xx,yy))}
if(t==='P')all.forEach(v=>step(...v));else if(t==='C')diag.concat([[0,1],[0,-1]]).forEach(v=>step(...v));else if(t==='O')orth.forEach(v=>step(...v,2));else if(t==='A')diag.forEach(v=>step(...v,3));else if(t==='R')knight.forEach(v=>jump(...v));else if(t==='S'){orth.forEach(v=>step(...v));diag.forEach(([a,d])=>jump(2*a,2*d))}
return out}
function check(b,s){let k=b.indexOf(s+'P');if(k<0)return true;for(let i=0;i<36;i++)if(side(b[i])===other(s)&&targets(b,i).includes(k))return true;return false}
function applyBoard(b,i,j){let n=b.slice();n[j]=n[i];n[i]=null;return n}
function legal(s,i){if(side(s.b[i])!==s.turn)return [];return targets(s.b,i).filter(j=>type(s.b[j])!=='P'&&!check(applyBoard(s.b,i,j),s.turn))}
function moves(s){let out=[];for(let i=0;i<36;i++)if(side(s.b[i])===s.turn)for(let j of legal(s,i))out.push([i,j]);return out}
function play(s,i,j,validate=true){if(validate&&(!legal(s,i).includes(j)||status(s).over))return null;const capture=s.b[j],b=applyBoard(s.b,i,j);let n={b,turn:other(s.turn),rules:s.rules||'wide',quiet:capture?0:s.quiet+1,ply:s.ply+1,reps:{...s.reps},last:{i,j,piece:s.b[i],capture}};if(s.rules==='shrines'||s.rules==='shrines6'){n.hold={a:s.hold?.a||0,b:s.hold?.b||0};if(!check(n.b,n.turn))n.hold[n.turn]+=shrineCount(n,n.turn)}const k=key(n);n.reps[k]=(n.reps[k]||0)+1;return n}
const shrines=[15,20];
const captures=(s,x)=>types.filter(t=>t!=='P'&&!s.b.includes(other(x)+t)).length;
const shrineCount=(s,x)=>shrines.filter(i=>side(s.b[i])===x&&type(s.b[i])!=='P').length;
function objectiveWinner(s){let lm=other(s.turn),r=s.rules||'wide',k=s.b.indexOf(lm+'P');
if(r==='wide'||r==='narrow'){if(k>=0&&Math.floor(k/6)===(lm==='a'?0:5)&&(r==='wide'||k%6===2||k%6===3)&&!check(s.b,lm))return{winner:lm,reason:'breakthrough'};}
if((r==='siege'||r==='siege4')&&captures(s,lm)>=(r==='siege4'?4:3)&&!check(s.b,lm))return{winner:lm,reason:'siege'};
if((r==='shrines'||r==='shrines6')&&(s.hold?.[s.turn]||0)>=(r==='shrines6'?6:5)&&!check(s.b,s.turn))return{winner:s.turn,reason:'shrines'};
return null}
function status(s){const c=check(s.b,s.turn),win=objectiveWinner(s);if(win)return {over:true,...win,check:c};if(!moves(s).length)return {over:true,winner:c?other(s.turn):null,reason:c?'mate':'stalemate',check:c};if(s.reps[key(s)]>=3)return {over:true,winner:null,reason:'repetition',check:c};if(s.quiet>=40)return {over:true,winner:null,reason:'quiet',check:c};return {over:false,check:c}}
function reflect(s){let b=s.b.slice().reverse().map(p=>p?other(side(p))+type(p):null);return {b,turn:other(s.turn),rules:s.rules||'wide',...((s.rules==='shrines'||s.rules==='shrines6')?{hold:{a:s.hold?.b||0,b:s.hold?.a||0}}:{}),quiet:s.quiet,ply:s.ply,reps:{},last:null}}
const api={N,types,order,names,ids,info,side,type,other,xy,pos,initial,key,shrines,captures,shrineCount,objectiveWinner,targets,check,legal,moves,play,status,reflect};
if(typeof module!=='undefined')module.exports=api;else root.Duel=api;
})(typeof globalThis!=='undefined'?globalThis:this);
