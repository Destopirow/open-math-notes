'use strict';
const assert=(x,s)=>{if(!x)throw Error(s)};
const rg=n=>Array.from({length:n},(_,i)=>i);
const fact=[1];for(let i=1;i<=10;i++)fact[i]=i*fact[i-1];
const N=fact.slice(0,10).map((_,k)=>fact[9]/fact[9-k]);
const W=N.map((_,k)=>fact[9-k]);
const types=['G','Y','R','L'];
// Exhaust integer multiplicities in all nine named slots up to permutation;
// unused mass may be placed on the length-excluded digit.
function mults(i,lower,left,a,cb) {
 if(i===9){cb(a);return;}
 for(let x=lower;x*(9-i)<=left;x++){a[i]=x;mults(i+1,x,left-x,a,cb);}
}
function quantities(m,k) {
 const Y0={all:1};
 mults(0,0,m,[],a=>{
   let z=new Set;
   const visit=(i,need,sum)=>{if(need===0){z.add(sum);return;}for(let j=i;j<=9-need;j++)visit(j+1,need-1,sum+a[j]);};
   visit(0,k,0);
   Y0.all=Math.max(Y0.all,z.size);
 });
 const r=new Set;
 for(let h=0;h<(1<<(m-1));h++){
   let maxRun=0,live=0;
   for(let j=0;j<m-1;j++){live=h&(1<<j)?live+1:0;maxRun=Math.max(maxRun,live);}
   if(maxRun>Math.max(0,k-1))continue;
   const out=[];
   for(let w=m-1;w>=1;w--){
    let count=0;for(let i=0;i+w<=m-1;i++)if(((h>>i)&((1<<w)-1))===(1<<w)-1)count++;
    out.push(count);
   }
   r.add(out.join(','));
 }
 let g=0;
 if(m===1)g=k===0?1:2;
 else for(let c=1;c<m;c++){
  // Rectangle: any boolean alignment mask among first min(k,m) slots.
  const out=new Set;
  for(let h=0;h<(1<<Math.min(m,k));h++){
   let l=0,v=0;for(let i=0;i<m;i++)if(h&(1<<i)){if(i<c)l++;else v++;}
   out.add(l+','+v);
  }
  g=Math.max(g,out.size);
 }
 return [g,Y0.all,r.size,Math.min(k,m)+1];
}
const U=rg(10).map(k=>rg(10).map(m=>m>0?quantities(m,k):[]));
const mixed=rg(10).map(m=>m>0?[U[9][m][0],m+1,U[9][m][2],m+1]:[]);
for(let m=1;m<=9;m++)for(let t=0;t<4;t++)
 assert(Math.max(...U.map(a=>a[m][t]))===mixed[m][t],'mixed fanout '+m+' '+t);
const H=U.concat([mixed]).map(table=>{
 const d=rg(9).map(()=>rg(512).fill(1));
 for(let b=1;b<=8;b++)for(let z=0;z<512;z++)for(let j=0;j<9;j++){
  const bit=1<<j,cost=1+Number(!!(z&bit));
  if(cost<=b)d[b][z]=Math.max(d[b][z],Math.max(...table[j+1])*d[b-cost][z|bit]);
 }
 return d;
});
function network(t,m){
 const S=0,T=100,P=(k,d)=>1+9*k+d-1,Q=d=>91+d-1,NN=101;
 const edges=[];
 function arc(u,v,cap,fee){edges.push({u,v,cap,fee,f:0});return edges.at(-1);}
 const initial=1<<(m-1),kCaps=[];
 for(let k=0;k<10;k++){
  const C=rg(9).map(d=>Math.min(N[k],U[k][m][t]*H[k][d][initial]));
  kCaps.push(C);
  arc(S,P(k,9),C[8],0);
  for(let d=1;d<=9;d++){
   if(d>1)arc(P(k,d),P(k,d-1),C[d-2],0);
   arc(P(k,d),Q(d),N[k],-W[k]*(10-d));
  }
 }
 const globalCaps=rg(9).map(d=>Math.min(986410,mixed[m][t]*H[10][d][initial]));
 for(let d=1;d<=9;d++)arc(Q(d),d===9?T:Q(d+1),globalCaps[d-1],0);
 const ret=arc(T,S,986410,0);
 const res=(es)=>es.flatMap(e=>[[e.u,e.v,e.cap-e.f,e.fee,1,e],[e.v,e.u,e.f,-e.fee,-1,e]].filter(x=>x[2]>0));
 function distances(rows,init){
  let a=init.slice();
  for(let j=0;j<NN;j++){
   let ch=false;
   for(const [u,v,,w] of rows)if(a[v]>a[u]+w){a[v]=a[u]+w;ch=true;}
   if(!ch)return a;
  }
  throw Error('negative residual cycle');
 }
 let augments=0;
 for(;;){
  const rr=res(edges.slice(0,-1)), ds=distances(rr,rg(NN).map(i=>i===S?0:Infinity));
  if(ds[T]>=0)break;
  // Find a simple tight path independent of Bellman--Ford predecessor ties.
  const queue=[S], pred=new Map([[S,null]]);
  for(let i=0;i<queue.length&&!pred.has(T);i++)for(const r of rr){
   if(r[0]===queue[i]&&!pred.has(r[1])&&ds[r[1]]===ds[r[0]]+r[3]){pred.set(r[1],r);queue.push(r[1]);}
  }
  assert(pred.has(T),'no tight path');
  let steps=[];
  for(let h=T;h!==S;h=pred.get(h)[0])steps.push(pred.get(h));
  const amt=Math.min(...steps.map(z=>z[2]));
  for(const [,,,,sign,e] of steps)e.f+=amt*sign;
  ret.f+=amt;
  augments++;
 }
 const pi=distances(res(edges),rg(NN).fill(0));
 let value=0,cert=0;const div=rg(NN).fill(0);
 for(const {u,v,cap,fee,f} of edges){
   assert(Number.isSafeInteger(f)&&f>=0&&f<=cap,'infeasible edge');
   div[u]+=f;div[v]-=f;
   value-=f*fee;
   cert+=cap*Math.max(0,-fee-pi[u]+pi[v]);
 }
 assert(div.every(x=>x===0),'infeasible node');
 assert(Number.isSafeInteger(value)&&Number.isSafeInteger(cert)&&value===cert,'dual does not match');
 return {type:types[t],m,value,pi,augments,globalCaps};
}
const result=rg(4).flatMap(t=>rg(9).map(i=>network(t,i+1))).sort((a,b)=>b.value-a.value);
assert(result.length===36&&result[0].type==='G'&&result[0].m===7&&result[0].value===24283810,'incorrect joint maximum');
console.log(JSON.stringify({top:result[0],all:result.map(({type,m,value})=>[type,m,value]),denominator:fact[10]}));
