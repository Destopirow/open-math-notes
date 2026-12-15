// Independent exact graph-based replay. No author subgroup closure routines.
const ck=(z,s)=>{if(!z)throw Error(s)};
const mod=(x,p)=>(x%p+p)%p;
const gx=(a,b)=>b?gx(b,a%b):Math.abs(a);
const pc=(a)=>{let r=0;for(;a;a&=a-1)r++;return r};
const values=(mask,L)=>L.filter((_,i)=>mask&(1<<i));
function* lists(n,m,i=0,A=[]){if(!m){yield A;return}for(let j=i;j<n;j++)yield*lists(n,m-1,j,[...A,j])}
function graphPin(L,n,action,k) {
 const components=new Map();
 for(let M=1;M<(1<<L.length);M++){
   const p=Array.from({length:2*n},(_,i)=>i);
   function root(i){while(p[i]!==i){p[i]=p[p[i]];i=p[i]}return i}
   for(let j=0;j<L.length;j++)if(M&(1<<j))for(let x=0;x<n;x++){
     const a=root(x),b=root(n+action(x,L[j])); if(a!==b)p[a]=b;
   }
   const W=Array.from({length:2*n},()=>[]);
   for(let x=0;x<2*n;x++)W[root(x)].push(x);
   for(const w of W)if(w.length>=2){
     const s=w.join(","),ms=components.get(s)||[];
     ms.push(M);components.set(s,ms);
   }
 }
 for(const [s,bag] of components){
   const pack=(at,used,d)=>{if(d===0)return true;for(let j=at;j<bag.length;j++)if(!(bag[j]&used)&&pack(j+1,bag[j]|used,d-1))return true;return false;};
   if(pack(0,0,k))return s;
 }
 return null;
}
function f(n){let a=0,b=0;for(let p=2;p<=n;p++)if(n%p===0){b++;while(n%p===0){n/=p;a++}}return Math.max(1,a+b)}
function coreCyclic(L,n,k) {
  let S=(1<<L.length)-1, g=0;
  function gg(L){return L.reduce((z,a)=>gx(z,a-L[0]),n)}
  for(let M=1;M<(1<<L.length);M++){
    if(pc(M)>pc(S))continue;
    const q=gg(values(M,L));
    if(pc(M)>=k*f(n/q)){S=M;g=q}
  }
  ck(g>0,"cyclic density-qualified core");
  const A=values(S,L),nH=n/g;
  if(nH!==6)return false;
  const h=A.map(a=>(a-A[0])/g);
  // A single four-way recursion on one shared mask: two p=2 bases and two p=3 bases.
  function fit(j,used){
    const p=[2,2,3,3][j];if(!p)return true;
    for(let a=0;a<h.length;a++)for(let b=a+1;b<h.length;b++)if(!((used>>a)&1)&&!((used>>b)&1)&&mod(h[a]-h[b],p)&&fit(j+1,used|(1<<a)|(1<<b)))return true;
    return false;
  }
  ck(fit(0,0),"joint four distinct affine bases");
  return true;
}
let c6=0,mix=0,cyclic2=0,rank2=0,d8=0,roots=0,sharp=0;
for(const L of lists(6,8)){
 ck(graphPin(L,6,(x,a)=>(x+a)%6,2)!==null,"C6 components");c6++;
 if(coreCyclic(L,6,2))mix++;
}
for(const L of lists(4,6)){ck(graphPin(L,4,(x,a)=>x^a,2)!==null,"rank2 little quotient");rank2++}
for(let k=2;k<=4;k++){
  for(const L of lists(2,2*k-1)){ck(graphPin(L,2,(x,a)=>x^a,k)!==null,"C2 exact upper");cyclic2++}
  ck(graphPin([...Array(k-1).fill(0),...Array(k-1).fill(1)],2,(x,a)=>x^a,k)===null,"C2 exact lower");
  roots++;
}
const D=(a,b)=>mod(a%4+(a<4?1:-1)*(b%4),4)+4*((a>>2)^(b>>2));
const sq=(x,a)=>mod((a<4?1:-1)*(x-a%4),4);
for(let x=0;x<4;x++)for(let a=0;a<8;a++)for(let b=0;b<8;b++){
 ck(sq(sq(x,a),b)===sq(x,D(a,b)),"actual nonabelian right action");
}
let seed=0xcdef012;
function* random(B,m,n){for(let i=0;i<n;i++)yield Array.from({length:m},()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>12)%B})}
for(const L of random(8,8,124)){
 ck(graphPin(L,8,D,2)!==null,"D8 regular");ck(graphPin(L,4,sq,2)!==null,"D8 nonregular square");d8++;
}
// Regular elementary group, p≥k(r+1)-1 moment-curve lower example.
for(const [p,k,r] of [[5,2,2],[7,2,2],[7,2,3]]){
 const n=p**r,m=k*(r+1)-1,L=Array.from({length:m},(_,t)=>Array.from({length:r},(_,i)=>mod(t**(i+1),p)).reduce((s,v,i)=>s+v*p**i,0));
 const act=(a,b)=>Array.from({length:r},(_,i)=>mod(Math.floor(a/p**i)%p+Math.floor(b/p**i)%p,p)).reduce((s,v,i)=>s+v*p**i,0);
 ck(graphPin(L,n,act,k)===null,"large-prime sharp example");
 if(m<p){const t=m, q=Array.from({length:r},(_,i)=>mod(t**(i+1),p)).reduce((s,v,i)=>s+v*p**i,0);ck(graphPin([...L,q],n,act,k)!==null,"sharp example at threshold")}
 sharp++;
}
let jointMixed=0;
for(let u=0;u<12;u++)for(let v=u+1;v<12;v++){
 const L=Array.from({length:12},(_,i)=>i).filter(i=>i!==u&&i!==v), mats=[[],[]];
 for(let M=1;M<(1<<L.length);M++){
   const s=values(M,L),n=pc(M);
   if(n===3&&new Set(s.map(x=>x%4)).size===3)mats[0].push(M);
   if(n===2&&Math.floor(s[0]/4)!==Math.floor(s[1]/4))mats[1].push(M);
 }
 function allfour(j,used){if(j===4)return true;return mats[j>>1].some(M=>!(M&used)&&allfour(j+1,used|M))}
 ck(allfour(0,0),"simultaneous p=2 rank3 and p=3 rank2; common disjoint masks");
 ck(graphPin(L,12,(x,a)=>(x%4^a%4)+4*((Math.floor(x/4)+Math.floor(a/4))%3),2)!==null,"mixed-primary graph pin");
 jointMixed++;
}
console.log({c6,jointMixed,mixedMinimalCoresWithJointBases:mix,rank2,d8RegularAndNonregular:d8,cyclic2,cyclic2Lower:roots,largePrimeSharp:sharp});