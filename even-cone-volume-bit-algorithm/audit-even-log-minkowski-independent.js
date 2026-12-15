// Independent exact integer replay of planar facet activity, forced aspect,
// and an oblique normal-space equality product. No implementation of optimizer.
const assert=(v,s)=>{if(!v)throw Error(s)};
const det=([x,y],[u,v])=>x*v-y*u;
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const norm=[[1n,0n],[0n,1n],[1n,1n]];
function polygon(H) {
  const a=norm.flatMap((n,i)=>[[n,H[i],i],[n.map(x=>-x),H[i],i]]),out=new Map();
  for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){
    const [[x,y],h]=a[i],[[u,v],k]=a[j],d=x*v-y*u;
    if(!d)continue;
    const p=[(h*v-y*k)/d,(x*k-h*u)/d]; // nonzero determinants here are units.
    if(a.every(([w,c])=>dot(w,p)<=c))out.set(p.join(","),p);
  }
  const P=[...out.values()],n=BigInt(P.length);
  const C=[0,1].map(j=>P.reduce((x,p)=>x+p[j],0n));
  const r=p=>sub(p.map(x=>x*n),C);
  const half=([x,y])=>y>0n||(y===0n&&x>=0n)?0:1;
  P.sort((x,y)=>{const u=r(x),v=r(y),h=half(u)-half(v),d=det(u,v);return h||(d>0n?-1:d<0n?1:0)});
  let V2=0n;const F2=[0n,0n,0n];
  for(let i=0;i<P.length;i++){
    const p=P[i],q=P[(i+1)%P.length], f=a.filter(([w,c])=>dot(w,p)===c&&dot(w,q)===c);
    assert(det(p,q)>0n&&f.length===1,"ray and facet agreement");
    V2+=det(p,q);F2[f[0][2]]+=det(p,q);
  }
  return {P,V2,F2};
}
let strict=0,degenerate=0;
for(let a=1n;a<=9n;a++)for(let b=1n;b<=9n;b++)for(let c=1n;c<=9n;c++){
  const {V2,F2}=polygon([a,b,c]);let v;
  if(a>=b+c)v=[0n,4n*b*c,4n*b*c];
  else if(b>=a+c)v=[4n*a*c,0n,4n*a*c];
  else if(c>=a+b)v=[4n*a*b,4n*a*b,0n];
  else v=[2n*a*(b+c-a),2n*b*(a+c-b),2n*c*(a+b-c)];
  assert(F2.every((x,i)=>x===v[i])&&V2===v.reduce((s,x)=>s+x,0n),"mass formulas cover degeneracy");
  if(v.every(x=>x))strict++;else degenerate++;
}
let extreme=0;
for(const T of [2n,7n,1001n,1n<<60n,1n<<180n]){
  const {V2,F2}=polygon([T,1n,T]), W=[T,2n*T-1n,T],sum=4n*T-1n;
  assert(V2===2n*sum&&F2.every((x,i)=>x===2n*W[i]),"forced aspect fixture");
  assert(sum-2n*W[1]===1n&&(W[0]===W[2]),"least gap 1/(2 sum)");
  // Backsolve ratio from the certified masses using the analytic symmetric formula.
  assert(W[0]===T*(2n*W[0]-W[1]),"unique width ratio is T");
  extreme++;
}
let boundary=0;
for(const D of [2n,3n,19n,1n<<80n,1n<<190n]){
  for(const k of [-1n,0n,1n]){
    const {V2,F2}=polygon([D,D,2n*D+k]);
    assert(V2===8n*D*D-(k<0n?2n:0n)&&F2[2]===(k<0n?2n*(2n*D-1n):0n),"finite facet birth");
    boundary++;
  }
}
const X=([x,y],u)=>[x,y,u-x-2n*y]; // covectors ex,ey,(1,2,1), determinant 1.
const det3=([a,b,c],[d,e,f],[g,h,i])=>a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);
const ab=x=>x<0n?-x:x;
const {P}=polygon([1n,1n,1n]);
const side=[0n,0n,0n];let cap=0n;
for(const u of [-1n,1n])for(let i=1;i+1<P.length;i++)cap+=ab(det3(X(P[0],u),X(P[i],u),X(P[i+1],u)));
for(let i=0;i<P.length;i++){
  const p=P[i],q=P[(i+1)%P.length], j=norm.findIndex(n=>ab(dot(n,p))===1n&&dot(n,p)===dot(n,q));
  side[j]+=ab(det3(X(p,-1n),X(q,-1n),X(q,1n)))+ab(det3(X(p,-1n),X(q,1n),X(p,1n)));
}
assert(cap===12n&&side.every(x=>x===8n),"oblique product masses, denominator six");
const feasiblePlanar=(a,b,c)=>{
  const S=a+b+c,u=[a,b,c],support=u.reduce((k,x)=>k+(x>0n?1:0),0);
  return u.every(x=>2n*x<=S&&(2n*x!==S||support===2))
};
assert(feasiblePlanar(1n,1n,1n)&&feasiblePlanar(1n,1n,0n)&&!feasiblePlanar(2n,1n,1n)&&!feasiblePlanar(3n,1n,1n),"strict/allowed equality and equality failure");
console.log({strict,degenerate,extreme,boundary,obliqueProduct:{pairSixths:["8","8","8","12"],volume:"6"}});
