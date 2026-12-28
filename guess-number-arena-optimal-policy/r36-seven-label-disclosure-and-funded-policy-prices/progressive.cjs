'use strict';
const {score,part,L,wt,pop}=require('./lattice.cjs'), assert=require('node:assert/strict');
const byK=Array.from({length:8},()=>[]);for(let p of part)byK[p.length].push(p);
const val=p=>score(p,5),max=byK.map(s=>Math.max(...s.map(val))),refines=(p,q)=>p.every(a=>q.some(b=>(a&b)===a)),code=p=>p.join('.');
let best3=byK[3].find(p=>val(p)===max[3]),best4=byK[4].find(p=>val(p)===max[4]),max4After3=Math.max(...byK[4].filter(p=>refines(p,best3)).map(val)),max3Before4=Math.max(...byK[3].filter(p=>refines(best4,p)).map(val));
const next=new Map();for(let k=1;k<7;k++)for(let p of byK[k])next.set(code(p),byK[k+1].filter(q=>refines(q,p)));
let chains=0,summin=1e9,wmin=1e9,counts=0,both=0,ex=[],pairs=new Map();function walk(p,path,reg){let k=p.length,r=max[k]-val(p);path=[...path,p];reg=[...reg,r];if(k===7){chains++;let s=reg.reduce((a,b)=>a+b),w=Math.max(...reg);summin=Math.min(summin,s);if(w<wmin){wmin=w;counts=0;}if(w===wmin)counts++;let key=[w,s].join(':');if(!pairs.has(key))pairs.set(key,{w,s,n:0,ex:path,reg});pairs.get(key).n++;return;}for(let q of next.get(code(p)))walk(q,path,reg);}walk([127],[],[]);
let efficient=[...pairs.values()].filter(x=>![...pairs.values()].some(y=>y.w<=x.w&&y.s<=x.s&&(y.w<x.w||y.s<x.s)));
console.log(JSON.stringify({best3,best4,max4After3,max3Before4,chains,minimumWorstRegret:wmin,nWorst:counts,minimumTotalRegret:summin,pareto:efficient},null,2));
