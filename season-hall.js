/* Bounded archive of finished, replayable local league seasons. */
(function(root){
'use strict';
const L=typeof module!=='undefined'?require('./league'):root.PokeLeague;
const MAX=12;
function validate(entry){if(!entry||typeof entry!=='object'||Array.isArray(entry)||Object.keys(entry).length!==2||!Object.hasOwn(entry,'season')||!Object.hasOwn(entry,'registeredAt')||!Number.isSafeInteger(entry.registeredAt)||entry.registeredAt<0||entry.registeredAt>8640000000000000)return null;const season=L.validate(entry.season);return season&&L.complete(season)?{registeredAt:entry.registeredAt,season}:null}
function normalize(list){if(!Array.isArray(list))return [];const out=[],seen=new Set();for(const e of list.slice(0,MAX*2)){const row=validate(e);if(!row||seen.has(row.season.seed))continue;seen.add(row.season.seed);out.push(row);if(out.length===MAX)break}return out}
function insert(list,league,registeredAt=Date.now()){if(!league||!Array.isArray(league.results)||!L.complete(league)||list?.some(e=>e.season.seed===league.seed))return list||[];const row=validate({season:league,registeredAt});return row?[row,...(list||[])].slice(0,MAX):list||[]}
function summarize(entry){const l=entry.season,x=L.compute(l),p=x.rows[0],rank=x.standings.findIndex(p=>p.id===0)+1;return {seed:l.seed,arena:l.arena||'mixed',tier:l.tier,rank,elo:p.elo,points:p.pts,w:p.w,d:p.d,l:p.l,change:p.elo-x.events[0].elo,registeredAt:entry.registeredAt}}
function group(list,arena=null,tier=null){return list.map(summarize).filter(x=>(!arena||x.arena===arena)&&(!tier||x.tier===tier))}
function records(rows){return {count:rows.length,champions:rows.filter(r=>r.rank===1).length,podiums:rows.filter(r=>r.rank<=3).length,bestPoints:rows.length?Math.max(...rows.map(r=>r.points)):null,bestElo:rows.length?Math.max(...rows.map(r=>r.elo)):null,bestRank:rows.length?Math.min(...rows.map(r=>r.rank)):null}}
const api={MAX,validate,normalize,insert,summarize,group,records};if(typeof module!=='undefined')module.exports=api;else root.PokeSeasonHall=api;
})(typeof globalThis!=='undefined'?globalThis:this);
