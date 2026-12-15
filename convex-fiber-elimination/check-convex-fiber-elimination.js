
"use strict";
function ok(x,msg="assert"){if(!x)throw Error(msg);}
function gcd(a,b){if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a;}
function Q(x,y=1){let a=BigInt(x),b=BigInt(y);if(b<0n){a=-a;b=-b;}if(!a)return [0n,1n];const g=gcd(a,b);return [a/g,b/g];}
const O=Q(0),I=Q(1),H=Q(1,2);
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>{const s=a[0]*b[1]-b[0]*a[1];return s<0n?-1:s>0n?1:0;};
const lo=(a,b)=>cmp(a,b)<0?a:b,hi=(a,b)=>cmp(a,b)>0?a:b;
function approxFloat(a){return Number(a[0]*10n**18n/a[1])/1e18;}
function setup(dim,T,ell){
 const eps=H,tau=div(mul(eps,ell),Q(16*(T+1))),eta=div(eps,Q(8*(T+1))),theta=div(eta,Q(2*dim));
 let scale=2n,mesh=1n,q=1n;
 while(cmp(Q(1n,scale),tau)>0)scale*=2n;
 while(cmp(Q(1n,mesh),tau)>0)mesh*=2n;
 while(cmp(Q(1n,q),theta)>0)q*=2n;
 const half=[Q(1n,scale)];
 for(;scale>2n;scale/=2n)for(let j=1n;j<=q;j++)half.push(Q(q+j,scale*q));
 return {mesh,eta,grid:[...half,...half.slice(0,-1).reverse().map(x=>sub(I,x))]};
}
function table(evalAt,C,a=O,b=I){
 const pts=C.grid.map(x=>add(a,mul(sub(b,a),x))), out=[];
 for(let i=1;i<pts.length;i++){
  const [u,v]=[pts[i-1],pts[i]],m=mul(H,add(u,v)),z=div(evalAt(m),add(I,C.eta));
  ok(z[0]>=0n);out.push([u,v,Q(z[0]*C.mesh/z[1],C.mesh)]);
 }
 return out;
}
function integrate(t){
 let sum=O;
 const data=t.map(([u,v,f])=>{const z=[u,v,f,sum];sum=add(sum,mul(sub(v,u),f));return z;});
 return x=>{
  if(cmp(x,data[0][0])<=0)return O;if(cmp(x,data[data.length-1][1])>=0)return sum;
  let l=0,h=data.length;
  while(l<h){const mid=(l+h)>>1;if(cmp(data[mid][1],x)<0)l=mid+1;else h=mid;}
  return add(data[l][3],mul(sub(x,data[l][0]),data[l][2]));
 };
}
function check(label,L,truth,n){
 const U=mul(Q(4,3),L);
 ok(cmp(L,truth)<=0&&cmp(U,truth)>=0,label);
 return [label,n,approxFloat(L),approxFloat(truth),approxFloat(U)];
}
const result=[];
{
 const C=setup(4,2,Q(1,16)),t1=table(t=>mul(H,mul(t,t)),C),t2=table(t=>sub(I,mul(H,t)),C);
 const t=t1.map(([a,b,f],i)=>[a,b,mul(f,t2[i][2])]);
 result.push(check("arity-three block volume",integrate(t)(I),Q(5,48),t.length));
}
{
 const C=setup(3,2,Q(1,16)),t1=table(s=>{const w=mul(Q(2,3),s);return hi(O,sub(lo(H,add(w,Q(1,3))),w));},C,O,Q(3,4));
 const F=integrate(t1);
 const t2=table(t=>sub(F(mul(H,add(t,I))),F(mul(H,t))),C);
 result.push(check("recursive cumulative path",integrate(t2)(I),Q(1,12),t1.length+t2.length));
}
{
 const C=setup(4,2,Q(1,64)), t1=table(t=>mul(H,mul(t,t)),C),t2=table(t=>lo(t,sub(I,t)),C);
 const t=t1.map(([a,b,f],i)=>[a,b,mul(f,t2[i][2])]), E=integrate(t);
 result.push(check("triangular prior and evidence",E(I),Q(7,192),t.length));
 result.push(check("evidence and posterior interval",sub(E(I),E(H)),Q(11,384),t.length));
}
console.log(JSON.stringify(result));