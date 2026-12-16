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

// Verify the static integer/rational duals; no numerical LP solver is used here.
function verify(proofs){
 const M=5407673n, Q=831600n;
 function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a;}
 function frac(a,b=1n){const g=gcd(a,b);return [a/g,b/g];}
 function add([a,b],[c,d]){return frac(a*d+b*c,b*d);}
 function mul([a,b],[c,d]){return frac(a*c,b*d);}
 function cmp([a,b],[c,d]){return a*d-b*c;}
 function q(s){const [a,b]=s.split('/').map(BigInt);return frac(a,b??1n);}
 const seen=new Set;let best=[0n,1n], root=[];
 for(const [type,m,,recordValue,coeffs] of proofs){
   const t=types.indexOf(type),tag=type+String(m);
   assert(t>=0&&m>=1&&m<=9&&!seen.has(tag),'root');seen.add(tag);
   const mask=1<<(m-1);
   const C=rg(10).map(k=>rg(9).map(d=>U[k][m][t]*H[k][d][mask]));
   const G=rg(9).map(d=>mixed[m][t]*H[10][d][mask]);
   const col=rg(90).map(()=>[0n,1n]);let cost=[0n,1n],used=new Set();
   for(const [row,s] of coeffs){
    assert(Number.isInteger(row)&&row>=0&&row<120&&!used.has(row),'invalid dual row');
    used.add(row);const z=q(s);assert(z[0]>=0n&&z[1]>0n,'signed dual');
    for(let k=0;k<10;k++)for(let d=0;d<9;d++){
     let a=[0n,1n];
     if(row<10)a=[BigInt(k===row),1n];
     else if(row<20&&row===10+k)a=frac(BigInt(N[k]),BigInt(C[k][d]));
     else if(row===20)a=frac(BigInt(N[k]),BigInt(G[d]));
     else if(row>=21&&row<111&&Math.floor((row-21)/9)===k&&d<=(row-21)%9)a=[1n,1n];
     else if(row>=111&&d<=row-111)a=frac(BigInt(N[k]),BigInt(Math.min(G[row-111],986410)));
     if(a[0])col[k*9+d]=add(col[k*9+d],mul(z,a));
    }
    let b=[1n,1n];
    if(row>=21&&row<111){
      const k=Math.floor((row-21)/9),d=(row-21)%9;
      b=frac(BigInt(Math.min(N[k],C[k][d])),BigInt(N[k]));
    }
    cost=add(cost,mul(z,b));
   }
   for(let j=0;j<90;j++)assert(cmp(col[j],[BigInt(9-j%9),10n])>=0n,'invalid objective domination at '+tag+' '+j);
   assert(cmp(cost,q(recordValue))===0n,'incorrect recorded rational');
   assert(cmp(cost,[M,Q])<=0n,'weak certified upper');
   if(cmp(cost,best)>0n){best=cost;root=[type,m];}
 }
 assert(seen.size===36&&cmp(best,[M,Q])===0n,'missing case or incorrect maximum bound');
 return {roots:seen.size,root,max:best.map(String)};
}

if(typeof module!=='undefined'){
 const fs=require('node:fs');
 const filename=process.argv[2]||'audit-kraft-exact-dual-data.json';
 console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(filename,'utf8')))));
}
