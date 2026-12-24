const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),D=require('./engine.js');
const expected={P:[[13,14,15,19,21,25,26,27],[15,19,21,27]],O:[[8,14,18,19,21,22,26,32],[18,19,21,22,26,32]],A:[[5,6,10,13,15,25,27,34],[5,10,15,25,27,34]],R:[[7,9,12,16,24,28,31,33],[7,9,12,16,24,28,31,33]],C:[[13,14,15,25,26,27],[13,15,25,26,27]],S:[[6,10,14,19,21,26,34],[6,10,14,19,21,26,34]]};
(async()=>{let b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH}),rows=[];
for(let [width,height] of [[320,568],[393,852],[844,390],[1280,900]]){
let p=await b.newPage({viewport:{width,height},hasTouch:width<1000,isMobile:width<1000}),errors=[];p.on('pageerror',e=>errors.push(e.message));const click=x=>width<1000?p.locator(x).tap():p.locator(x).click();
await p.goto('file://'+path.resolve('index.html')+'?qa=1');let m=await p.evaluate(()=>__qa.legal()[0]);await click('#board [data-i="'+m[0]+'"]');await click('#board [data-i="'+m[1]+'"]');
const before=await p.evaluate(()=>({state:__qa.state(),config:__qa.config()}));
await click('#rules');await click('#rules-pieces');
let checks=0;for(let t of D.types){
await click('[data-lab-type="'+t+'"]');
for(let block of [false,true]){
await click(block?'#lab-block':'#lab-clear');
let state=await p.evaluate(({t,block})=>__qa.labPosition(t,block),{t,block});
assert(!D.check(state.b,'a')&&!D.check(state.b,'b')&&!D.status(state).over);
let legal=D.legal(state,20).sort((a,b)=>a-b);
assert.deepEqual(legal,expected[t][+block]);
let marked=await p.locator('.lab-target').evaluateAll(nodes=>nodes.map(n=>Number(n.dataset.labCell)).sort((a,b)=>a-b));assert.deepEqual(marked,legal);
assert.equal(await p.locator('.lab-origin').count(),1);
if(block&&t==='S')assert.equal(await p.locator('[data-lab-cell="6"].lab-take').count(),1);
if(block&&t==='O')assert.equal(await p.locator('[data-lab-cell="8"].lab-denied').count(),1);
if(block&&t==='A')assert.equal(await p.locator('[data-lab-cell="6"].lab-denied').count(),1);
if(block&&t==='P')assert.equal(await p.locator('[data-lab-cell="13"].lab-denied').count(),1);
let pick=block?legal.find(i=>state.b[i]&&state.b[i][0]==='b'):legal[0];assert(pick!==undefined);assert(D.play(state,20,pick));if(block&&['O','A','S','P'].includes(t))await p.screenshot({path:'qa-lab-'+t+'-'+width+'.png'});
await click('[data-lab-cell="'+pick+'"]');assert.equal(await p.locator('.lab-target').count(),0);assert.equal(await p.locator('.lab-landed').count(),1);assert.match(await p.locator('#lab-feedback').textContent(),block?/Captura/:/Movimiento válido/);await click('#lab-reset');assert.deepEqual(await p.locator('.lab-target').evaluateAll(ns=>ns.map(n=>+n.dataset.labCell)),legal);checks++;
}
}
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await click('#rule-close');assert.deepEqual(await p.evaluate(()=>({state:__qa.state(),config:__qa.config()})),before);assert.deepEqual(errors,[]);
rows.push({width,height,scenarios:checks,unchanged:true});await p.close();
}await b.close();console.log(JSON.stringify(rows,null,2))})().catch(e=>{console.error(e);process.exit(1)});
