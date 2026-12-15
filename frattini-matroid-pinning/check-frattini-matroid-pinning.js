// Exact finite-group regressions for the Frattini pinning threshold.
const as=x=>{if(!x)throw Error("assert")};
const mod=(a,n)=>((a%n)+n)%n;
const bit=x=>1<<x, pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
function omegas(n){let u=0,v=0;for(let p=2;p<=n;p++)if(n%p===0){v++;while(n%p===0){u++;n/=p}}return u+v||1}
function build(n,mul){
 const inv=Array.from({length:n},(_,i)=>{for(let j=0;j<n;j++)if(mul(i,j)===0&&mul(j,i)===0)return j;throw Error("inverse")});
 const cache=new Map();
 return(M)=>{
  if(cache.has(M))return cache.get(M);
  const els=[];for(let i=0;i<n;i++)if(M&bit(i))els.push(i);
  const a=els[0],gen=els.map(x=>mul(x,inv[a])),elsH=[0];let H=1;
  for(let j=0;j<elsH.length;j++)for(const g of gen){const z=mul(elsH[j],g);if(!(H&bit(z))){H|=bit(z);elsH.push(z)}}
  let coset=0;for(const h of elsH)coset|=bit(mul(h,a));
  const z=[H,coset,omegas(elsH.length)];cache.set(M,z);return z;
 }
}
function* multiset(n,m,lo=0,L=[]){if(m===0){yield L;return};for(let i=lo;i<n;i++)yield* multiset(n,m-1,i,[...L,i])}
function verify(label,n,mul,k,m,lists){
 const affine=build(n,mul);let count=0,fullCount=0;
 for(const L of lists){
  const size=1<<m, data=[], V=new Int32Array(size), K=new Int8Array(size);
  let best=size-1,bestsize=m;
  for(let mask=1;mask<size;mask++){
   const a=mask&-mask, j=31-Math.clz32(a),prev=mask^a;V[mask]=V[prev]|bit(L[j]);K[mask]=K[prev]+1;
   data[mask]=affine(V[mask]);
   if(K[mask]<bestsize&&K[mask]>=k*data[mask][2]){best=mask;bestsize=K[mask]}
  }
  as(K[best]>=k*data[best][2]);if(pop(data[best][0])===n)fullCount++;
  const [H,coset]=data[best],choices=[];
  for(let a=best;a;a=(a-1)&best)if(data[a][0]===H&&data[a][1]===coset)choices.push(a);
  function go(pos,mask,d){if(!d)return true;for(let j=pos;j<choices.length;j++)if(!(choices[j]&mask)&&go(j+1,mask|choices[j],d-1))return true;return false}
  as(go(0,0,k));count++;
 }
 console.log(label,count,fullCount);
}
verify("C2^3, k=2:",8,(a,b)=>a^b,2,8,multiset(8,8));
verify("C6, k=2:",6,(a,b)=>(a+b)%6,2,8,multiset(6,8));
const D=(a,b)=>mod((a%4)+(a<4?1:-1)*(b%4),4)+4*((a>>2)^(b>>2));
verify("D8, k=2:",8,D,2,8,multiset(8,8));
verify("C2^2, k=3:",4,(a,b)=>a^b,3,9,multiset(4,9));
let rng=1234567;
function* sample(N,m,num){for(let k=0;k<num;k++){const L=[];for(let j=0;j<m;j++){rng=(Math.imul(rng,1664525)+1013904223)>>>0;L.push((rng>>>10)%N)}yield L}}
verify("D8xC3, k=2:",24,(a,b)=>D(a%8,b%8)+8*((Math.floor(a/8)+Math.floor(b/8))%3),2,12,sample(24,12,100));
