/* Exact rational replay for the n-1 quantum-hedging construction.
   Node or sandboxed ES2020; no libraries. */
console.log(JSON.stringify((() => {
  const abs = n => n < 0n ? -n : n;
  function gcd(a,b){ a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a; }
  function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return [n/g,d/g];}
  const add=([a,b],[c,d])=>R(a*d+b*c,b*d), minus=([a,b],[c,d])=>R(a*d-b*c,b*d);
  const mul=([a,b],[c,d])=>R(a*c,b*d), pow=([a,b],n)=>R(a**BigInt(n),b**BigInt(n));
  const eq=([a,b],[c,d])=>a===c&&b===d, show=([a,b])=>a+"/"+b;
  function choose(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;}
  function weights(n){
    const r=R(4*n,4*n-1), c=minus(R(1),pow(R(r[1],r[0]),2)), B=Array(n+1).fill(R(0));
    const A=Array(n+1).fill(R(0));
    if(n>=2)B[1]=mul(R(2),pow(c,2));
    for(let s=2;s<n;s++)B[s]=mul(R(2,s+1),pow(c,s+1));
    for(let s=1;s<=n;s++){
      const q = s===1 ? minus(c,pow(c,2)) : s===2 ? mul(R(-1),pow(c,2)) : pow(mul(R(-1),c),s);
      A[s]=minus(add(q,mul(R(s),B[s-1])),mul(R(n-s),B[s]));
      if(A[s][0]<=0n || (s<n && B[s][0]<=0n))throw Error("SOS positivity");
    }
    for(let j=0;j<=n;j++){
      let total=pow(minus(R(1),mul(R(j),c)),2);
      for(let s=1;s<=j;s++)total=add(total,mul(R(choose(j,s)),add(A[s],mul(R(n-j),B[s]))));
      if(!eq(mul(pow(r,2*j),total),R(1)))throw Error("weight normalization");
    }
    return {r,c,A,B};
  }
  for(const n of [...Array.from({length:63},(_,i)=>i+2),128])weights(n);
  const replay=[];
  // Exact weighted pair contraction for each unscaled component. Constant
  // sqrt(A_s), sqrt(B_s) and r^s do not affect a component's cancellation.
  for(let n=2;n<=5;n++){
    const {r,c,A,B}=weights(n), comps=[{type:0, mask:0, j:-1, scale:R(1)}];
    for(let mask=1;mask<(1<<n);mask++){
      const s=mask.toString(2).replaceAll("0","").length;
      comps.push({type:1,mask,j:-1,scale:mul(A[s],pow(r,2*s))});
      for(let j=0;j<n;j++)if(!(mask&(1<<j)))comps.push({type:2,mask,j,scale:mul(B[s],pow(r,2*s))});
    }
    function evalN(x,t){
      if(t.type===0){let a=1n,j=0;for(const z of x){a*=z? -r[0] : r[1];j+=!!z;}return a*(c[1]-c[0]*BigInt(j));}
      let a=1n;for(let i=0;i<n;i++){
        if(t.j===i){if(x[i])return 0n;continue;}
        if(t.mask&(1<<i)){if(!x[i])return 0n;if(x[i]===2)a=-a;continue;}
        a*=x[i] ? -r[0] : r[1];
      }
      return a;
    }
    function denominator(t){const s=t.mask.toString(2).replaceAll("0","").length;
      return t.type===0?r[1]**BigInt(n)*c[1]:r[1]**BigInt(n-s-(t.j>=0?1:0));}
    let assignments=0, contractions=0;
    for(let z=0;z<3**n;z++){
      let w=z;const x=Array.from({length:n},()=>{const v=w%3;w=Math.floor(w/3);return v;});
      let result=R(0);
      for(const t of comps){
        result=add(result,mul(t.scale,pow(R(evalN(x,t),denominator(t)),2)));
      }
      if(!eq(result,R(1)))throw Error("direct diagonal identity"); assignments++;
      for(let i=0;i<n;i++)if(x[i]===0)for(let j=i+1;j<n;j++)if(x[j]===0){
        const m=[BigInt(8*n),BigInt(4*n-1),BigInt(4*n-1)];
        for(const t of comps){
          let value=0n;for(let u=0;u<3;u++)for(let v=0;v<3;v++){
            x[i]=u;x[j]=v;value+=m[u]*m[v]*evalN(x,t);
          }
          x[i]=x[j]=0;if(value)throw Error("direct conditional pair contraction"); contractions++;
        }
      }
    }
    replay.push({n,assignments,components:comps.length,contractions,oneShotLoss:show(R(1,(8*n-1)**2))});
  }
  const a=R(3,5),b=R(2,5),t=R(3,4),m=mul(R(2),mul(a,b));
  if(!eq(add(minus(pow(a,2),m),mul(t,pow(b,2))),R(0))||!eq(minus(mul(m,t),pow(a,2)),R(0)))throw Error("unitary example");
  return {checkedWeights:[2,64,128],replay,unitaryExampleLoss:show(pow(minus(a,b),2))};
})()));
