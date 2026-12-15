// Independent carry replay: enumerate the full real ridge space intersected with the ternary cube for tiny groups.
'use strict';
const ck=(b,t)=>{if(!b)throw Error(t)};
const ar=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const mod=(x,n)=>((x%n)+n)%n;
const abs=a=>a<0n?-a:a, gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const q=(a,b=1n)=>{const d=gcd(a,b)*(b<0n?-1n:1n);return [a/d,b/d]};
const plus=(a,b)=>q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]],mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
function group(ds){
 const N=ds.reduce((s,x)=>s*x,1);
 const digits=ar(N,j=>ds.map(d=>{let k=j%d;j=Math.floor(j/d);return k;}));
 const add=ar(N,i=>ar(N,j=>{let p=1,z=0;ds.forEach((d,t)=>{z+=p*((digits[i][t]+digits[j][t])%d);p*=d;});return z;}));
 const h=Array.from({length:N-1},(_,i)=>i+2).find(i=>N%i===0);
 const X=[];for(let a=0;a<N;a++)for(let b=0;b<N;b++)for(let c=0;c<N;c++) X.push([a,b,c,add[add[a][b]][c]]);
 return {N,digits,add,h,X,ds};
}
function view(G,F){
 const {N,X}=G,L=ar(4,()=>Array(N).fill(0));let sum=0,supp=0;
 F.forEach((f,i)=>{sum+=f;supp+=Number(f!==0);X[i].forEach((v,j)=>L[j][v]+=f);});
 const genuine=L.every(p=>p.some(u=>u!==p[0]));
 const trivial=L.every(p=>p.every(u=>(u-p[0])%(N*N)===0));
 return {sum,supp,genuine,trivial,L};
}
function characters(G){
 const {N,add,h}=G, ans=[];
 function walk(vals){
  if(vals.length===N){
   if(vals.some(v=>v))ans.push(vals);return;
  }
  for(let z=0;z<h;z++){
   const v=vals.concat(z);
   if(v.every((a,i)=>v.every((b,j)=>add[i][j]>=v.length||v[add[i][j]]===(a+b)%h)))walk(v);
  }
 }
 walk([0]);return ans;
}
function extremizers(G){
 const {h,X}=G;
 const c=u=>mod(u+((h-1)>>1),h)-((h-1)>>1);
 const E=new Set(), H=new Set();
 for(const chi of characters(G))for(let a=0;a<h;a++)for(let b=0;b<h;b++)for(let c0=0;c0<h;c0++){
  const d=mod(a+b+c0,h);
  const M=X.map(([x,y,z,s])=>{
   let v=mod(chi[x]-a,h),w=mod(chi[y]-b,h),u=mod(chi[z]-c0,h),t=mod(chi[s]-d,h);
   return h===2?(v+w+u+t)/2-1:(c(v)+c(w)+c(u)-c(t))/h;
  });
  E.add(M.join());
  if(h===2)H.add(X.map(([x,y,z,s])=>mod(chi[x]-a,h)+mod(chi[y]-b,h)+mod(chi[z]-c0,h)+mod(chi[s]-d-1,h)-2).join());
 }
 return {E,H};
}
function eliminate(A,n){
 let r=0;const ids=ar(A.length,i=>i);
 for(let j=0;j<n;j++){
  let i=r;while(i<A.length&&A[i][j][0]===0n)i++;
  if(i===A.length)continue;
  [A[i],A[r]]=[A[r],A[i]];[ids[i],ids[r]]=[ids[r],ids[i]];
  const u=A[r][j];A[r]=A[r].map(v=>div(v,u));
  for(let t=0;t<A.length;t++)if(t!==r&&A[t][j][0]!==0n){
   const v=A[t][j];A[t]=A[t].map((b,k)=>plus(b,neg(mul(v,A[r][k]))));
  }
  r++;
 }
 ck(r===n,'full interpolation rank');return ids.slice(0,n);
}
function exhaust(G){
 const {N,h,X}=G,m=1+4*(N-1);
 const arM=X.map(L=>ar(m,j=>j===0||(((j-1)%(N-1))+1===L[Math.floor((j-1)/(N-1))])?1n:0n));
 const rows=eliminate(arM.map(r=>r.map(x=>q(x))),m);
 const inv=rows.map((i,j)=>arM[i].map(x=>q(x)).concat(ar(m,k=>q(BigInt(j===k)))));
 eliminate(inv,m);
 const B=arM.map(r=>ar(m,j=>r.reduce((s,a,k)=>a?plus(s,inv[k][m+j]):s,q(0n))));
 const D=B.flat().reduce((d,[a,b])=>d*b/gcd(d,b),1n), den=Number(D);
 ck(Number.isSafeInteger(den),'small exact interpolation scale');
 const cols=ar(m,j=>B.map(r=>{let v=Number(r[j][0]*(D/r[j][1]));ck(Number.isSafeInteger(v)&&Math.abs(v)<2**30/m,'integer interpolation coefficient');return v;}));
 let states=0, feasible=0, equalDC=0, nonDC=0,min=N**3+1, minDC=N**3+1;const mins=new Set(),zero=new Set();
 const V=Int32Array.from(ar(X.length,()=>0));
 function rec(j){
  if(j===m){
   states++;
   for(const v of V) if(v!==-den&&v!==0&&v!==den)return;
   const F=Array.from(V,v=>v/den),v=view(G,F);if(!v.genuine)return;
   feasible++;if(v.sum===0)equalDC++;else nonDC++;
   if(v.sum===0)minDC=Math.min(minDC,v.supp);
   if(v.trivial){ck(v.supp===N**3&&v.sum===0,'trivial branch');zero.add(F.join());}
   if(v.supp<min){min=v.supp;mins.clear();}
   if(v.supp===min)mins.add(F.join());
   return;
  }
  const A=cols[j];for(let i=0;i<V.length;i++)V[i]-=A[i];rec(j+1);
  for(let i=0;i<V.length;i++)V[i]+=A[i];rec(j+1);
  for(let i=0;i<V.length;i++)V[i]+=A[i];rec(j+1);
  for(let i=0;i<V.length;i++)V[i]-=A[i];
 }
 rec(0);
 const {E,H}=extremizers(G);
 ck(min===minDC&&3*h*h*min===N**3*(h*h-1),'sharp no DC and with DC');
 ck(mins.size===E.size&&[...mins].every(z=>E.has(z)),'all extremizers, independently enumerated');
 ck(zero.size===H.size&&[...zero].every(z=>H.has(z)),'all trivial-character solutions');
 for(const E0 of mins) ck(view(G,E0.split(',').map(Number)).sum===0,'minimizer automatically centered');
 console.log(JSON.stringify({group:G.ds,states,feasible,equalDC,nonDC,min,minDC,extremizers:mins.size,trivial:zero.size}));
}
for(const ds of [[2],[3],[4],[2,2]])exhaust(group(ds));
function carry(G,chi,shift=0){
 const {h,X}=G, c=u=>mod(u+((h-1)>>1),h)-((h-1)>>1);
 return X.map(([x,y,z,s])=>{
  if(h===2)return shift?(chi[x]+chi[y]+chi[z]+mod(1+chi[s],2)-1)/2:(chi[x]+chi[y]+chi[z]+chi[s])/2-1;
  const S=c(chi[x])+c(chi[y])+c(chi[z])-shift;
  return (S-c(S))/h;
 });
}
let cells=0;
for(const ds of [[3],[5],[7],[11],[17],[31],[6],[9],[15],[3,3],[2,2,3]]){
 const G=group(ds),{N,h,digits,X}=G,chi=digits.map(d=>d[0]%h);
 const F=carry(G,chi), D=carry(G,chi,1);
 ck(F.every(v=>v===0||Math.abs(v)===1)&&D.every(v=>v===0||Math.abs(v)===1),'ternary constructed array');
 const v=view(G,F),w=view(G,D);
 ck(v.genuine&&v.sum===0&&3*h*h*v.supp===N**3*(h*h-1),'quotient witness');
 ck(w.genuine&&w.sum===(h===2?N**3/2:-(N**3)/h),'missing DC example');
 cells+=2*X.length;
}
const G=group([3,3]),chi=G.digits.map(v=>2*v[0]%3),f=carry(G,chi);
ck(view(G,f).supp===216,'F9 trace model');
let marginals=0;
for(const p of [3,5]){
 const L=group([p]), F=carry(L,L.digits.map(v=>v[0]));
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++){
  const n=[a,b,c],j=n.findIndex(v=>v!==0);
  if(j<0||n[j]!==1||n.filter(v=>v).length===1||(a===1&&b===1&&c===1))continue;
  const H=Array(p).fill(0);
  L.X.forEach(([x,y,z],k)=>{H[(a*x+b*y+c*z)%p]+=F[k];});
  ck(H.every(u=>u===0),'finite affine hyperplane marginals');marginals+=p;
 }
}
console.log(JSON.stringify({explicitCells:cells,F9Support:216,finiteFieldMarginals:marginals}));