'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
function bits(n){let z=0;for(;n;n&=n-1)z++;return z;}
function chi(h,t){return bits(h&t)&1?-1:1;}
function fw(a){return a.map((_,t)=>a.reduce((s,v,h)=>s+v*chi(h,t),0));}
const V=[0,1,2,3], table=[];
for(let p=-19;p<=19;p+=2){
 const n=p*p+88*p+22*22-37;
 if(n%6)continue;
 const K=n/6;if(Math.abs(K)>72||K%2)continue;
 const w=(72-K)/2;
 check(w>=0&&w<=72&&Number.isInteger(w),'real signed defect power');
 table.push({p,K,w});
}
check(table.map(x=>[x.p,x.K].join(',')).join(';')==='-9,-44;-7,-20;-3,32;-1,60','physical Q22 full-sign ambient rows');
let cases=0,positive=0,rejectedNonInteger=0,rejectedNegative=0;
const canonical=new Map,named=[];
const bases=[];
for(let a=1;a<4;a++)for(let b=1;b<4;b++)if(a!==b)bases.push([0,a,b,a^b]);
for(const a of table)for(const b of table)for(const c of table){
 cases++;
 const ph=[19,a.p,b.p,c.p],kh=[72,a.K,b.K,c.K];
 const P=fw(ph).map(v=>v/4),K=fw(kh).map(v=>v/4);
 if([...P,...K].some(v=>!Number.isInteger(v))){rejectedNonInteger++;continue;}
 if([...P,...K].some(v=>v<0)){rejectedNegative++;continue;}
 positive++;
 check(P.reduce((s,v)=>s+v,0)===19&&K.reduce((s,v)=>s+v,0)===72,'true projected mass');
 const omega=P.reduce((d,v,x)=>v%2?d^x:d,0);
 check(V.every(h=>((19-ph[h])/2)%2===Number(chi(h,omega)<0)),'exact actual projected other support XOR');
 // Independent verification of the full projected physical weighted law.
 const htop=V.map(t=>P.reduce((s,v,x)=>s+v*P[t^x],0)+88*P[t]+484*Number(t===0));
 check(htop.every((x,t)=>x===512+37*Number(t===0)+6*K[t]),'same P/Q/K true shape physical equation');
 const lows=V.filter(x=>x!==0&&P[x]===5&&K[x]<=4);
 check(lows.length,'there exists a real shared low-five box');
 let permutations=bases.map(g=>JSON.stringify([g.map(t=>P[t]),g.map(t=>K[t])])).sort();
 const key=permutations[0];
 canonical.set(key,(canonical.get(key)||0)+1);
 named.push({P,K,omega,lows});
}
check(cases===64&&canonical.size===5,'whole true four-label classification');
const matches=Array.from(canonical,([key,count])=>{
 const [P,K]=JSON.parse(key);return {P,K,count,lows:V.filter(x=>x&&P[x]===5&&K[x]<=4).map(x=>[x,K[x]])};
}).sort((x,y)=>x.P[0]-y.P[0]||x.K[0]-y.K[0]);
function diffs(F,n){
 const R=Array(n).fill(0);
 for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++)R[F[i]^F[j]]++;
 return R;
}
function forwardSet(A,B,n){
 const Z=Array(n).fill(0);for(const a of A)for(const b of B)Z[a^b]++;return Z;
}
function sets(s,n,f,a=[]){
 if(!n){f(a);return;}
 for(let i=0;i<=s.length-n;i++)sets(s.slice(i+1),n-1,f,a.concat(s[i]));
}
const P4=[0,1,2,4,8],P3=[0,1,2,3,4],D4=diffs(P4,16),D3=diffs(P3,8);
check(D4.slice(1).every((v,i)=>v===Number(bits(i+1)<=2)),'basis exact forbidden Hamming directions');
check(D3.slice(1,4).every(v=>v===2),'plane exactly two F pairs per plane direction');
let triples=0;
for(const F of [P4,P3])sets(F,3,T=>{
  // Translate the common genuine output to zero. Then the three Q points
  // are the same T in these coordinates, not three independently placed witnesses.
  const Q=T,f=forwardSet(F,Q,16);
  check(f[0]>=3,'three same-output actual matching reps');
  const C=[];
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)C.push(T[i]^T[j]);
  const cost=x=>Math.max(0,Math.ceil((2*f[x]-2)/3));
  check(new Set(C).size===3&&C.every(t=>f[t]>=2&&cost(t)>=1)&&cost(0)>=2,'coherent three crosses at >=5 defect units');
  const Fd=diffs(F,16),Qd=diffs(Q,16);
  check(f.reduce((s,v)=>s+v*(v-1)/2,0)===2*Fd.reduce((s,v,x)=>s+v*Qd[x],0),'exact collision identity on literal matched fixtures');
  triples++;
});
const basisCost=Array(17).fill(Infinity),basisProfiles={};let p0=0,basisTests=0;
for(let mask=0;mask<1<<16;mask++){
 const S=[];for(let i=0;i<16;i++)if(mask>>i&1)S.push(i);
 const fd=diffs(S,16),e=fd.reduce((s,v,i)=>s+v*D4[i],0),m=S.length;
 basisTests++;
 check(m<=2+e,'forbidden-pair deletion bound on every true local T subset');
 basisCost[m]=Math.min(basisCost[m],e);
 if(e<=2){
  const k=m+':'+e;basisProfiles[k]=(basisProfiles[k]||0)+1;
  if(e===0)p0=Math.max(p0,m);
 }
}
check(p0===2,'basis alpha two on actual 16-point T coset');
let states=[0,-Infinity,-Infinity];
for(let i=0;i<8;i++){
 const R=[-Infinity,-Infinity,-Infinity];
 for(let e=0;e<=2;e++)if(Number.isFinite(states[e]))for(let q=0;q<17;q++){
    const c=basisCost[q];if(e+c<=2)R[e+c]=Math.max(R[e+c],states[e]+q);
 }
 states=R;
}
check(Math.max(...states)<=18,'actual eight same direction cube boxes vs energy <=2');
const planeLocal=[];
for(let mask=0;mask<16;mask++){
 const S=[];for(let t=0;t<4;t++)if(mask>>t&1)S.push(t);
 const f=diffs(S,8);
 const e=f.reduce((s,v,t)=>s+v*D3[t],0);
 check(e===S.length*(S.length-1),'plane internal pair weighted cost literal');
 planeLocal.push({mask,count:S.length,energy:e});
}
// Exact reachable projected support sizes in the 32 true U cosets, for Q mass22.
let D=new Map([['0,0',0]]);
for(let g=0;g<32;g++){
 const E=new Map;
 for(const [key,n] of D){
  const [m,c]=key.split(',').map(Number);
  for(const a of planeLocal){
   const b=m+a.count,e=c+a.energy;if(b>22||e>2)continue;
   const k=b+','+e,z=n+Number(a.count>0);
   E.set(k,Math.min(E.get(k)??Infinity,z));
  }
 }
 D=E;
}
const support=Array.from({length:3},(_,i)=>D.get('22,'+i)??null),lower=Math.min(...support.filter(v=>v!==null));
check(lower===21&&2*lower-32===10,'real plane full occupancy forces >=10 double boxes, four allowed');
console.log(JSON.stringify({profile:{table,cases,positive,rejectedNonInteger,rejectedNegative,matches,named},mixed:{triples,lowBound:5,capDouble:4,energy:2},basis:{basisTests,profile:basisProfiles,minLocal:basisCost,after8:states},plane:{planeLocal,support,lower,intersections:2*lower-32}}));
