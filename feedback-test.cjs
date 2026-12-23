const {chromium}=require('playwright');const D=require('./engine.js'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{let b=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})}),p=await b.newPage({viewport:{width:393,height:852},isMobile:true,hasTouch:true}),res={};await p.goto('file://'+path.resolve('index.html')+'?qa=1');
await p.locator('#mode').tap();await p.locator('[data-variant="siege"]').tap();await p.locator('#confirm-reset').tap();
await p.evaluate(()=>{let b=Array(36).fill(null);for(let [i,x] of [[32,'aP'],[30,'aO'],[31,'aR'],[33,'aC'],[34,'aA'],[35,'aS'],[3,'bP'],[24,'bC'],[7,'bO'],[11,'bR'],[5,'bA']])b[i]=x;__qa.fixture({b,turn:'a',rules:'siege',quiet:0,ply:0,reps:{},last:null})});
await p.locator('[data-i="30"]').tap();await p.locator('[data-i="24"]').tap();assert.equal(await p.locator('[data-i="30"].last-from').count(),1);assert.equal(await p.locator('[data-i="24"].last-to .last-capture-mark').count(),1);assert.ok((await p.locator('#inspector').innerText()).includes('Captura: Scyther'));assert.ok((await p.locator('#player-a .objective-stat').innerText()).includes('2/3'));await p.screenshot({path:'qa-feedback-capture.png'});res.capture=true;
// load fresh mode; fixture represents opponent move giving Azul a point
await p.locator('#mode').tap();await p.locator('[data-variant="shrines"]').tap();await p.locator('#confirm-reset').tap();
await p.evaluate(()=>{let b=Array(36).fill(null);for(let [i,x] of [[26,'aP'],[15,'aO'],[4,'bP'],[0,'bO'],[5,'bR']])b[i]=x;__qa.fixture({b,turn:'b',rules:'shrines',hold:{a:2,b:1},quiet:0,ply:0,reps:{},last:null})});
await p.locator('[data-i="0"]').tap();await p.locator('[data-i="6"]').tap();assert.equal(await p.locator('#player-a .point-pop').innerText(),'+1');assert.ok((await p.locator('#player-a .objective-stat').innerText()).includes('3/6'));await p.screenshot({path:'qa-feedback-shrine.png'});res.shrineDelta=true;
await b.close();console.log(JSON.stringify(res));
})().catch(e=>{console.error(e);process.exit(1)});
