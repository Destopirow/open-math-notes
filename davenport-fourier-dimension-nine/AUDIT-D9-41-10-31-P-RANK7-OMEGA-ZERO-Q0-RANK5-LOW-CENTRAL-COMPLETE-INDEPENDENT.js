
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
 const en=Array.from({length:9},(_,i)=>2*i-8), P0=[...comp(10,3).map(a=>[0,...a]),...comp(9,3).map(a=>[1,...a])], N0=comp(12,4), cache=new Map(), F=four.slice(1);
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

function assignLow(){
 const {o}=projections(), groups=new Map();
 for(const x of o){
  const M=x.M;if(M[1]>M[2]||M[2]>M[3])continue;
  const key=M.join(), K=x.N.join();
  if(!groups.has(key))groups.set(key,{M,profiles:new Map()});
  const m=groups.get(key).profiles;if(!m.has(K))m.set(K,{N:x.N, data:[]});m.get(K).data.push(x);
 }
 return {groups:[...groups.values()],labeled:o.length};
}
function anchor(n){
 const res=[];
 ch(pts.slice(1),n-1,T=>{
  const S=[0,...T], bits=unsigned(S);
  if(T.some(x=>unsigned(S.map(y=>y^x))<bits))return;
  res.push({S,bits});
 });return res.sort((a,b)=>a.bits-b.bits);
}
const unsigned=S=>mask(S)>>>0;
const anchorMemo=new Map();
function anchored(n){if(!anchorMemo.has(n))anchorMemo.set(n,anchor(n));return anchorMemo.get(n);}
function translNorm(S,L){
 const x=S.map(y=>L[y]);return Math.min(...x.map(u=>unsigned(x.map(v=>v^u))));
}
function partial(P,Q){
 const w=new Uint8Array(128);
 for(let u of pair(P))w[u]++;
 for(let u of pair(Q))w[u]++;
 for(let u of cross(P,Q))w[u]+=2;
 return w;
}
function baskets(w){
 const c=[0,0,0,0];for(let i=1;i<128;i++)c[i>>5]+=kmin(w[i]);return c;
}
function localCores({M,profiles}){
 const all=[...profiles.values()].map(({N})=>N), [r,m1,m2,m3]=M, results=[];
 for(let qi=0;qi<Qtypes.length;qi++){
  const Q=Qtypes[qi], G=groups[qi], R=Array.from({length:all.length},()=>[]);
  const Apts=r?pts.filter(x=>!Q.includes(x)):[-1];
  for(let a of Apts){
   if(a>=0&&G.some(g=>g.X[a]<a))continue;
   const stab=G.filter(g=>a<0||g.X[a]===a).map(g=>g.F),
   A=(a<0?[]:[a]), c0=loadCost(lower(A,Q));
   const BA=all.flatMap((N,j)=>c0<=N[0]?[j]:[]);
   if(!BA.length)continue;
   for(const {S:B,bits:bm} of anchored(m1)){
    if(stab.some(F=>translNorm(B,F)<bm))continue;
    const G1=stab.filter(F=>translNorm(B,F)===bm), sB=B.map(i=>32+i), P0=A.concat(sB);
    const W0=partial(P0,Q), b0=baskets(W0), BB=BA.filter(j=>b0.every((z,i)=>z<=all[j][i]));
    if(!BB.length)continue;
    for(const {S:C,bits:cm} of anchored(m2)){
     if(G1.some(F=>translNorm(C,F)<cm))continue;
     const P=P0.concat(C.map(x=>64+x)), W=partial(P,Q), n=baskets(W), I=BB.filter(j=>n.every((z,i)=>z<=all[j][i]));
     if(!I.length)continue;
     const D=[];
     function go(j,left){
      if(D.length===m3){
       const c={A,B,C,D:D.slice(),Q,n:n.slice(),W:Uint8Array.from(W)};
       for(let i of left)R[i].push(c);
       return;
      }
      for(let x=j;x<=32-(m3-D.length);x++){
       const d=96+x, extra=[...P.map(y=>d^y),...D.map(y=>x^y),...Q.map(y=>d^y)], c1=[];
       for(let i=0;i<extra.length;i++){const u=extra[i],v=i>=extra.length-Q.length?2:1, z=kmin(W[u]+v)-kmin(W[u]);W[u]+=v;n[u>>5]+=z;c1.push([u,v,z]);}
       const N=left.filter(j=>n.every((z,i)=>z<=all[j][i]));
       if(N.length){D.push(x);go(x+1,N);D.pop();}
       for(let [u,v,z] of c1){W[u]-=v;n[u>>5]-=z;}
      }
     }
     go(0,I);
    }
   }
  }
  results.push(R);
 }
 return results;
}

