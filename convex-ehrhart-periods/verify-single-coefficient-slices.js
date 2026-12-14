'use strict';
// Standalone regression of the all-dimension single-coefficient construction.
// Integer horizontal coordinate slices are counted directly, not by the
// zonotope expansion used to prove the general formula.
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const fl=(x,d)=>(x>=0n||x%d===0n)?x/d:x/d-1n;
const ce=(x,d)=>-fl(-x,d);
const C=(x,k)=>{if(x<BigInt(k)||k<0)return 0n;let b=1n;for(let j=1;j<=k;j++)b=b*(x-BigInt(j)+1n)/BigInt(j);return b;};
function test(p0,i,k,n0){
 const p=BigInt(p0),n=BigInt(n0),q=p*p-p+1n,L=2n*q+1n,D=q+1n,j0=i-2;
 const g=L+1n,T=j0>=0?g**BigInt(j0+1):1n,TC=T*D;
 const sigma=k>0?Array.from({length:n0+1},(_,s)=>[BigInt(s),C(n-BigInt(s)+BigInt(k-1),k-1)]):[[n,1n]];
 let ans=0n;
 for(let zl=0n;zl<=(i>=2?n*T:0n);zl++){
  let multiplicity=1n;
  for(let j=1;j<=j0;j++){
   const c=g**BigInt(j)*zl;
   multiplicity*=n+1n+fl(c,T)-ce(c,T);
  }
  const tz=zl*D;
  for(const [ss, ways] of sigma){
   for(let y=-D*n-ss/p;y<=q*ss/p;y++){
    const lam=-y*T,sig=ss*TC;
    const a=q*min(n*TC,lam+sig),u=a+min(lam,tz),v=-a+max(-lam,tz-n*TC);
    const cap2=fl((q-1n)*(q*ss-p*y),q-p),cap1=q*ss-y;
    const hi=min(fl(u,TC),min(cap1,cap2)),lo=max(ce(v,TC),max(-cap1,-cap2));
    if(hi>=lo)ans+=(hi-lo+1n)*multiplicity*ways;
   }
  }
 }
 let epyr=0n;
 for(let h=0n;h<=n/p;h++)epyr+=C(n-p*h+BigInt(k),k);
 return ans-L*g**BigInt(i-1)*n**BigInt(i)*epyr;
}
const tests=[[2,1,3],[2,2,2],[2,3,1],[2,3,2],[3,2,2],[3,3,0]];
const ans=[];
for(const [p,i,k] of tests){
 const N=i+k+1,r=Array.from({length:N+4},(_,n)=>test(p,i,k,n));
 let d=r;for(let j=0;j<=N;j++)d=d.slice(1).map((v,h)=>v-d[h]);
 if(d.some(x=>x!==0n))throw Error('non-polynomial remainder: '+[p,i,k]);
 ans.push({p,degree:i,dimension:N,samples:r.length});
}
console.log(ans);