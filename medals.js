/* Read-only achievements derived from the genuine accumulated scores. */
(function(root){
'use strict';
const modes=['narrow','siege','shrines'],levels=['easy','normal','hard'];
const ruleKey=r=>r==='wide'?'narrow':r;
const count=v=>Number.isSafeInteger(v)&&v>=0?v:0;
function pair(cfg,rule,level){const r=ruleKey(rule);if(!modes.includes(r)||!levels.includes(level))return {a:0,b:0};let p=r==='narrow'?cfg.botScores?.[level]:cfg.variantScores?.[r]?.bot?.[level];return {a:count(p?.a),b:count(p?.b)}}
function collection(cfg){let entries=modes.flatMap(rule=>levels.map(level=>{let p=pair(cfg,rule,level);return {rule,level,wins:p.a,losses:p.b,earned:p.a>0,id:rule+'-'+level}}));let total=entries.filter(e=>e.earned).length,next=levels.flatMap(level=>entries.filter(e=>e.level===level)).find(e=>!e.earned)||null;return {entries,total,next,complete:total===9}}
function newlyEarned(before,after,{rule,level,mode,cup,winner}){rule=ruleKey(rule);if(mode!=='bot'||cup||winner!=='a'||!modes.includes(rule)||!levels.includes(level))return null;if(pair(before,rule,level).a!==0||pair(after,rule,level).a!==1)return null;return collection(after).entries.find(e=>e.rule===rule&&e.level===level)||null}
const api={modes,levels,pair,collection,newlyEarned};if(typeof module!=='undefined')module.exports=api;else root.PokeMedals=api;
})(typeof globalThis!=='undefined'?globalThis:this);
