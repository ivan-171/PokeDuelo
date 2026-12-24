const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),D=require('./engine.js');
(async()=>{let b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH}),out=[];
for(let [w,h] of [[320,568],[393,852],[844,390],[1280,900]]){
let p=await b.newPage({viewport:{width:w,height:h},isMobile:w<1000,hasTouch:w<1000}),err=[];p.on('pageerror',e=>err.push(e.message));const tap=async sel=>w<1000?p.locator(sel).tap():p.locator(sel).click();await p.goto('file://'+path.resolve('index.html')+'?qa=1');
for(let rule of ['narrow','siege','shrines']) for(let team of ['a','b']){await p.evaluate(()=>localStorage.removeItem('pokeduelo-v1'));await p.reload();
  await tap('#mode');await tap('[data-variant='+rule+']');await tap('label:has(input[value=local])');await tap('#confirm-reset');
  let s=D.initial('a',rule);s.b.fill(null);s.b[32]='aP';s.b[26]='aO';s.b[20]='bO';s.b[5]='bP';s.b[30]='aR';s.b[0]='bR';if(rule==='siege'){s.b[31]='aA';s.b[24]='aC';s.b[4]='bA';s.b[11]='bC'};s.reps={[D.key(s)]:1};if(team==='b'){s=D.reflect(s);s.reps={[D.key(s)]:1}}
  assert.equal(D.status(s).over,false);const i=team==='a'?26:9,blocked=team==='a'?27:8,legal=team==='a'?20:15;assert.ok(D.targets(s.b,i).includes(blocked));assert.ok(!D.legal(s,i).includes(blocked));assert.ok(D.legal(s,i).includes(legal));
  await p.evaluate(s=>__qa.fixture(s),s);const before=await p.evaluate(()=>({state:__qa.state(),cfg:__qa.config()}));
  await tap('#board [data-i="'+i+'"]');assert.equal(await p.locator('#board .restricted').count(),D.targets(s.b,i).filter(j=>D.type(s.b[j])!=='P'&&!D.legal(s,i).includes(j)).length);
  assert.match(await p.locator('.selection-count').textContent(),/destinos legales/);
  await tap('#board [data-i="'+blocked+'"]');assert.match(await p.locator('.selection-count').textContent(),/Pikachu quedaría en jaque/);assert.deepEqual(await p.evaluate(()=>({state:__qa.state(),cfg:__qa.config()})),before);
  assert.equal(await p.locator('#board .selected').getAttribute('data-i'),String(i));assert.equal(await p.locator('#board [data-i="'+blocked+'"] .restricted-mark').isVisible(),true);
  let geom=await p.evaluate(()=>{let a=document.querySelector('#inspector').getBoundingClientRect(),l=document.querySelector('#move-log').getBoundingClientRect(),c=document.querySelector('.selection-count').getBoundingClientRect(),r=document.querySelector('.selection-rule').getBoundingClientRect(),board=document.querySelector('#board').getBoundingClientRect();return {w:innerWidth,h:innerHeight,max:document.documentElement.scrollWidth,inspector:a.bottom,log:l.left,count:c.right,rule:r.right,board:board.bottom}});
  assert.ok(geom.max<=geom.w+1&&geom.count<=geom.log+1&&geom.rule<=geom.log+1&&geom.inspector<=geom.h+1,JSON.stringify(geom));
  if(rule==='narrow'&&team==='a')await p.screenshot({path:'qa-tactical-'+w+'.png',animations:'disabled'});
  await tap('#board [data-i="'+legal+'"]');assert.equal(await p.evaluate(()=>__qa.state().ply),1);assert.equal(await p.locator('#board .restricted').count(),0);
  out.push({w,h,rule,team,restricted:true,corrected:true,layout:geom});
}
if(w===1280){await p.evaluate(()=>localStorage.removeItem('pokeduelo-v1'));await p.reload();await tap('#mode');await tap('[data-variant=narrow]');await tap('#confirm-reset');let m=await p.evaluate(()=>__qa.legal()[0]);await p.locator('#board [data-i="'+m[0]+'"]').focus();await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>document.activeElement.dataset.i),String(m[0]));}
assert.deepEqual(err,[]);await p.close()}
await b.close();console.log(JSON.stringify(out,null,2))
})().catch(e=>{console.error(e);process.exit(1)});
