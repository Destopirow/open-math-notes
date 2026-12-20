'use strict';
const assert=require('node:assert/strict');
const J=[0,1,2,3], chi=x=>1-2*((x^(x>>1))&1),X=J.map(a=>J.map(b=>chi(a&b)),),T={};
const wOK=w=>Number.isInteger(w)&&w>=0&&w<=36&&![0,1,2,32,35,36].includes(w);
for(let p=-8;p<=8;p+=2){let rec={};
for(let c=-9;c<=9;c+=2)for(let u=-8;u<=8;u+=2)for(let v=-8;v<=8;v+=2){
 let row=[6,c,u,v],z=(p*p+24*p+row.reduce((s,x)=>s+x*x,0)-37)/6;
 if(z%2||Math.abs(z)>6)continue;
 if(J.some(t=>{let q=row.reduce((s,x,i)=>s+x*chi(i&t),0);return !wOK((253-p*p-4*p*q-q*q)/12)}))continue;
 if(J.slice(1).some(t=>{let [i,j]=[1,2,3].filter(i=>i!==t),k=((2*p+6)*row[t]+row[i]*row[j])/3;return k%2||Math.abs(k)>(t===1?14:8)}))continue;
 (rec[[z,u,v].join(',')]??=[]).push(c);
}T[p]=rec;}
function comps(n){let out=[],s=[];function f(k){if(s.length===3){out.push([...s,k]);return;}for(let i=0;i<=k;i++){s.push(i);f(k-i);s.pop();}}f(n);return out;}
const fft=a=>X.map(row=>a.reduce((s,v,i)=>s+v*row[i],0));
const Ks=comps(6).filter(a=>a[0]===0).map(k=>[k,fft(k)]);
const Ms=comps(10).filter(a=>a[0]===1&&fft(a).slice(1).every(p=>Object.keys(T[p]||{}).length));
const Qs=comps(8).map(a=>[a,fft(a)]);
let valid=0,no=0,tight=0,signTrials=0,slack=0, survivors=0;
for(let M of Ms){let p=fft(M);for(let [K,z] of Ks)for(let [U,u] of Qs)for(let [V,v] of Qs){
 let list=J.slice(1).map(i=>T[p[i]][[z[i],u[i],v[i]].join(',')]);if(list.some(x=>!x))continue;
 for(let a of list[0])for(let b of list[1])for(let c of list[2]){
  let cc=[9,a,b,c],C=fft(cc).map(x=>x/4);if(!C.every(x=>Number.isInteger(x)&&x>=0))continue;
  let Z=[[14],[8],[8]];for(let i=1;i<4;i++){let b=2*p[i]+6;Z[0].push((b*cc[i]+u[i]*v[i])/3);Z[1].push((b*u[i]+cc[i]*v[i])/3);Z[2].push((b*v[i]+cc[i]*u[i])/3);}
  let E=Z.map(s=>fft(s).map(x=>x/4));if(!E.every(a=>a.every(x=>Number.isInteger(x)&&x>=0)))continue;
  valid++;
  let min=[...M.slice(1),...C,...U,...V].reduce((z,n)=>{let l=n>>1,h=n-l;return z+(l*(l-1)+h*(h-1))/2;},0);
  if(min>10){no++;continue;}if(min<10){slack++;continue;}tight++;
  let m=M.slice().map((n,i)=>i===0?-1:0),q=[-4,0,0,0,...Array(12).fill(0)],active=[];
  for(let i=1;i<4;i++)if(M[i]&1)active.push([m,i]);
  for(let [i,n] of [...C,...U,...V].entries())if(n&1)active.push([q,4+i]);
  for(let a=0;a<1<<active.length;a++){
   active.forEach(([s,i],j)=>s[i]=1-2*(a>>j&1));signTrials++;
   if([...Array(16).keys()].every(t=>{
    let pp=m.reduce((s,x,i)=>s+x*chi(t&i),0),qq=q.reduce((s,x,i)=>s+x*(1-2*(((t&i)^((t&i)>>1)^((t&i)>>2)^((t&i)>>3))&1)),0);
    return wOK((253-pp*pp-4*pp*qq-qq*qq)/12);
   }))survivors++;
  }
 }
}}
assert.deepEqual([valid,no,tight,signTrials,slack,survivors],[4540,3184,1356,21696,0,0]);
console.log(JSON.stringify({valid,no,tight,signTrials,slack,survivors}));