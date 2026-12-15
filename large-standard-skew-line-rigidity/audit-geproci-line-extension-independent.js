'use strict';
const assert=(x,m)=>{if(!x)throw new Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
const mod=(e,m)=>(e%m+m)%m;
const roots=(n,m)=>Array.from({length:n},(_,i)=>i*m/n);
function group(e,M){
  let g=M;
  for(const a of e){g=gcd(g,mod(2*a,M));}
  for(let i=0;i<e.length;i++)for(let j=i+1;j<e.length;j++)
    g=gcd(g,mod(M/2+e[i]+e[j],M));
  return M/g;
}
const results=[];
for(const n of [15,16,17,18,21,22,32]){
  const M=lcm(2,n), A=roots(n,M);
  const plus=Array.from(new Set(A.concat(A.map(a=>mod(a+M/2,M)))));
  const old=group(A,M);
  assert(old===M,'old difference generators');
  const enlarged=group(plus,M);
  assert(enlarged===M&&plus.length===(n%2?2*n:n),'negative layer exact');
  const extraOrder=7, MM=lcm(M,extraOrder), B=roots(n,MM), newExp=MM/extraOrder;
  const fresh=!(B.includes(newExp));
  const oneAdded=group(Array.from(new Set(B.concat([newExp]))),MM);
  assert(oneAdded===MM,'extra root group order');
  results.push({n,old,minusCardinality:plus.length,minusGroup:enlarged,minusPrimitiveOrder:M/gcd(M,mod(M/2+M/n,M)),freshOrder7:fresh,oneAdded});
}
let distances=0,conjugates=0,mobius=0;
const points=[];
for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)points.push([x,y]);
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],abs2=a=>a[0]**2+a[1]**2;
const conj=a=>[a[0],-a[1]], mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const eq=(a,b)=>a.every((x,i)=>x===b[i]);
for(const a of points)for(const d of points){
  const match=[[0,0],[1,0],[0,1]].every(z=>abs2(sub(z,a))===abs2(sub(conj(z),d)));
  assert(match===eq(a,conj(d)),'exact trilateration');
  if(match)conjugates++;distances++;
}
for(const a of points)for(const z of [[1,0],[0,1],[-1,0],[0,-1]]){
  const num=sub(z,a), den=sub([1,0],mul(conj(a),z));
  assert(eq(mul(z,sub(conj(z),conj(a))),den)&&abs2(num)===abs2(den),'fraction identity');
  if(abs2(a)===1&&abs2(den)>0)assert(eq(num,mul(a.map(x=>-x),den)),'singular matrix cancellation only away from pole');
  mobius++;
}
console.log({results,distances,conjugates,mobius});
