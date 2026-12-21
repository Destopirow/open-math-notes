"use strict";
const ok=(b,s)=>{if(!b)throw Error(s);};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const sum=a=>a.reduce((z,x)=>z+x,0);
const sorted=a=>a.slice().sort((x,y)=>x-y);
function arrays(n,m,f) {
  const x=Array(n).fill(0);
  function put(i,r){
    if(i===n-1){x[i]=r;f(x.slice());return;}
    for(let v=r;v>=0;v--){x[i]=v;put(i+1,r-v);}
  }
  put(0,m);
}
function conv(x,y){
  const z=Array(x.length).fill(0);
  for(let i=0;i<x.length;i++)if(x[i])for(let j=0;j<y.length;j++)if(y[j])z[i^j]+=x[i]*y[j];
  return z;
}
function sign(x){let z=1;for(;x;x&=x-1)z=-z;return z;}
function hat(x){return x.map((_,i)=>x.reduce((s,n,j)=>s+sign(i&j)*n,0));}
function actualRank6(){
  const A=[4,1,0,0],a=hat(A),AA=conv(A,A),bySquares=new Map;
  let qAll=0,fAll=0,fFull=0,center=0,nonDivisible=0,negative=0;
  arrays(4,22,Q=>{
    qAll++;
    const q=hat(Q),key=q.slice(1).map((w,j)=>(w+2*a[j+1])**2).join(":");
    const z=bySquares.get(key)??[];z.push({Q,q});bySquares.set(key,z);
  });
  const retained=[];
  arrays(4,14,F=>{
    fAll++;
    const f=hat(F);
    if(f.slice(1).some(v=>Math.abs(v)===14))return;
    fFull++;
    const squares=f.slice(1).map((w,j)=>121+3*a[j+1]**2-w*w);
    if(squares.some(x=>x<0))return;
    const FF=conv(F,F);
    for(const {Q,q} of bySquares.get(squares.join(":"))??[]){
      center++;
      const AQ=conv(A,Q),QQ=conv(Q,Q);
      const physical=FF.map((w,j)=>w+AA[j]+4*AQ[j]+QQ[j]);
      ok(same(physical,[377,256,256,256]),"actual folded center atom and two independent other source roles");
      const S=A.map((w,i)=>w+2*Q[i]),raw=conv(F,S).map(x=>x-128);
      ok(sum(raw)===174&&sum(S)===49,"genuine full K1 mass58");
      const no=raw.some(x=>x%3),neg=raw.some(x=>x<0);
      if(no)nonDivisible++;
      if(neg)negative++;
      if(no||neg)continue;
      retained.push({A,F,Q,S,K0:[14,0,0,0],K1:raw.map(x=>x/3),a,f,q});
    }
  });
  const orbits={};
  for(const z of retained){
    const {F,Q}=z,qv=[Q,Q.slice(0,2).concat(Q[3],Q[2])].sort((a,b)=>a.join(",").localeCompare(b.join(",")))[0];
    const fn=Q[2]===qv[2]?F:[F[0],F[1],F[3],F[2]],fOrbits=fn.map((_,j)=>fn.map((_,i)=>fn[i^j]).join(",")).sort();
    const key=qv.join(",");const r=orbits[key]??{n:0,perF:[]};r.n++;if(!r.perF.includes(fOrbits[0]))r.perF.push(fOrbits[0]);orbits[key]=r;
  }
  ok(Object.keys(orbits).length===2&&retained.some(z=>same(z.Q,[7,6,2,7])&&same(z.F,[7,0,6,1]))&&
    Object.values(orbits).every(r=>r.perF.length===1),"two actual common quotient patterns and unique exterior translation orbit");
  return {qAll,fAll,fFull,center,nonDivisible,negative,orbits,retained};
}
const U=[0,1,2,3,4,5,6,7];
function ternary(n){
  const R=[];
  for(let key=0;key<3**8;key++){
    let p=key,z=0;const a=[];for(let i=0;i<8;i++){const t=p%3;p=(p-t)/3;a.push(t);z+=t;}
    if(z===n)R.push(a);
  }
  return R;
}
function capacity(y){
  const X=ternary(6).filter(a=>a[0]>0),Z=ternary(7),XY=X.map(x=>conv(x,y)),YZ=Z.map(z=>conv(y,z));
  const count={xCandidates:X.length,zCandidates:Z.length,both:0,aRoom:0,aPlusSaturated:0,
    nonemptyUnitFeasible:0,testsInside:0,weakAllocs:0,actualAllocs:0,maxPartialWeak:0,maxPartialWithOriginCap:0};
  let bestWitness=null;
  for(let i=0;i<X.length;i++)for(let j=0;j<Z.length;j++){
    const x=X[i],z=Z[j],xy=XY[i],yz=YZ[j];
    const before3=z.map((v,t)=>16-8*v-xy[t]),before1=x.map((v,t)=>16-8*v-yz[t]);
    if(before3.some(v=>v<0)||before1.some(v=>v<0))continue;
    const xz=conv(x,z),before2=y.map((v,t)=>16-8*v-xz[t]);
    if(before2.some(v=>v<0))continue;count.both++;
    // For a=singleton A1 label, actual q at shift s may not collide
    // with an already filled mixed x-, y-, or z-fibre.
    for(const a of U){
      const R3=before3.map((u,t)=>u-2*y[t^a]),R1=before1.map((u,t)=>u-(t===a?4:0)),R2=before2.map((u,t)=>u-2*z[t^a]);
      if([R3,R1,R2].some(v=>v.some(w=>w<0)))continue;
      count.aRoom++;
      const shifts=U.filter(s=>U.every(t=>
        !(z[t]===2&&z[t^s])&&!(x[t]===2&&(x[t^s]||(t===(s^a))))&&!(y[t]===2&&y[t^s])));
      if(!shifts.length)continue;
      count.aPlusSaturated++;
      const cap=R3.concat(R1,R2);
      const action=shifts.map(s=>({s,v:U.map(t=>z[t^s]).concat(U.map(t=>x[t^s]+2*Number(t===(s^a))),U.map(t=>y[t^s]))})).
         filter(o=>o.v.every((v,n)=>v<=cap[n]));
      if(action.length)count.nonemptyUnitFeasible++;
      // Enumerate sorted multisets of at most 7 labels, one finger at a
      // time; prune only by true nonnegative exact room. Even relax
      // q[0]≤4 to q[0]≤7, so we do not rely on that disjointness cap.
      function grow(start,n,nZero){
        count.testsInside++;
        if(n>count.maxPartialWeak){count.maxPartialWeak=n;bestWitness={x,y,z,a,n,nZero};}
        if(nZero<=4)count.maxPartialWithOriginCap=Math.max(count.maxPartialWithOriginCap,n);
        if(n===7){count.weakAllocs++;if(nZero<=4)count.actualAllocs++;return;}
        for(let l=start;l<action.length;l++){
          const {s,v}=action[l];
          if(v.some((w,j)=>w>cap[j]))continue;
          for(let j=0;j<24;j++)cap[j]-=v[j];
          grow(l,n+1,nZero+Number(s===0));
          for(let j=0;j<24;j++)cap[j]+=v[j];
        }
      }
      grow(0,0,0);
    }
  }
  return {y,count,bestWitness};
}
const coeff=actualRank6(),caps=[[2,0,0,0,0,0,0,0],[1,1,0,0,0,0,0,0]].map(capacity);
ok(same(caps.map(x=>[x.count.both,x.count.aPlusSaturated,x.count.weakAllocs,x.count.actualAllocs]),[[1470,2100,0,0],[1272,5802,0,0]]),
  "complete physical room projection for both normalized y shapes");
console.log(JSON.stringify({coeff,caps},null,2));
