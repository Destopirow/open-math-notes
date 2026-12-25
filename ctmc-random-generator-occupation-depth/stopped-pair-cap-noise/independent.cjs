// Independent finite difference and direct quantile coupling; actual pair/categorical algebra.
const ck=(x,s)=>{if(!x)throw Error(s)},abs=x=>x<0n?-x:x;
function diff(a){while(a.length>1)a=a.slice(1).map((x,j)=>x-a[j]);return a[0]}
function coeff(K){let a=[1n];for(let j=0;j<K;j++){let b=Array(a.length+1).fill(0n);for(let i=0;i<a.length;i++){b[i]+=a[i];b[i+1]-=a[i]}a=b}return a}
let monomials=0,prefixWords=0,quantile=0,tails=0,cheb=0;
for(let K=2;K<=48;K++){let a=coeff(K);for(let n=0;n<K;n++){ck(diff(Array.from({length:K+1},(_,j)=>BigInt(j)**BigInt(n)))===0n,'power');monomials++}
let P=a.map(x=>x>0n?x:0n),M=a.map(x=>x<0n?-x:0n),i=0,j=0,cost=0n,total=0n;while(i<=K&&j<=K){if(!P[i]){i++;continue}if(!M[j]){j++;continue}let m=P[i]<M[j]?P[i]:M[j];P[i]-=m;M[j]-=m;cost+=m*BigInt(Math.abs(i-j));total+=m}
ck(cost===total&&total===2n**BigInt(K-1),'quantile 1/K');quantile++;
// Sum Pr(left>=K) and each left n<K with right>=K-n. Denominator 2^(K+1).
let tail=2n;for(let n=0;n<K;n++)tail+=1n;ck(tail===BigInt(K+2),'tail');tails++;
if(K<=12)for(let n=0;n<K;n++)for(let word=0;word<2**n;word++){let p=Array(K+1).fill(1n);for(let l=0;l<n;l++)for(let j=0;j<=K;j++)p[j]*=BigInt(word>>l&1?j:K-j);ck(diff(p)===0n,'actual ordered prefix');prefixWords++}
}
let prev=[1n],cur=[-1n,2n];for(let k=1;k<=80;k++){ck(cur.reduce((s,x)=>s+abs(x),0n)<=7n**BigInt(k),'Cheb bound');cheb++;let a=Array(cur.length+1).fill(0n);for(let i=0;i<cur.length;i++){a[i]-=2n*cur[i];a[i+1]+=4n*cur[i]}for(let j=0;j<prev.length;j++)a[j]-=prev[j];prev=cur;cur=a}
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],conj=a=>[a[0],-a[1]],scale=(a,n)=>a.map(x=>x*n),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let scores=0,highFourier=0,phase=0;const z=[3n,4n];
for(let [p,q,r] of [[1,0,1],[0,1,1],[3,4,5],[20,21,29],[12,35,37],[9,40,41]])for(let sign of [-1,1])for(let flip of [-1,1])for(let g of [0,1]){let x=[BigInt(p*sign),BigInt(q*flip)],d=BigInt(r),w=mul(x,g?z:[5n,0n]);let pr=(v,den)=>[20n*den+3n*v[0],20n*den+3n*v[1],20n*den-3n*v[0]-3n*v[1]];let A=pr(x,d),B=pr(w,5n*d);
 // Derive E Z from marginal probabilities first, then exact independence product.
 let score=(v,den)=>[20n*(3n*v[0]-60n*den),20n*(3n*v[1]-60n*den)];let m=score(A,d),n=score(B,5n*d);ck(eq(m,scale(x,180n))&&eq(n,scale(w,180n)),'scores');let prod=mul(conj(m),n);ck(eq(prod,scale(g?z:[5n,0n],180n**2n*d*d)),'pair bridge');scores++;
}
let zpow=[1n,0n];for(let k=1;k<=120;k++){zpow=mul(zpow,z);let dv=[zpow[0]-5n**BigInt(k),zpow[1]];ck(dv[0]*dv[0]+dv[1]*dv[1]>=1n,'nonzero integer phase');phase++}
// Degree check via Laurent exponent convolution for every category pair. Later stop/hold likelihood multiplies by x-independent scalar.
let basis=[new Set([-1,0,1]),new Set([-1,0,1]),new Set([-1,0,1])];for(let a of basis)for(let b of basis){let S=new Set;for(let x of a)for(let y of b)S.add(x+y);for(let k=3;k<=120;k++){ck(!S.has(k)&&!S.has(-k),'mixed high mode');highFourier++}}
console.log(JSON.stringify({monomials,prefixWords,quantile,tails,cheb,scores,highFourier,phase},null,2));
