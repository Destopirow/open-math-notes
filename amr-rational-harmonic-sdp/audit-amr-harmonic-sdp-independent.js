// Exact independent audit: harmonic matchings (not projector inversion), parity-basis conversion and transport.
'use strict';
const ck=(v,t)=>{if(!v)throw Error(t)};
const ar=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const Q=(a,b=1n)=>{const d=gcd(a,b);return [a/d,b/d]};
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d);
const eql=([a,b],[c,d])=>a*d===b*c;
const dot=(x,y)=>x.reduce((a,v,i)=>a+v*y[i],0n);
const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};
const par=x=>pop(x)%2?-1n:1n, sgn=x=>x%2?-1n:1n;
function comb(n,k){if(k<0||k>n)return 0n;let s=1n;for(let i=1;i<=k;i++)s=s*BigInt(n-i+1)/BigInt(i);return s;}
const groups=n=>ar(n+1,j=>ar(1<<n,x=>x).filter(x=>pop(x)===j));
function base(n,r,L){
 const H=[], coeff=[];
 function build(p,used){
  if(p.length===r){
   let x=L.map(x=>p.reduce((s,[a,b])=>s*BigInt((x>>a&1)-(x>>b&1)),1n));
   for(const a of H){let s=dot(a,x);if(!s)continue;let d=dot(a,a);x=x.map((t,i)=>t*d-a[i]*s);
    let g=x.reduce(gcd,0n);if(g)x=x.map(t=>t/g);
   }
   if(x.some(t=>t)){H.push(x);coeff.push(dot(x,x));}
   return;
  }
  for(let i=p.length?p.at(-1)[0]+1:0;i<n;i++)if(!(used>>i&1))
   for(let j=i+1;j<n;j++)if(!(used>>j&1))build(p.concat([[i,j]]),used|(1<<i)|(1<<j));
 }
 build([],0);
 ck(BigInt(H.length)===comb(n,r)-comb(n,r-1),'harmonic dimension');
 return [H,coeff];
}
let points=0,moments=0,norms=0,witness=0;
function packet(n,k,mode){
 const layers=groups(n), d=1<<n;
 const z=ar(2,a=>ar(d,x=>{
  if(mode==='paired'){
   const pair=[[8n,0n],[-3n,-1n],[-3n,1n],[-2n,0n]];
   let P=[1n,0n];for(let i=0;i<k;i++){
    let [c,d]=pair[x>>(2*i)&3];P=[P[0]*c-7n*P[1]*d,P[0]*d+P[1]*c];
   }
   let extra=1n;for(let i=2*k;i<n;i++)extra*=x>>i&1?1n:2n;
   return P[a]*extra;
  }
  return ar(d,t=>t).filter(t=>pop(t)>=k).reduce((s,t)=>s+BigInt((3*t*t+(17+2*a)*t+a)%11-5)*par(t&x),0n);
 }));
 const w=mode==='paired'?[1n,7n]:[1n,1n];
 if(mode==='paired'){for(let x=0;x<d;x++)ck(
   w[0]*z[0][x]**2n+w[1]*z[1][x]**2n===4n**BigInt(k+n-pop(x)),'paired normalized bias');
   witness+=d;
 }
 const raw=layers.map(L=>L.reduce((s,x)=>s+w[0]*z[0][x]**2n+w[1]*z[1][x]**2n,0n));
 const part=ar(n+1,()=>Q(0n)),reconstructed=ar(d,()=>Q(0n));
 const slack=ar(n+1,()=>Q(0n));let storeK=null;
 for(let r=0;r<=Math.floor(n/2);r++){
  const [H,NH]=base(n,r,layers[r]), B=ar(n-2*r+1,t=>comb(n-2*r,t));
  const Z=ar(B.length,t=>ar(H.length,m=>layers[r+t].map(x=>H[m].reduce((v,h,i)=>v+((layers[r][i]&x)===layers[r][i]?h:0n),0n))));
  const U=Z.map((R,t)=>R.map(u=>z.map(v=>dot(u,layers[r+t].map(x=>v[x])))));
  for(let t=0;t<B.length;t++)for(let m=0;m<H.length;m++){
   ck(dot(Z[t][m],Z[t][m])===NH[m]*B[t],'independent harmonic lift norm');norms++;
  }
  if(r<k)for(let m=0;m<H.length;m++)for(let a=0;a<2;a++){
   const v=U.map(j=>j[m][a]),c=[];
   for(let t=0;t<k-r;t++){ck(v.reduce((s,w,j)=>s+w*comb(j,t),0n)===0n,'actual Walsh-high moments');moments++}
   for(let l=0;l<n-k-r+1;l++)c.push(v[l]-c.reduce((s,q,k0)=>s+q*sgn(l-k0)*comb(k-r,l-k0),0n));
   v.forEach((u,j)=>{ck(c.reduce((s,q,l)=>s+(l<=j?q*sgn(j-l)*comb(k-r,j-l):0n),0n)===u,'direct D coordinates');moments++;});
  }
  const M=U.map(row=>row.reduce((v,o,m)=>add(v,Q(w[0]*o[0]**2n+w[1]*o[1]**2n,NH[m])),Q(0n)));
  if(r===k)storeK={B,Z,H,NH};
  for(let t=0;t<B.length;t++){
   const j=r+t,L=layers[j],s=Q(M[t][0],M[t][1]*B[t]);
   part[j]=add(part[j],s);
   if(r>=k){slack[j]=add(slack[j],s);continue;}
   for(let i=0;i<L.length;i++){
    const p=Z[t].reduce((v,row,m)=>add(v,Q(row[i]**2n,NH[m])),Q(0n));
    const c=Q(M[t][0]*p[0],M[t][1]*p[1]*B[t]**2n*BigInt(H.length));
    reconstructed[L[i]]=add(reconstructed[L[i]],c);
   }
  }
 }
 const {B,Z,H,NH}=storeK;
 for(let t=0;t<B.length;t++){
  const L=layers[k+t],M=Q(slack[k+t][0]*B[t],slack[k+t][1]);
  for(let i=0;i<L.length;i++){
   const p=Z[t].reduce((v,row,m)=>add(v,Q(row[i]**2n,NH[m])),Q(0n));
   reconstructed[L[i]]=add(reconstructed[L[i]],Q(M[0]*p[0],M[1]*p[1]*B[t]**2n*BigInt(H.length)));
  }
 }
 for(let j=0;j<=n;j++){
  ck(eql(part[j],Q(raw[j])),'total layer PSD compression');
  for(const x of layers[j]){ck(eql(reconstructed[x],Q(raw[j],BigInt(layers[j].length))),'reverse pointwise diagonal');points++;}
 }
}
const cases=[[2,1],[3,1],[4,2],[5,2],[6,2],[6,3],[7,2],[7,3]];
for(const [n,k] of cases)for(const kind of ['paired','general'])packet(n,k,kind);
let parityChange=0,diag=0,mix=0;
for(let n=2;n<=23;n++)for(let k=1;k<=n/2;k++)for(let r=0;r<k;r++)
 for(let t=0;t<k-r;t++)for(let u=0;u<=n-k-r;u++){
  let s=0n;for(let j=0;j<=n-2*r;j++)s+=sgn(j+r)*comb(n-2*r,j)*comb(j,t)*comb(j,u);
  ck(s===0n,'parity/evaluation coefficient conversion');parityChange++;
 }
