'use strict';
const assert=require('node:assert/strict');
const fmt=o=>JSON.stringify(o,(_,v)=>typeof v==='bigint'?String(v):v);
function root(n,k){
 let a=0n,b=1n;while(b**k<=n)b*=2n;
 while(b-a>1n){const m=(a+b)/2n;if(m**k<=n)a=m;else b=m;}
 assert.ok(a**k<=n&&(a+1n)**k>n);return a;
}
const round=(a,b)=>(2n*a+b)/(2n*b);
function intervalSum(n,k,L,U){
 const W=U-L+1n, base=k*L+k*(k-1n)/2n;
 assert.ok(1n<=k&&k<=W&&base<=n&&n<=base+k*(W-k));
 const E=n-base, q=E/k,r=E%k;
 const z=[];if(k>r)z.push([L+q,k-r]);
 if(r>0n)z.push([L+q+k-r+1n,r]);
 let count=0n,sum=0n,p=L-1n;
 for(const [a,len] of z){assert.ok(len>0n&&a>p&&a+len-1n<=U);p=a+len-1n;sum+=a*len+len*(len-1n)/2n;count+=len;}
 assert.equal(count,k);assert.equal(sum,n);return z;
}
function check(n) {
 const u=root(n,2n),v=root(n,3n),T=u*v*v;
 assert.ok(v>=4096n);
 let min=0n,max=0n,stripCount=0n,pieces=0n,areas=0n,lastw=0n;
 for(const b of [2n,4n,6n]){
  const L=b*u,U=L+u-1n,k=round(2n*n,L+U);
  const ws=intervalSum(n,k,L,U);
  let measured=0n;
  for(const [p,l] of ws)for(let w=p;w<p+l;w++){
   assert.ok(w>lastw);lastw=w;
   const m=round(T,w),kH=round(n,m),hs=intervalSum(n,kH,m-8n*v,m+8n*v);
   stripCount++;measured+=w;pieces+=kH;areas+=2n*w*n;
   for(const [h,M] of hs){
    assert.ok(h>7n*u);
    const lo=2n*w*h,hi=2n*w*(h+M-1n);
    assert.ok(lo>=2n*T-119n*u*v&&hi<=2n*T+119n*u*v);
    min=min===0n||lo<min?lo:min;max=hi>max?hi:max;
   }
  }
  assert.equal(measured,n);
 }
 assert.equal(areas,6n*n*n);assert.ok(max-min<=238n*u*v);
 return {n,u,v,stripCount,pieces,min,max,defect:max-min};
}
for(const n of process.argv.slice(2).map(BigInt).concat(process.argv.length===2?[4096n**3n,4097n**3n-1n,100000000000n]:[]))console.log(fmt(check(n)));