const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),S=require('./backup.js'),R=require('./replay.js'),{fixture,cupFixture}=require('./backup-test.js');
const url='file://'+path.resolve('index.html')+'?qa=1';
(async()=>{let b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH}),rows=[];
for(let [width,height] of [[320,568],[393,852],[844,390],[1280,900]]){
let p=await b.newPage({viewport:{width,height},hasTouch:width<1000,isMobile:width<1000}),q=cupFixture();q.reserve=S.snapshot(fixture('shrines','a',false,'g-reserve-v39'));let incoming=fixture('siege','b',true,'g-incoming-v39');incoming.archive=[R.make(incoming,1700000000000)];
await p.goto(url);await p.evaluate(q=>localStorage.setItem('pokeduelo-v1',JSON.stringify(q)),q);await p.reload();
const click=s=>p.locator(s).click(),state=()=>p.evaluate(()=>JSON.stringify(__qa.config()));
const fits=async(s)=>{let rect=await p.locator(s).evaluate(e=>{let r=e.getBoundingClientRect(),a=document.querySelector('#paper').getBoundingClientRect();return {w:r.width,h:r.height,ok:r.top>=Math.max(0,a.top)-1&&r.bottom<=Math.min(innerHeight,a.bottom)+1&&r.left>=Math.max(0,a.left)-1&&r.right<=Math.min(innerWidth,a.right)+1}});assert(rect.ok&&rect.h>=44&&rect.w>=44,s+' '+width+' '+JSON.stringify(rect));};
const mini=async(s,entry)=>{let expected=R.frames(entry,{requireComplete:false}).at(-1).b;let actual=await p.locator(s+' .archive-mini>i').evaluateAll(es=>es.map(e=>{let i=e.querySelector('img');return i?{side:i.classList.contains('a')?'a':'b',src:i.getAttribute('src')}:null}));assert.equal(actual.length,36);for(let i=0;i<36;i++){assert.equal(actual[i]?.side||null,expected[i]?.[0]||null);if(expected[i])assert.equal(actual[i].src,await p.evaluate(t=>Sprites[t],expected[i].slice(1)))}};
await click('#home');await click('#home-options');let before=await state();
for(let s of ['[data-pref=autoFlip]','[data-pref=contrast]','[data-pref=reduceMotion]','[data-pref=sound]','#options-backup','#options-back','#options-done'])await fits(s);
await p.keyboard.press('Tab');assert(await p.evaluate(()=>document.querySelector('#paper').contains(document.activeElement)));
await click('#options-backup');await mini('.backup-current',q);await p.locator('#backup-file').setInputFiles({name:'new.json',mimeType:'application/json',buffer:Buffer.from(S.encode(incoming))});await p.locator('#backup-apply').waitFor();
for(let s of ['#backup-export','#backup-cancel','#backup-apply'])await fits(s);
await mini('.backup-current',q);await mini('.backup-incoming',incoming);assert.equal(await state(),before);
assert.match(await p.locator('.backup-warning').textContent(),/Sustituye partida, marcadores y progreso/);
await p.screenshot({path:'qa-settings-v39-'+width+'.png'});
await click('#backup-cancel');assert.equal(await state(),before);rows.push({width,height,optionsControls:7,confirmationControls:3,realBoardSquares:108,keyboard:true,unchangedPreview:true});await p.close();
}await b.close();console.log(JSON.stringify(rows,null,2))})().catch(e=>{console.error(e);process.exit(1)});
