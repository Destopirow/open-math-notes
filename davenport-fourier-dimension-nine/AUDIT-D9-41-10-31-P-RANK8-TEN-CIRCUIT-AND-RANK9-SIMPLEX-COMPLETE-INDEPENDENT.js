
'use strict';
const FORBID=new Set([0,1,2,32,35,36]), I=n=>Array.from({length:n},(_,i)=>i);
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const sign=(h,x)=>1-2*(pop(h&x)%2);
const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const sum=a=>a.reduce((s,x)=>s+x,0), same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const srcM={1:[14,17,14,22],0:[15,16,20,16]};
function weight(p,q){return (253-p*p-4*p*q-q*q)/12;}
function sigRows(p,M){
 const O=[];
 for(let a=-M[0];a<=M[0];a+=2)for(let b=-M[1];b<=M[1];b+=2){
  const u=weight(p,a+b),v=weight(p,a-b);
  if(![u,v].every(x=>Number.isInteger(x)&&x>=0&&x<=36&&!FORBID.has(x)))continue;
  const r=[a,b,36-u-v,v-u];
  if(r.some((x,i)=>Math.abs(x)>M[i]||((x-M[i])%2)!==0))continue;
  if((p*p+4*p*a+a*a+b*b)!==37+6*r[2]||(2*p+a)*b!==3*r[3])throw Error('paired ambient lifts do not match half equations');
  O.push(r);
 }
 return O;
}
function inverse(R,C=0){
 const n=R.length;
 return I(n).map(x=>{
  const v=R.reduce((a,r,h)=>a+r[C]*sign(h,x),0);
  if(v<0||v%n)throw Error('nonintegral or negative physical marginal');
  return v/n;
 });
}
function masslaw(){
 const p10=[];for(let q=-31;q<=31;q+=2){const w=weight(10,q);if(Number.isInteger(w)&&w>=0&&w<=36)p10.push([q,w]);}
 const keep=p10.filter(([q,w])=>!FORBID.has(w)).map(([q,w])=>({q,w,omega:((31-q)/2)%2,M:[(31+q)/2,(31-q)/2,36-w,w]}));
 if(!same(keep.map(x=>x.M),[srcM[1],srcM[0]]))throw Error('wrong V2 actual law');
 return {p10,keep};
}
function chOpts(M,allowed,ord){
 const n=M.length, out=[], base=I(n).filter(i=>M[i]).sort((a,b)=>M[b]-M[a]), s=new Int8Array(n);
 const row=base.map(x=>ord.map(h=>sign(h,x))), S=sum(M), md=ord.map(h=>{
  const r=allowed[h];return I(2*S+1).map(z=>Math.min(...r.map(x=>Math.abs(x-(z-S)))));
 });
 function walk(j,left){
  if(j===base.length){out.push(s.slice());return;}
  const m=M[base[j]], coeff=row[j], r=left-m;
  for(let x=-m;x<=m;x+=2){
   let ok=true;for(let i=0;i<n;i++){s[i]+=x*coeff[i];if(md[i][s[i]+S]>r)ok=false;}
   if(ok)walk(j+1,r);
   for(let i=0;i<n;i++)s[i]-=x*coeff[i];
  }
 }
 walk(0,S);
 out.sort((a,b)=>{for(let i=0;i<n;i++)if(a[i]!==b[i])return a[i]-b[i];return 0;});
 return out;
}
function range(list,a,b,idx,v,upper){
 let lo=a,hi=b;
 while(lo<hi){const j=(lo+hi)>>1,x=list[j][idx];if(x<v||(upper&&x===v))lo=j+1;else hi=j;}
 return lo;
}
function tryExtend(R,fullP,cached){
 const n=R.length, M=R[0], d=M.length, PP=I(d).map(c=>inverse(R,c)), all=I(n).map(j=>cached[fullP[n+j]]);
 if(all.some(a=>a.length===0))return [];
 const ord=I(n).sort((a,b)=>all[a].length-all[b].length||a-b);
 const vals=I(d).map(c=>all.map(x=>[...new Set(x.map(v=>v[c]))]));
 const C=PP.map((mass,c)=>chOpts(mass,vals[c],ord));if(C.some(a=>!a.length))return [];
 const result=[], add=Array(n);
 function rec(j,from,to){
  if(j===n){
   const fine=R.concat(add.map(x=>x.slice()));
   for(let c=0;c<d;c++){
    const v=inverse(fine,c);
    if(PP[c].some((x,i)=>x!==v[i]+v[i+n]))throw Error('child fails real parent-cell marginal');
   }
   result.push(fine);
   return;
  }
  for(const z of all[ord[j]]){
   const a=[],b=[];let ok=true;
   for(let c=0;c<d;c++){
    const y=C[c], k=range(y,from[c],to[c],j,z[c],false);
    if(k===to[c]||y[k][j]!==z[c]){ok=false;break;}
    a.push(k);b.push(range(y,k,to[c],j,z[c],true));
   }
   if(ok){add[ord[j]]=z;rec(j+1,a,b);}
  }
 }
 rec(0,Array(d).fill(0),C.map(a=>a.length));return result;
}
function bKey(x){return x.flat().join(',');}

