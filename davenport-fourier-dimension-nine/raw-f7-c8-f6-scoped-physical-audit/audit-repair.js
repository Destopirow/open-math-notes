'use strict';
const H=8,V=Array.from({length:H},(_,i)=>i),mod=x=>(x%3+3)%3,ww=(c,x)=>((c&x)^((c&x)>>1)^((c&x)>>2))&1?-1:1;
function arrays(total,cap,n=H){let out=[],a=[];function go(s){if(a.length===n){if(!s)out.push(a.slice());return}for(let i=Math.max(0,s-cap*(n-a.length-1));i<=Math.min(cap,s);i++){a.push(i);go(s-i);a.pop()}}go(total);return out}
function rank(a){let s=new Set(),o=a.findIndex(Boolean);s.add(0);for(let i of V)if(a[i])for(let x of [...s])s.add(x^i^o);return s.size}
let aff=[];for(let a=1;a<8;a++)for(let b=1;b<8;b++)if(a!==b)for(let c=1;c<8;c++)if(![a,b,a^b].includes(c))for(let d of V)aff.push(V.map(x=>d^(x&1?a:0)^(x&2?b:0)^(x&4?c:0)));
function shapes(m){let use=new Set(),out=[];for(let x of arrays(m,8)){let k=x.join('');if(use.has(k))continue;out.push(x);for(let a of aff)use.add(a.map(i=>x[i]).join(''));}return out}
const hat=x=>V.map(c=>x.reduce((s,v,i)=>s+v*ww(c,i),0));const dot=(a,b,i)=>V.reduce((p,x)=>p+a[x]*b[x^i],0);
let Z=arrays(10,8).filter(a=>rank(a)===8);
const counts={};
function physical(a,x,Y,b,d,mq) {
 const entry=counts[mq]??=(Array(4).fill(0));entry[0]++;
 const F=a.concat([4,0,0,0,0,0,0,0]), Q=x.concat(Y), B=b.concat(d), idx=Array.from({length:16},(_,i)=>i);
 const con=(U,V,k)=>idx.reduce((s,i)=>s+U[i]*V[i^k],0);
 const fq=idx.map(k=>con(F,F,k)+con(Q,Q,k));
 let P=idx.map(()=>0);
 function seek(i,rem,first) {
   if(i===8 && (mq===4?first<2||first>4:first<1||first>5))return false;
   if(i===16){
      if(rem!==0)return false;
      entry[1]++;
      const C=B.map((t,j)=>t-2*P[j]), opposite=P.map((w,j)=>w+2*C[j]);
      if(!idx.every(k=>{let t=con(Q,opposite,k)-16;return t>=0 && t%3===0;}))return false;
      entry[2]++;
      if(!idx.every(k=>{let t=fq[k]+con(P,P,k)+4*con(P,C,k)+con(C,C,k)-32-(k===0?37:0);return t>=0&&t%6===0;}))return false;
      entry[3]++;
      return true;
   }
   for(let q=Math.max(0,B[i]-8);q<=Math.min(rem,Math.floor(B[i]/2));q++){
     P[i]=q;if(seek(i+1,rem-q,first+(i<8?q:0)))return true;
   }
   return false;
 }
 return seek(0,6,0);
}
function low(a,x,mq,Y){
let A=hat(a).map(mod),X=hat(x).map(mod),active=V.slice(1).filter(i=>A[i]!==0&&X[i]===0),v=0;
for(let mask=0;mask<1<<active.length;mask++){
let U=V.map(()=>0),W=V.map(()=>0);active.forEach((i,k)=>{U[i]=(mask>>k&1)?1:2;W[i]=mod(-A[i]*U[i]);});
for(let m=8;m<=12;m++){if(mq!==5 && m!==10)continue;if(mq===5 && m===10)continue;U[0]=m;W[0]=20-m;let r=hat(U).map(v=>mod(2*v)),s=hat(W).map(v=>mod(2*v));let R=m-r.reduce((a,b)=>a+b,0),S=20-m-s.reduce((a,b)=>a+b,0);if(R<0||S<0||R%3||S%3)continue;
for(let q of arrays(R/3,5)){let b=r.map((t,i)=>t+3*q[i]);if(b.some(t=>t>16))continue;let min=V.map(i=>Math.max(0,Math.ceil((16-dot(a,b,i)-4*s[i])/12)));let rem=S/3-min.reduce((a,b)=>a+b,0);if(rem<0)continue;for(let z of arrays(rem,5)){let d=s.map((t,i)=>t+3*(min[i]+z[i]));if(d.some(t=>t>16))continue;if(V.every(i=>dot(a,d,i)+4*b[i]>=16)&&physical(a,x,Y,b,d,mq))return true;}}
}}
return false}
function solve(m){let out=[],size=0;for(let x of shapes(m)){let first=0,both=0,end=0;for(let a of Z){let y=V.map(i=>{let t=8-dot(a,x,i),r=mod(t);return r+3*Math.max(0,Math.ceil((t-4*r)/12));});if(y.some(t=>t>8))continue;let rem=13-m-y.reduce((p,q)=>p+q,0);if(rem<0||rem%3)continue;let lowv;
for(let d of arrays(rem/3,2)){let Y=y.map((t,i)=>t+3*d[i]);if(Y.some(t=>t>8))continue;first++;if(!V.every(i=>{let q=dot(a,Y,i)+4*x[i]-8;return q>=0&&q%3===0}))continue;both++;if(m>=4){lowv=low(a,x,m,Y);if(lowv)end++;}}}out.push([x,first,both,end]);}return [m,Z.length,out]}
let data=[4,6].map(solve);console.log(JSON.stringify({data,counts}));