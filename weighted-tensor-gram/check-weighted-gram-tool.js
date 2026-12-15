/* Independent exact checks of Weighted Tensor Gram Lift and both applications. */
console.log(JSON.stringify((() => {
  function gcd(a,b){if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a;}
  const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return[a/g,b/g];};
  const add=([a,b],[c,d])=>R(a*d+b*c,b*d), neg=([a,b])=>[-a,b],
    sub=(a,b)=>add(a,neg(b)), mul=([a,b],[c,d])=>R(a*c,b*d);
  const eq=([a,b],[c,d])=>a===c&&b===d, size=(m)=>m.toString(2).replaceAll("0","").length;
  function verifyHeterogeneous(c){
    const n=c.length,N=1<<n;
    let q=Array(N).fill(R(0)),a=Array(N).fill(R(0));
    const b=Array.from({length:N},()=>Array(n).fill(R(0)));
    const prod=m=>c.reduce((x,v,i)=>(m&(1<<i))?mul(x,v):x,R(1));
    for(let m=1;m<N;m++){
      const s=size(m),p=prod(m);
      if(s===1)q[m]=mul(p,sub(R(1),p));
      else q[m]=mul(R(s===2||s%2?-1:1),p);
      for(let j=0;j<n;j++)if(!(m&(1<<j)))b[m][j]=mul(R(2,s===1?1:s+1),prod(m|(1<<j)));
    }
    for(let m=0;m<N;m++){
      a[m]=q[m];
      for(let j=0;j<n;j++)
        a[m] = m&(1<<j) ? add(a[m],b[m^(1<<j)][j]) : sub(a[m],b[m][j]);
      if(a[m][0]<0n)throw Error("negative coefficient");
    }
    for(let z=0;z<N;z++){
      let m=z,v=R(0),d=R(1),h=R(1);
      for(let j=0;j<n;j++)if(z&(1<<j)){d=mul(d,sub(R(1),c[j]));h=sub(h,c[j]);}
      while(true){
        v=add(v,a[m]);for(let j=0;j<n;j++)if(!(z&(1<<j)))v=add(v,b[m][j]);
        if(!m)break;m=(m-1)&z;
      }
      if(!eq(add(v,mul(h,h)),d))throw Error("heterogeneous diagonal");
    }
    return N;
  }
  function allIdeals(n){
    const N=1<<n,sets=[];
    for(let D=0;D<(1<<N);D++){
      let ok=true;for(let m=0;m<N;m++)if(D&(1<<m))for(let j=0;j<n;j++)if((m&(1<<j))&&!(D&(1<<(m^(1<<j)))))ok=false;
      if(ok)sets.push(D);
    }
    return sets;
  }
  function flow(n,q){
    const N=1<<n,S=N,T=N+1, B=Array.from({length:N+2},()=>Array(N+2).fill(0));
    const need=q.reduce((s,x)=>x<0?s-x:s,0);
    for(let m=0;m<N;m++){
      if(q[m]>0)B[S][m]=q[m];
      if(q[m]<0)B[m][T]=-q[m];
      for(let j=0;j<n;j++)if(!(m&(1<<j)))B[m][m|(1<<j)]=need+1;
    }
    const C=B.map(x=>x.slice());let f=0;
    while(true){
      let prev=new Int32Array(N+2);prev.fill(-1);prev[S]=S;let queue=[S];
      for(let h=0;h<queue.length&&prev[T]<0;h++){
        let u=queue[h];for(let v=0;v<N+2;v++)if(prev[v]<0&&C[u][v]>0){prev[v]=u;queue.push(v);}
      }
      if(prev[T]<0)break;
      let amt=Infinity;
      for(let v=T;v!==S;v=prev[v])amt=Math.min(amt,C[prev[v]][v]);
      for(let v=T;v!==S;v=prev[v]){C[prev[v]][v]-=amt;C[v][prev[v]]+=amt;}
      f+=amt;
    }
    if(f!==need)return false;
    for(let m=0;m<N;m++){
      let a=q[m];for(let j=0;j<n;j++){
        if(m&(1<<j)){let u=m^(1<<j);a+=B[u][m]-C[u][m];}
        else {let v=m|(1<<j);a-=B[m][v]-C[m][v];}
      }
      if(a<0)throw Error("flow returned bad A");
    }
    return true;
  }
  const ide=allIdeals(4);
  if(ide.length!==168||flow(2,[1,-1,-1,2]))throw Error("ideals or fixed pivot witness");
  let seed=51061,forward=0,reverse=0;
  const rand=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m;};
  for(let tt=0;tt<300;tt++){
    const q=Array.from({length:16},()=>rand(21)-10);
    if(!(tt%3))for(let i=0;i<16;i++)if(i<4)q[i]+=20;
    const ok=ide.every(D=>q.reduce((s,x,i)=>D&(1<<i)?s+x:s,0)>=0);
    if(ok!==flow(4,q))throw Error("downset / flow disagreement");
    if(ok)forward++;else reverse++;
  }
  // Weighted nine-point faces: brute-force all 512 sign patterns across many ratios.
  let faceTests=0;
  function signs(A,B){
    let best=Infinity, cnt=0, weights=[A,B,B];
    for(let z=0;z<512;z++){
      let val=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)
        val+=weights[i]*weights[j]*(z&(1<<(3*i+j))?1:-1);
      val=Math.abs(val);if(val<best){best=val;cnt=0;}if(val===best)cnt++;
    }
    if(best!==(A-2*B)**2||cnt!==2)throw Error("scalar minimizers");faceTests++;
  }
  for(let n=2;n<=128;n++)signs(8*n,4*n-1);
  for(let B=5;B<=50;B++)for(let d=1;d*5<B*3;d++)signs(2*B+d,B);
  // Quantum phase example: check exact Z[omega,i sqrt(7)] amplitudes, without approximate phases.
  const words=Array.from({length:27},(_,t)=>[t%3,Math.floor(t/3)%3,Math.floor(t/9)]);
  const omega=[[1,0],[0,1],[-1,-1]];
  function phase(x){
    const low=x.filter(t=>t!==0),j=low.length,s=low.reduce((a,b)=>a+b-1,0)%2?-1:1;
    return j===0?[4,0]:j===1?[-4,0]:j===2?[3,s]:[4*s,0];
  }
  let forbidden=0, zeroAllowed=0;
  for(const y of words){
    let T=[0,0,0,0];
    for(const x of words){
      const [a,b]=phase(x), [c,d]=omega[x.reduce((u,t,i)=>u+t*y[i],0)%3];
      const m=x.reduce((s,t)=>s*(t===0?3:1),1);
      T[0]+=m*a*c;T[1]+=m*a*d;T[2]+=m*b*c;T[3]+=m*b*d;
    }
    const zero=T.every(v=>v===0);
    if(y.filter(v=>v!==0).length<2){if(!zero)throw Error("forbidden exclusion amplitude");forbidden++;}
    else if(zero)zeroAllowed++;
  }
  if(!(128<169))throw Error("separable contradiction");
  return {heterogeneousFlags:[
      verifyHeterogeneous([R(1,16),R(1,9),R(1,12),R(0)]),
      verifyHeterogeneous([R(1,5),R(1,6),R(1,12),R(1,20)]), // sum = 1/2
      verifyHeterogeneous([R(1,40),R(1,30),R(1,20),R(1,10),R(1,120),R(1,50)])
    ],
    flowChecks:{ideals:ide.length,feasible:forward,infeasible:reverse},faceTests,
    exclusion:{forbidden,zeroAllowed,separableBound:"128/169"}};
})()));
