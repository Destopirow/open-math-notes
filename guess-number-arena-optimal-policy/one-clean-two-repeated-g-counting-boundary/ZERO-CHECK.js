// Direct complement-permutation subset DP, zero-label only; no external program.
function fac(n){let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f}
function bin(n,j){let b=1n;for(let i=1;i<=j;i++)b=b*BigInt(n-i+1)/BigInt(i);return b}
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function test(v,E){let m=E.length,Z=[];for(let p=0;p<=m;p++){let n=m+p,S=1<<n,a=Array(S).fill(0n);a[0]=1n;for(let j=0;j<S-1;j++)if(a[j]){let r=pop(j),bad=r<m?((1<<E[r][0])|(1<<E[r][1])):0;for(let i=0;i<n;i++)if(!(j>>i&1)&&!(bad>>i&1))a[j|1<<i]+=a[j]}Z.push(a[S-1])}
let F=Z.map((z,p)=>{if(z%fac(p))throw Error('not integral');return z/fac(p)}),D=[];
while(F.length){D.push(F[0]);F=F.slice(1).map((z,i)=>z-F[i])}
function evalPneg(a){return D.reduce((t,d,j)=>t+d*(-1n)**BigInt(j)*bin(a+j-1,j),0n)}
let R=Array(m+1).fill(0n);for(let l=0;l<=m;l++){let x=-(l+1),rhs=evalPneg(-x);for(let d=0;d<l;d++){let prod=1n;for(let i=1;i<=d;i++)prod*=BigInt(x+i);rhs-=(-1n)**BigInt(m-d)*R[m-d]*prod}
if(rhs%fac(l))throw Error('not int');R[m-l]=rhs*(-1n)**BigInt(m)/fac(l)}
let M=[];for(let j=0;j<=v/2;j++){let z=R[2*j];for(let h=0;h<j;h++)z-=(-1n)**BigInt(h)*M[h]*bin(v-2*h,2*j-2*h)*3n**BigInt(2*j-2*h);M.push(z*(-1n)**BigInt(j))}
return {v,m,E,Z:Z.map(String),R:R.map(String),M:M.map(String)}}
let cases=[test(4,[[0,1],[2,0],[0,3],[1,2],[3,1],[2,3]]),test(6,[[0,3],[4,0],[0,5],[3,1],[1,4],[5,1],[2,3],[2,4],[5,2]]),test(6,[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[0,3],[4,1],[2,5]])];
if(JSON.stringify(cases.map(c=>c.M))!==JSON.stringify([['1','6','3'],['1','9','18','6'],['1','9','18','4']]))throw Error('bad');
console.log(JSON.stringify(cases,null,2))