function masslaw(){
 const p10=[];for(let q=-31;q<=31;q+=2){const w=weight(10,q);if(Number.isInteger(w)&&w>=0&&w<=36)p10.push([q,w]);}
 const keep=p10.filter(([q,w])=>!FORBID.has(w)).map(([q,w])=>({q,w,omega:((31-q)/2)%2,M:[(31+q)/2,(31-q)/2,36-w,w]}));
 if(!same(keep.map(x=>x.M),[srcM[1],srcM[0]]))throw Error('wrong V2 actual law');
 return {p10,keep};
}
function starP(){
 // Nine nonorigin physical circuit positions: basis 1..128 and their sum 255.
 const P=[0,...I(8).map(i=>1<<i),255], dual=[3,5,9,17], signs=dual.map(h=>P.flatMap((x,i)=>sign(h,x)<0?[i]:[]));
 if(!same(signs,[[1,2],[1,3],[1,4],[1,5]]))throw Error('stars do not have a single physical pivot');
 const profile=I(16).map(h=>{
  let d=0;for(let i=0;i<4;i++)if(h>>i&1)d^=dual[i];
  return sum(P.map(x=>sign(d,x)));
 });
 if(profile.some((p,h)=>p!==10-2*(pop(h)+pop(h)%2)))throw Error('wrong four-cut pattern');
 return {P,dual,signs,profile};
}
function simplexP(){
 const P=[0,...I(9).map(i=>1<<i)], dual=I(5).map(i=>1<<i),
 profile=I(32).map(h=>sum(P.map(x=>sign(h,x))));
 if(profile.some((p,h)=>p!==10-2*pop(h)))throw Error('wrong real simplex profile');
 return {P,dual,profile};
}
function simplexRows(p){
 const out=[];
 for(let q=-31;q<=31;q+=2){const w=weight(p,q);if(Number.isInteger(w)&&w>=0&&w<=36&&!FORBID.has(w))out.push([q,36-2*w]);}
 return out;
}
function stages(P,M,rowMaker,d=3){
 const C=Object.fromEntries([...new Set(P)].map(p=>[p,rowMaker(p,M)]));
 let R=[[M]], arr=[];
 for(let i=1;i<=d;i++){R=R.flatMap(x=>tryExtend(x,P,C));arr.push(R.length);}
 return {R,C,arr};
}
function perm(S){
 if(!S.length)return [[]];
 return S.flatMap((z,i)=>perm(S.slice(0,i).concat(S.slice(i+1))).map(a=>[z,...a]));
}
function starMaps(d,P){
 // A base-mask row is evaluated on the even subset (pivot parity, base leaves).
 // Extend the same permutation by fixing the fourth leaf.
 const n=1<<d, decode=h=>(h<<1)|(pop(h)&1), F=perm(I(d+1)).map(a=>{
  function put(h){
   let z=0,m=decode(h);
   for(let i=0;i<a.length;i++)if(m>>i&1)z|=1<<a[i];
   if(m>>(d+1)&1)z|=1<<(d+1);
   return z>>1;
  }
  const q=I(2*n).map(put);
  if(new Set(q).size!==2*n||q.some((x,i)=>P[x]!==P[i])||q.slice(0,n).some(x=>x>=n))throw Error('star symmetry does not extend in same true flag');
  return q.slice(0,n);
 });
 if(new Set(F.map(bKey0)).size!==facts(d+1))throw Error('star action missing');
 return F;
}
function facts(n){let r=1;for(let i=2;i<=n;i++)r*=i;return r;}
function bKey0(x){return x.join(',');}
function simplexMaps(d,P){
 const F=perm(I(d)).map(a=>{
  const q=I(1<<(d+1)).map(h=>a.reduce((z,x,i)=>z|((h>>i&1)<<x),h&(1<<d)));
  if(new Set(q).size!==q.length||q.some((x,i)=>P[x]!==P[i]))throw Error('simplex symmetry does not preserve actual p');
  return q.slice(0,1<<d);
 });
 if(new Set(F.map(bKey0)).size!==facts(d))throw Error('simplex orbit maps missing');
 return F;
}
function orb(R, maps, outside, expectClosed){
 const key=x=>x.flat().join(','), all=new Map(R.map(x=>[key(x),x]));
 if(all.size!==R.length)throw Error('duplicated actual row');
 const visited=new Set(), reps=[];
 for(let [k,x] of all){
  if(visited.has(k))continue;
  const n=x.length, partial=new Set(), full=new Set();
  for(let M of maps)for(let t of I(outside?n:1)){
   const y=M.map((h,i)=>outside?[x[h][0],sign(i,t)*x[h][1],x[h][2],sign(i,t)*x[h][3]]:x[h]);
   const id=key(y);full.add(id);
   if(all.has(id))partial.add(id);else if(expectClosed)throw Error('first complete labelled pool not stable under real symmetry');
  }
  if(!partial.has(k)||[...partial].some(id=>visited.has(id)))throw Error('bad orbit partition of labelled pool');
  partial.forEach(id=>visited.add(id));reps.push({R:x,full:full.size,inside:partial.size});
 }
 if(visited.size!==all.size)throw Error('orbital coverage');
 return reps;
}
function rank8(){
 const F=starP();
 const answer=[1,0].map(omega=>{
  const root=stages(F.profile,srcM[omega],sigRows), rs=orb(root.R,starMaps(3,F.profile),true,true),
   degrees=rs.map(x=>tryExtend(x.R,F.profile,root.C).length);
  return {omega,roots:root.arr,all:root.R.length,reps:rs.length,degrees,orbits:rs.map(({R,full,inside})=>({full,inside,columnMass:R[0].map((_,c)=>inverse(R,c))}))};
 });
 if(!same(answer.map(x=>[x.all,x.reps,sum(x.degrees)]),[[408,7,0],[820,22,0]]))throw Error('ten-circuit mismatch '+JSON.stringify(answer.map(x=>[x.all,x.reps,sum(x.degrees)])));
 return {flag:F,omega:answer};
}
function rank9Parent(){
 const F=simplexP(), M=[31,36], root=stages(F.profile,M,simplexRows), R=orb(root.R,simplexMaps(3,F.profile),false,true);
 return {F,root,R};
}
function rank9(){
 const {F,root,R}=rank9Parent(), first=R.map(r=>extendSimplexEnergy(r.R,F.profile,root.C)),four=first.flat(),
 T=orb(four,simplexMaps(4,F.profile),false,false), last=T.map(r=>extendSimplexEnergy(r.R,F.profile,root.C));
 const hist=[root.R.length,R.length,four.length,T.length,last.flat().length];
 if(!eq(hist,[682,128,207,44,0]))throw Error('simplex counts mismatch '+JSON.stringify(hist));
 return {flag:F,initial:root.arr,hist,tiers:[R,T].map((tier,j)=>tier.map(({R,full,inside},i)=>({full,inside,child:(j?last:first)[i].length,masses:R[0].map((_,c)=>inverse(R,c))})))};
}

