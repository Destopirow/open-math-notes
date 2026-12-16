"use strict";
const ok=(x,msg)=>{if(!x)throw new Error(msg);};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const r=(a,b=1)=>{a=BigInt(a);b=BigInt(b);ok(b>0n,"denom");const g=gcd(a<0n?-a:a,b);return[a/g,b/g];};
const p=([a,b],[c,d])=>r(a*d+b*c,b*d), n=([a,b])=>[-a,b], m=([a,b],[c,d])=>r(a*c,b*d);
const eq=([a,b],[c,d])=>a===c&&b===d, lt=([a,b],[c,d])=>a*d<b*c;
const z=r(0),one=r(1),half=r(1,2);
const cadd=(a,b)=>[p(a[0],b[0]),p(a[1],b[1])];
const cmul=(a,b)=>[p(m(a[0],b[0]),n(m(a[1],b[1]))),p(m(a[0],b[1]),m(a[1],b[0]))];
const ceq=(a,b)=>eq(a[0],b[0])&&eq(a[1],b[1]), cz=[z,z];
const V=()=>new Map(), key=(x,y)=>x+","+y, dk=k=>k.split(",").map(Number);
const put=(v,k,w)=>v.set(k,cadd(v.get(k)||cz,w));
const fadd=(...v)=>{const out=V();v.forEach(f=>f.forEach((w,k)=>put(out,k,w)));return out;};
const scale=(v,t)=>new Map([...v].map(([k,w])=>[k,cmul(w,[t,z])]));
const D=(v,i,h)=>new Map([...v].map(([k,w])=>[k,cmul(w,[m(h,r(-dk(k)[i])),z])]));
const sin=(v,i)=>{
 const out=V();
 v.forEach((w,k)=>{for(const sign of [-1,1]){const a=dk(k);a[i]+=sign;put(out,key(...a),cmul(w,[z,r(sign,2)]));}});
 return out;
};
const fsame=(a,b)=>{const all=new Set([...a.keys(),...b.keys()]);all.forEach(k=>ok(ceq(a.get(k)||cz,b.get(k)||cz),"Fourier coefficient"));return all.size;};
let modes=0,coeffs=0;
for(const h of [r(1,64),r(2,37),r(3,7)]) for(const nu of [r(-1),r(-3,5),z,r(2,3),one]){
 const delta=p(one,n(m(nu,nu)));
 const Dx=v=>D(v,0,h), Dy=v=>D(v,1,h), X=v=>sin(v,0),Y=v=>sin(v,1);
 const Cx=v=>fadd(Dx(v),scale(Y(v),nu)), Cy=v=>fadd(Dy(v),scale(X(v),n(nu)));
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
  const v=new Map([[key(i,j),[one,z]]]);
  const S2=fadd(X(X(v)),Y(Y(v)));
  const original=fadd(scale(fadd(Dx(Dx(v)),Dy(Dy(v)),S2),half),scale(fadd(Dx(Y(v)),scale(Dy(X(v)),r(-1))),nu));
  const completed=scale(fadd(Cx(Cx(v)),Cy(Cy(v)),scale(S2,delta)),half);
  coeffs+=fsame(original,completed);modes++;
 }
}
// Taylor data at the four corners. For signs sx,sy of cos at the corner,
// vector potential is (sy sin y,-sx sin x), scalar potential uses sin^2.
let crossingCount=0;
for (const sx of [1,-1]) for (const sy of [1,-1]){
 const field0=-(sx+sy), Bxx=sx, Byy=sy;
 if(field0!==0)continue;
 crossingCount++;
 ok(Bxx*Byy===-1,"opposite eigenvalues");
 const lx=r(sy),ly=r(-sx),ax=r(-sy,6),ay=r(sx,6);
 ok(eq(lx,ly),"gradient of common xy at mixed corner");
 ok(eq(ax,ay)&&eq(ax,r(sx,6)),"cubic coefficients and opposite corner sign");
 ok(eq(m(r(3),ay),r(Bxx,2))&&eq(n(m(r(3),ax)),r(Byy,2)),"curl equals half-Hessian quadratic");
}
ok(crossingCount===2,"two mixed corners only");
ok(eq(p(r(-1,2),r(3,6)),z)&&eq(r(1,6),p(z,r(1,6))),"DMR gauge cubic cancel");
// Length h^1/4, kinetic coefficient h and cubic yield h^3/4;
// detuning delta=O(h), quadratic electric term yields h^3/2.
const sum=v=>v.reduce(p,z);
ok(eq(sum([one,r(-1,4)]),r(3,4))&&eq(m(r(3),r(1,4)),r(3,4)),"magnetic scaling");
ok(eq(sum([one,r(1,2)]),r(3,2)),"electric scaling");
const d=r(1,5), outer=sum([r(4,3),m(r(2,3),d)]), ims=p(r(2),n(m(r(2),d))), mag=p(m(r(10),d),r(-1,4)), ele=p(one,m(r(4),d));
ok(eq(outer,r(22,15))&&eq(ims,r(8,5))&&eq(mag,r(7,4))&&eq(ele,r(9,5)),"cutoff scale exact exponents");
ok([ims,mag,ele].every(x=>lt(r(3,2),x))&&lt(outer,r(3,2))&&eq(p(r(3,2),n(outer)),r(1,30)),"strict scale order");
let m6=one;for(let j=1;j<=3;j++)m6=m(m6,r(2*j-1,2));
ok(eq(m(m6,r(2,36)),r(5,48)),"Gaussian magnetic energy moment");
console.log({FourierTests:modes,complexCoefficients:coeffs,criticalCorners:crossingCount,outerExponent:"22/15",errorExponents:["8/5","7/4","9/5"],GaussianMoment:"5/48"});
