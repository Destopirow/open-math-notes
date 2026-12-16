"use strict";
// Independent BigInt replay of geometry, conditional polynomial evaluation, and prefix deletion.
const assert=(b,s)=>{if(!b)throw Error(s)};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]], add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1], cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
const norm2=a=>dot(a,a);
function det(A){
  if(A.length===0)return 1n;
  return A[0].reduce((s,x,i)=>s+(i%2?-1n:1n)*x*det(A.slice(1).map(r=>r.filter((_,j)=>i!==j))),0n);
}
function grid(n){const X=[];for(let r=1;r<=n;++r)for(let i=1;i<=r;++i)for(let j=1;j<=r;++j)
    if(Math.max(i,j)===r)X.push([BigInt(i),BigInt(j)]);
  return X;
}
const matching=[[0,1,2,3],[0,2,1,3],[0,3,1,2]];
function assertedType(A){
  const u=sub(A[1],A[0]);
  if(A.slice(2).every(x=>cross(u,sub(x,A[0]))===0n))return 1;
  if(det(A.map(x=>[1n,...x,norm2(x)]))!==0n)return 0;
  return matching.some(([i,j,k,l])=>cross(sub(A[j],A[i]),sub(A[l],A[k]))===0n&&
    dot(sub(add(A[i],A[j]),add(A[k],A[l])),sub(A[j],A[i]))===0n)?2:3;
}
function independentType(A){
  let found=false;
  for(let k=0;k<4;k++){
    const i=(k+1)%4,j=(k+2)%4,l=(k+3)%4;
    const u=sub(A[i],A[k]),v=sub(A[j],A[k]),w=sub(A[l],A[k]),d=cross(u,v);
    if(d===0n)continue; 
    const ox=norm2(u)*v[1]-norm2(v)*u[1], oy=u[0]*norm2(v)-v[0]*norm2(u);
    if(ox*w[0]+oy*w[1]!==d*norm2(w))return 0;
    found=true;break;
  }
  if(!found)return 1;
  // Reflect around perpendicular bisector of the first pair using rational formula,
  // test whether the other pair is interchanged (rather than both fixed).
  for(const [i,j,k,l] of matching) {
    const e=sub(A[j],A[i]), mid2=add(A[i],A[j]), D=norm2(e);
    const factor=dot(sub(add(A[k],A[k]),mid2),e);
    if(A[k].every((x,h)=>D*x-factor*e[h]===D*A[l][h]))return 2;
  }
  return 3;
}
function bad(X){
  const a=[[],[],[],[]];let checks=0;
  for(let i=0;i<X.length;++i)for(let j=i+1;j<X.length;++j)
  for(let k=j+1;k<X.length;++k)for(let l=k+1;l<X.length;++l){
    const I=[i,j,k,l], A=I.map(x=>X[x]),t=assertedType(A);
    assert(t===independentType(A),"class cross-check");
    a[t].push((1<<i)|(1<<j)|(1<<k)|(1<<l));++checks;
  }
  return {a,checks};
}
const small=grid(3), s=bad(small), medium=bad(grid(5));
const U=s.a.slice(1).flat(), N=small.length, total=1<<N;
const den=small.map(([x,y])=>8n*(x>y?x:y));
const rDen=den.reduce((x,y)=>x*y,1n);
const selected=(raw,I)=>(raw&I)===I;
function survivors(raw,maxIndex,tuples){
  let del=0;for(const I of tuples)if(I<=(1<<maxIndex)-1&&selected(raw,I))del|=1<<(31-Math.clz32(I));
  return raw&~del;
}
let prefixChecks=0;
for(let m=0;m<total;m++){
  const survivor=survivors(m,N,U);
  assert(U.every(I=>!selected(survivor,I)),"surviving bad tuple");
  for(const n of [1,2,3]) {
    const restricted=(1<<(n*n))-1;
    assert((survivor&restricted)===survivors(m&restricted,n*n,U),"prefix restriction");
    ++prefixChecks;
  }
}
const polys=[Array.from({length:N},(_,j)=>1<<j),...s.a.slice(1)];
const prod=(arr)=>arr.reduce((a,b)=>a*b,1n);
let expectationChecks=0;
for(let j=0;j<=5;j++)for(let z=0;z<(1<<j);z++){
  const P=(1<<j)-1,D=prod(den.slice(j));
  function monomial(I){
    if((I&z)!==(I&P))return 0n;
    let w=1n;
    for(let i=j;i<N;++i)if(!(I&(1<<i)))w*=den[i];
    return w;
  }
  for(const poly of polys){
    const meanN=poly.reduce((a,I)=>a+prod(den.filter((_,i)=>!(I&(1<<i)))),0n);
    const M=poly.reduce((a,I)=>a+monomial(I),0n);
    let Q=0n;for(const A of poly)for(const B of poly)Q+=monomial(A|B);
    const expanded=rDen*rDen*Q-2n*rDen*meanN*M+meanN*meanN*D;
    let independent=0n;
    for(let m=z;m<total;m+=1<<j){
      let w=1n;for(let i=j;i<N;++i)if(!(m&(1<<i)))w*=den[i]-1n;
      const v=BigInt(poly.filter(I=>selected(m,I)).length)*rDen-meanN;
      independent+=w*v*v;
    }
    assert(expanded===independent,"exact conditional square");
    ++expectationChecks;
  }
}
const rectangle=[[1n,1n],[4n,1n],[4n,3n],[1n,3n]];
const kite=[[5n,1n],[5n,9n],[2n,7n],[8n,7n]]; // Side points have squared radius 13 about the candidate midpoint, not 16.
assert(assertedType(rectangle)===2,"rectangle symmetric");
assert(assertedType(kite)===0,"nonconcyclic reflection test");
const k2=[[6n,1n],[6n,11n],[2n,9n],[10n,9n]];
assert(assertedType(k2)===3,"cyclic kite with two vertices fixed is in asymmetric class");
console.log(JSON.stringify({gridGeometryChecks:s.checks+medium.checks,grid5ByType:medium.a.map(t=>t.length),
  expectationChecks,prefixChecks,prefixAssignments:total}));
