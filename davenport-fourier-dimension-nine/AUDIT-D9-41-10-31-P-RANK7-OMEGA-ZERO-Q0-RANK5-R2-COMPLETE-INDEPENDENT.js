
'use strict';
const pts=Array.from({length:32},(_,i)=>i), four=[0,1,2,3], sixteen=Array.from({length:16},(_,i)=>i);
const Qtypes=[[0,1,2,3,4,8,16],[0,1,2,4,8,15,16]];
const sum=A=>A.reduce((s,x)=>s+x,0), parity=x=>{x^=x>>>16;x^=x>>>8;x^=x>>>4;return 0x6996>>>(x&15)&1;};
const sign=(a,x)=>1-2*parity(a&x), fs=(S,k)=>sum(S.map(x=>sign(k,x)));
const farr=(S,k)=>S.reduce((a,x,i)=>a+x*sign(k,i),0);
const kmin=x=>Math.floor(x/3), loadCost=(A,a=0)=>A.reduce((s,x)=>s+kmin(x),a);
const mask=S=>S.reduce((a,x)=>a|1<<x,0);
const pair=S=>S.flatMap((x,i)=>S.slice(0,i).map(y=>x^y));
const cross=(A,B)=>A.flatMap(a=>B.map(b=>a^b));
const fmt=S=>S.slice().sort((a,b)=>a-b).map(x=>String.fromCharCode(65+x)).join('');
function ch(A,k,fn){let t=[];function go(i){if(t.length===k)return fn(t.slice());for(;i<=A.length-(k-t.length);i++){t.push(A[i]);go(i+1);t.pop();}}go(0);}
function prs(A,k,fn){let t=[];function go(B){if(t.length===k)return fn(t.slice());for(let i=0;i<B.length;i++){t.push(B[i]);go(B.slice(0,i).concat(B.slice(i+1)));t.pop();}}go(A);}
function comp(n,w){
 if(w===1)return [[n]];const o=[];for(let i=0;i<=n;i++)for(let r of comp(n-i,w-1))o.push([i,...r]);return o;
}
function lower(A,Q){let w=Array(32).fill(0);for(let z of pair(A).concat(pair(Q)))w[z]++;for(let z of cross(A,Q))w[z]+=2;return w;}
function rank5Aff(Q){
 // Independently enumerate affine-frame images, testing the unused seventh point.
 const G=[], k=[1,2,4,8,16], M=new Set(Q);
 prs(Q,6,E=>{
  const o=E[0], cols=E.slice(1).map(x=>x^o);const F=[0];
  for(let c of cols){if(F.includes(c))return;F.push(...F.map(x=>x^c));}
  if(F.length!==32||!Q.every(x=>M.has(F[x]^o)))return;
  G.push({o,F,X:F.map(x=>x^o)});
 });
 return G;
}
const groups=Qtypes.map(rank5Aff);
function Adata(Q,G){
 const S=pts.filter(x=>!Q.includes(x)),out=[], hist={};let min=Infinity;
 ch(S,2,A=>{
  const W=lower(A,Q), c=loadCost(W);hist[c]=(hist[c]??0)+1;min=Math.min(min,c);
  if(G.some(g=>fmt(A.map(x=>g.X[x]))<fmt(A)))return;
  out.push({A,W,c,G1:G.filter(g=>fmt(A.map(x=>g.X[x]))===fmt(A))});
 });
 return {out,min,hist};
}
const As=Qtypes.map((Q,i)=>Adata(Q,groups[i]));
function occ(A,B,w=1){const a=Array(32).fill(0);for(let x of A)for(let y of B)a[x^y]+=w;return a;}
function add(w,L,t=1){let e=0;for(let x of L){const v=w[x];w[x]+=t;e+=kmin(w[x])-kmin(v);}return e;}
function litprof(P,Q,K){
 // Direct count in quotient each nonzero displacement; for each quotient tag
 // there are 32 actual differences. At tag 0 precisely 31 are nonzero.
 const v=Array(16).fill(0);
 for(let i=0;i<16;i++)for(let j=0;j<16;j++){
  v[i^j]+=2*P[i]*Q[j];
  if(i<j)v[i^j]+=P[i]*P[j]+Q[i]*Q[j];
  else if(i===j)v[0]+=P[i]*(P[i]-1)/2+Q[i]*(Q[i]-1)/2;
 }
 return v.every((z,j)=>z===(j?64:62)+3*K[j]);
}
function projections(){
 const en=Array.from({length:9},(_,i)=>2*i-8), P0=comp(8,3).map(a=>[2,...a]), N0=comp(12,4), cache=new Map(), F=four.slice(1);
 const tf=x=>F.map(q=>farr(x,q));
 function row(p,z){
  const key=p+','+z;if(cache.has(key))return cache.get(key);
  const a=[];for(let x of en)for(let y of en)for(let w of en){
   if(x*x+y*y+w*w!==37+6*z-49-p*p-28*p)continue;
   const C=[x,y,w],K=C.map((u,i)=>((2*p+7)*u+C[(i+1)%3]*C[(i+2)%3])/3);
   if(K.every(u=>Number.isInteger(u)&&Math.abs(u)<=8&&u%2===0))a.push(C.concat(K));
  }
  cache.set(key,a);return a;
 }
 const o=[];
 for(const M of P0){
  const p=tf(M);if(p.some(x=>Math.abs(x)===10))continue;
  for(const N of N0){
   const z=tf(N);if(p.some((x,i)=>z[i]===12?x!==2:x>0))continue;
   if(N.some((x,j)=>j>0&&x===0&&7*M[j]>32))continue;
   const rowsets=F.map((f,i)=>row(p[i],z[i]));
   if(rowsets.some(a=>a.length===0))continue;
   for(const a of rowsets[0])for(const b of rowsets[1])for(const c of rowsets[2]){
    const L=[];
    for(let i=0;i<6;i++)L[i]=four.map(u=>(8+a[i]*sign(1,u)+b[i]*sign(2,u)+c[i]*sign(3,u))/4);
    if(L.some(a=>a.some(x=>x<0||!Number.isInteger(x))))continue;
    const P=M.concat(Array(12).fill(0)),Q=[7,0,0,0].concat(L.slice(0,3).flat()),K=N.concat(L.slice(3).flat());
    if(!litprof(P,Q,K))throw Error('Walsh candidate differs from true aggregate');
    o.push({P,Q,K,M,N});
   }
  }
 }
 const T={};for(let {M,N} of o){
  const key=M.slice(1).slice().sort((a,b)=>a-b).join(','); (T[key]??=new Set()).add(N[0]);
 }
 return {o,types:Object.fromEntries(Object.entries(T).map(([k,v])=>[k,[...v].sort((a,b)=>a-b)]))};
}
const Prof={
 5:{P:[2,2,3,3],Q:[7,0,0,0,0,0,4,4,2,2,2,2,2,2,2,2],K:[5,3,2,2,0,0,4,4,2,2,2,2,2,2,2,2]},
 6:{P:[2,2,2,4],Q:[7,0,0,0,0,3,1,4,0,1,3,4,2,2,2,2],K:[6,0,0,6,0,3,1,4,0,1,3,4,4,2,2,0]},
 7:{P:[2,2,3,3],Q:[7,0,0,0,0,0,2,6,1,3,2,2,2,2,1,3],K:[7,1,2,2,0,0,0,8,1,3,2,2,2,2,1,3]},
 8:{P:[2,2,2,4],Q:[7,0,0,0,0,4,0,4,0,0,4,4,2,2,2,2],K:[8,0,0,4,0,4,0,4,0,0,4,4,2,2,2,2]}
};
function orbit(prof){
 const o=new Set();let exchange=0;
 prs([1,2,3],2,([j1,j2])=>{
  const J=[0,j1,j2,j1^j2];if(prof.P.some((x,i)=>x!==prof.P[J[i]])||prof.K.slice(0,4).some((x,i)=>x!==prof.K[J[i]]))return;
  prs([1,2,3],2,([v1,v2])=>{const V=[0,v1,v2,v1^v2];
   for(let h of four)for(let t of four){
    const U=[0,h,t,h^t],q=[],k=[];
    for(let i of sixteen){const j=((V[i>>2]<<2)|(J[i&3]^U[i>>2]));q[j]=prof.Q[i];k[j]=prof.K[i];}
    o.add(q.join()+':'+k.join());
    if(J[1]===2&&J[2]===1&&q.join()===prof.Q.join()&&k.join()===prof.K.join())exchange++;
   }
  });
 });
 return {o,exchange};
}
function inp(){
 const {o,types}=projections(), out={};
 if(JSON.stringify(types)!=='{"2,2,4":[3,4,6,8],"2,3,3":[3,5,7]}'&&JSON.stringify(types)!=='{"2,3,3":[3,5,7],"2,2,4":[3,4,6,8]}')throw Error('inlet occupancy mismatch '+JSON.stringify(types));
 for(let k of [5,6,7,8]){
  const p=Prof[k], w=orbit(p), G=o.filter(x=>x.N[0]===k&&x.M.join()===p.P.join()), id=x=>x.Q.join()+':'+x.K.join(), size={5:6,6:96,7:48,8:24}[k];
  if(w.o.size!==size||G.length!==size||!G.every(x=>w.o.has(id(x))))throw Error('different physical orbit '+k+':'+JSON.stringify([w.o.size,G.length]));
  out[k]=[size,w.exchange];
 }
 if(As[0].min!==5||As[1].min!==6)throw Error('A-only min');
 return {types,profiles:o.length,orbits:out,quadri:groups.map(a=>a.length),Aonly:As.map(x=>[x.min,x.hist])};
}

