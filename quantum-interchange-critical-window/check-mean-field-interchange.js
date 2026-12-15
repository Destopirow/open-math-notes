'use strict';
// Exact small-n Schur block and swap trace checks plus floating-point d=3 regression.
// Usage: node check-mean-field-interchange.js
const fact = n => {let a=1n;for(let j=2;j<=n;j++) a*=BigInt(j);return a;};
function* parts(n,d,max=n,p=[]) {
  if(d===0){if(n===0)yield p;return;}
  for(let j=Math.min(n,max);j>=Math.ceil(n/d);--j)
    yield* parts(n-j,d-1,j,[...p,j]);
}
function exact(d,n) {
  let moments=Array(5).fill(0n);
  const P=d*(d-1)/2,m=n+P;
  let checked=0;
  for(const p of parts(n,d)) {
    const l=p.map((v,i)=>v+d-1-i);
    let Vnum=1n,Vden=1n,hook=1n,e=0;
    for(let i=0;i<d;i++){
      for(let j=i+1;j<d;j++){Vnum*=BigInt(l[i]-l[j]);Vden*=BigInt(j-i);}
      for(let j=1;j<=p[i];j++){
        let h=p[i]-j+1;
        for(let k=i+1;k<d;k++)if(p[k]>=j)h++;
        hook*=BigInt(h);
        e+=j-i-1;
      }
    }
    if(Vnum%Vden||fact(n)%hook)throw Error('non-integral factors');
    const weight=(Vnum/Vden)*(fact(n)/hook);
    const denominator=l.reduce((z,k)=>z*fact(k),Vden);
    if(weight*denominator!==fact(n)*Vnum**2n)throw Error('weight mismatch');
    const C=Array.from({length:d},(_,i)=>(d-i-1)*(d+i)).reduce((a,b)=>a+b,0);
    if(2*e!==l.reduce((a,k)=>a+k*k,0)-(2*d-1)*m+C)throw Error('content mismatch');
    for(let k=0;k<5;k++)moments[k]+=weight*BigInt(e)**BigInt(k);
    checked++;
  }

  const size=d**n,pow=Array.from({length:n},(_,i)=>d**i);
  const links=(w)=>{
    const ds=pow.map(a=>Math.floor(w/a)%d),adj=new Map();
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
      const v=w+(ds[j]-ds[i])*(pow[i]-pow[j]);
      adj.set(v,(adj.get(v)||0)+1);
    }
    return adj;
  };
  const adj=Array.from({length:size},(_,i)=>links(i)),actual=[BigInt(size),0n,0n,0n,0n];
  for(let i=0;i<size;i++) {
    const sq=new Map();
    actual[1]+=BigInt(adj[i].get(i)||0);
    for(const [j,a] of adj[i])
      for(const [k,b] of adj[j])
        sq.set(k,(sq.get(k)||0)+a*b);
    actual[2]+=BigInt(sq.get(i)||0);
    for(const [j,c] of sq){
      actual[3]+=BigInt(c*(adj[i].get(j)||0));
      actual[4]+=BigInt(c*c);
    }
  }
  if(moments.some((v,i)=>v!==actual[i]))throw Error('swap trace mismatch');
  return checked;
}
let checked=0;
for(let d=2;d<=4;d++)for(let n=1;n<=6;n++)checked+=exact(d,n);
console.log('Exact checks:',checked,'blocks; 90 direct swap trace moments.');

const d=3,kappa=1/12,bc=4*Math.log(2),a=3-bc,c=6-bc;
const K=Math.sqrt(2)*Math.pow(1/2,4)*Math.pow(a,3.5)/(2*Math.pow(c,1.5));
const center=-Math.log(K)/kappa;
console.log({bc,kappa,K,center,physicalCenter:center-3*bc,
             unifAtCritical:1/(K*Math.exp(kappa*3*bc))});
function wells(n,R=23) {
  const m=n+3,root=Math.sqrt(m);
  const tilt=[0,bc*3*m/n,center-2*Math.log(m)/kappa];
  const lg=new Float64Array(m+1);
  for(let i=1;i<=m;i++) lg[i]=lg[i-1]+Math.log(i);
  const ref=m*(Math.log(3)+bc/6);
  function mass(a,b,min1,max1){
    let s=[0,0,0],count=0;
    const rad=R*root;
    for(let i=Math.max(min1,Math.ceil(m*a-rad));i<=Math.min(max1,Math.floor(m*a+rad));i++){
      const u=i-m*a; // j and k complete tangent coordinates
      const jlo=Math.max(0,Math.floor((m-i)/2)+1,Math.ceil(m*b-rad));
      const jhi=Math.min(i-1,m-i,Math.floor(m*b+rad));
      for(let j=jlo;j<=jhi;j++){
        const k=m-i-j,v=j-m*b,w=k-m*b;
        if(u*u+v*v+w*w>rad*rad)continue;
        const vd=(i-j)*(i-k)*(j-k);
        const q=(i*i+j*j+k*k)/(2*m*m);
        const x=Math.exp(lg[m]-lg[i]-lg[j]-lg[k]+m*bc*q-ref)*vd*vd;
        for(let h=0;h<s.length;h++) s[h]+=x*Math.exp(tilt[h]*(q-1/6));
        count++;
      }
    }
    return {s,count};
  }
  const u=mass(1/3,1/3,0,Math.floor(m/2)),o=mass(2/3,1/6,Math.floor(m/2)+1,m);
  const ratio=u.s.map((x,i)=>o.s[i]/x);
  const prediction=tilt.map(t=>K*m*m*Math.exp(kappa*t));
  return {n,visited:u.count+o.count,
          actualOverPredicted:ratio.map((r,i)=>+(r/prediction[i]).toPrecision(7)),
          windowOrdered:+(ratio[2]/(1+ratio[2])).toPrecision(7)};
}
for(const n of [2048,8192,32768,131072])console.log(wells(n));
