/* Cup tournament: two matches in each variant, mirrored initiative. */
(function(root){
'use strict';
const variants=['narrow','narrow','siege','siege','shrines','shrines'];
const sides=['a','b'],other=x=>x==='a'?'b':'a';
function create(first='a'){return {first:sides.includes(first)?first:'a',round:0,results:[]}}
function info(c){return {variant:variants[c.round],opener:c.round%2?other(c.first):c.first,number:c.round+1,total:variants.length}}
function complete(c){return c.results.length===variants.length}
function ready(c){return c.results.length===c.round+1}
function score(c){let a=0,b=0;for(let r of c.results){if(r.winner==='a')a+=2;else if(r.winner==='b')b+=2;else{a++;b++}}return{a,b}}
function winner(c){if(!complete(c))return null;let p=score(c);return p.a===p.b?'draw':p.a>p.b?'a':'b'}
function record(c,result,ply){if(!result?.over||ready(c)||complete(c))return c;return {...c,results:[...c.results,{round:c.round,variant:variants[c.round],opener:info(c).opener,winner:sides.includes(result.winner)?result.winner:null,reason:result.reason,ply:Math.max(0,Number(ply)||0)}]}}
function advance(c){return !ready(c)||complete(c)?c:{...c,round:c.round+1}}
function validate(c){if(!c||!sides.includes(c.first)||!Number.isInteger(c.round)||c.round<0||c.round>=variants.length||!Array.isArray(c.results)||![c.round,c.round+1].includes(c.results.length))return null;
let reasons=['mate','stalemate','repetition','quiet','breakthrough','siege','shrines'];for(let i=0;i<c.results.length;i++){let r=c.results[i];if(!r||r.round!==i||r.variant!==variants[i]||r.opener!==(i%2?other(c.first):c.first)||!(r.winner===null||sides.includes(r.winner))||!reasons.includes(r.reason)||!Number.isInteger(r.ply)||r.ply<0)return null;}
return{first:c.first,round:c.round,results:c.results.map(r=>({...r}))}}
let api={variants,create,info,complete,ready,score,winner,record,advance,validate};if(typeof module!=='undefined')module.exports=api;else root.PokeCup=api;
})(typeof globalThis!=='undefined'?globalThis:this);
