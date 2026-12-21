
const N=n=>Array.from({length:n},(_,i)=>i),S=a=>a.reduce((s,v)=>s+v,0),V=(a,b,x)=>a.reduce((s,v,i)=>s+v*b[x^i],0),pop=w=>{let n=0;for(;w;w&=w-1)n++;return n};
function* comp(n,k,p=[]){if(n===1){yield [...p,k];return}for(let i=0;i<=k;i++)yield*comp(n-1,k-i,[...p,i]);}
function unit(n,i){return N(n).map(x=>+(x===i))}
const out=[];
for(let e of [1,2,8]){
let m=e===8?16:8,q=128/m,price=N(m+1).map(()=>[Infinity,Infinity,Infinity,Infinity]);
let F=N(m+1).map(()=>new Set()),C=N(4).map(()=>new Set());
for(let w=0;w<1<<m;w++){
 let a=pop(w),z=0;for(let x=0;x<m;x++)if(pop([0,1,2,3,4,5].reduce((s,y)=>s|(w&(1<<(x^y))),0))%2)z|=1<<x;F[a].add(z);
 if(a<=3){let t=0;for(let x=0;x<m;x++)if(((w>>x)^(w>>(x^e)))&1)t|=1<<x;C[a].add(t);}
}
for(let a=0;a<=m;a++)for(let d=0;d<=3;d++)for(let f of F[a])for(let t of C[d])price[a][d]=Math.min(price[a][d],pop(f^t)/2);
let cat=[];
if(q===16){let axes=[0,1,2,4,8];for(let extra of [-1,...N(q).filter(x=>!axes.includes(x))]){
 let P=extra<0?axes:[...axes,extra];for(let b of comp(P.length,11-P.length)){
 let A=N(q).fill(0);P.forEach((x,i)=>A[x]=1+b[i]);if(A[0]%2&&S(A.map(a=>price[a][0]))<=6)cat.push(A);}
}}else for(let A of comp(q,11)){
 if(!A[0]||!(A[0]&1)||Math.max(...A)>8)continue;let set=new Set([0]);for(let x of N(q))if(A[x])for(let y of [...set])set.add(x^y);if(set.size===q)cat.push(A);}
let stat=[cat.length,0,0,0,0],Cs=[...comp(q,3)].map(C=>[C,N(q).filter(x=>C[x])]);
let baseE=N(4).map(k=>[...comp(q,k)].map(D=>[D,N(q).filter(i=>D[i])]));
for(let A of cat){
 const H=N(q).filter(x=>A[x]&1),P=N(q).filter(x=>A[x]),min=A.map(a=>price[a][0]),sm=S(min);
 if(sm>9)continue;
 for(let [C,J] of Cs){
  let cost=sm;for(let j of J)cost+=price[A[j]][C[j]]-min[j];if(cost>3)continue;
  const B0=min.slice();for(let j of J)B0[j]=price[A[j]][C[j]];
  for(let [D,U0] of baseE[3-cost]){
   stat[1]++;
   let K=N(q).map(x=>B0[x]+C[x]+D[x]);
   let Y=N(q).map(x=>((x===0)+H.reduce((s,y)=>s+K[x^y],0))&1),k=(7-S(Y))/2;
   if(k<0||k%1)continue;
   let cap=N(q).map(x=>m+3*(B0[x]+D[x])-3*A[x]-C[x]-V(A,Y,x));if(cap.some(x=>x<0))continue;stat[2]++;
   let loc=N(q).map(y=>P.map(x=>[x^y,2*A[x]]));
   function go(start,left){
    if(!left){stat[3]++;let u=cap.map(x=>x/2);if(N(q).some(x=>{let z=V(Y,u,x)+2*V(Y,C,x)+12*u[x]+6*C[x]+2*A[x]-2*m;return z<0||z%3}))return;stat[4]++;return}
    for(let i=start;i<q;i++){if(loc[i].some(([x,v])=>cap[x]<v))continue;
    for(let [x,v] of loc[i])cap[x]-=v;Y[i]+=2;go(i,left-1);Y[i]-=2;for(let [x,v] of loc[i])cap[x]+=v;}
   }
   go(0,k);
  }
 }
}
out.push(stat);
}
if(JSON.stringify(out)!=='[[34,39168,13570,282,0],[34,15415,9328,72,0],[11123,116011,98427,283150,0]]')throw Error(JSON.stringify(out));
console.log(JSON.stringify(out));