function sameCap(A,L){const w=A.slice();for(const x of L)if(--w[x]<0)return null;return w;}
function translatedShapes(n,A=null){
 const out=[];ch(pts.slice(1),n-1,T=>{
  const S=[0,...T], id=fmt(S);
  if(T.some(x=>fmt(S.map(y=>y^x))<id))return;
  const df=pair(S);
  if(A&&!sameCap(A,df))return;
  out.push({S,df});
 });return out;
}
function availPair(R,d,e){
 // The footprint's total multiplicity is four in either case.
 const F=[0,d,e,d^e], m=mask(F), p=d===e?m:0, seen=new Set(), O=[];
 for(let x of pts){
  const A=F.map(y=>y^x), a=mask(A);
  if((a&R)!==a||seen.has(a))continue;
  seen.add(a);O.push([a,p?a:0]);
 }
 return O;
}
function pack(S){
 if(S.some(x=>!x.length))return false;
 S=S.slice().sort((x,y)=>x.length-y.length);
 function go(j,once,twice){
  if(j===S.length)return true;
  for(let [m,d] of S[j]){
   if((twice&m)||(once&d))continue;
   if(go(j+1,(once^m)&~d,twice|(once&m)|d))return true;
  }
  return false;
 }
 return go(0,0,0);
}
function packedBoth(R0,R1,D){
 const T=[R0,R1].map(R=>{const cache=new Map();return (d,e)=>{
  const key=Math.min(d,e)*32+Math.max(d,e);
  if(!cache.has(key))cache.set(key,availPair(R,d,e));
  return cache.get(key);
 };});
 let feasible=0,assignments=0;const ca=T.map(()=>new Map()), A=[],B=[];
 function test(g,pairs){
  const sig=pairs.map(([d,e])=>Math.min(d,e)*32+Math.max(d,e)).sort((a,b)=>a-b).join();
  if(!ca[g].has(sig))ca[g].set(sig,pack(pairs.map(([d,e])=>T[g](d,e))));
  return ca[g].get(sig);
 }
 function place(S){
  const i=A.length;
  if(i===4){
   assignments++;
   if(test(0,A.map((d,i)=>[d,B[i]]))&&test(1,A.map((d,i)=>[d,B[i^1]])))feasible++;
   return;
  }
  for(let j=0;j<S.length;j++){
   if(i===0&&j!==0)break;
   if(j&&S[j]===S[j-1])continue;
   const d=S[j], T0=S.slice(0,j).concat(S.slice(j+1));
   for(let z=0;z<T0.length;z++){
    if(z&&T0[z]===T0[z-1])continue;
    const e=T0[z];
    if(!T[0](d,e).length)continue;
    if((i&1)&&(!T[1](A[i-1],e).length||!T[1](d,B[i-1]).length)) continue;
    A.push(d);B.push(e);place(T0.slice(0,z).concat(T0.slice(z+1)));A.pop();B.pop();
   }
  }
 }
 for(let spare of new Set(D)){
  const r=D.indexOf(spare);
  place(D.slice(0,r).concat(D.slice(r+1)));
 }
 return {feasible,assignments};
}
function k5(){
 const ans=[];
 for(let {A,W,c} of As[0].out.filter(x=>x.c===5)){
  const R=W.map((v,x)=>x?2+3*kmin(v)-v:0);
  if(sum(R)!==27)throw Error('wrong common central height');
  const C=translatedShapes(3,R), U=translatedShapes(4,R), X=C.map(c=>U.map(u=>{
    const v=cross(c.S,u.S);return new Set(v).size===12?v:null;
  })), o={A,shape:[C.length,U.length],inj:0,mixed:0,shift:0,orderedInj:0,orderedMixed:0,orderedShifts:0,assignments:0,twoPacks:0};
  for(let i=0;i<C.length;i++)for(let j=0;j<C.length;j++){
   const h=sameCap(R,C[i].df.concat(C[j].df));if(!h)continue;
   const idx=U.flatMap((u,v)=>X[i][v]&&X[j][v]?[v]:[]);
   for(let x=0;x<idx.length;x++)for(let y=0;y<idx.length;y++){
    const u=idx[x],v=idx[y], rem=sameCap(h,U[u].df.concat(U[v].df));if(!rem)continue;
    if(sum(rem)!==9)throw Error('wrong nine tokens');
    const named=j>=i&&y>=x;
    if(named)o.inj++;o.orderedInj++;
    const a=mask(X[i][u]), b=mask(X[i][v]), z0=X[j][v], z1=X[j][u];
    let yes=0;
    for(let s of pts){
     const c=mask(z0.map(x=>x^s)), d=mask(z1.map(x=>x^s));
     if((a&c)||(b&d))continue;
     if(named)o.shift++;o.orderedShifts++;yes++;
     const D=rem.flatMap((n,x)=>Array(n).fill(x));
     const r=packedBoth(~(a|c),~(b|d),D);
     o.assignments+=r.assignments;o.twoPacks+=r.feasible;
    }
    if(yes){if(named)o.mixed++;o.orderedMixed++;}
   }
  }
  ans.push(o);
 }
 if(ans.map(x=>[x.inj,x.mixed,x.twoPacks].join()).join(';')!=='154,0,0;366,0,0;30096,288,0')throw Error('k5 mismatch '+JSON.stringify(ans));
 return ans;
}