for(let n=2;n<=8;n++)for(let k=1;k<=n/2;k++){
 const d=1<<n,U=(1<<k)-1,V=(d-1)^U, f=ar(d,i=>BigInt((37*i*i+11*i+1)%113-56));
 const out=ar(d,()=>0n);
 for(let E=0;E<d;E++){
  const S=U|(V&(d-1-E)), T=V|(U&(d-1-E));
  ck((S^T)===E&&pop(S)>=k&&pop(T)>=k,'allowed Walsh symmetric unit');
  let c=0n;for(let x=0;x<d;x++)c+=f[x]*par(x&E);
  for(let x=0;x<d;x++)out[x]+=2n*c*par(x&S)*par(x&T);
 }
 for(let x=0;x<d;x++){ck(out[x]===2n*BigInt(d)*f[x],'diagonal right inverse');diag++;}
}
for(let m=2n;m<=35n;m++)for(let b=0n;2n*b<=m;b++)for(let bp=b+1n;2n*bp<=m;bp++){
 const a=m-b,ap=m-bp,den=a**4n-b**4n,C=a*a*ap*ap-b*b*bp*bp,D=a*a*bp*bp-b*b*ap*ap;
 ck(C>=D&&2n*m*m*D>=(bp-b)**2n*den&&C+D<=den&&D>0n,'rational flip coefficient bounds');
 ck(C*a*a+D*b*b===den*ap*ap&&C*b*b+D*a*a===den*bp*bp,'exact local squared law');mix++;
}
console.log(JSON.stringify({packets:2*cases.length,points,moments,norms,explicitWordNorms:witness,parityChangeCoefficients:parityChange,rightInverseCoordinates:diag,transportParameters:mix}));