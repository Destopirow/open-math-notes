'use strict';
let D=require('./candidate4.json'),C=D.rows.find(r=>r.idx===58684).C, alph=[...C[0]].sort().join('');alph+=[...'0123456789'].find(d=>!alph.includes(d));
let tri='365', n=C.length, live=C.map(t=>t.includes(tri)), ok=(b,s)=>{if(!b)throw Error(s)};
function mask(t,q){let m=0;for(let i=0;i<q.length-1;i++)if(t.includes(q.slice(i,i+2)))m|=1<<i;return m}
function runs(m,n){let h=[];for(let i=0;i<n;){if(!(m>>i&1)){i++;continue}let j=i+1;while(j<n&&m>>j&1)j++;h.push(j-i);i=j}return h.sort((a,b)=>a-b)}
function hist(m){return runs(m,4).reduce((a,x)=>a+9**(x-1),0)}
function carry(m,right){let n=0;for(let i=0;i<4;i++){if(!(m>>(right?i:3-i)&1))break;n++}return n}
function bank(right){let raw=new Map,features=new Map;for(let x of alph)for(let y of alph)for(let z of alph){let w=right?tri.slice(1)+x+y+z:x+y+z+tri.slice(0,2),m=C.map(t=>mask(t,w)),k=m.join(',');raw.set(k,w);
let a=m.map(hist),f=a.map(x=>x-a[0]).join(',')+'|'+m.map((m,i)=>live[i]?carry(m,right):0).join(',');if(!features.has(f))features.set(f,{w,m});}return {raw:raw.size,rows:[...features.values()]}}
let L=bank(false),R=bank(true);ok(L.raw===316&&R.raw===285&&L.rows.length===269&&R.rows.length===244,'bank counts');
let label=Array.from({length:256},(_,m)=>runs(m,8).join(',')),P=n*(n-1)/2,bits=Math.ceil(P*R.rows.length/32);
function mk(w){let m=C.map(t=>mask(t,w)),a=new Uint32Array(bits),count=0;for(let j=0;j<R.rows.length;j++){let b=R.rows[j].m,p=j*P;let s=m.map((x,i)=>label[x|b[i]<<4]);for(let x=0;x<n;x++)for(let y=x+1;y<n;y++,p++)if(s[x]===s[y]){a[p>>>5]|=1<<(p&31);count++}}return {a,count}}
function subset(a,b){for(let i=0;i<a.length;i++)if(a[i]&~b[i])return false;return true}
let l=L.rows.map(x=>mk(x.w)),classes=new Set(l.map(x=>Buffer.from(x.a.buffer).toString('base64'))).size,non=l.filter((x,i)=>!l.some((y,j)=>i!==j&&y.count<x.count&&subset(y.a,x.a))).length;
let x=mk('11036'),y=mk('10336');ok(x.count===57903&&y.count===57907&&subset(x.a,y.a)&&!subset(y.a,x.a),'strict bitwise domination');
let cf=D.carryExample,full=[cf.t0,cf.t].flatMap(t=>[cf.q1,cf.q2].map(q=>runs(mask(t,q+cf.z),8).join(',')));ok(JSON.stringify(full)===JSON.stringify(['2,2,2','1,2,3','1,2,3','1,2,3']),'carry counterexample');
ok(classes===269&&non===266,'contextual classes');
console.log(JSON.stringify({raw:[L.raw,R.raw],safe:[L.rows.length,R.rows.length],classes,non,strict:[x.count,y.count],carry:full},null,2))
