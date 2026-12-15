'use strict';
// Independent audit: permutation-cycle traces (never use tensor adjacency), and
// gap-coordinate sums compared with determinant-free d=3 Gaussian integrations.
const assert=(q,m)=>{if(!q)throw Error(m);};
const fac=n=>{let x=1n;for(let k=2;k<=n;k++)x*=BigInt(k);return x;};
function* partitions(n,d,cap=n,start=[]){
  if(d===0){if(n===0)yield start;return;}
  for(let k=Math.min(cap,n);k>=0;k--)yield*partitions(n-k,d-1,k,[...start,k]);
}
function permTraces(n){
  const pm=Array.from({length:n},(_,i)=>i), edges=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
  const counts=Array.from({length:5},()=>new Map());
  function walk(k){
    let seen=0,c=0;
    for(let i=0;i<n;i++)if(!(seen&(1<<i))){
      c++;let j=i;
      do{seen|=1<<j;j=pm[j];}while(j!==i);
    }
    counts[k].set(c,(counts[k].get(c)||0n)+1n);
    if(k===4)return;
    for(const [i,j] of edges){
      [pm[i],pm[j]]=[pm[j],pm[i]];
      walk(k+1);
      [pm[i],pm[j]]=[pm[j],pm[i]];
    }
  }
  walk(0);return counts;
}
let momentChecks=0, blocks=0;
for(let n=1;n<=6;n++){
  const cnt=permTraces(n);
  for(let d=3;d<=5;d++){
    const target=cnt.map(q=>[...q].reduce((s,[c,N])=>s+N*BigInt(d)**BigInt(c),0n));
    const actual=Array(5).fill(0n),P=d*(d-1)/2,m=n+P;
    const denV=Array.from({length:d-1},(_,k)=>fac(k+1)).reduce((a,b)=>a*b,1n);
    for(const p of partitions(n,d)){
      const l=p.map((x,i)=>x+d-1-i);
      let V=1n;
      for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)V*=BigInt(l[i]-l[j]);
      const den=l.reduce((a,k)=>a*fac(k),denV),num=fac(n)*V*V;
      assert(num%den===0n,'nonintegral block dimension');
      let cont=0;
      for(let i=0;i<d;i++)for(let j=0;j<p[i];j++)cont+=j-i;
      const C0=Array.from({length:d},(_,i)=>(d-i-1)*(d+i)).reduce((a,b)=>a+b,0);
      assert(l.reduce((a,k)=>a+k*k,0)-(2*d-1)*m+C0===2*cont,'shifted content');
      for(let k=0;k<=4;k++)actual[k]+=(num/den)*BigInt(cont)**BigInt(k);
      blocks++;
    }
    for(let k=0;k<=4;k++){
      assert(target[k]===actual[k],JSON.stringify({n,d,k}));
      momentChecks++;
    }
  }
}
console.log({blocks,momentChecks});

const bc=Math.log(16),ap=3-bc,cp=6-bc,kap=1/12;
const Ju=4*Math.PI/(Math.sqrt(3)*ap**4),
      Jo=2*Math.PI/(Math.sqrt(3)*Math.sqrt(ap)*cp**1.5);
const Cu=(3*Math.sqrt(3))*Ju/(2*Math.PI),
      Co=(6*Math.sqrt(3/2)/16)*Jo/(2*Math.PI),K=Co/Cu;
// Gap coordinates a=l1-l2, b=l2-l3, with l3=(m-a-2b)/3.
function masses(n){
  const m=n+3, logs=new Float64Array(m+1), Q0=1/6;
  for(let j=1;j<=m;j++)logs[j]=logs[j-1]+Math.log(j);
  const betas=[bc,bc-24*Math.log(n)/n+(-Math.log(K)/kap-3*bc)/n];
  const tilts=betas.map(beta=>m*(beta*m/n-bc));
  const L0=m*(Math.log(3)+bc*Q0), rad=Math.min(m/9,20*Math.sqrt(m));
  const runs=[];
  for(const ordered of [false,true]){
    const sums=[0,0], a0=ordered?m/2:0, t0=ordered?m/6:m/3;
    let count=0;
    for(let a=Math.max(1,Math.ceil(a0-Math.SQRT2*rad));a<=a0+Math.SQRT2*rad;a++){
      const bres=(3+2*(m-a)%3)%3;
      for(let b=bres||3;b<=Math.SQRT2*rad && a+2*b<=m;b+=3){
        const t=(m-a-2*b)/3,v=t+b,u=v+a;
        if((u-t0-a0)**2+(v-t0)**2+(t-t0)**2>rad**2)continue;
        count++;
        const Q=(u*u+v*v+t*t)/(2*m*m);
        const ew=Math.exp(logs[m]-logs[u]-logs[v]-logs[t]+bc*m*Q-L0)*((a*b*(a+b))**2);
        for(let i=0;i<2;i++)sums[i]+=ew*Math.exp(tilts[i]*(Q-Q0));
      }
    }
    const pred=tilts.map(b=>ordered?Co*m**5*Math.exp(kap*b):Cu*m**3);
    runs.push({count,sums,relative:sums.map((v,i)=>v/pred[i])});
  }
  const show=x=>+x.toPrecision(8);
  return {n,counts:runs.map(o=>o.count),criticalScaled:uview(0),windowScaled:uview(1),
          windowOrdered:show(runs[1].sums[1]/(runs[1].sums[1]+runs[0].sums[1]))};
  function uview(i){return runs.map(o=>show(o.relative[i]));}
}
console.log({Cu,Co,K,physicalDisorderedCoefficient:1/(K*Math.exp(3*kap*bc)),
  physicalEqualMassOffset:-Math.log(K)/kap-3*bc});
for(const n of [8192,16384,32768])console.log(masses(n));
