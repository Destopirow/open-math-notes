// Run with Node.js. Exact projector, moment, and transport identities.
console.log(JSON.stringify(/* Independent exact checks for the two-win threshold proof. */
(() => {
  function gcd(a,b){if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a;}
  const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}if(!b)throw Error("denominator");const g=gcd(a,b);return[a/g,b/g];};
  const add=([a,b],[c,d])=>R(a*d+b*c,b*d),neg=([a,b])=>[-a,b], sub=(a,b)=>add(a,neg(b)),
    mul=([a,b],[c,d])=>R(a*c,b*d),div=([a,b],[c,d])=>R(a*d,b*c),eq=([a,b],[c,d])=>a===c&&b===d;
  const pow=([a,b],n)=>R(a**BigInt(n),b**BigInt(n));
  const chose=(n,k)=>{let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b;};
  let projections=0,coefficients=0,checks=0;
  for(let n=4;n<=11;n++){
    const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
    const d=(n-2)*(n-1), G=E.map((x,i)=>E.map((y,j)=> (i===j?d:0)-(n-1)*x.filter(t=>y.includes(t)).length+2));
    for(let i=0;i<E.length;i++)for(let j=0;j<E.length;j++) {
      const t=G.reduce((s,row,k)=>s+G[i][k]*row[j],0);
      if(t!==d*G[i][j])throw Error("projection");
      projections++;
    }
    for(let i=0;i<E.length;i++)for(let v=0;v<n;v++){
      const c=G[i].reduce((s,t,j)=>E[j].includes(v)?s+t:s,0);
      if(c)throw Error("singleton contraction");
      coefficients++;
    }
    // A degree-n polynomial identity is tested at n+1 exact distinct points.
    for(let j=0;j<=n;j++){
      const a=R(j,n), b=sub(R(1),a), w=Array.from({length:n+1},(_,k)=>mul(R(chose(n,k)),mul(pow(a,n-k),pow(b,k))));
      const B=sub(mul(mul(R(n),b),add(R(1),mul(R(2),pow(a,n-1)))),R(2));
      const mass=w.reduce((s,x,k)=>add(s,mul(R(k===1?-1:1),mul(R(2-k),x))),R(0));
      if(!eq(mass,neg(B)))throw Error("moment/root identity");
      checks++;
    }
  }
  // Rational transport (5/7,2/7) -> (2/3,1/3): strict positivity and both squared norms.
  const a=R(5,7),b=R(2,7),u=R(2,3),v=R(1,3),d=sub(pow(a,4),pow(b,4));
  const p=div(sub(mul(pow(a,2),pow(u,2)),mul(pow(b,2),pow(v,2))),d);
  const q=div(sub(mul(pow(a,2),pow(v,2)),mul(pow(b,2),pow(u,2))),d);
  if(p[0]<=0n||q[0]<=0n||!eq(add(mul(p,pow(a,2)),mul(q,pow(b,2))),pow(u,2))||!eq(add(mul(p,pow(b,2)),mul(q,pow(a,2))),pow(v,2)))throw Error("transport");
  return {projectorEntries:projections,singletonEntries:coefficients,momentIdentityTests:checks,transportCoefficients:[p.map(String),q.map(String)]};
})()));
