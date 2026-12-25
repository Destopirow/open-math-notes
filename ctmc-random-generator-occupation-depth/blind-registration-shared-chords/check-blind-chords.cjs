'use strict';
function run(){
const check=(v,s)=>{if(!v)throw Error(s);};
const abs=x=>x<0n?-x:x,gcd=(x,y)=>y===0n?abs(x):gcd(y,x%y);
function G(x=0n,y=0n,d=1n){x=BigInt(x);y=BigInt(y);d=BigInt(d);check(d!==0n,'zero denominator');
 let g=gcd(gcd(x,y),d)*(d<0n?-1n:1n);return [x/g,y/g,d/g];}
const O=G(),I=G(1),add=(a,b)=>G(a[0]*b[2]+b[0]*a[2],a[1]*b[2]+b[1]*a[2],a[2]*b[2]);
const neg=a=>G(-a[0],-a[1],a[2]),sub=(a,b)=>add(a,neg(b)),con=a=>G(a[0],-a[1],a[2]);
const mul=(a,b)=>G(a[0]*b[0]-a[1]*b[1],a[1]*b[0]+a[0]*b[1],a[2]*b[2]);
const sq=a=>G(a[0]*a[0]+a[1]*a[1],0,a[2]*a[2]),l1=a=>G(abs(a[0])+abs(a[1]),0,a[2]);
const div=(a,b)=>{let t=mul(a,con(b)),v=sq(b);return G(t[0]*v[2],t[1]*v[2],t[2]*v[0]);};
const real=a=>G(a[0],0,a[2]),imag=a=>G(a[1],0,a[2]),eq=(a,b)=>a.every((x,i)=>x===b[i]);
const le=(a,b)=>{check(a[1]===0n&&b[1]===0n,'nonreal inequality');return a[0]*b[2]<=b[0]*a[2];},min=(a,b)=>le(a,b)?a:b;
const pow=(a,n)=>{let t=I;for(let i=0;i<n;i++)t=mul(t,a);return t;},half=G(1,0,2);
const pts=[I,G(-1),G(0,1),G(0,-1)];
for(const [a,b] of [[1,2],[2,3],[1,4],[3,5],[1,20],[6,7]]){
 let s=G(b*b-a*a,2*a*b,b*b+a*a);pts.push(s,con(s));}
const out={status:'PASS',actualCategoricalPairMeans:0,chordLineIdentities:0,weightedChordsAndMassBounds:0,secondaryOffsetTransfers:0,positiveNuisancePairs:0,wholePureReadoutWords:0,physicalMixedHarmonics:0};
const P=x=>{const a=add(G(1,0,3),div(real(x),G(20))),b=add(G(1,0,3),div(imag(x),G(20)));return [a,b,sub(sub(I,a),b)];};
const Z=[G(40,-20,3),G(-20,40,3),G(-20,-20,3)];
for(const t of pts)for(const s of pts)for(const g of [0,1]){
 const p=P(t),y=g?mul(t,s):t,r=P(y);let E=O;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)E=add(E,mul(mul(p[i],r[j]),mul(con(Z[i]),Z[j])));
 check(eq(E,g?s:I),'same-draw two-readout projection');out.actualCategoricalPairMeans++;
}
const weights=[O,G(1,0,21),G(1,0,4),half,G(13,0,16),I];
for(const z of pts.slice(1))for(const v of pts.slice(1)){
 const c=sub(I,z),f=sub(I,v),diff=sq(sub(z,v));
 const s2=min(sq(c),sq(f));const cross=imag(mul(con(c),f));
 check(eq(mul(G(4),sq(cross)),mul(mul(sq(c),sq(f)),diff)),'signed chord projection');out.chordLineIdentities++;
 for(const w of weights)for(const u of weights){const E=sq(sub(mul(w,c),mul(u,f)));
  check(le(mul(mul(sq(u),sq(f)),diff),mul(G(4),E)),'weighted angle');
  check(le(mul(sq(sub(w,u)),sq(s2)),mul(G(16),E)),'mass even for small active chart');
  out.weightedChordsAndMassBounds++;
  for(const [b,b2] of [[I,pts[7]],[pts[11],I],[pts[5],pts[14]]]){
   const d=sq(sub(mul(w,sub(I,b)),mul(u,sub(I,b2))));
   check(le(mul(sq(u),sq(sub(b,b2))),add(mul(G(2),d),mul(G(8),sq(sub(w,u))))),'secondary repair at arbitrary offset');out.secondaryOffsetTransfers++;
  }
 }
}
const coeff=[G(1,0,40),G(0,-1,40),G(-1,1,40)];
// Direct physical per-word Laurent likelihood: change actual source inside every factor.
function prod(word,origins){
 let p=new Map([[0,I]]);
 for(let h=0;h<word.length;h++){let x=mul(coeff[word[h]],origins[h]);let r=new Map();
  for(const [k,c] of p)for(const [j,u] of [[-1,con(x)],[0,G(1,0,3)],[1,x]]){
   r.set(k+j,add(r.get(k+j)||O,mul(c,u)));}
  p=r;}
 return p;
}
const seen=new Map();
function pure(word,z){const key=word.join('')+';'+z.join('/');if(!seen.has(key))seen.set(key,prod(word,word.map(()=>z)));return seen.get(key);}
function chart(p,a,k){return add(mul(half,p.get(0)),real(mul(con(a),p.get(k)||O)));}
for(const s of [pts[1],pts[2],pts[4],pts[6],pts[10]])for(const u of [pts[3],pts[5],pts[8],pts[12],pts[15]])for(let k=3;k<=6;k++){
 const z=pow(con(s),k),v=pow(con(u),k);if(eq(z,v))continue;
 const d=l1(sub(z,v)),d0=l1(sub(I,z));
 const B=mul(G(1,0,24),eq(d0,O)?I:min(I,div(d,d0)));
 const A=div(mul(sub(I,v),B),sub(z,v)),F=sub(A,B);
 check(le(sq(A),G(1,0,16))&&le(sq(F),G(1,0,16)),'positive chart densities');
 check(eq(add(neg(B),sub(mul(z,A),mul(v,F))),O),'nuisance cancellation');out.positiveNuisancePairs++;
 const a0=mul(neg(half),B),f0=mul(half,B);
 for(let n=0;n<=7;n++)for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){
    let word=[...Array(i).fill(0),...Array(j).fill(1),...Array(n-i-j).fill(2)];
    const zero=pure(word,I);
    const mu=add(chart(zero,a0,k),chart(pure(word,s),A,k));
    const nu=add(chart(zero,f0,k),chart(pure(word,u),F,k));
    check(eq(mu,nu),'entire actual unpaired word differs');out.wholePureReadoutWords++;}
 for(const j of [0,1,2])for(const l of [0,1,2]){
    const x=prod([j,l],[I,I]),y=prod([j,l],[I,pts[4]]);
    check(eq(add(chart(x,a0,k),chart(y,A,k)),add(chart(x,f0,k),chart(y,F,k))),'primary pair not blind');out.physicalMixedHarmonics++;}
}
return out;
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
