"use strict";
const assert=(u,msg)=>{if(!u)throw Error(msg)};
function radicalNumerator(i,n){
  let z=0;
  for(let j=1;j<=n;j++){z+=i%2*2**(n-j);i=Math.floor(i/2)}
  return z;
}
function trueOdometerNumerator(x,d){
  const D=3*2**d;
  // x is not divisible by 3, so the sample is not a dyadic endpoint.
  for(let k=1;k<=d;k++){
    const w=3*2**(d-k);
    if(D-2*w<=x && x<D-w)return x+3*w-D;
  }
  throw Error("odometer domain");
}
const edgeKey=(a,b)=>a<b?a+":"+b:b+":"+a;
function test(m){
  const L=2**m,N=L*L,depth=m+5,D=3*2**depth,block=D/L,parts=block/6;
  const routes=[];
  for(let a=0;a<L;a++){
    const image=new Set();
    for(let i=0;i<parts;i++) image.add(trueOdometerNumerator(a*block+6*i+1,depth));
    const target=Math.floor(Math.min(...image)/block);
    assert(image.size===parts&&[...image].every(x=>Math.floor(x/block)===target),"coarsening");
    assert(target===radicalNumerator((radicalNumerator(a,m)+1)%L,m),"finite carry");
    routes.push(target);
  }
  assert(routes[L-1]===0&&new Set(routes).size===L,"last-cell wrap");
  const coord=(i)=>radicalNumerator(Math.floor(i/L),m)*L+i%L;
  const order=Array.from({length:N},(_,i)=>i).sort((i,j)=>radicalNumerator(i,2*m)-radicalNumerator(j,2*m));
  const multiset1=[],multiset2=[],edges=[];
  for(let i=0;i<N;i++){
    multiset1.push(edgeKey(coord(i),coord((i+1)%N)));
    multiset1.push(edgeKey(coord(order[i]),coord(order[(i+1)%N])));
  }
  const C=(x,y)=>x*L+y;
  for(let x=0;x<L;x++)for(let y=0;y<L;y++){
    const u=C(x,y);
    for(const v of [x+1<L?C(x+1,y):C(0,routes[y]),y+1<L?C(x,y+1):C(routes[x],0)]){
      multiset2.push(edgeKey(u,v)); edges.push([u,v]);
    }
  }
  multiset1.sort();multiset2.sort();
  assert(multiset1.length===2*N&&multiset1.every((x,i)=>x===multiset2[i]),"2-cycle edges");
  const last=edgeKey(0,N-1);
  assert(multiset2.filter(x=>x===last).length===2,"last parallel slots");
  const V=(x,y)=>((Math.imul(x+17,0x45d9f3b)^Math.imul(y+7,0x119de1f3))%8191);
  const sq=(a,b)=>BigInt(a-b)**2n;
  let bulk2=0n, exact2=0n;
  for(let x=0;x<L;x++)for(let y=0;y<L;y++){
    if(x+1<L)bulk2+=2n*sq(V(x,y),V(x+1,y));
    if(y+1<L)bulk2+=2n*sq(V(x,y),V(x,y+1));
    if(x+1<L&&y+1<L)exact2+=sq(V(x,y),V(x+1,y))+sq(V(x,y),V(x,y+1))
                          +sq(V(x+1,y+1),V(x+1,y))+sq(V(x+1,y+1),V(x,y+1));
  }
  // Doubled area times squared slopes on the four clamped half-width strips.
  for(let i=0;i+1<L;i++)exact2+=sq(V(i,0),V(i+1,0))+sq(V(i,L-1),V(i+1,L-1))
                            +sq(V(0,i),V(0,i+1))+sq(V(L-1,i),V(L-1,i+1));
  assert(exact2===bulk2,"clamped interpolation energy");
  if(m===1){
    const basis=[[0,[1,1,1,1]],[4,[1,-1,-1,1]],[6,[1,0,0,-1]],[6,[0,1,-1,0]]];
    for(const [lambda,v] of basis){
      const w=[0,0,0,0];
      for(const[a,b]of edges){w[a]+=v[a]-v[b];w[b]+=v[b]-v[a]}
      assert(w.every((a,i)=>a===lambda*v[i]),"exact G4 eigenspace");
    }
    console.log("G4 eigenvalues 0,4,6,6 by exact integer eigenvectors");
  }
  return {N,edges:2*N,subslots:parts*L};
}
const R=Array.from({length:6},(_,i)=>test(i+1));
console.log(JSON.stringify({scales:R,sumEdges:R.reduce((s,v)=>s+v.edges,0),sumSubslots:R.reduce((s,v)=>s+v.subslots,0)}));
