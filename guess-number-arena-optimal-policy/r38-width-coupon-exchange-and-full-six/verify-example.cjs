'use strict';
const fs=require('fs'),A=require('assert/strict'),E=require('./up/native.cjs');
const rd=p=>JSON.parse(fs.readFileSync(__dirname+'/'+p)),C=rd('up/basis/names-817.json'),R=rd('records/recourse-example.json'),canonical=(k,q,t)=>E.literal(k,q,t),cue=t=>canonical(130,'81605',t),old=t=>canonical(129,'02',t),suffix=y=>y==='0,1'||y==='1,2'?'020':'029';let m=new Map,w=0;
for(let t of C){let y=cue(t),z=canonical(129,suffix(y),t),key=y+'/'+z,v=old(t);if(m.has(key))A.equal(m.get(key),v);m.set(key,v);w+=E.weight(t);}
for(let r of R){let T=C.filter(t=>E.obs(130,'81605',t)===r.y);A.equal(T.length,r.n);for(let [q,loss,conf]of r.candidates){let g=new Map;for(let t of T){let s=canonical(129,q,t),v=g.get(s)||new Map,k=old(t);v.set(k,(v.get(k)||0)+E.weight(t));g.set(s,v);}A.equal(r.W-[...g.values()].reduce((s,f)=>s+Math.max(...f.values()),0),loss);for(let[y,ts]of conf){A(ts.every(t=>T.includes(t)&&E.obs(129,q,t)===y));A.equal(new Set(ts.map(old)).size,ts.length);}}}
A.equal(C.length,817);A.equal(w,844);console.log('G02 conditional two-word palette: 817/817 names, 844/844 mass; all branch counts verified');
