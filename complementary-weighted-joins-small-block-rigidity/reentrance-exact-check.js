// Exact no-floating comparison other than integer midpoints <2^53. node file.
function cmp(b,n,d){
const out=[];const Q=100000000n;
for(let m=0;m<1<<(b-1);m++){
 let roots=[];
 for(let c=0;c<2;c++){
  const a=2,N=a+b;
  const pd=x=>{
   let M=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>{
    if(i===j)return BigInt(x)*BigInt(d);
    if((i<a)!==(j<a))return -Q*BigInt(d);
    if((i<a?0:(m>>(Math.max(i,j)-a-1))&1)^c)return -Q*BigInt(n);
    return 0n;
   }));
   let old=1n;
   for(let k=0;k<N;k++){let p=M[k][k];if(p<=0n)return false;for(let i=k+1;i<N;i++)for(let j=k+1;j<N;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/old;old=p}
   return true;
  };
  let lo=0, hi=(N+n*(N-1)+1)*100000000; if(!pd(hi)) throw Error('invalid upper');
  while(hi-lo>1){let x=Math.floor((hi+lo)/2);if(pd(x))hi=x;else lo=x}
  roots.push(lo)
 }
 out.push([m,roots[0]+roots[1],...roots])
}
return out.sort((a,b)=>b[1]-a[1]);}
const expected=[[1,15,1082445835,31,1077200187],[4,24,2720517816,7,2720425523],[5,7,3326786197,24,3326488080]];
for(const [t,m,x,m2,x2] of expected){const R=cmp(6,t,1);if(R.length!==32||R[0][0]!==m||R[0][1]!==x||R[1][0]!==m2||R[1][1]!==x2||R[0][1]<=R[1][1]+2)throw Error('strict certification failed');console.log(JSON.stringify({t,rows:R}));}
