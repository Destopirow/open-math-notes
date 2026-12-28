'use strict';
const {T,E}=require('./targets.cjs'),fs=require('fs'),A=require('node:assert/strict');let hist=Array(34).fill(0),total=0,collisions=0;let colors=T.S.map(z=>z[2]),gs=new Map();function brute(q){let g=new Map();for(let[i,t]of T.C.entries()){let v=q.length?+E.literal(138,q,t):0;if(!g.has(v))g.set(v,[0,0,0,0,0,0,0]);g.get(v)[colors[i]]++;}let e=47-[...g.values()].reduce((s,a)=>s+Math.max(...a),0);return e;}
function enumerate(q){hist[brute(q)]++;total++;if(q.length===4)return;for(let d of '012345678')if(!q.endsWith(d))enumerate(q+d);}enumerate('');A.equal(total,5266);let r=fs.readFileSync('records/lcs-toy.tsv','utf8').trim().split('\n').slice(1);for(let l of r){let[,e,n]=l.split(' ').map(Number);A.equal(hist[e],n);}
for(let q of ['','97','300','40119','944291','60887031','991244421']){let t=q.replace(/9/g,'').replace(/(.)\1+/g,'$1');for(let n of T.C)A.equal(E.obs(138,q,n),E.obs(138,t,n));}
for(let [x,y]of [['20','11'],['0','1']]){let S=T.S.filter(z=>''+T.labels[z[2]]===x||''+T.labels[z[2]]===y).map(z=>z[0]);A(S.length>0);}
console.log('Independent literal 5,266 reduced scoring words and their seven-label error histogram: PASS.');