function phys68(){
 const out=[];
 for(let b=0;b<2;b++){
  const Q=Qtypes[b], all=[];
  for(const {A,W,c,G1} of As[b].out){
   if(c>8)continue;
   const good=[];
   for(let d=1;d<32;d++){
    const D=[0,d], x=occ(Q,D,2), y=occ(A,D);
    const R=x.map((v,j)=>2-v-y[j]);
    if(R.every(a=>a>=0))good.push({d,D,R});
   }
   for(let i=0;i<good.length;i++)for(let j=i;j<good.length;j++){
    const {d,D,R:a}=good[i],{d:e,D:E,R:b}=good[j], key=fmt([d,e]);
    if(G1.some(g=>fmt([g.F[d],g.F[e]])<key))continue;
    const G2=G1.filter(g=>fmt([g.F[d],g.F[e]])===key), T=W.slice(), c0=c+add(T,[d,e]);
    if(c0>8)continue;
    // At every real C location each doubled mixed slot has already consumed
    // the Q×D/A terms. Insert the actual C pair contributions pointwise.
    const C=[],L=a.slice(),R=b.slice();
    function go(remaining,V){
     if(C.length===4){
      if(G2.some(g=>fmt(C.map(x=>g.X[x]))<fmt(C)))return;
      all.push({Q,A,d,e,C:C.slice(),left:L.slice(),right:R.slice(),W:T.slice(),need:V});
      return;
     }
     for(const x of remaining){
      const U=[x,x^e],H=[x,x^d];if(U.some(z=>L[z]<=0)||H.some(z=>R[z]<=0))continue;
      const diff=C.map(y=>y^x),v=V+add(T,diff);
      if(v<=8){for(let z of U)L[z]--;for(let z of H)R[z]--;C.push(x);go(remaining.filter(y=>y>x),v);C.pop();for(let z of U)L[z]++;for(let z of H)R[z]++;}
      add(T,diff,-1);
     }
    }
    go(pts,c0);
   }
  }
  out.push(all);
 }
 if(out.map(a=>[a.length,a.filter(x=>x.need<=6).length].join()).join(';')!=='12415,1322;795,74')throw Error('wrong literal 68 core');
 return out;
}
function phys7(){
 return Qtypes.map((Q,j)=>{
  const pools=[], cap=[7,1,2,2];
  for(const {A,W,c,G1} of As[j].out){
   if(c>7)continue;
   for(let d=1;d<32;d++){
    if(G1.some(g=>g.F[d]<d))continue;
    const G2=G1.filter(g=>g.F[d]===d), B=[0,d], w0=W.slice();
    if(c+add(w0,[d])>7)continue;
    const W1=occ(A,B),L1=occ(Q,B,2).map((v,x)=>v+W1[x]);
    if(loadCost(L1)>1)continue;
    ch(pts.slice(1),2,C0=>{
     const C=[0,...C0], id=fmt(C);
     if(G2.some(g=>C.some(z=>fmt(C.map(x=>g.F[x^z]))<id)))return;
     const w=w0.slice();add(w,pair(C));
     const L2=occ(Q,C,2),L3=occ(B,C);add(L2,cross(A,C));
     const L=[w,L1.slice(),L2,L3],c0=L.map(x=>loadCost(x));
     if(c0.some((v,i)=>v>cap[i]))return;
     const D=[];
     function go(j,a){
      if(D.length===3){pools.push({A,B,C,D:D.slice(),Q,W:L.map(x=>x.slice()),need:a.slice()});return;}
      for(let x=j;x<=32-(3-D.length);x++){
       const parts=[D.map(v=>x^v),C.map(v=>x^v),B.map(v=>x^v),[...Q,...Q,...A].map(v=>x^v)];
       const v=parts.map((T,i)=>a[i]+add(L[i],T));
       if(v.every((u,i)=>u<=cap[i])){D.push(x);go(x+1,v);D.pop();}
       parts.forEach((T,i)=>add(L[i],T,-1));
      }
     }
     go(0,c0);
    });
   }
  }return pools;
 });
}
function eqs(prof,t){
 // Derive every monomial directly from named physical quotient fibre matching.
 const R=[];
 for(let g of sixteen){
  const h=g^t;
  if(g<h&&prof.P[g]&&prof.P[h])R.push([g,h,1]);
  if(g<h&&prof.Q[g]&&prof.Q[h])R.push([16+g,16+h,1]);
  if(prof.P[g]&&prof.Q[h])R.push([g,16+h,2]);
 }
 return R;
}
function rowsFor(k, roles, constants, vars, dmn, rhs, energy){
 const P={...Prof[k],P:Prof[k].P.concat(Array(12).fill(0))}, x=Array(32).fill(0);
 for(let [i,v] of constants)x[i]=v;
 const index=new Map(vars.map((v,i)=>[v,i])), on=Array.from({length:vars.length+1},()=>[]);
 roles.forEach((t,i)=>{
  const e=eqs(P,t), j=Math.max(-1,...e.flatMap(([a,b])=>[index.get(a)??-1,index.get(b)??-1]));
  on[j+1].push([e,rhs[i]]);
 });
 const validate=i=>on[i].every(([e,v])=>v===e.reduce((s,[r,w,c])=>s+c*x[r]*x[w],0));
 if(!validate(0))return false;
 const calcE=vals=>energy(vals);
 function dfs(i,E){
  if(i===vars.length)return calcE(E);
  const a=vars[i];
  for(let v of dmn[i]){x[a]=v;if(validate(i+1)&&dfs(i+1,E+v*v))return true;}
  return false;
 }
 return dfs(0,0);
}
function spec(k, A,B,C,D,Q, h0,spare, h, f=null, central=null){
 const [a,b,c,d,q]=[A,B,C,D,Q].map(S=>fs(S,h)),
       cons=[[0,a],[1,b],[2,c],[3,d],[16,q]],en=q*q+a*a+b*b+c*c+d*d+4*a*q;
 const allows=E=>{const z=(en+E-37)/6;return Number.isInteger(z)&&Math.abs(z-h0)<=spare&&(spare-(z-h0))%2===0;};
 const j=k===6?[13,14,5,10,6,9,15,7,11,12]:[8,14,9,15,10,11,12,13,6,7];
 const vals=j.map(y=>{
  if(k===6&&(y===13||y===14))return fs([0,f],h)?[-2,2]:[0];
  const n=Prof[k].Q[y];return Array.from({length:n+1},(_,x)=>2*x-n);
 });
 const roles=k===6?[1,2,4,8,15]:[4,5,6,1,2,3], r=k===6?roles.map(()=>0):[0,0,0,...central];
 return rowsFor(k,roles,cons,j.map(x=>x+16),vals,r,allows);
}
function test68(cores){
 const O=[];
 const c6=new Map();
 function k6cache(x,f,K,h){
  const {A,Q,d,e,C}=x, D=[0,d],E=[0,e], a=fs(A,h),b=fs(D,h),c=fs(E,h),d0=fs(C,h),q=fs(Q,h), s=fs([0,f],h),
  h0=farr(K,h),spare=6-sum(K),key=[a,b,c,d0,q,s,h0,spare].join();
  if(!c6.has(key))c6.set(key,spec(6,A,D,E,C,Q,h0,spare,h,f));
  return c6.get(key);
 }
 for(let a of cores){
  const led={cores:a.length,lower:0,fcount:0,survivors:0,fail:{}};
  for(let x of a){
   if(x.need>6)continue;led.lower++;
   for(let f=1;f<32;f++){
    const W=x.W.slice();if(x.need+add(W,[f,f])>6)continue;
    const K=W.map(kmin);led.fcount++;
    let yes=true;
    for(let h=1;h<32;h++)if(!k6cache(x,f,K,h)){led.fail[h]=(led.fail[h]??0)+1;yes=false;break;}
    if(yes)led.survivors++;
   }
  }
  O.push(led);
 }
 if(O.map(x=>[x.lower,x.fcount,x.survivors].join()).join(';')!=='1322,11501,0;74,358,0')throw Error('physical k6 replay mismatch '+JSON.stringify(O));
 return O;
}
function test7(){
 const O=phys7(), outs=[];
 for(const a of O){
  const z={core:a.length,areas:{},survivors:0,fail:{}};
  for(const {A,B,C,D,Q,W,need} of a){
   const key=need.join();z.areas[key]=(z.areas[key]??0)+1;
   if(need.slice(1).join()!=='1,2,2')throw Error('not saturated');
   const K=W.map(x=>x.map(kmin));
   let ok=true;for(let h=1;h<32;h++){
    const central=K.slice(1).map(s=>3*farr(s,h));
    if(!spec(7,A,B,C,D,Q,farr(K[0],h),7-need[0],h,null,central)){z.fail[h]=(z.fail[h]??0)+1;ok=false;break;}
   }
   if(ok)z.survivors++;
  }
  outs.push(z);
 }
 if(JSON.stringify(outs)!=='[{"core":16,"areas":{"6,1,2,2":10,"7,1,2,2":6},"survivors":0,"fail":{"1":16}},{"core":0,"areas":{},"survivors":0,"fail":{}}]')throw Error('k7 mismatch '+JSON.stringify(outs));
 return outs;
}


