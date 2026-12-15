// Node or V8. Exact rational 3D oracle regression for extreme-aspect examples.
const G=(a,b)=>b?G(b,a%b):a<0n?-a:a;
const q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error("zero");const g=G(n,d);return [n/g,d/g]};
const add=([a,b],[c,d])=>q(a*d+b*c,b*d),mul=([a,b],[c,d])=>q(a*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),div=([a,b],[c,d])=>q(a*d,b*c);
const s=([n])=>n<0n?-1:n>0n?1:0,abs=(a)=>s(a)<0?neg(a):a,eq=(a,b)=>!s(sub(a,b));
const vadd=(a,b)=>a.map((x,i)=>add(x,b[i])),sc=(a,k)=>a.map(x=>mul(x,k));
const dot=(a,b)=>a.reduce((x,v,i)=>add(x,mul(v,b[i])),q(0)), c=(a,b)=>[0,1,2].map(i=>sub(mul(a[(i+1)%3],b[(i+2)%3]),mul(a[(i+2)%3],b[(i+1)%3])));
const det=(a,b,d)=>dot(a,c(b,d)),key=v=>v.map(x=>x.join("/")).join(",");
const test=(x)=>{if(!x)throw Error("assert")};
const N=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1]].map(v=>v.map(x=>q(x)));
for(const T of [2n,3n,19n,1n<<40n,1n<<150n]){
 const H=[T,1n,1n,T,T].map(x=>q(x)), rows=N.flatMap((v,i)=>[[v,H[i]],[sc(v,q(-1)),H[i]]]), P=new Map();
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)for(let k=j+1;k<rows.length;k++){
  const [a,x]=rows[i],[b,y]=rows[j],[d,z]=rows[k],D=det(a,b,d);if(!s(D))continue;
  const V=sc(vadd(vadd(sc(c(b,d),x),sc(c(d,a),y)),sc(c(a,b),z)),div(q(1),D));
  if(rows.every(([r,h])=>s(sub(h,dot(r,V)))>=0))P.set(key(V),V);
 }
 const pv=[...P.values()];
 const cv=rows.map(([a,h])=>{
  const ps=pv.filter(v=>eq(dot(a,v),h));test(ps.length>=3);
  const dim=[0,1,2].filter((_,i)=>i!==a.findIndex(x=>s(x)));
  const center=sc(ps.reduce((x,y)=>vadd(x,y)),q(1,ps.length));
  const vec=v=>dim.map(i=>sub(v[i],center[i])), half=([x,y])=>s(y)>0||(!s(y)&&s(x)>=0)?0:1;
  ps.sort((v,w)=>{const x=vec(v),y=vec(w);return half(x)-half(y)||-s(sub(mul(x[0],y[1]),mul(x[1],y[0])))});
  let z=q(0);for(let k=1;k+1<ps.length;k++)z=add(z,div(abs(det(ps[0],ps[k],ps[k+1])),q(6)));return z;
 });
 const V=cv.reduce(add), weights=N.map((_,i)=>div(add(cv[2*i],cv[2*i+1]),V)), den=24n*T-10n;
 test(eq(V,q(24n*T-10n,3n)));
 test(weights.every((x,i)=>eq(x,q([2n*T,8n*T-5n,8n*T-5n,3n*T,3n*T][i],den))));
 let gap=q(1);
 const upd=z=>{test(s(z)>0);if(s(sub(z,gap))<0)gap=z};
 for(const w of weights)upd(sub(q(1,3),w));
 for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++)upd(sub(q(2,3),weights.reduce((v,w,k)=>s(det(N[i],N[j],N[k]))?v:add(v,w),q(0))));
 test(eq(gap,q(5,3n*den)));
 console.log("exact volume/cone facets/SPC gaps T="+T+" ("+pv.length+" vertices)");
}
