'use strict';
// Exact capped coupon-chain probabilities versus first/last-clock integrals;
// complete edge-mask enumeration verifies ER stopped CDF and shared-edge covariance.
const ok=(a,msg)=>{if(!a)throw Error(msg);};
const abs=z=>z<0n?-z:z;
function gcd(a,b){for(a=abs(a),b=abs(b);b;)[a,b]=[b,a%b];return a;}
function f(a,b=1n){if(b<0n)[a,b]=[-a,-b];const g=gcd(a,b);return[a/g,b/g];}
const add=(x,y)=>f(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]);
const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const zero=f(0n),one=f(1n);
const fac=n=>{let z=1n;for(let k=2;k<=n;k++)z*=BigInt(k);return z;};
function capMarkov(lambda,p){
  const N=lambda.length,J=p.length+1, memo=new Map(), V=h=>p.reduce((z,b,i)=>h<i+2?z*b:z,1n);
  function val(c){
    const key=c.join(',');
    if(memo.has(key))return memo.get(key);
    if(c.every(x=>x>0))return f(c.reduce((z,x)=>z*V(x),1n));
    let total=0n,result=zero;
    for(let i=0;i<N;i++)if(c[i]<J)total+=lambda[i];
    for(let i=0;i<N;i++)if(c[i]<J){
      c[i]++;result=add(result,mul(f(lambda[i],total),val(c)));c[i]--;
    }
    memo.set(key,result);return result;
  }
  return val(Array(N).fill(0));
}
function expIntegral(lambda,p){
  const J=p.length+1,V=h=>p.reduce((z,b,i)=>h<i+2?z*b:z,1n);
  function productTerm(ell,k,R,h,c){
    if(k===lambda.length)return mul(c,f(lambda[ell]*V(1)*fac(h),R**BigInt(h+1)));
    if(k===ell)return productTerm(ell,k+1,R,h,c);
    let tot=productTerm(ell,k+1,R,h,c);
    tot=add(tot,productTerm(ell,k+1,R+lambda[k],h,mul(c,f(-1n))));
    for(let j=1;j<J;j++){
      const diff=V(j)-1n;
      if(diff)tot=add(tot,productTerm(ell,k+1,R+lambda[k],h+j,mul(c,f(diff*lambda[k]**BigInt(j),fac(j)))));
    }
    return tot;
  }
  return lambda.reduce((z,R,ell)=>add(z,productTerm(ell,0,R,0,one)),zero);
}
let couponCases=0;
for(const l of [[1,1,1],[1,2],[1,2,3],[1,2,4,4],[1,3,2,3]])for(const q of [[2],[2,3],[2,1,3],[3,4,2],[0,2,3]]){
  const lambda=l.map(BigInt),p=q.map(BigInt);
  ok(eq(capMarkov(lambda,p),expIntegral(lambda,p)),JSON.stringify([l,q]));couponCases++;
}
console.log({couponCases});

let clockCases=0,covCases=0;
for(let n=2;n<=6;n++){
  const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
  const M=E.length,S=1<<M;
  const min=new Uint8Array(S),pop=new Uint8Array(S);
  const counts=Array.from({length:n},()=>Array(M+1).fill(0n));
  const pair=Array.from({length:n},()=>[0n,0n,0n]); // at p=1/2
  for(let m=0;m<S;m++){
    const d=Array(n).fill(0);
    for(let e=0;e<M;e++)if((m>>e)&1){d[E[e][0]]++;d[E[e][1]]++;}
    pop[m]=m?(1+pop[m&(m-1)]):0;min[m]=Math.min(...d);
    for(let k=1;k<n;k++)if(min[m]>=k)counts[k][pop[m]]++;
    for(let r=0;r<n;r++){
      if(d[0]<=r)pair[r][0]++;if(d[1]<=r)pair[r][1]++;if(Math.max(d[0],d[1])<=r)pair[r][2]++;
    }
  }
  for(let k=1;k<n;k++){
    const dp=Array(S).fill(0n),hit=Array(M+1).fill(0n);dp[0]=1n;
    for(let m=0;m<S;m++)if(dp[m])for(let e=0;e<M;e++)if(((m>>e)&1)===0){
      const s=m|(1<<e),j=pop[s];
      if(min[s]>=k){ok(min[s]===k,'first hit skips degree');hit[j]+=dp[m]*fac(M-j);}
      else dp[s]+=dp[m];
    }
    let sum=0n;
    for(let j=0;j<=M;j++){
      sum+=hit[j];ok(sum===counts[k][j]*fac(j)*fac(M-j),JSON.stringify([n,k,j]));clockCases++;
    }
  }
  for(let r=0;r<n;r++){
    const [left,right,both]=pair[r];
    const cov=add(f(both,BigInt(S)),f(-left*right,BigInt(S)**2n));
    const jump=r>n-2?zero:f(fac(n-2),fac(r)*fac(n-2-r)*2n**BigInt(n-2));
    ok(eq(cov,mul(f(1n,4n),mul(jump,jump))),JSON.stringify([n,r]));covCases++;
  }
}
console.log({clockCases,covCases});

const phi=(1+Math.sqrt(5))/2,p=1/phi;
for(const m of [20,100,1000]){
  const cdf=Math.exp(m*Math.log1p(-p/m)+m*m*Math.log1p(-((p/m)**2)));
  console.log({m,cdf,ratio21AtZ1:(p+4*p*p)/(p+2*p*p),ratio21AtZ2:(2*p+16*p*p)/(2*p+8*p*p)});
}
for(const L of [64,256,1024]){
  const r=L/2, y=1,t=L+y;
  // Sum the normalized contributions independently, using log-factorials forward.
  let lg=0,rg=0;for(let j=1;j<=r;j++)rg+=Math.log(j);
  let s=0;
  for(let h=1;h<=r;h++){lg+=Math.log(h);s+=Math.exp(-y+h*Math.log(t)-r*Math.log(L)+rg-lg);}
  console.log({L,r,y,s,limit:2*Math.exp(-y/2)});
}
