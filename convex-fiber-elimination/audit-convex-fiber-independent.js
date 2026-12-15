"use strict";
const ck=(c,m)=>{if(!c)throw Error(m);};
function Q(a,b=1n) {
  a=BigInt(a);b=BigInt(b);ck(b!==0n,"zero denominator");if(b<0n){a=-a;b=-b;}
  let x=a<0n?-a:a,y=b;
  while(y)[x,y]=[y,x%y];
  return [a/x,b/x];
}
const A=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]), N=x=>[-x[0],x[1]],
      D=(x,y)=>A(x,N(y)), P=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),
      V=(x,y)=>Q(x[0]*y[1],x[1]*y[0]), s=x=>x[0]<0n?-1:x[0]>0n?1:0,
      cmp=(x,y)=>s(D(x,y)), str=x=>x.map(z=>z.toString()).join("/"),
      O=Q(0n), I=Q(1n), H=Q(1n,2n);
function cut(poly,a,b,c) {
  const sh=x=>D(A(P(a,x[0]),P(b,x[1])),c),out=[];
  for(let i=0;i<poly.length;i++) {
    const x=poly[i],y=poly[(i+1)%poly.length],u=sh(x),v=sh(y),inside=s(u)<=0,next=s(v)<=0;
    if(inside)out.push(x);
    if(inside!==next){const f=V(u,D(u,v));out.push(x.map((h,k)=>A(h,P(f,D(y[k],h)))));}
  }
  return out;
}
function shoelace(p) {
  let z=O;
  p.forEach((v,i)=>{const u=p[(i+1)%p.length];z=A(z,D(P(v[0],u[1]),P(v[1],u[0])));});
  return P(H,s(z)<0?N(z):z);
}
const box=[[O,O],[I,O],[I,I],[O,I]];
function slice(t){return shoelace(cut(cut(box,I,I,t),I,Q(2n),D(I,t)));}
function sliceFormula(t) {
  if(cmp(t,Q(1n,3n))<=0)return P(H,P(t,t));
  if(cmp(t,H)>=0)return P(Q(1n,4n),P(D(I,t),D(I,t)));
  return P(Q(1n,4n),D(D(P(Q(6n),t),P(Q(7n),P(t,t))),I));
}
const slices=[O,Q(1n,16n),Q(1n,4n),Q(1n,3n),Q(2n,5n),H,Q(2n,3n),Q(31n,32n),I];
for(const t of slices)ck(cmp(slice(t),sliceFormula(t))===0,"exact slice and degeneracies");
ck(s(shoelace(cut(box,I,I,Q(-1n))))===0,"empty slice");
const fact=n=>{let b=1n;for(let i=2;i<=n;i++)b*=BigInt(i);return b;};
function certifyChain(T,widthExp,truth) {
  // 0 <= t_(i-1)-t_i <= 2^-widthExp, all in [0,1], root integral of child step.
  const ell=P(H,truth),tau=V(ell,Q(32n*BigInt(T+1))); // eps=1/2
  let S=2n;while(S*tau[0]<tau[1])S*=2n;
  const Neta=16n*BigInt(T+1);
  let q=1n;while(q<2n*BigInt(T+1)*Neta)q*=2n;
  const B=2n*S*q,pts=[2n*q];
  for(let a=2n*q;a<B/2n;a*=2n)for(let j=1n;j<=q;j++)pts.push(a+j*(a/q));
  for(let i=pts.length-2;i>=0;i--)pts.push(B-pts[i]);
  const W=B/(1n<<BigInt(widthExp));
  ck(W*(1n<<BigInt(widthExp))===B,"width alignment");
  const mid=pts.slice(1).map((v,i)=>(v+pts[i])/2n), nr=mid.length;
  let height=[],prefix=[0n];
  function area(p) { // units of 1/(B*S)
    if(p<=pts[0])return 0n;if(p>=pts[nr])return prefix[nr];
    let l=0,h=nr;
    while(l+1<h){const i=(l+h)>>1;if(pts[i]<=p)l=i;else h=i;}
    return prefix[l]+(p-pts[l])*height[l];
  }
  for(let j=0;j<T;j++) {
    const next=mid.map((x,i)=>{
      const lo=x>W?x-W:0n;
      const val=j===0?(x-lo)*S:prefix[i]+(x-pts[i])*height[i]-area(lo);
      ck(val>=0n,"not nonnegative");
      return val*Neta/(B*(Neta+1n));
    });
    height=next;prefix=[0n];for(let i=0;i<nr;i++)prefix.push(prefix[i]+(pts[i+1]-pts[i])*height[i]);
  }
  const low=Q(prefix[nr],B*S), up=P(low,Q(4n,3n));
  ck(s(low)>0&&cmp(low,truth)<=0&&cmp(truth,up)<=0,"chain volume interval");
  const rel=V(low,truth);return [T,widthExp,nr,Number(rel[0]*10n**9n/rel[1])/1e9];
}
const z=1n<<18n;
const chains=[certifyChain(7,0,Q(1n,fact(8))),certifyChain(4,18,Q(2n*z-4n,2n*z**5n))];
// Independently integrate two reweighted local polynomial gates on x<=t<=y.
let Elo=O;for(let i=0;i<=20;i++)Elo=A(Elo,Q(1n,fact(i)));
const Ehi=A(Elo,Q(22n,21n*fact(21))),Zlo=D(V(Q(3n),Ehi),I),Zhi=D(V(Q(3n),Elo),I);
const gibbs=[];
for(const m of [4,8,16]){
  const choose=(n,k)=>fact(n)/(fact(k)*fact(n-k));
  const coeff=Array.from({length:m+1},(_,i)=>Q((i%2?-1n:1n)*choose(m,i),BigInt(m)**BigInt(i)));
  let val=O;
  for(let i=0;i<=m;i++)for(let j=0;j<=m;j++)val=A(val,P(P(coeff[i],coeff[j]),Q(fact(i)*fact(j),fact(i+j+3))));
  ck(s(val)>0&&cmp(val,Zlo)<=0&&cmp(val,P(Q(m-2,m),Zhi))>=0,"polynomial gate");
  gibbs.push([m,Number(val[0]*10n**10n/val[1])/1e10]);
}
console.log(JSON.stringify({exactClippedSlices:slices.length+1,clippedMiddle:str(slice(Q(2n,5n))),chains,gibbsEulerValues:gibbs}));