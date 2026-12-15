/* Independent exact checks of the qutrit-hedging/weighted-Gram package.
   Run with node; no dependencies. */
"use strict";
const ok=(b,m)=>{if(!b)throw Error(m)};
const pop=x=>{let k=0; for(;x;x&=x-1)k++; return k};
function gcd(a,b){if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return[a/g,b/g]}
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d),neg=([a,b])=>[-a,b];
const sub=(x,y)=>add(x,neg(y)),sq=x=>mul(x,x),prod=xs=>xs.reduce(mul,Q(1)),sum=xs=>xs.reduce(add,Q(0));
function words(n){let out=[[]];for(let i=0;i<n;i++)out=out.flatMap(x=>[0,1,2].map(j=>[...x,j]));return out}
function grid(n,weights){// weights[i]=[positive integer high, positive integer EACH low]
  const D=weights.map(([a,b])=>2*b),P=prod(D.map(x=>Q(x)));
  const c=weights.map(([a,b])=>sub(Q(1),sq(Q(2*b,a))));
  const A=[], B=[], all=(1<<n)-1;
  for(let S=0;S<=all;S++){
    const I=[...Array(n).keys()].filter(i=>S>>i&1),J=[...Array(n).keys()].filter(i=>!(S>>i&1));
    const ps=prod(I.map(i=>c[i])),s=I.length, outside=sum(J.map(i=>c[i]));
    const divisor=s==1?Q(2):s>1?Q(2,s+1):Q(0);
    const q=s==0?Q(0):s==1?sub(Q(1),c[I[0]]):s==2?Q(-1):Q(s%2?-1:1);
    const incoming=s<2?Q(0):s==2?Q(4):Q(2);
    A[S]=mul(ps,sub(add(q,incoming),mul(divisor,outside)));
    ok(A[S][0]>=0n,"negative vertex coefficient");
    B[S]=Object.fromEntries(J.map(j=>[j,mul(mul(divisor,ps),c[j])]));
  }
  const marked=[{v:Q(1),S:0,l:-1,pivot:true}];
  for(let S=0;S<=all;S++){
    if(A[S][0])marked.push({v:A[S],S,l:-1});
    for(const l in B[S])if(B[S][l][0])marked.push({v:B[S][l],S,l:Number(l)});
  }
  function evalq(x,{S,l,pivot}) {
    const xs=Q(x.reduce((t,y,i)=>{
      const h=weights[i][0];
      return t * BigInt(i==l ? (y==0 ? D[i]:0) : (S>>i&1)
       ? (y==0?0:y==1?h:-h) : (y==0?D[i]:-h));
    },1n),P[0]);
    return pivot?mul(xs,sub(Q(1),sum(c.filter((_,i)=>x[i]!=0)))):xs;
  }
  for(const x of words(n))ok(sub(sum(marked.map(a=>mul(a.v,sq(evalq(x,a))))),Q(1))[0]==0n,"unit column");
  let contractions=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(const x of words(n))if(!x[i]&&!x[j])
  for(const t of marked){
    const val=[];
    for(let s=0;s<3;s++)for(let u=0;u<3;u++){
      x[i]=s;x[j]=u;
      val.push(mul(Q(weights[i][+!!s]*weights[j][+!!u]),evalq(x,t)));
    }
    x[i]=x[j]=0;ok(sum(val)[0]==0n,"weighted row contraction");contractions++;
  }
  return {n,words:3**n,rows:marked.length,contractions};
}
const fields=[2,3,4,5,6].map(n=>grid(n,Array.from({length:n},()=>[8*n,4*n-1])));
fields.push(grid(4,[[2,1],[9,4],[17,8],[21,10]]));
function flowEquivalence(){
  const N=8,ideals=[];
  for(let U=0;U<1<<N;U++){
    let yes=true;
    for(let S=0;S<N;S++)if(U>>S&1)for(let T=0;T<N;T++)
      if((T&S)==T&&!(U>>T&1))yes=false;
    if(yes)ideals.push(U);
  }
  let rng=786153,feasible=0;
  for(let rep=0;rep<512;rep++){
    const q=Array.from({length:N},()=>((rng=((Math.imul(rng,1664525)+1013904223)>>>0))>>>27)%5-2);
    const supp=[],dem=[];
    for(let i=0;i<N;i++)for(let k=0;k<Math.abs(q[i]);k++)(q[i]>0?supp:dem).push(i);
    const taken=Array(supp.length).fill(-1);
    function aug(d,seen){
      for(let s=0;s<supp.length;s++)if(!seen[s]&&(supp[s]&dem[d])==supp[s]){
        seen[s]=true;
        if(taken[s]<0||aug(taken[s],seen)){taken[s]=d;return true}
      }
      return false;
    }
    let yes=dem.every((_,j)=>aug(j,[]));
    const dual=ideals.every(U=>q.reduce((s,x,i)=>s+((U>>i&1)?x:0),0)>=0);
    ok(yes==dual,"upset matching vs downset sums");feasible+=yes;
  }
  return {ideals:ideals.length,feasible,infeasible:512-feasible};
}
function ranks(){
  // Actual m-marginal map, rows indexed by m-mask and fixed outside word.
  // Arithmetic in F_101; exact for these instances, not asserted for all primes.
  const mod=x=>(x%101+101)%101,inv=x=>{for(let y=1;y<101;y++)if(mod(x*y)==1)return y;throw Error("inverse")};
  const choices=[], mu=[7,2,2];
  for(let n=2;n<=4;n++)for(let m=1;m<=n;m++){
    const X=words(n),A=[];
    for(let S=0;S<1<<n;S++)if(pop(S)==m)for(const y of X)if(y.every((v,i)=>!(S>>i&1)||v==0)){
      A.push(X.map(x=>mod(x.reduce((a,v,i)=>a*((S>>i&1)?mu[v]:(v==y[i]?1:0)),1))));
    }
    let r=0;
    for(let j=0;j<X.length;j++){
      const p=A.findIndex((a,k)=>k>=r&&a[j]!=0);if(p<0)continue;
      [A[p],A[r]]=[A[r],A[p]];const B=A[r],c=inv(B[j]);
      for(let k=r+1;k<A.length;k++)if(A[k][j]){
        const v=mod(A[k][j]*c);
        for(let l=j;l<X.length;l++)A[k][l]=mod(A[k][l]-v*B[l]);
      }
      r++;
    }
    let d=0;
    for(let S=0;S<1<<n;S++)for(let T=0;T<1<<n;T++)if(!(S&T)&&pop(T)<m)d++;
    ok(X.length-r==d,"SDP block basis dimension");choices.push([n,m,d]);
  }
  return choices;
}
function scalar(){
  let faces=0;
  for(let B=2;B<=26;B++)for(let delta=1;delta<=B;delta++)if(delta*B+delta*delta<B*B){
    const A=2*B+delta,w=[A,B,B]; let lo=Infinity,count=0;
    for(let f=0;f<512;f++){
      let total=0;for(let i=0;i<9;i++)total+=w[Math.floor(i/3)]*w[i%3]*(f>>i&1?1:-1);
      total=Math.abs(total);if(total<lo){lo=total;count=0}
      if(total==lo)count++;
    }
    ok(lo==delta*delta&&count==2,"scalar extremizer");faces++;
  }
  return faces;
}
const results={fields,flow:flowEquivalence(),mMarginalKernelDimensions:ranks(),scalarFaces:scalar()};
console.log(JSON.stringify(results));