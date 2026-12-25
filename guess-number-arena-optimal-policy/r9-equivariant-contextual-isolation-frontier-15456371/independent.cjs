'use strict';
const fs=require('fs'),J=require('./results.json'),G=require('../groups.json'),A=require('../open-large.json'),D=require('../candidate4.json'),F=require('../candidate5.json');
const assert=(b,s)=>{if(!b)throw Error(s)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),wt=t=>[362880,40320,5040,720,120,24,6,2,1,1][t.length],rev=t=>[...t].reverse().join(''),sum=a=>a.reduce((x,y)=>x+y,0),digits='0123456789';
function canon(C){let best=null,trans=null;for(let v of [0,1]){let V=C.map(t=>v?rev(t):t),k=Math.max(...V.map(t=>t.length)),U=[...new Set(V.join(''))];for(let a of V.filter(t=>t.length===k)){function order(s,more){if(more.length){for(let d of more)order(s+d,more.filter(x=>x!==d));return}let map=Object.fromEntries([...s].map((d,i)=>[d,String(i)])),K=V.map(t=>[...t].map(d=>map[d]).join('')).sort().join(',');if(best===null||K<best){best=K;trans=[v,map]}}order(a,U.filter(d=>!a.includes(d)))}}return [best,trans]}
function canonMap(t,[v,m]){return [...(v?rev(t):t)].map(d=>m[d]).join('')}
// Literal window-count vectors, not run encodings.
function reply(t,q){let V=[];for(let k=2;k<=9;k++){let x=0;for(let i=0;i+k<=9;i++)if(t.includes(q.slice(i,i+k)))x++;V.push(x)}return V.join(',')}
function edges(C,q){let R=C.map(t=>reply(t,q)),E=[];for(let i=0;i<C.length;i++)for(let j=0;j<i;j++)if(R[i]===R[j])E.push([i,j]);return E}
function settle(C,q){let B=new Map;for(let t of C){let r=reply(t,q);if(!B.has(r))B.set(r,[]);B.get(r).push(t)}let s=[0,0,0,0];for(let H of B.values()){let W=sum(H.map(wt)),h=Math.max(...H.map(wt));if(2*h>W){s[0]+=2*h-W;s[1]++;s[2]+=H.length-1}else{for(let t of H){let know=[...digits].filter(d=>t.includes(d)),order=Object.fromEntries(know.map(d=>[d,0]));for(let i=0;i<know.length;i++)for(let j=i+1;j<know.length;j++){let a=know[i],b=know[j];order[t.indexOf(a)<t.indexOf(b)?b:a]++}assert(know.sort((a,b)=>order[a]-order[b]).join('')===t,'zero recovery');}s[3]+=H.length}}return s}
const old=require('../r6/results.json'),prev=require('../r7/results.json'),oldrows=new Map(old.rows.map(r=>[r[0],r])),prevrows=new Map(prev.rows.map(r=>[r[0],r])),omit=new Set(D.rows.map(x=>x.idx)),prior=new Map(F.rows.map(r=>[r[0],r[4]]));
const key=(s,i)=>JSON.stringify([s,s==='raw'?i:i.slice(0,2)]),bank=new Map;for(let e of A){let k=key(e.sec,e.id);if(!bank.has(k))bank.set(k,[]);bank.get(k).push(e)}
const catalog=[0,1,2,3].flatMap(i=>fs.readFileSync('../r6/catalog.'+i+'.jsonl','utf8').trim().split('\n').map(JSON.parse));
const aut=(C)=>{let a=C[0],G=[];for(let t of C)for(let r of [false,true]){let p=[...digits],v=r?rev(t):t;for(let i=0;i<a.length;i++)p[+a[i]]=v[i];let m=C.map(s=>{let x=[...s].map(d=>p[+d]).join('');return C.indexOf(r?rev(x):x)});if(m.every(x=>x>=0))G.push([p.join(''),r,m])}return G;};
const mapword=(t,p,v)=>[...(v?rev(t):t)].map(d=>p[+d]).join('');
const refs=new Map(),rows=new Map(J.rows.map(r=>[r[0],r])),used=new Set,seen=new Set,agg=Array(16).fill(0),sym=Array(12).fill(0),edits=[],symRows=[],frmap=new Map(J.classes.map(([k,f],i)=>[k,i]));let caps=0,oldcaps=0,partial=0,nsym=0,remroles=0;
for(let g of G.filter(g=>g.val<g.upper&&!omit.has(g.idx)&&prior.get(g.idx)<g.upper)){
 let o=oldrows.get(g.idx),p=prevrows.get(g.idx),b=p?p[2]:o?o[2]:prior.get(g.idx),u=p?p[3]:o?o[3]:g.upper;if(b===u)continue;
 let {W,m,n}=g,E=(bank.get(key(g.sec,g.id))||[]).filter(e=>e.C.length===n&&e.current===g.old&&e.mass===W&&(g.sec==='raw'||g.id.length<3||e.C.includes(g.id[2])));assert(E.length===m&&E.every(e=>eq(e.C.slice().sort(),g.C)&&e.b===3&&e.M===1016),'phys '+g.idx);for(let e of E){assert(!used.has(e),'disjoint');used.add(e)}
 let C=E[0].C;assert(C.every(t=>wt(t)===1),'unit');let [k,tr]=canon(C);if(!refs.has(k))refs.set(k,[]);refs.get(k).push([g.idx,b,m]);let ci=frmap.get(k),row=rows.get(g.idx),lo=b,hi=u,q=null,tab=[0,0,0,0];
 if(ci!==undefined){assert(row,'missing symmetric');let F=J.classes[ci][1],v=F.opt;let K=k.split(','),color=[];F.orbs.forEach((a,i)=>a.forEach(j=>color[j]=i%2));let inverse=Object.fromEntries(Object.entries(tr[1]).map(([k,v])=>[v,k]));
 // Missing symbol can be any unused digit, as a single outside alphabet.
 let missing=digits.split('').filter(d=>inverse[d]===undefined),unused=digits.split('').filter(d=>tr[1][d]===undefined);missing.forEach((d,i)=>inverse[d]=unused[i]);
 const inv=t=>{let w=[...t].map(d=>inverse[d]).join('');return tr[0]?rev(w):w};
 for(let [x,y,w] of F.points){let B=new Map;for(let t of C){let r=reply(t,inv(w));if(!B.has(r))B.set(r,[]);B.get(r).push(t)}let z=[0,0];for(let H of B.values())if(H.length===1)z[color[K.indexOf(canonMap(H[0],tr))]]++;assert(eq(z,[x,y]),'native frontier '+g.idx)}
 let z=[1,m,m*n,m*b,m*u,m*Math.max(b,v),v>b?m:0,v===b?m:0,v<b?m:0,(Math.max(b,v)-b)*m,(u-Math.max(b,v))*m,v===n?m:0];z.forEach((v,i)=>sym[i]+=v);nsym++; }
 if(row){seen.add(g.idx);let [id,j,l,h,w,cert]=row;lo=l;hi=h;q=w;assert(j===(ci??null)&&lo>=b&&lo<=hi&&hi<=u,'interval '+id);
 if(ci!==undefined){assert(lo===Math.max(b,J.classes[ci][1].opt)&&hi===lo&&cert.length===0,'sym optimum')}
 else if(cert.length){let cap=C.map(()=>0),loss=0;caps+=m;oldcaps+=cert.some(x=>x[0]==='old')?m:0;let par=false;
 for(let [kind,meta,num]of cert){assert(Number.isInteger(num)&&num>0&&num<=4096,'coefficient');let ix=[],cost=[],grade=0;
 if(kind==='front'){let [ki,perm,v,wr,wb,red,blue]=meta,[key,F]=J.classes[ki],U=key.split(','),col=[];assert([...perm].sort().join('')===digits&&typeof v==='boolean'&&wr===1&&wb===1,'weights');F.orbs.forEach((a,i)=>a.forEach(j=>col[j]=i%2));let R=[],B=[];for(let i=0;i<U.length;i++){let j=C.indexOf(mapword(U[i],perm,v));if(j>=0)(col[i]?B:R).push(j)}R.sort((a,b)=>a-b);B.sort((a,b)=>a-b);assert(eq(R,red)&&eq(B,blue),'full intersection');let d=U.length-R.length-B.length;par||=d>0;let best=0;for(let [x,y]of F.points)for(let t=0;t<=d;t++)best=Math.max(best,wr*Math.min(R.length,x+t)+wb*Math.min(B.length,y+d-t));ix=[...R,...B];cost=ix.map(()=>1);grade=R.length+B.length-best;}
 else{assert(kind==='old','old');let [tag,j]=meta;if(tag==='p5'){let [id,ids,ex]=o[6][j],a=catalog[id];assert(!a.word&&canon(ids.map(i=>C[i]))[0]===a.k,'old embedding');ix=ids;cost=ix.map(i=>ex.length?(ex.includes(i)?3:2):1);grade=ex.length?6:a.grade;}else{assert(tag==='p6','prev');let [t,i,ids,param]=p[6][j];assert(t==='margin','prior kind');let [key,_,er]=prev.projections[i],U=key.split(','),[perm,v]=param,S=new Set(U.map(t=>mapword(t,perm,v)));assert(ids.every(i=>S.has(C[i])),'old margin embed');ix=ids;cost=ix.map(()=>1);grade=2*ix.length-U.length-er.opt/wt(U[0]);}}
 assert(grade>0&&new Set(ix).size===ix.length,'grade');for(let i=0;i<ix.length;i++)cap[ix[i]]+=cost[i]*num;loss+=grade*num;}
 assert(cap.every(v=>v<=4096)&&hi===Math.max(b,Math.min(u,n-Math.ceil(loss/4096))),'capacity '+id);partial+=par?m:0;
 }else assert(hi===u,'unchanged hi');
 if(q){assert(lo>b&&q.length===9,'edit');for(let e of E){let word=[...q].map(d=>e.role[+d]).join(''),s=settle(e.phys,word);assert(s[0]===lo,'native '+id);s.forEach((x,i)=>tab[i]+=x);edits.push({id,sec:e.sec,history:e.id,word,score:s})}}else assert(lo===b,'attainment');
 }
 if(lo<hi)remroles++;
 let z=[1,m,n*m,b*m,u*m,lo*m,hi*m,q?1:0,q?m:0,q?n*m:0,q?b*m:0,q?lo*m:0,...tab.slice(1),lo===hi?m:0];z.forEach((x,i)=>agg[i]+=x);
}
assert(used.size===1887&&seen.size===J.rows.length&&refs.size===1231&&nsym===354&&remroles===933&&eq(agg,J.sum)&&eq(sym,J.sym),'total '+JSON.stringify([agg,sym,refs.size,nsym,remroles]));assert(caps===80&&oldcaps===12&&partial===39,'caps totals');
let i=0;for(let [j,[k,r]]of [...refs].entries()){let C=k.split(','),G=aut(C);if(G.length===1)continue;assert(J.census[i][0]===j&&J.classes[i][0]===k,'census mapping');symRows.push([k,G,r]);i++}assert(i===321,'321');
fs.writeFileSync('sym-input.json',JSON.stringify(symRows));fs.writeFileSync('independent-edits.json',JSON.stringify(edits));let out={agg,sym,caps,oldcaps,partial,remroles,classes:refs.size,remaining:1887-agg[15],candidate:15456156+agg[5]-agg[3],section:[1192626+agg[5]-agg[3],1209917+agg[6]-agg[4]]};fs.writeFileSync('independent-summary.json',JSON.stringify(out,null,2));console.log(out);