function extendSimplexEnergy(R,P,C){
 const n=R.length,d=Math.log2(n),U=inverse(R,0),K=inverse(R,1),
  p=I(n).map(i=>i===0?8-d:(i&(i-1))===0?1:0),
  g=I(n).map(h=>sum(p.map((x,i)=>x*sign(h,i))));
 if(!eq(g,P.slice(n,2*n)))throw Error('wrong physical P anticube');
 const W=I(n).map(h=>new Map(C[g[h]])), T=Array.from({length:K[0]+1},(_,i)=>37+6*(2*i-K[0])-sum(p.map(z=>z*z)));
 const pts=I(n).filter(i=>U[i]).sort((a,b)=>U[b]-U[a]||Math.abs(p[b])-Math.abs(p[a])||a-b),
  nn=pts.length, V=pts.map(i=>I(U[i]+1).map(j=>2*j-U[i])),
  score=V.map((A,i)=>A.map(x=>x*x+4*p[pts[i]]*x)),
  suf=Array(nn+1);
 suf[nn]=new Set([0]);
 for(let j=nn-1;j>=0;j--)suf[j]=new Set(score[j].flatMap(x=>[...suf[j+1]].map(y=>x+y)));
 const mt=R[0][0], minDist=W.map(m=>I(2*mt+1).map(x=>Math.min(...[...m.keys()].map(q=>Math.abs(q-(x-mt))))));
 const s=new Int8Array(n), dirs=pts.map(x=>I(n).map(h=>sign(h,x))),out=[];
 function go(j,left,E){
  if(!T.some(t=>suf[j].has(t-E)))return;
  if(j===nn){
   const b=I(n).map(h=>W[h].get(s[h]));
   if(b.some(x=>x===undefined))return;
   for(let i=0;i<n;i++){
    const z=I(n).reduce((a,h)=>a+b[h]*sign(h,i),0);
    if(z%n||Math.abs(z/n)>K[i]||((z/n-K[i])%2)!==0)return;
   }
   const X=R.concat(b.map((v,h)=>[s[h],v]));
   for(let c=0;c<2;c++){
    const a=inverse(X,c), base=c?K:U;if(base.some((z,i)=>a[i]+a[i+n]!==z))throw Error('lost simplex father');
   }
   out.push(X);return;
  }
  const m=U[pts[j]], ord=dirs[j], tail=left-m;
  for(let i=0;i<V[j].length;i++){
   const x=V[j][i],e=E+score[j][i];
   if(!T.some(t=>suf[j+1].has(t-e)))continue;
   let live=true;
   for(let h=0;h<n;h++){s[h]+=x*ord[h];if(minDist[h][s[h]+mt]>tail)live=false;}
   if(live)go(j+1,tail,e);
   for(let h=0;h<n;h++)s[h]-=x*ord[h];
  }
 }
 go(0,mt,0);return out;
}

function main(mode='all'){
 if(!['all','rank8','rank9'].includes(mode))throw Error('use rank8, rank9 or all');
 const out={law:masslaw()};
 if(mode!=='rank9')out.rank8=rank8();
 if(mode!=='rank8'){
  out.allowedSimplexRows=[8,6,4,2,0].map(p=>[p,simplexRows(p)]);
  out.rank9=rank9();
 }
 return out;
}
console.log(JSON.stringify(main(typeof process==='undefined'?undefined:process.argv[2])));
