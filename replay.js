/* Read-only reconstruction and bounded completed-match archive. */
(function(root){
'use strict';
const D=typeof module!=='undefined'?require('./engine.js'):root.Duel;
const RULES=['wide','narrow','siege','shrines'],SIDES=['a','b'],LEVELS=['easy','normal','hard','expert','extreme'],MAX=12;
function frames(entry,{requireComplete=true}={}){
if(!entry||!RULES.includes(entry.rules)||!SIDES.includes(entry.opener)||!Array.isArray(entry.history)||entry.history.length>500)return null;
let s=D.initial(entry.opener,entry.rules),out=[s];
for(let m of entry.history){if(!Array.isArray(m)||m.length!==2||!m.every(i=>Number.isInteger(i)&&i>=0&&i<36))return null;let n=D.play(s,m[0],m[1]);if(!n)return null;s=n;out.push(s)}
if(requireComplete&&!D.status(s).over)return null;return out;}
function make(cfg,now=Date.now()){
const seed={id:cfg.matchId,rules:cfg.rules,opener:cfg.opener,history:Array.isArray(cfg.history)?cfg.history.map(m=>Array.isArray(m)?m.slice():m):[],mode:cfg.mode==='bot'?'bot':'local',difficulty:LEVELS.includes(cfg.difficulty)?cfg.difficulty:'normal',cupRound:Number.isInteger(cfg.cup?.round)?cfg.cup.round+1:null,time:Number.isFinite(now)?now:0};
if(typeof seed.id!=='string'||!/^g-[a-z0-9-]{1,60}$/.test(seed.id))return null;
let f=frames(seed);if(!f)return null;let st=D.status(f[f.length-1]);return {...seed,winner:st.winner||null,reason:st.reason,plies:f.length-1}}
function normalize(archive){
if(!Array.isArray(archive))return [];let out=[],ids=new Set();
for(let x of archive.slice(0,MAX*2)){if(!x||typeof x.id!=='string'||ids.has(x.id)||!/^g-[a-z0-9-]{1,60}$/.test(x.id)||!RULES.includes(x.rules)||!SIDES.includes(x.opener)||!Array.isArray(x.history)||x.history.length>500||!x.history.every(m=>Array.isArray(m)&&m.length===2&&m.every(i=>Number.isInteger(i)&&i>=0&&i<36)))continue;let record={id:x.id,rules:x.rules,opener:x.opener,history:x.history.map(m=>m.slice()),mode:x.mode==='bot'?'bot':'local',difficulty:LEVELS.includes(x.difficulty)?x.difficulty:'normal',cupRound:Number.isInteger(x.cupRound)&&x.cupRound>=1&&x.cupRound<=6?x.cupRound:null,time:Number.isFinite(x.time)?x.time:0,winner:SIDES.includes(x.winner)?x.winner:null,reason:['mate','stalemate','repetition','quiet','breakthrough','siege','shrines'].includes(x.reason)?x.reason:'',plies:x.history.length};if(!record.reason)continue;ids.add(record.id);out.push(record);if(out.length>=MAX)break;}
return out;}
function insert(archive,entry){let a=normalize(archive);if(!entry||a.some(e=>e.id===entry.id))return a;return normalize([entry,...a]);}
function validated(entry){let f=frames(entry);if(!f)return null;let terminal=D.status(f[f.length-1]);if((terminal.winner||null)!==entry.winner||terminal.reason!==entry.reason)return null;return f}
function delta(pre,post){if(!post||post.rules!=='shrines')return null;return {a:(post.hold?.a||0)-(pre?.hold?.a||0),b:(post.hold?.b||0)-(pre?.hold?.b||0)}}
let api={MAX,frames,make,normalize,insert,validated,delta};if(typeof module!=='undefined')module.exports=api;else root.PokeReplay=api;
})(typeof globalThis!=='undefined'?globalThis:this);
