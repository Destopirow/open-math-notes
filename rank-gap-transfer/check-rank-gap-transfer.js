
"use strict";
function chk(x,m){if(!x)throw Error(m);}
function tuples(n,k,fn,a=[]){if(n===0){fn(a);return;}for(let i=0;i<=k;i++)tuples(n-1,k,fn,[...a,i]);}
function choose(n,k){const out=[];function go(a,i){if(a.length===k){out.push(a);return;}for(;i<=n-(k-a.length);i++)go([...a,i],i+1);}go([],0);return out;}
function perms(a){if(a.length===0)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y]));}
function det(M){if(!M.length)return 1;return M[0].reduce((z,x,j)=>z+(j%2?-1:1)*x*det(M.slice(1).map(a=>a.filter((_,k)=>k!==j))),0);}
function val(d,q){if(d===0)return Infinity;let t=0;while(d%q===0){t++;d/=q;}return t;}
function analyze(A,q){
 const m=A.length,n=A[0][0].length, rows=A.flatMap((r,i)=>r.map(a=>[i,a])), I=[];
 for(let j=0;j<=n;j++)for(const ix of choose(rows.length,j)){
  const delta=Math.min(...choose(n,j).map(J=>val(det(ix.map(i=>J.map(a=>rows[i][1][a]))),q)));
  if(delta<Infinity){const counts=Array(m).fill(0);for(const i of ix)counts[rows[i][0]]++;I.push({delta,counts});}
 }
 return {m,n,rows,I,B:Math.max(...I.map(i=>i.delta))};
}
function bruteKernelHistogram(A,q,k,m,n){
 const Q=q**k, side=k+1, length=side**m, counts=Array(length).fill(0);
 const index=v=>v.reduceRight((a,b)=>a*side+b,0);
 tuples(n,Q-1,x=>{
  const needed=A.map(block=>k-Math.min(k,...block.map(row=>val(row.reduce((t,y,i)=>t+y*x[i],0),q))));
  counts[index(needed)]++;
 });
 for(let b=0;b<m;b++){
  const stride=side**b;
  for(let i=0;i<length;i++)if(Math.floor(i/stride)%side>0)counts[i]+=counts[i-stride];
 }
 return {counts,index};
}
function formula(ana,k,v){
 return Math.min(...ana.I.map(i=>i.delta+k*ana.n+i.counts.reduce((z,c,b)=>z-c*(k-v[b]),0)));
}
function distributionByGaps(ana,q,K){
 const {m,n,I,B}=ana, out=Array.from({length:K+1},()=>Array(n*K+1).fill(0n));
 const qn=BigInt(q);let states=0,expanded=0;
 for(const sigma of perms(Array.from({length:m},(_,i)=>i))){
  const pref=I.map(({counts})=>[0,...sigma.map((_,j)=>sigma.slice(0,j+1).reduce((z,b)=>z+counts[b],0))]);
  const ranks=Array.from({length:m+1},(_,j)=>Math.max(...pref.map(a=>a[j])));
  tuples(m+1,B+1,a=>{
   if(a.some((x,j)=>j>0&&j<m&&x===0&&sigma[j-1]>sigma[j]))return;
   const minK=a.reduce((s,x)=>s+x,0);if(minK>K)return;
   const long=a.map((x,j)=>[x,j]).filter(([x,j])=>x>B).map(([x,j])=>j);
   const epsilon=Math.min(...pref.map((p,i)=>long.some(j=>p[j]!==ranks[j])?Infinity:
    I[i].delta+a.reduce((s,x,j)=>s+x*(ranks[j]-p[j]),0)));
   chk(epsilon<=B,"bounded correction");states++;
   const d=a.slice();
   function recur(i,Know){
    if(i===long.length){
     expanded++;
     const ell=epsilon+d.reduce((s,x,j)=>s+x*(n-ranks[j]),0);
     const v=sigma.map((_,j)=>d.slice(0,j+1).reduce((s,x)=>s+x,0));
     const nz=v.filter(x=>x<Know).length;
     const e=m*Know-v.reduce((s,x)=>s+x,0)-nz;
     out[Know][ell]+=qn**BigInt(e)*BigInt(q-1)**BigInt(nz);return;
    }
    const j=long[i];for(let extra=0;extra+Know<=K;extra++){d[j]=a[j]+extra;recur(i+1,Know+extra);}d[j]=a[j];
   }
   recur(0,minK);
  });
 }
 return {out,states,expanded};
}
const triangle=[[[1,1,0]],[[0,1,1]],[[1,0,1]]];
const cycle=[[[1,0,0],[0,1,0]],[[0,1,0],[0,0,1]],[[0,0,1],[1,0,0]]];
const mixed=[[[1,0,0],[0,2,0]],[[0,1,1]],[[1,1,1],[0,0,4]]];
const cases=[["triangle",triangle,2],["triangle",triangle,3],["cycle",cycle,2],["cycle",cycle,3],["cycle",cycle,5],["mixed",mixed,2],["mixed",mixed,3]];
const report=[];
for(const [name,A,q] of cases){
 const a=analyze(A,q), qn=BigInt(q), K=10, {out,states,expanded}=distributionByGaps(a,q,K);let direct=0, aggregated=0;
 for(let k=0;k<=K;k++){
  const G=Array(a.n*K+1).fill(0n);
  const brute=k<=(q===5?2:(q===3?3:4))?bruteKernelHistogram(A,q,k,a.m,a.n):null;
  tuples(a.m,k,v=>{
   const ell=formula(a,k,v);
   if(brute){chk(q**ell===brute.counts[brute.index(v)],"literal brute kernel");direct++;}
   const b=v.filter(x=>x<k).length,e=a.m*k-v.reduce((s,x)=>s+x,0)-b;
   G[ell]+=qn**BigInt(e)*BigInt(q-1)**BigInt(b);aggregated++;
  });
  chk(G.every((x,j)=>x===out[k][j]),"generating expansion matches");
  chk(G.reduce((s,x)=>s+x,0n)===qn**BigInt(a.m*k),"probability normalized");
  if(name==="triangle"){
   const f=qn**BigInt(k)+BigInt(q-1)*BigInt(k)*qn**BigInt(Math.max(k-1,0));
   const num=f**3n+(q===2?(f-qn**BigInt(k))**3n:0n);
   chk(G.reduce((s,x,j)=>s+x*qn**BigInt(j),0n)===num,"triangle formula");
  }
  if(name==="cycle"){
   const den=qn**BigInt(k+3), c=BigInt(q-1);let num=den+c**3n*BigInt(k)*qn**BigInt(k);
   for(let r=1;r<k;r++)num+=6n*BigInt(k-r)*c**3n*BigInt(r)*qn**BigInt(k-r);
   for(let r=1;r<=k;r++)num+=(BigInt(6*r-3)*c*c*qn+3n*c*qn**2n)*qn**BigInt(k-r);
   chk(G.reduce((s,x,j)=>s+x*qn**BigInt(j),0n)*den===num*qn**BigInt(a.m*k),"cycle formula");
  }
 }
 report.push({name,q,B:a.B,states,expanded,direct,aggregated});
}
console.log(JSON.stringify(report));
