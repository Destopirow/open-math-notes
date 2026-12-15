'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)};
const V=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const det=(a,b)=>a[0]*b[1]-a[1]*b[0], sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const basis=(p,x,y)=>[V[2*p][0]*x+V[(2*p+2)%6][0]*y,V[2*p][1]*x+V[(2*p+2)%6][1]*y];
const box=(p,x,z,y,t)=>[[x,y],[z,y],[z,t],[x,t]].map(([a,b])=>basis(p,a,b));
const area2=P=>P.reduce((s,a,i)=>s+det(a,P[(i+1)%P.length]),0);
function inner(P,c){return P.every((a,i)=>det(sub(P[(i+1)%P.length],a),sub(c,a.map(u=>3*u)))>0);}
let cells=0,pieces=0;
for(let n=3;n<=11;n++){
 const hex=V.map(v=>v.map(x=>x*n)), P=[];
 for(let p=0;p<3;p++){
  const W=[p+1,n-p-1];
  let x=0;
  for(let j=0;j<W.length;j++){
   const w=W[j];if(!w)continue;
   const ht=1+((p+j)%(n-1));
   P.push({polygon:box(p,x,x+w,0,ht),w,h:ht,seen:0},{polygon:box(p,x,x+w,ht,n),w,h:n-ht,seen:0});
   x+=w;
  }
  ok(x===n,'widths of synthetic geometry probe');
 }
 let count=0;
 for(let i=-n-1;i<=n;i++)for(let j=-n-1;j<=n;j++)for(const t of [1,2]){
  const c=[3*i+t,3*j+t], owners=P.filter(p=>inner(p.polygon,c)), h=inner(hex,c);
  ok(owners.length===Number(h),'unique cell coverage of nonconforming interfaces');
  if(h){owners[0].seen++;count++;}
 }
 ok(count===6*n*n&&area2(hex)===count,'hex unit triangle count');
 for(const p of P)ok(p.seen===2*p.w*p.h && p.seen===area2(p.polygon),'cell count and shoelace agree');
 cells+=count;pieces+=P.length;
}
// Independent integer Newton floor root and nearest rounding with ties DOWN.
function rt(N,k){
 let x=N;
 for(;;){
  const y=((k-1n)*x+N/(x**(k-1n)))/k;
  if(y>=x){ok(x**k<=N&&(x+1n)**k>N,'floor root');return x}
  x=y;
 }
}
const rnd=(n,d)=>(2n*n+d-1n)/(2n*d);
// Different fixed-cardinality interval sampler: push the final entries to their
// maximum possible displacement before moving another (at most three runs).
const sumrun=(a,k)=>a*k+k*(k-1n)/2n;
function greedy(lo,hi,k,N){
 const slack=hi-lo+1n-k,E=N-sumrun(lo,k);
 ok(slack>=0n&&k>0n&&E>=0n&&E<=slack*k,'sum in full interval');
 const full=slack?E/slack:0n,r=slack?E%slack:0n;
 const base=k-full-(r>0n?1n:0n), H=[];
 if(base>0n)H.push([lo,base]);
 if(r>0n)H.push([lo+base+r,1n]);
 if(full>0n)H.push([hi-full+1n,full]);
 let end=lo-1n, count=0n, total=0n;
 for(const [a,q] of H){
  ok(a>end&&a+q-1n<=hi,'ordered integer runs');end=a+q-1n;
  count+=q;total+=sumrun(a,q);
 }
 ok(count===k&&total===N,'sum and number of distinct choices');return H;
}
function check(n){
 const u=rt(n,2n),v=rt(n,3n),T=u*v*v;
 let total=0n,aMin=null,aMax=0n,strips=0,pieceCount=0n,oldw=0n,heightRuns=0;
 for(const b of [2n,4n,6n]){
  const lo=b*u,hi=lo+u-1n,q=rnd(2n*n,lo+hi);
  let x=0n;
  for(const [w0,m] of greedy(lo,hi,q,n))for(let j=0n;j<m;j++){
   const w=w0+j;ok(w>oldw&&w<7n*u,'unique short side');oldw=w;
   const c=rnd(T,w),k=rnd(n,c);
   let hy=0n;
   for(const [h,r] of greedy(c-8n*v,c+8n*v,k,n)){
    ok(h>7n*u&&hy+sumrun(h,r)<=n,'strict side separation and integer interface');
    const a=2n*w*h,b=2n*w*(h+r-1n); 
    ok(2n*T-119n*u*v<=a&&b<=2n*T+119n*u*v,'common area window');
    aMin=aMin===null||a<aMin?a:aMin;aMax=b>aMax?b:aMax;
    hy+=sumrun(h,r);heightRuns++;
   }
   ok(hy===n,'height');x+=w;total+=2n*w*hy;strips++;pieceCount+=k;
  }
  ok(x===n,'width');
 }
 ok(total===6n*n*n&&aMax-aMin<=238n*u*v,'area/defect');
 return {n:String(n),strips,pieceCount:String(pieceCount),heightRuns,defect:String(aMax-aMin)};
}
const s0=4096n**3n,s1=4097n**3n, x=262150n**2n;
console.log({geometry:{hexes:9,cells,pieces},construction:[s0,s0+1n,x-1n,x,s1-1n,s1,100000000000n].map(check)});
