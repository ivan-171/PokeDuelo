const D=require('./engine.js'),B=require('./bot.js'),R=require('./replay.js'),assert=require('node:assert/strict');
let count=0;const eq=(a,b)=>{assert.deepEqual(a,b);count++};
let archive=[],checked=0,all=[];
for(let rule of ['wide','narrow','siege','shrines'])for(let i=0;i<8;i++){let opener=i%2?'a':'b',s=D.initial(opener,rule),history=[],frames=[s];for(let j=0;j<320&&!D.status(s).over;j++){let m=B.choose(s,s.turn===opener?'normal':'easy',{seed:5311+i*271+j*173,ms:10000}).move;assert.ok(m);history.push(m);s=D.play(s,...m);frames.push(s)}
let end=D.status(s);assert.ok(end.over);
let cfg={matchId:'g-'+rule+'-'+i,rules:rule,opener,history,mode:i%2?'bot':'local',difficulty:'normal',cup:i%3===0?{round:2}:null};let e=R.make(cfg,1700000000000+i);assert.ok(e);let rebuilt=R.validated(e);assert.ok(rebuilt);
eq(rebuilt.length,frames.length);for(let z=0;z<rebuilt.length;z++){eq(D.key(rebuilt[z]),D.key(frames[z]));eq(D.status(rebuilt[z]),D.status(frames[z]));eq(rebuilt[z].last,frames[z].last);eq(rebuilt[z].hold,frames[z].hold);checked++;}
eq(R.validated({...e,winner:e.winner==='a'?'b':'a'}),null);eq(R.frames({...e,history:[[0,100]]}),null);eq(R.frames({...e,history:[...e.history,[0,1]]}),null);
archive=R.insert(archive,e);eq(R.insert(archive,e),archive);if(archive.length>R.MAX)throw Error('archive exceeds limit');all.push(e);}
eq(archive.length,12);eq(archive[0].id,all.at(-1).id);eq(archive.at(-1).id,all.at(-12).id);
eq(R.frames({rules:'narrow',opener:'a',history:[]}),null);eq(R.normalize([null,{},...archive]).length,12);eq(R.make({matchId:'g-x',rules:'narrow',opener:'a',history:[]}),null);
console.log(JSON.stringify({assertions:count,replayedGames:all.length,positions:checked,archiveLimit:archive.length,modes:['wide','narrow','siege','shrines']}));
