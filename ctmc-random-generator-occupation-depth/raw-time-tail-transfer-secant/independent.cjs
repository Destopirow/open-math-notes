// Independent quantile transport, averaging and protected-denominator checks.
const T=[1,3,5,11,23],D=24,B=T.map(t=>D*t/(1+t)),N=6;const assert=(x,s)=>{if(!x)throw Error(s)};
let P=[];for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++)for(let c=0;c<=N-a-b;c++)for(let d=0;d<=N-a-b-c;d++)P.push([a,b,c,d,N-a-b-c-d]);
function greedy(U,V){let u=U.slice(),v=V.slice(),i=0,j=0,raw=0,bnd=0;while(i<T.length&&j<T.length){if(!u[i]){i++;continue}if(!v[j]){j++;continue}let m=Math.min(u[i],v[j]);u[i]-=m;v[j]-=m;raw+=m*Math.abs(T[i]-T[j])*D;bnd+=m*Math.abs(B[i]-B[j]);}return [raw,bnd]}
const budgets=[[T.map(t=>t*t),37],[T.map(t=>t*t*t),165],[[1,5,11,49,180],26]],mult=[1,3,8,21,60,144,512];let comparisons=0,witness=0,avg=0,table=[];
for(let [h,M] of budgets){let mass=P.map(u=>u.reduce((s,n,i)=>s+n*h[i],0)),ok=P.map((u,i)=>[u,i]).filter(([u,i])=>mass[i]<=N*M);
for(let k of mult){let jn=0,jd=1,choice=null;for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){let a=Math.max(0,D*(T[j]-T[i])-k*(B[j]-B[i]))*M,b=Math.max(M,h[j]);if(a*jd>jn*b){jn=a;jd=b;choice=[i,j]}}
let total=0;for(let i=0;i<ok.length;i++)for(let j=0;j<i;j++){let [r,b]=greedy(ok[i][0],ok[j][0]);assert((r-k*b)*jd<=3*N*jn,'support budget');comparisons++;total++}
if(choice){let [i,j]=choice,den=2*Math.max(M,h[j]),u=T.map(()=>0),v=T.map(()=>0);u[0]=v[0]=den-M;u[i]+=M;v[j]+=M;
assert([u,v].every(x=>x.reduce((s,n,z)=>s+n*h[z],0)<=den*M),'rare budget');let [r,b]=greedy(u,v);assert(2*(r-k*b)*jd===den*jn,'rare exact');witness++}
 // Priors with two equally likely latent pairs, arbitrary high conditional budget allowed. Pairing one with the base law so only averaged moments matter.
 let base=P.findIndex(x=>x[0]===N);
 for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++){if(mass[i]+mass[base]>2*N*M||mass[j]+mass[base]>2*N*M)continue;
 let [r,b]=greedy(P[i],P[j]);assert((r-k*b)*jd<=6*N*jn,'average budget');avg++}
 table.push([M,k,ok.length,total,jn,jd]);}}
const choose=(n,k)=>{let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n-j+1)/BigInt(j);return x};
let smallN=0,mean=0,emp=0,lipschitz=0;
// Exact binomial mean, small-count bound with L/4 protection and conditional marks of probabilities a/q.
for(let L=1;L<=64;L++){let low=L/4,den=2n**BigInt(L),num=0n;for(let n=0;n<=L;n++)if(n<low)num+=choose(L,n);assert(num*BigInt(L)<=4n*den,'small N probability');smallN++;
for(let n=0;n<=L;n++){let Q=Math.max(4*n,L);for(let [a,q] of [[1,3],[1,5],[2,7],[5,7]]){let bn=BigInt(q)**BigInt(n),tot=0n,abs=0n;for(let h=0;h<=n;h++){let z=choose(n,h)*BigInt(a)**BigInt(h)*BigInt(q-a)**BigInt(n-h);tot+=z*BigInt(4*h);if(n)abs+=z*BigInt(Math.abs(q*h-a*n));}
assert(tot*BigInt(q)===BigInt(4*n*a)*bn&&tot*BigInt(q)<=BigInt(Q*a)*bn,'protected expected mass');mean++;
if(n){assert(abs<=2n*BigInt(a*n)*bn,'empirical trivial');let lhs=abs*abs*BigInt(n),rhs=BigInt(a*(q-a)*n*n)*bn*bn;assert(lhs<=rhs,'empirical variance');emp++}
}}}
// Direct one-slot changes in raw packet estimator on three-symbol alphabet, clipped at R, protected at L/4.
for(let L=1;L<=18;L++)for(let n=0;n<=L;n++)for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++){let c=n-a-b,counts=[a,b,c],q=Math.max(4*n,L);let w=[4*a+q-4*n,4*b,4*c];for(let j=0;j<3;j++){if(n===L)continue;let z=counts.slice();z[j]++;let q2=Math.max(4*(n+1),L),v=[4*z[0]+q2-4*(n+1),4*z[1],4*z[2]];let x=w.map(a=>a*q2),y=v.map(a=>a*q),s=0,r=0;for(let i=0;i<2;i++){s+=x[i]-y[i];r+=Math.abs(s)*([2,7][i]);}assert(r*L<=8*9*q*q2,'addition raw diameter bound');lipschitz++;}}
console.log(JSON.stringify({histograms:P.length,comparisons,witness,avg,smallN,mean,emp,lipschitz,table},null,2));
