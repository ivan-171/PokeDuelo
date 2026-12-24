const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),D=require('./engine.js'),T=require('./training.js');
(async()=>{let b=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})}),res=[];
for(let [w,h] of [[320,568],[393,852],[844,390],[1280,900]]){
let p=await b.newPage({viewport:{width:w,height:h},isMobile:w<1000,hasTouch:w<1000}),errs=[];p.on('pageerror',e=>errs.push(e.message));const click=x=>w<1000?x.tap():x.click();await p.goto('file://'+path.resolve('index.html')+'?qa=1');
await click(p.locator('#mode'));await click(p.locator('[data-variant=cup]'));await click(p.locator('#confirm-reset'));
let m=await p.evaluate(()=>__qa.legal()[0]);await click(p.locator('#board [data-i="'+m[0]+'"]'));await click(p.locator('#board [data-i="'+m[1]+'"]'));let before=await p.evaluate(()=>__qa.config()),beforeState=await p.evaluate(()=>__qa.state());
await click(p.locator('#mode'));await click(p.locator('#training-open'));await p.screenshot({path:'qa-training-menu-'+w+'.png'});assert.equal(await p.locator('[data-puzzle]').count(),12);
for(let q of T.puzzles){await click(p.locator('[data-puzzle="'+q.id+'"]'));assert.equal(await p.locator('[data-training-cell]').count(),36);
let s=T.position(q),wrong=D.moves(s).find(m=>m[0]!==q.solution[0]||m[1]!==q.solution[1]);
const cell=i=>p.locator('[data-training-cell="'+i+'"]');
await click(cell(wrong[0]));await click(cell(wrong[1]));assert.ok(await p.locator('.training-feedback.retry').isVisible());
await click(p.locator('#training-hint'));assert.equal(await p.locator('.training-board .hint').count(),1);
if(q.id==='mate-1')await p.screenshot({path:'qa-training-board-'+w+'.png'});
await click(cell(q.solution[1]));assert.ok(await p.locator('.training-feedback.success').isVisible());assert.ok(await p.locator('#training-next').isVisible());
if(q.goal==='shrines'){await click(p.locator('#training-reply'));assert.ok((await p.locator('#training-feedback').innerText()).includes('Azul suma los puntos'));if(q.id==='shrines-2')await p.screenshot({path:'qa-training-win-'+w+'.png'});}
await click(p.locator('#training-list'));}
assert.equal(await p.locator('.training-grid .done').count(),12);await click(p.locator('#training-close'));let after=await p.evaluate(()=>__qa.config());assert.equal(after.training.length,12);delete after.training;delete before.training;assert.deepEqual(after,before);assert.deepEqual(await p.evaluate(()=>__qa.state()),beforeState);
await p.reload();assert.equal(await p.evaluate(()=>__qa.config().training.length),12);await click(p.locator('#rules'));await click(p.locator('#rule-training'));assert.equal(await p.locator('.training-grid .done').count(),12);await click(p.locator('#training-close'));assert.deepEqual(errs,[]);res.push({w,h,solved:12,wrongAttempts:12,hints:12,shrinesReplies:3,unchangedCup:true,reload:true});await p.close()}
await b.close();console.log(JSON.stringify(res,null,2))
})().catch(e=>{console.error(e);process.exit(1)});
