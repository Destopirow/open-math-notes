'use strict';
const F=[1];for(let i=1;i<=9;i++)F[i]=i*F[i-1];
function pop(n){n-=n>>>1&0x55555555;n=(n&0x33333333)+(n>>>2&0x33333333);return ((n+(n>>>4)&0x0f0f0f0f)*0x01010101)>>>24}
function ftable(seg,n){let f=new Float64Array(n+1),j=0;for(let [w,s]of seg)for(let a=0;a<w&&j<n;a++,j++)f[j+1]=f[j]+s;for(;j<n;j++)f[j+1]=f[j];return f;}
function canon(s){let v=new Int8Array(9).fill(-1),u=0,k='';for(let x of s){let i=+x;if(v[i]<0)v[i]=u++;k+=v[i]}return [k,u]}

function single(D){
 const fs=[null,...D.out.map(x=>ftable(x.seg,40320))],top=Array(10).fill(0),wit=Array(10).fill(null);let n=0,leaves=0;
 function test(q,r){
  n++;let h=Array(10).fill(0),p=Array(8).fill(0),w=F[8]/F[r];
  for(let i=0;i<q.length;i++)p[+q[i]]|=1<<i;
  function visit(U,S){
   if(!U){h[pop(S)]+=w;leaves++;return;}
   for(let t=U;t;t&=t-1){let x=t&-t,i=31-Math.clz32(x),u=S|p[i];visit(U^x,u&~(u-((S<<1)|1)));}
  }visit((1<<r)-1,0);
  for(let a=Math.max(1,q.length);a<=9;a++){let f=fs[a],z=h.reduce((s,x)=>s+f[x],0);
   if(z>top[a]){top[a]=z;wit[a]={q:[...q].map(i=>'12345679'[+i]).join('')+'8'.repeat(a-q.length),h:h.slice(0,a+1)};}}
 }
 function go(q,r){test(q,r);if(q.length<9)for(let j=0;j<Math.min(8,r+1);j++)go(q+j,Math.max(r,j+1));}
 go('',0);return {top,wit,n,leaves};
}
if(typeof require==='function'&&require.main===module){
 const fs=require('node:fs'),A=require('node:assert/strict'),D=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
 const v=single(D);A.equal(v.n,26442);A.equal(v.leaves,7322826);A.equal(Math.max(...v.top),165441076584);console.log(JSON.stringify(v));
}
