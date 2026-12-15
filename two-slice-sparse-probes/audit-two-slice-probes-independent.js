'use strict';
// Independent replay: exact integer rank after deleting probes, separate cut
// enumeration, integer line sums, and exact cyclotomic phase-point identities.
const assert=(t,msg)=>{if(!t)throw Error(msg)};
const make=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function rank(input,n){
  const a=input.map(r=>r.map(BigInt));let k=0;
  for(let c=0;c<n&&k<a.length;c++){
    let j=k;while(j<a.length&&a[j][c]===0n)j++;
    if(j===a.length)continue;
    [a[j],a[k]]=[a[k],a[j]];
    for(j=k+1;j<a.length;j++) if(a[j][c]){
      const x=a[k][c],y=a[j][c];
      for(let h=c;h<n;h++)a[j][h]=x*a[j][h]-y*a[k][h];
      const g=a[j].slice(c).reduce(gcd,0n);
      if(g>1n)for(let h=c;h<n;h++)a[j][h]/=g;
    }
    k++;
  }
  return k;
}
function rectangle(q){return make(q*q,e=>[Math.floor(e/q),q+e%q])}
function band(q){return make(3*q,e=>[Math.floor(e/3),q+(Math.floor(e/3)+e%3)%q])}
function edgeDistRank(q,e){
  const n=2*q, h=make(n,j=>j<q?1:-1), g=make(n,j=>j===0?1:0);
  return rank([h,g,...e.map(([u,v])=>make(n,j=>+(j===u)-(j===v)))],n);
}
function cuts(q,e,k){
  const n=2*q;let best=1e9,bestW;
  const a=make(n,()=>0);
  for(let m=0;m<k**(n-1);m++){
    let t=m,seen=1,bal=1;
    for(let j=1;j<n;j++){
      a[j]=t%k;t=Math.floor(t/k);seen|=1<<a[j];
      if(a[j]===0)bal+=j<q?1:-1;
    }
    if(seen!==(1<<k)-1||(k===2&&bal))continue;
    const c=e.reduce((u,[i,j])=>u+(a[i]!==a[j]),0);
    if(c<best){best=c;bestW=[...a]}
  }
  return [best,bestW];
}
const full3=rectangle(3), ranks=make(1<<9,m=>edgeDistRank(3,full3.filter((_,j)=>m>>j&1)));
let pairs=0;
for(let m=0;m<1<<9;m++){
  const e=full3.filter((_,j)=>m>>j&1);let dist=1e9;
  for(let u=m;;u=(u-1)&m){
    const d=m^u,c=full3.reduce((p,_,i)=>p+(d>>i&1),0);
    if(ranks[u]<6)dist=Math.min(dist,c);pairs++;
    if(!u)break
  }
  assert(dist===Math.min(cuts(3,e,2)[0],cuts(3,e,3)[0]),'all q3 subgraphs');
}
const b=band(5);assert(cuts(5,b,2)[0]===4&&cuts(5,b,3)[0]===5,'q5 cuts');
let deletions=0;
for(let d=0;d<1<<15;d++){
  let c=0;for(let r=d;r;r&=r-1)c++;
  if(c>=4)continue;deletions++;
  assert(edgeDistRank(5,b.filter((_,i)=>!(d>>i&1)))===10,'q5 <4 deletions');
}
assert(edgeDistRank(5,b.filter(([i,j])=>(i===0)===(j===5)))===9,'q5 4 deletion');
const tree=[[1,5],[1,6],[1,7],[1,8],[1,9],[2,5],[3,5],[4,5]];
assert(edgeDistRank(5,tree)===10,'eight sufficiency');
for(let j=0;j<8;j++)assert(edgeDistRank(5,tree.filter((_,k)=>j!==k))===9,'tree minimal');
const mod=(a,p)=>((a%p)+p)%p;
let lineChecks=0;
for(const q of [2,3,4,5,7,11]){
  const add=(a,b)=>q===4?a^b:(a+b)%q;
  const mul=(a,b)=>{if(q!==4)return a*b%q;
    let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&4)a^=7;}return r
  };
  for(let i=0;i<q;i++)for(let j=0;j<q;j++)
    for(let m=1;m<q;m++)for(let s=0;s<q;s++){
      let sum=0; for(let x=0;x<q;x++)sum+=+(x===i)-+(add(mul(m,x),s)===j);
      assert(sum===0,'binary pair nonaxis');lineChecks++;
    }
}
let phasePairs=0,phaseProjections=0;
for(const p of [3,5,7]){
 const zero=(a)=>a.every(x=>x===a[0]); // exact root-of-unity zero test
 for(let x=0;x<p;x++)for(let z=0;z<p;z++)
 for(let u=0;u<p;u++)for(let v=0;v<p;v++){
   const a=make(p,()=>0);
   for(let s=0;s<p;s++){
     const r=mod(2*u-s,p);
     if(mod(2*x-r,p)===s)a[mod(2*v*(u-s)+2*z*(x-r),p)]++;
   }
   if(x===u&&z===v)a[0]-=p;
   assert(zero(a),'Tr(A A)');phasePairs++;
 }
 for(let m=0;m<p;m++)for(let b=0;b<p;b++)
 for(let r=0;r<p;r++)for(let s=0;s<p;s++){
   const a=make(p,()=>0), inv2=(p+1)/2;
   for(let x=0;x<p;x++)if(mod(2*x-s,p)===r)
     a[mod(2*(m*x+b)*(x-s),p)]++;
   a[mod(m*(r*r-s*s)*inv2+b*(r-s),p)]--;
   assert(zero(a),'line sum = scaled chirp projector');phaseProjections++;
 }
}
console.log(JSON.stringify({q3Graphs:ranks.length,q3GraphSubsets:pairs,q5FewerThanFourDeletions:deletions,q5Cuts:[4,5],q5MinProbes:8,lineChecks,phasePairs,phaseProjections}));