const xorDot=(x,y,j)=>x[0]*y[j]+x[1]*y[j^1]+x[2]*y[j^2]+x[3]*y[j^3];
function actualOrbit(data,M,N){
 const maps=[];
 for(let sw of [false,true]){
  const J=sw?[0,1,3,2]:[0,1,2,3];
  if(J.some((x,i)=>M[i]!==M[x]||N[i]!==N[x]))continue;
  prs([1,2,3],2,([v1,v2])=>{
   const V=[0,v1,v2,v1^v2];
   for(let h of four)for(let k of four){
    const U=[0,h,k,h^k],per=sixteen.map(i=>4*V[i>>2]+(J[i&3]^U[i>>2])); maps.push(per);
   }
  });
 }
 const id=(Q,K)=>Q.join()+':'+K.join(), space=new Set(data.map(x=>id(x.Q,x.K))),seen=new Set(), reps=[];
 for(let x of data){
  let k=id(x.Q,x.K);if(seen.has(k))continue;
  const orbit=new Set();
  for(let f of maps){
   const Q=[],K=[];
   for(let j=0;j<16;j++){Q[f[j]]=x.Q[j];K[f[j]]=x.K[j];}
   const v=id(Q,K);
   if(!space.has(v))throw Error('not closed under actual simultaneous transformations');
   orbit.add(v);
  }
  for(const z of orbit){if(seen.has(z))throw Error('overlapping quotient orbits');seen.add(z);}
  if(!litprof(x.P,x.Q,x.K))throw Error('trivial true mass equations');
  const o=[x.Q.slice(4,8),x.Q.slice(8,12),x.Q.slice(12,16)], C=[7,0,0,0];
  for(let j=0;j<4;j++){
   if(xorDot(M,M,j)+4*xorDot(M,C,j)+xorDot(C,C,j)+sum(o.map(v=>xorDot(v,v,j)))!==128+37*Number(j===0)+6*N[j])throw Error('H trivial T sanity');
   for(let i=0;i<3;i++)if(2*xorDot(M,o[i],j)+xorDot(C,o[i],j)+xorDot(o[(i+1)%3],o[(i+2)%3],j)!==64+3*x.K[4*(i+1)+j])throw Error('outer trivial T sanity');
  }
  reps.push({...x,orbit:orbit.size});
 }
 if(space.size!==seen.size)throw Error('lost exterior profile');
 return reps;
}
function signed(n){const a=[];for(let x=-n;x<=n;x+=2)a.push(x);return a;}
function vectors(a){
 const o=[],q=[];
 function walk(i){if(i===4){o.push({q:q.slice(),auto:four.map(j=>xorDot(q,q,j))});return;}
  for(let v of signed(a[i])){q.push(v);walk(i+1);q.pop();}
 }
 walk(0);return o;
}
function signedTrial(c,o,V0){
 const {A,B,C,D,Q,W,n}=c, allP=[A,B,C,D],slack=o.N.map((z,j)=>z-n[j]),
 lowW=Array.from(W,kmin);
 if(slack.some(x=>x<0)||baskets(W).join()!==n.join()||W[0]!==0)throw Error('bad physical partial budget');
 // Recompute physical input vector from the actual points and check every slot.
 const X=allP.flatMap((S,j)=>S.map(x=>32*j+x));
 if(partial(X,Q).some((z,j)=>z!==W[j]))throw Error('same-phase point load mismatch');
 const outer=o.K.slice(4).map(n=>new Set(signed(n).map(v=>3*v)));
 const yes=[];
 for(let h=1;h<32;h++){
  const p=allP.map(S=>fs(S,h)),q=fs(Q,h), mix=p.map((v,j)=>2*v+(j===0?q:0)),
  base=four.map(j=>37*Number(j===0)+6*farr(lowW.slice(32*j,32*j+32),h)-xorDot(p,p,j)-4*q*p[j]-q*q*Number(j===0)),
  allowed=base.map((v,j)=>new Set(signed(slack[j]).map(u=>v+6*u)));
  const V=V0.map(a=>a.map(({q,auto})=>({q,auto,fx:four.map(j=>xorDot(mix,q,j))})));
  const e=new Map();
  for(let z of V[2]){if(!e.has(z.auto[0]))e.set(z.auto[0],[]);e.get(z.auto[0]).push(z);}
  let hits=0;
  for(let x of V[0])for(let y of V[1]){
   const s=x.auto[0]+y.auto[0];
   for(let w of allowed[0])for(let z of (e.get(w-s)??[])){
    if([1,2,3].some(j=>!allowed[j].has(x.auto[j]+y.auto[j]+z.auto[j])))continue;
    const a=[x,y,z];let ok=true;
    for(let i=0;i<3&&ok;i++)for(let j=0;j<4;j++){
     const v=a[i].fx[j]+xorDot(a[(i+1)%3].q,a[(i+2)%3].q,j);
     if(!outer[4*i+j].has(v)){ok=false;break;}
    }
    if(ok)hits++;
   }
  }
  yes.push(hits);
  if(!hits)return yes;
 }
 return yes;
}
function lowTerminal(){
 const {groups:G,labeled}=assignLow(), ledger=[],hist={}, pressure=[];
 let total=0,ct=0;
 for(const x of G){
  const cores=localCores(x),out={M:x.M,p:[],byType:[0,0],total:0};
  let j=0;
  for(let {N,data} of x.profiles.values()){
   const c=cores.map(T=>T[j]);j++;
   // Orbit verification covers even profiles with no admissible local point core.
   const C=actualOrbit(data,x.M,N), h=c.map(x=>x.length), f={};
   out.p.push({N,data:data.length,orbits:C.map(v=>v.orbit),cores:h,tests:0,fail:f});
   if(h[1])throw Error('unexpected six-circuit core');
   ct+=h[0];
   for(const v of C){
    const signedInputs=[4,8,12].map(i=>vectors(v.Q.slice(i,i+4)));
    for(let t=0;t<c.length;t++)for(const g of c[t]){
     const z=signedTrial(g,v,signedInputs);
     if(z.at(-1)!==0)throw Error('remaining nontriv role compatibility '+JSON.stringify([x.M,N,t,g,z]));
     const f0=z.length;hist[f0]=(hist[f0]??0)+1;f[f0]=(f[f0]??0)+1;
     out.byType[t]++;out.total++;total++;out.p.at(-1).tests++;
     if(x.M.join()==='1,2,3,4'&&N.join()==='3,0,3,6')pressure.push({trial:z,shape:[g.A,g.B,g.C,g.D],N,M:x.M});
    }
   }
  }
  ledger.push(out);
 }
 if(labeled!==13152||ct!==338||total!==709||JSON.stringify(hist)!=='{"1":681,"2":27,"3":1}'||pressure.length!==3)throw Error('wrong complete low T5 tally '+JSON.stringify({labeled,ct,total,hist,pressure}));
 return {labeled,ct,total,hist,ledger,pressure};
}

