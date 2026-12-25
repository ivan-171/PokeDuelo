/* PokéDuelo portable local save. No network, eval, or arbitrary object merging. */
(function(root){
'use strict';
const D=typeof module!=='undefined'?require('./engine.js'):root.Duel;
const C=typeof module!=='undefined'?require('./cup.js'):root.PokeCup;
const R=typeof module!=='undefined'?require('./replay.js'):root.PokeReplay;
const T=typeof module!=='undefined'?require('./training.js'):root.PokeTraining;
const L=typeof module!=='undefined'?require('./league.js'):root.PokeLeague;
const H=typeof module!=='undefined'?require('./season-hall.js'):root.PokeSeasonHall;
const FORMAT='pokeduelo-save',SCHEMA=5,MAX_BYTES=1024*1024;
const legacyLevels=['easy','normal','hard'],levels=[...legacyLevels,'expert','extreme'],rules=['wide','narrow','siege','shrines'],sides=['a','b'];
const object=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
const exact=(o,keys)=>object(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.prototype.hasOwnProperty.call(o,k));
const number=x=>Number.isSafeInteger(x)&&x>=0&&x<=1000000000;
const fail=message=>{throw new Error(message)};
const boolean=x=>typeof x==='boolean';
const id=x=>typeof x==='string'&&/^g-[a-z0-9-]{1,60}$/.test(x);
const fields=['opener','history','rules','cup','archive','matchId','mode','difficulty','scores','variantScores','botScores','flip','sound','prefs','training','daily'];
const matchFields=['opener','history','rules','cup','matchId','mode','difficulty','flip'];
const snapshot=q=>Object.fromEntries([...matchFields,...(q.league?['league']:[])].map(k=>[k,JSON.parse(JSON.stringify(q[k]))]));
const pair=x=>{if(!exact(x,['a','b'])||!number(x.a)||!number(x.b))fail('Marcador no válido.');return {a:x.a,b:x.b}};
const botScores=(x,old=false)=>{if(!exact(x,levels)&&!(old&&exact(x,legacyLevels)))fail('Marcadores de IA no válidos.');return Object.fromEntries(levels.map(k=>[k,x[k]===undefined?{a:0,b:0}:pair(x[k])]))};
const winReasons=['mate','breakthrough','siege','shrines'],drawReasons=['stalemate','repetition','quiet'];
function plausible(r){return (r.winner===null?drawReasons:winReasons).includes(r.reason)&&(!['breakthrough','siege','shrines'].includes(r.reason)||r.reason===(r.variant==='narrow'?'breakthrough':r.variant))&&Number.isInteger(r.ply)&&r.ply>0&&r.ply<=500}
function validateMatch(q,{strict=false}={}){
 if(!object(q)||(strict&&!exact(q,[...matchFields,...(q.league?['league']:[])]))||matchFields.some(k=>!Object.prototype.hasOwnProperty.call(q,k)))fail('Partida no válida.');
 if(!rules.includes(q.rules)||!sides.includes(q.opener)||!id(q.matchId)||!['local','bot'].includes(q.mode)||!levels.includes(q.difficulty)||!boolean(q.flip))fail('Partida o rival no válidos.');
 const frames=R.frames(q,{requireComplete:false});if(!frames)fail('La secuencia de jugadas no es válida.');
 const last=frames.at(-1),st=D.status(last);let cup=null;
 if(q.cup!==null){cup=C.validate(q.cup);if(!cup)fail('La Copa no es válida.');if(!exact(q.cup,['first','round','results'])||cup.results.some(x=>!exact(x,['round','variant','opener','winner','reason','ply'])||!plausible(x)))fail('Hay un resultado de Copa inválido.');
 const info=C.info(cup),result=cup.results[cup.round];if(info.variant!==q.rules||info.opener!==q.opener||!!result!==st.over||(result&&(result.winner!==(st.winner||null)||result.reason!==st.reason||result.ply!==last.ply)))fail('La ronda de Copa no encaja con la partida.');}
 const data={...snapshot(q),cup};
 let league=null;
 if(q.league){league=L.validate(q.league);if(!league||cup||q.mode!=='bot')fail('La Liga no es válida.');
 const i=L.info(league),r=league.results[league.round];if(i.variant!==q.rules||i.opener!==q.opener||i.matchId!==q.matchId||i.difficulty!==q.difficulty||!!r!==st.over||(r&&(r.winner!==(st.winner||null)||r.reason!==st.reason||r.ply!==last.ply||JSON.stringify(r.history)!==JSON.stringify(q.history))))fail('La jornada de Liga no encaja con el duelo.');
 data.league=league;}
 return {data,last,st,pending:league?!L.complete(league):cup?!C.complete(cup):last.ply>0&&!st.over};
}
function matchArchive(m,archive){let q=m.data,duplicate=archive.find(r=>r.id===q.matchId);if(duplicate&&(!m.st.over||duplicate.rules!==q.rules||duplicate.opener!==q.opener||JSON.stringify(duplicate.history)!==JSON.stringify(q.history)||duplicate.mode!==q.mode||duplicate.difficulty!==q.difficulty||duplicate.cupRound!==(q.cup?q.cup.round+1:null)))fail('El historial no encaja con el duelo.');}
function validateReserve(q,active,archive){if(q===null||q===undefined)return null;let m=validateMatch(q,{strict:true});if(!m.pending||m.data.matchId===active)fail('Reserva no válida.');matchArchive(m,archive);return m.data}
function validateConfig(q,{strict=true,legacy=false,oldScores=false}={}){
 let expected=[...fields,...(legacy?[]:['reserve']),...(q?.league?['league']:[]),...(q&&Object.hasOwn(q,'seasonHall')?['seasonHall']:[])];
 if(!object(q)||(strict&&!exact(q,expected))||fields.some(k=>!Object.prototype.hasOwnProperty.call(q,k)))fail('La copia no tiene todos los datos esperados.');
 const match=validateMatch(q),{last,st}=match,cup=match.data.cup;
 if(!Array.isArray(q.archive)||q.archive.length>R.MAX)fail('Historial demasiado grande o inválido.');
 const archive=R.normalize(q.archive);if(archive.length!==q.archive.length||archive.some((r,i)=>!exact(q.archive[i],['id','rules','opener','history','mode','difficulty','cupRound','time','winner','reason','plies'])||!id(r.id)||!rules.includes(q.archive[i].rules)||!['local','bot'].includes(q.archive[i].mode)||!levels.includes(q.archive[i].difficulty)||!(q.archive[i].cupRound===null||Number.isInteger(q.archive[i].cupRound)&&q.archive[i].cupRound>=1&&q.archive[i].cupRound<=6)||!Number.isSafeInteger(r.time)||r.time<0||r.time!==q.archive[i].time||r.plies!==q.archive[i].plies||r.winner!==q.archive[i].winner||!R.validated(r)))fail('Una partida del historial no se puede reconstruir.');
 matchArchive(match,archive);const reserve=legacy?null:validateReserve(q.reserve,q.matchId,archive);
 if(!exact(q.variantScores,['siege','shrines']))fail('Marcadores de modalidad no válidos.');
 const variantScores=Object.fromEntries(['siege','shrines'].map(k=>{const x=q.variantScores[k];if(!exact(x,['local','bot']))fail('Marcadores de modalidad no válidos.');return [k,{local:pair(x.local),bot:botScores(x.bot,oldScores||!strict)}]}));
 if(!boolean(q.flip)||!boolean(q.sound)||!exact(q.prefs,['autoFlip','contrast','reduceMotion'])||!Object.values(q.prefs).every(boolean))fail('Opciones no válidas.');
 const training=T.normalize(q.training),daily=T.normalizeDaily(q.daily);
 if(!Array.isArray(q.training)||training.length!==q.training.length||!object(q.daily)||Object.keys(daily).length!==Object.keys(q.daily).length)fail('El progreso de entrenamiento no es válido.');
 const hall=q.seasonHall===undefined?[]:H.normalize(q.seasonHall);
 if(q.seasonHall!==undefined&&(!Array.isArray(q.seasonHall)||q.seasonHall.length>H.MAX||hall.length!==q.seasonHall.length))fail('El archivo de ligas no es válido.');
 if(match.data.league&&hall.some(e=>e.season.seed===match.data.league.seed&&JSON.stringify(e.season)!==JSON.stringify(match.data.league)))fail('La temporada registrada no coincide con la activa.');
 if(reserve?.league&&hall.some(e=>e.season.seed===reserve.league.seed))fail('La temporada en reserva ya figura como terminada.');
 const data={opener:q.opener,history:q.history.map(m=>m.slice()),rules:q.rules,cup,archive,matchId:q.matchId,mode:q.mode,difficulty:q.difficulty,scores:pair(q.scores),variantScores,botScores:botScores(q.botScores,oldScores||!strict),flip:q.flip,sound:q.sound,prefs:Object.fromEntries(['autoFlip','contrast','reduceMotion'].map(k=>[k,q.prefs[k]])),training,daily,reserve,...(match.data.league?{league:match.data.league}:{}),...(hall.length?{seasonHall:hall}:{})};
 const totals=[data.scores,...Object.values(data.botScores),...Object.values(data.variantScores).flatMap(v=>[v.local,...Object.values(v.bot)])].reduce((sum,p)=>({a:sum.a+p.a,b:sum.b+p.b}),{a:0,b:0});
 return {data,summary:{totals,rules:data.rules,mode:data.mode,difficulty:data.difficulty,opener:data.opener,turn:last.turn,plies:last.ply,over:st.over,winner:st.winner||null,reason:st.reason||null,cup:cup?{round:cup.round+1,done:cup.results.length,points:C.score(cup)}:null,league:data.league?{round:data.league.round+1,done:data.league.results.length,elo:L.compute(data.league).rows[0].elo}:null,seasons:hall.length,academy:training.length,daily:Object.keys(daily).length,archive:archive.length,reserve:reserve?{rules:reserve.rules,mode:reserve.mode,difficulty:reserve.difficulty,plies:reserve.history.length,league:reserve.league?{round:reserve.league.round+1,done:reserve.league.results.length}:null,cup:reserve.cup?{round:reserve.cup.round+1,done:reserve.cup.results.length,points:C.score(reserve.cup)}:null}:null}};
}
function encode(q,time=Date.now()){let {data}=validateConfig(q,{strict:false});if(!Number.isFinite(time))fail('Fecha inválida.');let payload={format:FORMAT,schema:SCHEMA,createdAt:new Date(time).toISOString(),data};let text=JSON.stringify(payload);if(new TextEncoder().encode(text).length>MAX_BYTES)fail('La copia supera el límite de 1 MB.');return text}
function decode(text){if(typeof text!=='string'||new TextEncoder().encode(text).length>MAX_BYTES)fail('El archivo supera el límite de 1 MB.');let p;try{p=JSON.parse(text)}catch{fail('El archivo no contiene JSON válido.')}
 if(!exact(p,['format','schema','createdAt','data'])||p.format!==FORMAT||![1,2,3,4,SCHEMA].includes(p.schema))fail('No es una copia compatible de PokéDuelo.');
 if(typeof p.createdAt!=='string'||!Number.isFinite(Date.parse(p.createdAt))||new Date(p.createdAt).toISOString()!==p.createdAt)fail('La fecha de la copia no es válida.');
 if(p.schema<5&&p.data&&Object.hasOwn(p.data,'seasonHall'))fail('El palmarés requiere una copia de versión 5.');
 if(p.schema<4&&(p.data?.league||p.data?.reserve?.league))fail('La Liga requiere una copia de versión 4.');
 return {...validateConfig(p.data,{legacy:p.schema===1,oldScores:p.schema<3}),createdAt:p.createdAt}
}
const api={MAX_BYTES,encode,decode,validateConfig,validateMatch,validateReserve,snapshot};if(typeof module!=='undefined')module.exports=api;else root.PokeSave=api;
})(typeof globalThis!=='undefined'?globalThis:this);
