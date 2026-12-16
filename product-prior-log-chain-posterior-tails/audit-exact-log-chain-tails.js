"use strict";
// Exact integer geometry only. No posterior numerics or asymptotic inference.
const assert=(p,s)=>{if(!p)throw Error(s)};
const dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n);
const cross=(a,b)=>a.map((_,j)=>a[(j+1)%3]*b[(j+2)%3]-a[(j+2)%3]*b[(j+1)%3]);
function det(M){
  if(M.length===0)return 1n;
  return M[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*
    det(M.slice(1).map(row=>row.filter((_,k)=>k!==j))),0n);
}
const mask=x=>x.reduce((s,v,j)=>s+(v!==0n?(1<<j):0),0);
const pop=x=>x===0?0:1+pop(x&(x-1));
function minima(rays,ell){
  // Each coordinate has one weak sign on all rays, so zero cannot be produced by cancellation.
  assert(rays.every((row)=>row.every((x,j)=>rays.every(q=>x*q[j]>=0n))),"one sign");
  assert(det(rays)!==0n,"full rays linearly independent");
  const m=rays.length, data=[];
  for(let S=0;S<(1<<m);++S){
    const keep=rays.filter(r=>(mask(r)&~S)===0);
    if(keep.some(r=>dot(r,ell)>0n))data.push({S,dim:keep.length,cost:2*pop(S)-keep.length});
  }
  const k=Math.min(...data.map(row=>row.cost));
  const opt=data.filter(row=>row.cost===k),chains=new Map();
  for(const {S} of opt)chains.set(S,1+Math.max(0,...opt.filter(j=>j.S!==S&&(j.S&S)===j.S).map(j=>chains.get(j.S))));
  return {data,opt,k:k===Infinity?null:k,m:Math.max(0,...chains.values())};
}
const A=[[-1n,1n,1n],[1n,-1n,1n],[1n,1n,-2n]];
const R=A.map((_,i)=>cross(A[(i+1)%3],A[(i+2)%3]));
R.forEach((r,j)=>assert(A.every((a,i)=>dot(a,r)===(i===j?4n:0n)),"exact inverse as cofactor"));
const plus=minima(R,[1n,0n,0n]),minus=minima(R,[-1n,0n,0n]),third=minima(R,[0n,0n,1n]);
assert(JSON.stringify(plus.opt)===JSON.stringify([{S:3,dim:1,cost:3},{S:7,dim:3,cost:3}]),"Prop 5.4 plus");
assert(plus.m===2&&minus.k===null&&third.k===3&&third.m===1,"directed tail distinction");
// On an integer lattice, test the exact rationally defined interval endpoints and widths,
// including vanished/degenerate slice, and 2*margin1+margin3=3*(b+w)-b.
let intervals=0, dots=0;
for(let b=1n;b<=36n;b++)for(let z=-b;z<=3n*b;z++){
  const lo= z>2n*b/3n? 2n*z-2n*b : -z;
  // Dividing exactly in the piecewise comparison avoids flooring 2b/3.
  assert(lo===((3n*z>2n*b)?2n*z-2n*b:-z),"piece threshold");
  let count=0n;
  for(let w=-3n*b;w<=3n*b;w++){
    const x=[b,b+w,z], [p,q,r]=A.map(a=>dot(a,x));
    assert(2n*p+r===3n*x[1]-b,"low b2 margin identity");
    const actual=p>=0n&&q>=0n&&r>=0n;
    assert(actual===(z>=0n&&z<=2n*b&&w>=lo&&w<=z),"slice membership");
    if(actual)count++;
    dots++;
  }
  const width=3n*z<=2n*b?2n*z:2n*b-z;
  assert(count===(z>=0n&&z<=2n*b?width+1n:0n),"slice width");
  intervals++;
}
// Different, explicit nested chain of length 3: |c-b|<=z, |d-b|<=v, z+v<=b/2.
// Each ray is dual, up to positive scaling, to one of the five slack forms.
const M=[[-1n,1n,0n,1n,0n],[1n,-1n,0n,1n,0n],
         [-1n,0n,1n,0n,1n],[1n,0n,-1n,0n,1n],[1n,0n,0n,-2n,-2n]];
const Q=[[2n,3n,2n,1n,0n],[2n,1n,2n,1n,0n],
         [2n,2n,3n,0n,1n],[2n,2n,1n,0n,1n],[1n,1n,1n,0n,0n]];
Q.forEach((r,j)=>assert(M.every((a,i)=>i===j?dot(a,r)>0n:dot(a,r)===0n),"five slack rays"));
const higher=minima(Q,[1n,0n,0n,0n,0n]);
assert(higher.k===5&&higher.m===3&&higher.opt.length===4,"two longest chains, length 3");
const flip=[-1n,1n,-1n,1n,-1n];
const higherFlip=minima(Q.map(r=>r.map((v,i)=>v*flip[i])),[-1n,0n,0n,0n,0n]);
assert(JSON.stringify(higher)===JSON.stringify(higherFlip),"mixed signs and oriented target");
console.log(JSON.stringify({prop54Plus:plus,prop54Minus:minus,prop54Third:third,slices:intervals,integerMemberships:dots,independentFiveVariable:higher}));
