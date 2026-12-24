const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),D=require('./engine.js');
(async()=>{let b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH}),rows=[],prefix=process.argv[2]||'v34';
for(let [width,height] of [[320,568],[393,852],[844,390],[1280,900]]){let p=await b.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:width<1000}),err=[];p.on('pageerror',e=>err.push(e.message));const tap=sel=>width<1000?p.locator(sel).tap():p.locator(sel).click();
await p.goto('file://'+path.resolve(prefix==='before'?'baseline-index.html':'index.html')+'?qa=1');await p.evaluate(()=>document.fonts.ready);let data=[];
const read=(tag)=>p.evaluate(tag=>{let els=['main','main>header','#player-a','#player-b','.arena','#board','#turn','#inspector','#move-log','main>footer','#home','#mode','#flip','#rules','#archive','#reset','#sound'],v={tag,width:innerWidth,height:innerHeight,scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,els:{}};for(let sel of els){let e=document.querySelector(sel),r=e.getBoundingClientRect();v.els[sel]={x:Math.round(r.x),y:Math.round(r.y),w:+r.width.toFixed(1),h:+r.height.toFixed(1),bottom:Math.round(r.bottom)}}let c=document.querySelector('#board .cell').getBoundingClientRect();v.cell={w:c.width,h:c.height};return v},tag);
for(let rule of ['narrow','siege','shrines']){await p.evaluate(()=>localStorage.removeItem('pokeduelo-v1'));await p.reload();
await tap('#mode');await tap('[data-variant='+rule+']');await tap('label:has(input[value=local])');await tap('#confirm-reset');let s=await p.evaluate(()=>__qa.state());
data.push(await read(rule+'-initial'));await p.screenshot({path:prefix+'-'+rule+'-initial-'+width+'.png',animations:'disabled'});
let i=s.b.indexOf(s.turn+'O');await tap('#board [data-i="'+i+'"]');assert.equal(await p.locator('#board .target').count(),D.legal(s,i).length);data.push(await read(rule+'-select'));await p.screenshot({path:prefix+'-'+rule+'-select-'+width+'.png',animations:'disabled'});await tap('#board [data-i="'+D.legal(s,i)[0]+'"]');await tap('#flip');data.push(await read(rule+'-flip'));
}
assert.deepEqual(err,[]);rows.push({width,height,data});await p.close()}
await b.close();console.log(JSON.stringify(rows,null,2))
})().catch(e=>{console.error(e);process.exit(1)});
