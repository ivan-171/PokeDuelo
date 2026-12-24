const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const D=require('./engine.js'),R=require('./replay.js'),F=require('./tactics-fixtures.json'),C=require('./cup.js'),{fixture}=require('./backup-test.js');
const examples=[['win','siege-missed','bot'],['loss','narrow-executed','bot'],['draw','no-events','local'],['local-red','wide-executed','local'],['shrines','shrine-other-turn','bot'],['cup-round','narrow-executed','local'],['cup-final','shrines-executed','local'],['cup-draw','shrines-missed','bot']];
function eCopy(key,opener){let e=F[key].entry,history=e.history.map(m=>m.slice());if(opener&&e.opener!==opener){history=history.map(m=>m.map(i=>35-i));e={...e,opener,history}}return {...e,history}}
function create(key,ruleFixture,mode){let e=eCopy(ruleFixture),q=fixture(e.rules,e.opener,false,'g-result-'+key);q.mode=mode;q.difficulty='hard';q.history=e.history;q.prefs={autoFlip:false,contrast:false,reduceMotion:false};let c=null;
if(key==='cup-round'){c=C.record(C.create(e.opener),D.status(R.validated(e).at(-1)),e.plies);q.cup=c}
if(key==='cup-final'||key==='cup-draw'){
 c=C.create('a');let keys=key==='cup-draw'?['narrow-executed','narrow-executed','siege-missed','siege-missed','shrines-missed','shrines-missed']:['narrow-executed','narrow-executed','siege-missed','siege-executed','shrine-other-turn','shrine-other-turn'];
 for(let i=0;i<6;i++){let {opener,variant}=C.info(c),r=eCopy(keys[i],opener),state=D.initial(opener,variant);for(let m of r.history){state=D.play(state,...m);assert(state)}let st=D.status(state);assert(st.over);c=C.record(c,st,state.ply);if(i===5){q=fixture(variant,opener,false,'g-result-'+key);q.mode=mode;q.difficulty='normal';q.history=r.history;q.prefs={autoFlip:false,contrast:false,reduceMotion:false};q.cup=c}else c=C.advance(c)}
}
return q}
(async()=>{let b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH}),rows=[],prefix=process.argv[2]||'v33';
for(let [width,height] of [[320,568],[393,852],[844,390],[1280,900]]){let p=await b.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:width<1000}),err=[];p.on('pageerror',e=>err.push(e.message));const tap=sel=>width<1000?p.locator(sel).tap():p.locator(sel).click();
await p.goto('file://'+path.resolve(prefix==='before'?'baseline-index.html':'index.html')+'?qa=1');
for(let [key,f,mode] of examples){let q=create(key,f,mode);await p.evaluate(q=>localStorage.setItem('pokeduelo-v1',JSON.stringify(q)),q);await p.reload();let cfg=await p.evaluate(()=>__qa.config()),s=await p.evaluate(()=>__qa.state()),st=D.status(s);assert(st.over);
if(!q.cup)await tap('#board .cell:first-child');await p.locator('#again').waitFor();
let result=await p.evaluate(()=>{let root=document.querySelector('#paper'),r=root.getBoundingClientRect();return [...root.querySelectorAll('button')].map(e=>{let x=e.getBoundingClientRect(),body=e.closest('.result-body'),br=body?.getBoundingClientRect()||r;return{id:e.id,within:x.y>=Math.max(r.y,br.y)-1&&x.bottom<=Math.min(r.bottom,br.bottom)+1&&x.x>=r.x-1&&x.right<=r.right+1,width:Math.round(x.width),height:Math.round(x.height)}})});
let title=await p.locator('#modal-title').innerText();let points=q.cup?C.score(q.cup):null;
if(prefix!=='before'){let overall=q.cup&&C.complete(q.cup)?C.winner(q.cup):st.winner,expected=overall==='draw'||!overall?'draw':overall;
assert.equal(await p.locator('.end-stage').getAttribute('data-winner'),expected);assert((await p.locator('.end-reason').innerText()).includes(s.ply+' jugadas'));assert(result.every(x=>x.within&&x.width>=44&&x.height>=44),JSON.stringify({width,height,key,result}));
let visible=await p.evaluate(()=>{let body=document.querySelector('.end-body'),r=body.getBoundingClientRect();return [...body.querySelectorAll('.end-stage,.end-score,.result-team,.cup-road,.end-next')].every(e=>{let b=e.getBoundingClientRect();return b.top>=r.top-1&&b.bottom<=r.bottom+1})});assert(visible,JSON.stringify({width,height,key,visible}));
for(let x of ['a','b']){assert.equal(await p.locator('.result-team.'+x+' .end-captures').innerText(),D.captures(s,x)+' capt.');let count=await p.locator('.result-team.'+x+' .capture-tray img').count();assert.equal(count,D.captures(s,x));if(s.rules==='siege'||s.rules==='shrines'){let val=s.rules==='siege'?D.captures(s,x)+'/3':s.hold[x]+'/6';assert.equal(await p.locator('.result-team.'+x+' .objective-stat').innerText(),val)}}
if(q.cup){assert.equal(await p.locator('.cup-history-row').count(),6);for(let n=0;n<6;n++){let r=q.cup.results[n],side=r?(r.winner||'draw'):'pending';assert(await p.locator('[data-round="'+(n+1)+'"]').evaluate((e,side)=>e.classList.contains(side),side));}for(let x of ['a','b'])assert.equal(await p.locator('.end-score-side.'+x+' strong').innerText(),String(points[x]));}
if(key==='cup-final'){assert.equal(C.winner(q.cup),'a');assert.equal(st.winner,'b');assert.match(await p.locator('.end-reason').innerText(),/Rojo gana/);}
if(key==='cup-draw')assert.equal(C.winner(q.cup),'draw');
}await p.screenshot({path:prefix+'-'+key+'-'+width+'.png',animations:'disabled'});await tap('#review-current');assert(await p.locator('#review-board').isVisible());await tap('#review-back');assert.equal(await p.locator('#again').isVisible(),true);assert.deepEqual(await p.evaluate(()=>__qa.config()),cfg);await tap('#look');assert(await p.locator('#board').isVisible());assert.deepEqual(await p.evaluate(()=>__qa.config()),cfg);rows.push({width,height,key,st,points,title,result});}
assert.deepEqual(err,[]);await p.close()}
await b.close();console.log(JSON.stringify(rows,null,2))
})().catch(e=>{console.error(e);process.exit(1)});
