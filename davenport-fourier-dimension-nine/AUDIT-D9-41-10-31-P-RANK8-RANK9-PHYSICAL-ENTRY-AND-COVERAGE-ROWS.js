'use strict';
const bad=new Set([0,1,2,32,35,36]);
const sign=(h,x)=>{let r=h&x,p=0;while(r){p^=1;r&=r-1}return p?-1:1};
const wt=x=>{let b=0;while(x){b++;x&=x-1}return b};
const range=(m)=>Array.from({length:m+1},(_,i)=>2*i-m);
const w=(p,q)=>(253-p*p-4*p*q-q*q)/12;
const allowed=t=>Number.isInteger(t)&&0<=t&&t<=36&&!bad.has(t);
const count={};for(const mass of [[14,17,14,22],[15,16,20,16]]){const [A,B,U,W]=mass;let info={};for(const p of range(10)){let c=0;
for(const a of range(A))for(const b of range(B)){
const u=(p*p+4*p*a+a*a+b*b-37)/6,v=(2*p+a)*b/3;
const s=w(p,a+b),t=w(p,a-b);
const physical1=range(U).includes(u)&&range(W).includes(v)&&!bad.has((36-u-v)/2)&&!bad.has((36-u+v)/2);
const uu=36-s-t,vv=t-s;
const physical2=allowed(s)&&allowed(t)&&range(U).includes(uu)&&range(W).includes(vv);
if(physical1!==physical2)throw Error('different inlet row');if(physical1){if(u!==uu||v!==vv)throw Error('sign');c++}
}info[p]=c}count[A]=info}
const P9={};for(const p of [8,6,4,2,0])P9[p]=range(31).filter(q=>allowed(w(p,q))).map(q=>[q,w(p,q)]);
if([8,6,4,2,0].map(p=>P9[p].length).join()!=='8,12,10,10,10'||!P9[8].some(q=>q[1]===33))throw Error('P9 rows');
const models={};for(const c of [4,6,8,10]){let P=[0,...Array.from({length:c-2},(_,i)=>1<<i),(1<<(c-2))-1,...Array.from({length:10-c},(_,i)=>1<<(c-2+i))];const pick=[...Array.from({length:Math.min(10-c,3)},(_,i)=>[c-2+i,0])];if(c>=8)for(let i=1;i<=4;i++)pick.push([i,1]);const chi=pick.map(([leaf,star])=>(1<<leaf)^(star?1:0));
let obs=Array.from({length:1<<chi.length},(_,h)=>{let Q=0;for(let i=0;i<chi.length;i++)if(h>>i&1)Q^=chi[i];return P.reduce((z,x)=>z+sign(Q,x),0)});
const col=Math.min(10-c,3);for(let h=0;h<obs.length;h++){const r=wt(h>>col);if(obs[h]!==10-2*(wt(h&((1<<col)-1))+r+(r%2)))throw Error('physical P geometry')}
models[c]={P,chi,range:[Math.min(...obs),Math.max(...obs)]}}
console.log(JSON.stringify({physicalRows:count,P9,models},null,2));