const Fours=translatedShapes(4).map(x=>({...x,dir:mask(x.df)}));
function heavy(x,d,R,cap,first){
 const {C,W,need}=x, ban=mask(pair(C).concat(d)), D=[0,d], CD=cross(C,D);
 const rows=pts.map(u=>mask(pts.filter(z=>R[z^u]>0)));
 const out=[];
 for(const a of Fours){
  if(a.dir&ban)continue;
  const {S:U,df}=a, Zmask=U.reduce((q,u)=>q&rows[u],-1)&~mask(cross(CD,U));
  if(!Zmask)continue;
  const Z=pts.filter(z=>Zmask>>>z&1);
  if(Z.length<4)continue;
  const V=W.slice(), c=need+add(V,df);if(c>cap)continue;
  const L=R.slice(), chosen=[];
  function rec(i,c0){
   if(chosen.length===4){out.push({U,V:chosen.slice(),c0});return first;}
   for(let j=i;j<=Z.length-(4-chosen.length);j++){
    const z=Z[j], t=chosen.map(y=>y^z);if(t.some(y=>ban>>>y&1)||U.some(u=>L[u^z]<=0))continue;
    let c1=c0+add(V,t),stop=false;
    if(c1<=cap){for(let u of U)L[z^u]--;chosen.push(z);stop=rec(j+1,c1);chosen.pop();for(let u of U)L[z^u]++;}
    add(V,t,-1); if(stop)return true;
   }
   return false;
  }
  if(rec(0,c))return out;
 }
 return out;
}
function test8(cores){
 const out=[];
 for(const a of cores){
  const led={cores:a.length,left:0,right:0,both:0,joint:[]};
  for(const x of a){
   const f=heavy(x,x.e,x.left,8,true), g=heavy(x,x.d,x.right,8,true);
   if(f.length)led.left++;if(g.length)led.right++;
   if(!f.length||!g.length)continue;
   led.both++;
   const L=heavy(x,x.e,x.left,8,false),R=heavy(x,x.d,x.right,8,false);
   let min=99,N=0;
   for(const a of L)for(const b of R){
    const W=x.W.slice();for(const X of [a.U,a.V,b.U,b.V])add(W,pair(X));
    const k=loadCost(W);min=Math.min(min,k);if(k<=8)N++;
   }
   led.joint.push({A:x.A,C:x.C,d:x.d,e:x.e,geometry:[L.length,R.length],min,N});
  }
  out.push(led);
 }
 if(out.map(x=>[x.cores,x.left,x.right,x.both].join()).join(';')!=='12415,4,4,4;795,0,0,0'||out[0].joint.some(x=>x.geometry.join()!=='4,4'||x.min!==14||x.N!==0))throw Error('k8 mismatch '+JSON.stringify(out));
 return out;
}

function main(what='all'){
 if(!['all','inlet','k5','k6','k7','k8'].includes(what))throw Error('expected mode all, inlet, k5, k6, k7 or k8');
 const o={inlet:inp()};
 const yes=x=>what==='all'||what===x;
 if(yes('k5'))o.k5=k5();
 const C=yes('k6')||yes('k8')?phys68():null;
 if(yes('k6'))o.k6=test68(C);
 if(yes('k7'))o.k7=test7();
 if(yes('k8'))o.k8=test8(C);
 return o;
}
console.log(JSON.stringify(main(typeof process==='undefined'?undefined:process.argv[2])));
