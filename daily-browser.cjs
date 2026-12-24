const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),D=require('./engine.js'),T=require('./training.js');
const launch={headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})};
(async()=>{let b=await chromium.launch(launch),res=[];
for(let [w,h,day] of [[320,568,24],[393,852,25],[844,390,26],[1280,900,27]]){
 let p=await b.newPage({viewport:{width:w,height:h},isMobile:w<1000,hasTouch:w<1000,timezoneId:'Europe/Zurich'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(day=>{const Real=Date;window.__today=new Real(2026,11,day,23,59).getTime();window.Date=class extends Real{constructor(...a){super(...(a.length?a:[window.__today]))}static now(){return window.__today}}},day);
 const click=x=>w<1000?x.tap():x.click();await p.goto('file://'+path.resolve('index.html')+'?qa=1');
 await p.evaluate(()=>{let q=__qa.config();q.training=['mate-1'];localStorage.setItem('pokeduelo-v1',JSON.stringify(q))});await p.reload();
 await click(p.locator('#mode'));await click(p.locator('[data-variant=cup]'));await click(p.locator('#confirm-reset'));let m=await p.evaluate(()=>__qa.legal()[0]);await click(p.locator('#board [data-i="'+m[0]+'"]'));await click(p.locator('#board [data-i="'+m[1]+'"]'));
 let before=await p.evaluate(()=>__qa.config()),beforeState=await p.evaluate(()=>__qa.state());
 const key='2026-12-'+day, q=T.daily(key),pos=T.position(q),wrong=D.moves(pos).find(m=>m[0]!==q.solution[0]||m[1]!==q.solution[1]);
 await click(p.locator('#mode'));await click(p.locator('#training-open'));await p.screenshot({path:'qa-daily-academy-'+w+'.png'});await click(p.locator('#daily-open'));assert.equal(await p.locator('[data-daily-day]').count(),3);await click(p.locator('[data-daily-day="'+key+'"]'));
 const cell=i=>p.locator('[data-training-cell="'+i+'"]');assert.equal(await p.locator('[data-training-cell]').count(),36);
 let rect=await p.locator('#training-board').boundingBox();let body=await p.locator('.training-body').boundingBox();assert.ok(rect.y+rect.height<=body.y+body.height+1,'board clipped '+w+' '+JSON.stringify({rect,body}));await p.screenshot({path:'qa-daily-board-'+w+'.png'});
 await click(cell(wrong[0]));await click(cell(wrong[1]));assert.ok(await p.locator('.training-feedback.retry').isVisible());await click(p.locator('#training-hint'));await click(cell(q.solution[1]));assert.ok(await p.locator('.training-feedback.success').isVisible());assert.equal((await p.evaluate(()=>__qa.config().daily))[key],q.id);
 if(q.goal==='shrines'){await click(p.locator('#training-reply'));assert.ok((await p.locator('#training-feedback').innerText()).includes('Azul suma los puntos'))}
 await p.screenshot({path:'qa-daily-win-'+w+'.png'});await p.evaluate(()=>{window.__today+=120000});await click(p.locator('#training-retry'));assert.ok((await p.locator('.training-status').first().innerText()).includes(key));await click(p.locator('#training-hint'));await click(cell(q.solution[1]));assert.equal(Object.keys(await p.evaluate(()=>__qa.config().daily)).length,1);await click(p.locator('#training-next'));const next='2026-12-'+(day+1);assert.equal(await p.locator('[data-daily-day]').first().getAttribute('data-daily-day'),next);assert.ok((await p.locator('[data-daily-day="'+key+'"]').innerText()).includes('Superado'));await click(p.locator('#daily-close'));let after=await p.evaluate(()=>__qa.config());assert.equal(after.training.length,1);delete after.daily;delete before.daily;assert.deepEqual(after,before);assert.deepEqual(await p.evaluate(()=>__qa.state()),beforeState);
 await p.reload();assert.equal((await p.evaluate(()=>__qa.config().daily))[key],q.id);assert.deepEqual(errors,[]);res.push({w,h,goal:q.goal,midnightFrozen:true,repeatIdempotent:true,originalCupPreserved:true,academyPreserved:true,reload:true,boardPixels:Math.round(rect.width)});await p.close();
}
await b.close();console.log(JSON.stringify(res,null,2))
})().catch(e=>{console.error(e);process.exit(1)});
