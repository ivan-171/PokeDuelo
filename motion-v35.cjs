const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),D=require('./engine.js'),I=require('./initiation.js'),C=require('./cup.js'),{fixture}=require('./backup-test.js');
(async()=>{let b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH}),rows=[];
for(const [width,height] of [[320,568],[393,852],[844,390],[1280,900]]){
 const p=await b.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:width<1000}),err=[];p.on('pageerror',e=>err.push(e.message));const tap=sel=>width<1000?p.locator(sel).tap():p.locator(sel).click();
 const state=()=>p.evaluate(()=>__qa.state()),cell=i=>'#board [data-i="'+i+'"]';
 const load=async(hist=[],prefs={autoFlip:false,contrast:false,reduceMotion:false},mode='local',rule='narrow',cup=null)=>{const q=fixture(rule,'a',false,'g-motion-'+Math.random().toString(36).slice(2,8));Object.assign(q,{history:hist,mode,difficulty:'easy',cup,prefs,flip:false});await p.evaluate(q=>{localStorage.clear();localStorage.setItem('pokeduelo-v1',JSON.stringify(q))},q);await p.reload();return state()};
 const geometry=()=>p.locator('#board .cell').first().boundingBox();
 const instrument=()=>p.evaluate(()=>{window.motions=[];const a=Element.prototype.animate;Element.prototype.animate=function(f,o){let x=a.call(this,f,o);if(this.closest('main')){motions.push({className:typeof this.className==='string'?this.className:'',alt:this.alt||'',node:this,animation:x,frames:f,options:o});x.pause();x.currentTime=0}return x}});
 const movelist=()=>p.evaluate(()=>motions.map(x=>({className:x.className,alt:x.alt,options:x.options,frames:x.frames})));
 const step=async(i,j)=>{await p.evaluate(([i,j])=>{__qa.tap(i);__qa.tap(j)},[i,j])};
 const completed=async()=>{await p.evaluate(()=>motions.forEach(x=>{if(x.animation.playState!=='idle')x.animation.finish()}));await p.waitForFunction(()=>!document.querySelector('#board .capture-exit,#board .slide-move'))};
 await p.goto('file://'+path.resolve('index.html')+'?qa=1');
 let s=await load(I.lessons[1].history),[i,j]=I.solutions(1)[0],victim=s.b[j],g0=await geometry();
 await instrument();await step(i,j);const expected=D.play(s,i,j);assert.deepEqual(await state(),expected);
 let m=await movelist();assert(m.some(x=>x.className==='capture-exit'));assert(m.some(x=>x.alt===D.names[D.type(victim)]));assert.equal(await p.locator('#board .capture-exit').count(),1);assert.equal(await p.locator('#board .piece').count(),expected.b.filter(Boolean).length);
 const g1=await geometry();assert.equal(g0.width,g1.width);assert.equal(g0.height,g1.height);
 const echo=p.locator('#board .capture-exit'),e=await echo.evaluate(e=>({aria:e.getAttribute('aria-hidden'),pointer:getComputedStyle(e).pointerEvents,z:getComputedStyle(e).zIndex,src:e.src,actual:e.parentElement.querySelector('.piece img').src}));
 assert.equal(e.aria,'true');assert.equal(e.pointer,'none');assert.notEqual(e.src,e.actual);assert(Number(e.z)<Number(await p.locator(cell(j)+' .piece').evaluate(e=>getComputedStyle(e).zIndex)));
 assert.equal(await p.locator('#board .captured-now').count(),0);
 if(width===393){for(const t of [0,90,145,205]){await p.evaluate(t=>motions.forEach(x=>x.animation.currentTime=t),t);await p.screenshot({path:'motion-capture-'+t+'.png'})}}
 await completed();assert.equal(await p.locator('#board .last-capture-mark').count(),1);
 // Rapid next selection clears all previous effects, without loss of a legal move.
 s=await load(I.lessons[1].history);await instrument();await step(i,j);
 const next=await state(),[ni,nj]=D.moves(next)[0];await step(ni,nj);assert.deepEqual(await state(),D.play(next,ni,nj));await completed();
 // Open menu during captured sprite transition.
 await load(I.lessons[1].history);await instrument();await step(i,j);await tap('#home');assert.equal(await p.locator('#board .capture-exit,#board .slide-move').count(),0);await tap('#home-play');assert.deepEqual(await state(),expected);
 // Resize during a move: clear all paint-only effects, preserve save.
 await load(I.lessons[1].history);await instrument();await step(i,j);await p.setViewportSize({width:height,height:width});await p.waitForFunction(()=>!document.querySelector('#board .capture-exit,#board .slide-move'));assert.deepEqual(await state(),expected);await p.setViewportSize({width,height});
 // Auto flip and both reduced motion controls snap, retaining real capture mark and tray.
 for(const prefs of [{autoFlip:true,contrast:false,reduceMotion:false},{autoFlip:false,contrast:true,reduceMotion:true}]){
  await load(I.lessons[1].history,prefs);await instrument();await step(i,j);assert.equal((await movelist()).length,0);assert.equal(await p.locator('#board .last-capture-mark').count(),1);assert.deepEqual(await state(),expected);
 }
 await p.emulateMedia({reducedMotion:'reduce'});await load(I.lessons[1].history);await instrument();await step(i,j);assert.equal((await movelist()).length,0);await p.emulateMedia({reducedMotion:'no-preference'});
 // A true check from legal history, no false signal on quiet moves.
 let hist=I.lessons[2].history,checkMove=hist.at(-1),start=await load(hist.slice(0,-1));assert(D.status(D.play(start,...checkMove)).check);await instrument();await step(...checkMove);assert((await movelist()).some(x=>x.frames.some(f=>f.opacity===.8)));assert.equal(await p.locator('#turn.check').count(),1);await completed();
 await load();await instrument();await step(30,24);assert.equal((await movelist()).length,1);assert.equal(await p.locator('#board .capture-exit').count(),0);await completed();
 // Natural vs bot, with animation running normally and no fixture repetition.
 await load([],undefined,'bot');await step(30,24);await p.waitForFunction(()=>__qa.state().ply===2,{timeout:10000});await p.waitForFunction(()=>!document.querySelector('#board .capture-exit,#board .slide-move'));assert.equal(await p.locator('#turn').getAttribute('data-side'),'a');
 assert.deepEqual(err,[]);rows.push({width,height,tests:10,captureVictim:victim,cell:g0.width,rapid:true,modal:true,resize:true,autoFlip:true,reducedMotion:true,systemReducedMotion:true,check:true,quiet:true,bot:true});await p.close();
}
await b.close();console.log(JSON.stringify(rows,null,2))
})().catch(e=>{console.error(e);process.exit(1)});
