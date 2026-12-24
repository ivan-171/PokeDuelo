const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),I=require('./initiation.js'),D=require('./engine.js');
(async()=>{let b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']}),res=[];
for(let [w,h] of [[320,568],[393,852],[844,390],[1280,900]]){
let p=await b.newPage({viewport:{width:w,height:h},isMobile:w<1000,hasTouch:w<1000}),errs=[];p.on('pageerror',e=>errs.push(e.message));const click=x=>w<1000?x.tap():x.click(),get=()=>p.evaluate(()=>localStorage.getItem('pokeduelo-v1'));const tap=async i=>click(p.locator('[data-intro-cell="'+i+'"]'));
await p.goto('file://'+path.resolve('index.html'));await p.locator('#home-play').waitFor();await p.evaluate(()=>document.fonts.ready);let initial=await get();
let controls=await p.evaluate(()=>[...document.querySelectorAll('.home-paper button')].map(e=>{let r=e.getBoundingClientRect();return {id:e.id,y:r.y,bottom:r.bottom,width:r.width,height:r.height}}));let box=await p.locator('.home-paper').boundingBox();assert(controls.every(c=>c.y>=box.y-1&&c.bottom<=box.y+box.height+1&&c.width>=43.99&&c.height>=43.99),JSON.stringify({w,box,controls}));
await click(p.locator('#home-intro'));let steps=[];
for(let i=0;i<4;i++){
 let s=I.position(i),solutions=I.solutions(i);assert.equal(await p.locator('[data-intro-cell]').count(),36);let board=await p.locator('#intro-board').boundingBox(),stage=await p.locator('.intro-layout').boundingBox(),next=await p.locator('#intro-next').boundingBox();
 assert(board.y>=stage.y-1&&board.y+board.height<=stage.y+stage.height+1&&next.y+next.height<=h,JSON.stringify({w,board,stage,next}));
 assert.equal(await p.locator('#intro-next').isEnabled(),false);let origin=s.b.indexOf('a'+I.lessons[i].type);await tap(0);assert.equal(await p.locator('#intro-next').isEnabled(),false);
 await click(p.locator('#intro-hint'));assert.equal(await p.locator('.selected[data-intro-cell]').getAttribute('data-intro-cell'),String(origin));
 assert.equal(await p.locator('.target[data-intro-cell]').count(),D.legal(s,origin).length);
 if(i===2){let prohibited=D.targets(s.b,origin).find(x=>!D.legal(s,origin).includes(x)&&D.side(s.b[x])!=='a');if(prohibited!==undefined){await tap(prohibited);assert((await p.locator('#intro-feedback').innerText()).includes('jaque'));}}
 if(i===1){const wrong=D.legal(s,origin).find(x=>!s.b[x]);await tap(wrong);assert.equal(await p.locator('#intro-next').isEnabled(),false);assert((await p.locator('#intro-feedback').innerText()).includes('falta la captura'));}
 if(i===0)await p.screenshot({path:'qa-initiation-'+w+'.png',animations:'disabled'});
 let [a,j]=solutions[i===3?1:0];let selected=await p.locator('.selected[data-intro-cell]').count()?await p.locator('.selected[data-intro-cell]').getAttribute('data-intro-cell'):null;if(selected!==String(a))await tap(a);await tap(j);assert.equal(await p.locator('#intro-next').isEnabled(),true);
 assert.equal(await get(),initial);assert((await p.locator('#intro-feedback').innerText()).includes(I.lessons[i].success));if(i===3){await p.screenshot({path:'qa-initiation-win-'+w+'.png',animations:'disabled'});await click(p.locator('#intro-hint'));assert.equal(await p.locator('#intro-next').isEnabled(),false);await tap(solutions[0][0]);await tap(solutions[0][1]);assert(await p.locator('#intro-next').isEnabled());}
 steps.push({i,fullyVisible:true,solutions:solutions.length});await click(p.locator('#intro-next'));
}
await p.screenshot({path:'qa-initiation-end-'+w+'.png',animations:'disabled'});assert.equal(await p.locator('.intro-modes>div').count(),3);await click(p.locator('#intro-play'));assert.equal(await p.locator('[name=game-mode]:checked').getAttribute('value'),'easy');await click(p.locator('#reject-reset'));assert.equal(await get(),initial);await click(p.locator('#home'));await click(p.locator('#home-play'));let [a,j]=D.moves(D.initial())[0];await click(p.locator('#board [data-i="'+a+'"]'));await click(p.locator('#board [data-i="'+j+'"]'));let moved=await get();assert.notEqual(moved,initial);
await click(p.locator('#rules'));await click(p.locator('#rule-intro'));await click(p.locator('#intro-exit'));assert(await p.locator('#rule-content').isVisible());await click(p.locator('#rule-close'));assert.equal(await get(),moved);await p.reload();assert.equal(await get(),moved);assert.equal(await p.locator('#home-play').count(),0);assert.deepEqual(errs,[]);res.push({w,h,controlCount:controls.length,steps,guideExit:true,saveUnchanged:true,returnDirect:true});await p.close();
}await b.close();console.log(JSON.stringify(res,null,2))
})().catch(e=>{console.error(e);process.exit(1)});
