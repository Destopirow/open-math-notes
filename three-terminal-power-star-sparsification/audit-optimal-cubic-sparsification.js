'use strict';
// Independent exact rational checks; run with Node or in a JS isolate.
const absn=x=>x<0n?-x:x;
const gcd=(x,y)=>{x=absn(x);y=absn(y);while(y)[x,y]=[y,x%y];return x||1n;};
function F(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const O=F(0),I=F(1);
const plus=([a,b],[c,d])=>F(a*d+b*c,b*d), neg=([a,b])=>[-a,b], minus=(x,y)=>plus(x,neg(y));
const times=([a,b],[c,d])=>F(a*c,b*d), div=([a,b],[c,d])=>F(a*d,b*c);
const pow=([a,b],n)=>F(a**BigInt(n),b**BigInt(n)), scale=(n,x)=>times(F(n),x);
const cmp=([a,b],[c,d])=>{const z=a*d-b*c;return z<0n?-1:z>0n?1:0;};
const abs=x=>cmp(x,O)<0?neg(x):x, min=(x,y)=>cmp(x,y)<=0?x:y,max=(x,y)=>cmp(x,y)>=0?x:y;
const sum=x=>x.reduce(plus,O), wire=x=>x.join("/");
const assert=(x,label)=>{if(!x)throw Error(label);};
const eq=(x,y,label)=>assert(cmp(x,y)===0,label+": "+wire(x)+" vs "+wire(y));
const le=(x,y,label)=>assert(cmp(x,y)<=0,label+": "+wire(x)+" vs "+wire(y));
const harmonic=(x,y)=>div(times(x,y),plus(x,y));
let fourth=0,weak=0,strong=0,crossFourth=0,gas=0,crossGas=0,collisionGas=0,dyadicPositive=0,dyadicNegative=0;
for(const A of [1,2,3,5])for(const B of [1,2,3,5])
for(const s of [F(1,2),F(1,5),F(1,32),F(1,1024),F(1,1048576)]) {
  const c1=F(A**3), c2=F(B**3), u=min(c1,c2);
  const K=F((A*B)**3,(A+B)**3), z0=times(s,F(B,A+B)), J0=times(K,pow(s,3));
  eq(times(c1,pow(z0,3)),J0,'baseline quartic current');
  eq(times(c2,pow(minus(s,z0),3)),J0,'baseline quartic current second arm');
  for(const r of [F(1,65536),F(1,16),F(1,2),I,F(5,4),F(3,2)]) {
    const z=plus(z0,times(r,minus(s,z0))), d=[z,minus(z,s),minus(z,I)];
    if(cmp(z,I)>=0)continue;
    const w=div(plus(times(c1,pow(d[0],3)),times(c2,pow(d[1],3))),pow(minus(I,z),3));
    if(cmp(w,u)>0)continue;
    const c=[c1,c2,w], j=c.map((x,i)=>times(x,pow(d[i],3)));
    eq(sum(j),O,'quartic stationarity');assert(cmp(w,O)>0,'positive quartic arm');
    const E=sum(c.map((x,i)=>times(x,pow(d[i],4)))), D=scale(-4,j[1]);
    const W=c.map((x,i)=>scale(3,times(x,pow(d[i],2))));
    const DD=scale(4,harmonic(W[1],plus(W[0],W[2])));
    const residual=minus(E,times(K,pow(s,4))), residualDD=minus(DD,scale(12,times(K,pow(s,2))));
    le(O,residual,'quartic positive residual');le(residual,w,'quartic residual at most weak arm');
    if(cmp(d[1],O)===0){crossFourth++;eq(DD,O,'p>2 exact zero curvature at middle drop');}
    if(cmp(residualDD,O)>0)dyadicPositive++;
    if(cmp(residualDD,O)<0)dyadicNegative++;
    if(cmp(w,times(F(1,2),J0))<=0) {
      weak++;assert(cmp(z,s)<0,'weak branch center below middle');
      le(times(s,abs(residualDD)),scale(18,w),'quartic perturbative curvature');
    } else {
      strong++;le(times(pow(s,2),abs(residualDD)),scale(1024,w),'quartic nonperturbative curvature');
    }
    le(abs(plus(D,scale(2,times(s,DD)))),scale(256,u),'quartic full warp');
    le(abs(plus(scale(2,times(s,D)),scale(4,times(pow(s,2),DD)))),scale(256,plus(times(u,pow(s,4)),w)),'quartic close-pair warp at a=s');
    fourth++;
  }
}
// For p=3/2, choose all three absolute drops to be rational squares.
for(const [a,b] of [[F(3,5),F(4,5)],[F(5,13),F(12,13)],[F(7,25),F(24,25)],[F(9,41),F(40,41)]]) {
  eq(plus(pow(a,2),pow(b,2)),I,'rational circle');
  const z=pow(a,2);
  for(const c1 of [F(1),F(2),F(4),F(7)])for(const c2 of [F(1),F(3),F(5),F(9)])
  for(const t of [neg(a),F(-1,80),O,F(1,80),F(1,10)]) {
    // If t<0, s=z-t^2; otherwise s=z+t^2.
    const s=plus(z,times(t,abs(t)));if(cmp(s,O)<0||cmp(s,F(1,2))>0)continue;
    const w=div(minus(times(c1,a),times(c2,t)),b),u=min(c1,c2);
    if(cmp(w,O)<=0||cmp(w,u)>0)continue;
    const W1=div(c1,scale(2,a)), W3=div(w,scale(2,b));
    // Independent derivation: use s=z+sign(J)(J/c2)^2 and dJ/dz=W1+W3.
    const J=minus(times(c1,a),times(w,b)), Jp=plus(W1,W3);
    eq(J,times(c2,t),'gas stationary net current');
    const Hprime=times(F(3,2),J), DsDz=plus(I,div(scale(2,times(abs(J),Jp)),pow(c2,2)));
    const Hpp=div(times(F(3,2),Jp),DsDz);
    const reduced=cmp(t,O)===0?Jp:harmonic(div(c2,scale(2,abs(t))),Jp);
    eq(Hpp,times(F(3,2),reduced),'gas inverse stationarity equals extended Hessian');
    if(cmp(t,O)===0){crossGas++;eq(DsDz,I,'gas zero drop at middle');}
    if(cmp(s,O)===0)collisionGas++;
    le(abs(plus(Hprime,scale(2,times(s,Hpp)))),scale(256,u),'gas full warp incl. endpoints');
    for(const alpha of [F(1,2),F(1,4),F(1,16),F(1,256)]) {
      if(cmp(s,alpha)>0||cmp(alpha,F(1,2))===0)continue;
      const sqrtAlpha=alpha[1]===4n?F(1,2):alpha[1]===16n?F(1,4):F(1,16);
      eq(pow(sqrtAlpha,2),alpha,'inner rational square');
      const Hwarp=plus(scale(2,times(alpha,Hprime)),scale(4,times(times(alpha,s),Hpp)));
      le(abs(Hwarp),scale(256,plus(times(u,pow(sqrtAlpha,3)),w)),'gas close-pair warp');
    }
    gas++;
  }
}
assert(weak&&strong&&crossFourth&&crossGas&&collisionGas&&dyadicPositive&&dyadicNegative,'coverage both powers and branches');
function nullvec(cols) {
  const T=Array.from({length:cols[0].length},(_,i)=>cols.map(x=>x[i]));
  const piv=[];let r=0;
  for(let c=0;c<cols.length&&r<T.length;c++) {
    const i=T.findIndex((a,i)=>i>=r&&cmp(a[c],O)!==0);
    if(i<0)continue;
    [T[i],T[r]]=[T[r],T[i]];
    const q=T[r][c];T[r]=T[r].map(x=>div(x,q));
    T.forEach((a,i)=>{if(i!==r&&cmp(a[c],O)!==0)T[i]=a.map((x,j)=>minus(x,times(a[c],T[r][j])));});
    piv.push(c);r++;
  }
  const free=cols.findIndex((_,j)=>!piv.includes(j));
  if(free<0)return null;
  const v=cols.map((_,j)=>j===free?I:O);piv.forEach((j,i)=>v[j]=neg(T[i][free]));
  return v;
}
const funcs=Array.from({length:37},(_,i)=>({a:F(i+1,40),b:F(1+i%3),c:F(1+i%5),d:F(1+i%7),g:F(1+i%11)}));
const relu=x=>max(O,x);
const jets=(x,t)=>{const r=relu(minus(t,x.a));return [
    sum([x.b,times(x.c,t),times(x.d,pow(t,2)),times(x.g,pow(r,3))]),
    sum([x.c,scale(2,times(x.d,t)),scale(3,times(x.g,pow(r,2)))]),
    plus(scale(2,x.d),scale(6,times(x.g,r)))
];};
const variation=(x,l,r)=>scale(6,times(x.g,minus(relu(minus(r,x.a)),relu(minus(l,x.a)))));
const measure=t=>sum(funcs.map(x=>variation(x,O,t))), mass=measure(I);
const knots=[O,...funcs.map(x=>x.a),I];const cuts=[O,F(1,3),F(2,3),I];
for(const target of [div(mass,F(3)),times(F(2,3),mass)]) {
  const r=knots.findIndex(t=>cmp(measure(t),target)>=0), l=r-1;
  const step=div(minus(target,measure(knots[l])),minus(measure(knots[r]),measure(knots[l])));
  const t=plus(knots[l],times(step,minus(knots[r],knots[l])));eq(measure(t),target,'exact quantile');
  if(!cuts.some(x=>cmp(x,t)===0))cuts.push(t);
}
cuts.sort(cmp);const cells=cuts.slice(0,-1).map((l,i)=>[l,cuts[i+1]]);
const features=x=>cells.flatMap(([l,r])=>[...jets(x,l),variation(x,l,r)]);
const atoms=funcs.map(x=>({...x,v:features(x)}));
const target=atoms[0].v.map((_,i)=>sum(atoms.map(x=>x.v[i])));
let live=atoms.map(x=>({...x,w:I}));
while(live.length>target.length) {
  const u=nullvec(live.map(x=>x.v));assert(u,'required conic dependency');
  const theta=u.map((v,i)=>cmp(v,O)>0?div(live[i].w,v):null).filter(x=>x).reduce(min);
  live=live.map((x,i)=>({...x,w:minus(x.w,times(theta,u[i]))})).filter(x=>{le(O,x.w,'positive compression');return cmp(x.w,O)>0;});
}
for(let i=0;i<target.length;i++)eq(sum(live.map(x=>times(x.w,x.v[i]))),target[i],'exact matched feature');
let samples=0;
for(const [l,r] of cells) {
  const L=minus(r,l), V=sum(funcs.map(x=>variation(x,l,r)));le(L,F(1,3),'uniform length + quantile');le(V,div(mass,F(3)),'quantile variation budget');
  for(let i=0;i<=13;i++) {
    const t=plus(l,times(L,F(i,13)));
    const err=abs(minus(sum(live.map(x=>times(x.w,jets(x,t)[0]))),sum(atoms.map(x=>jets(x,t)[0]))));
    le(err,times(pow(minus(t,l),2),V),'twice integrated Taylor remainder with positive weights');
    le(err,div(mass,F(27)),'cubic absolute budget');
    samples++;
  }
}
for(let n=1;n<=100;n++)assert(11*n+23*Math.floor(n/4)-19*n<0,'tube exponent');
const result={fourth,weak,strong,crossFourth,dyadicPositive,dyadicNegative,gas,crossGas,collisionGas,features:target.length,atoms:atoms.length,retained:live.length,samples};
if(typeof text==="function")text(result);else console.log(JSON.stringify(result));