function arithmetic(){
 const fromQ=[];for(let q=-31;q<=31;q+=2)if((31-q)%4===0){
  const w=(253-(100+40*q+q*q))/12;
  if(Number.isInteger(w)&&w>=0&&w<=36)fromQ.push([q,w]);
 }
 const w36=[];for(let z=-11;z<=11;z+=2)for(let v=-20;v<=20;v+=2)if(100+40*z+z*z+v*v===37){
  const w=[z+v,z-v].map(q=>(253-(100+40*q+q*q))/12);
  w36.push([z,v,w]);
 }
 const last=[];
 for(let p=-8;p<=8;p+=2){
  const c=[];for(let x=-8;x<=8;x+=2)for(let y=-8;y<=8;y+=2)for(let z=-8;z<=8;z+=2){
   if(x*x+y*y+z*z!==109-(p*p+28*p+49))continue;
   const C=[x,y,z];if(C.every((v,i)=>(((2*p+7)*v+C[(i+1)%3]*C[(i+2)%3])/3)%2===0))c.push(C);
  }
  if(c.length)last.push([p,c]);
 }
 function relations(Q){
  const a=[];for(let x=1;x<128;x++){let z=0,j=0;for(let i=0;i<7;i++)if(x>>i&1){z^=Q[i];j++;}
   if(j%2===0&&!z)a.push(j);
  }return a;
 }
 const circuits=Qtypes.concat([[0,1,2,4,8,16,32]]).map(relations);
 if(JSON.stringify(fromQ)!=='[[-9,36],[-1,16],[3,2]]'||w36.length!==2||w36.some(x=>x[2].every(v=>v>=0&&v<=36))||last.map(x=>[x[0],x[1].length].join()).join(';')!=='-6,4;2,1'||last[0][1].some(c=>c.reduce((x,k)=>x*k,1)<=0)||JSON.stringify(circuits)!=='[[4],[6],[]]')throw Error('wrong arithmetic at true inlet');
 return {fromQ,w36,z12:last,circuits,maxOccupancyRealRank5:(3*2+10)/4};
}
console.log(JSON.stringify({arithmetic:arithmetic(), ...lowTerminal()}));
