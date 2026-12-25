
const assert=(x,m)=>{if(!x)throw Error(m)},add=(x,y)=>[x[0]+y[0],x[1]+y[1]],neg=x=>[-x[0],-x[1]],mul=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]],abs=x=>Math.hypot(...x),sub=(x,y)=>add(x,neg(y)),sum=a=>a.reduce(add,[0,0]),pow=(x,n)=>{let r=[1,0];while(n--)r=mul(r,x);return r},root=(t)=>[Math.cos(2*Math.PI*t),Math.sin(2*Math.PI*t)],fold=(n,q)=>Math.min((n%q+q)%q,q-(n%q+q)%q);
let cof=0,gains=0,packing=0,hyperbola=0,integrals=0;
for(let q=7;q<=29;q++)for(let a=1;a<q;a++)for(let b=a+1;b<q;b++){
 const u=[[1,0],root(a/q),root(b/q)],d=[sub(u[1],u[2]),sub(u[2],u[0]),sub(u[0],u[1])],M=Math.max(...d.map(abs));
 const value=k=>sum(u.map((z,i)=>mul(pow(z,k),d[i])));
 assert(abs(value(0))<1e-9&&abs(value(1))<1e-9,'cofactor null');
 const ds=d.map(abs).sort((x,y)=>x-y),target=ds[0]*ds[1]*ds[2];
 assert(Math.abs(abs(value(2))-target)<1e-9,'cofactor product');cof++;
 for(let k=2;k<8;k++){assert(abs(value(k))<=k*(k-1)/2*target+1e-8,'finite gain');gains++}
 // rational fixtures, K limited to before any zero difference.
 const branch=(j)=>j===0?[a,b]:j===1?[a,a-b]:[b,b-a];let K=Math.min(12,q-1);
 for(let j=0;j<3;j++){
  const [x,y]=branch(j);let pts=[];for(let k=1;k<=K;k++){let u=fold(k*x,q),v=fold(k*y,q);if(!u||!v)break;pts.push([u,v,k])}
  if(!pts.length)continue;let G=Math.min(...pts.map(([u,v])=>u*v));
  for(let i=0;i<pts.length;i++)for(let j=0;j<i;j++){let k=pts[i][2]-pts[j][2];assert(fold(k*x,q)*fold(k*y,q)>=G,'multiplicative separation');packing++}
 }
}
for(let k=3;k<=12;k++){
 const q=2**k,half=q/2;
 // exact positive grid area count; compare harmonic slicing to continuous area, allowing grid error.
 for(let j=1;j<=k;j++){let t=2**(-j-2),scaled=t*q*q,c=0;
 for(let x=1;x<=half;x++)c+=Math.min(half,Math.floor(scaled/x));
 let real=t*(1+Math.log(1/(4*t)));let area=c/(q*q);
 assert(area<=real+1e-12&&real-area<=2/q,'hyperbola area');hyperbola++;
 }
}
for(let j=2;j<=25;j++){let u=2**(-j),t=u,C=1/4; // density 4 log(1/(4t))
 // compute truncation directly using tail antiderivative: integral of 4 log(1/(4x))/x² from u to C is 4[(log(1/(4u))-1)/u+4].
 let inverse=4*(1+Math.log(1/(4*u)))/u+4*((Math.log(1/(4*u))-1)/u+4);
 assert(inverse>0&&inverse<=20*Math.log(Math.E/u)/u,'truncated inverse second moment');integrals++;
}
console.log(JSON.stringify({cof,gains,packing,hyperbola,integrals}))
