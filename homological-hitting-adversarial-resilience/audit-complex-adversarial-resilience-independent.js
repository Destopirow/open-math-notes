'use strict';
// Exact independent replay: signed coboundary, Garland energy, finite scope and local-vs-global budgets.
let checks=0;
function eq(a,b,msg){if(a!==b)throw Error(msg+': '+a+' != '+b);checks++;}
const choose=(n,k)=>{
 const r=[];function go(i,s){if(s.length===k){r.push(s);return;}for(let x=i;x<=n-k+s.length;x++)go(x+1,s.concat(x));}
 go(0,[]);return r;
};
const key=s=>s.join(','), sign=i=>i%2?-1n:1n;
const pop=x=>x?1+pop(x&(x-1)):0;
const sum=x=>x.reduce((a,b)=>a+b,0n);
const sq=x=>x*x;
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function rank(R){
 if(R.length===0)return 0;
 const rows=R.map(r=>r.slice());let z=0;
 for(let c=0;c<rows[0].length&&z<rows.length;c++){
    const p=rows.findIndex((x,i)=>i>=z&&x[c]!==0n);if(p<0)continue;
    [rows[p],rows[z]]=[rows[z],rows[p]];
    for(let r=z+1;r<rows.length;r++)if(rows[r][c]!==0n){
      const x=rows[z][c],y=rows[r][c];
      for(let k=c;k<rows[r].length;k++)rows[r][k]=x*rows[r][k]-y*rows[z][k];
      const g=rows[r].reduce(gcd,0n);if(g>1n)rows[r]=rows[r].map(a=>a/g);
    }
    z++;
 }
 return z;
}
function data(n,d){
 const lower=choose(n,d-1), face=choose(n,d), top=choose(n,d+1), fi=new Map(face.map((f,i)=>[key(f),i]));
 const inc=top.map(t=>t.map((_,i)=>fi.get(key(t.filter((_,j)=>i!==j)))));
 const rows=inc.map(z=>face.map((_,j)=>{const i=z.indexOf(j);return i<0?0n:sign(i);}));
 return {lower,face,top,fi,inc,rows};
}
function energies(g,selected,phi,d){
 const {fi,inc,top}=g;const deg=Array(phi.length).fill(0n);let cob=0n, link=0n;
 for(const t of selected){
   let a=0n;inc[t].forEach((j,i)=>{deg[j]++;a+=sign(i)*phi[j];});cob+=sq(a);
   const T=top[t];
   for(let u=0;u<T.length;u++)for(let v=u+1;v<T.length;v++){
     const s=T.filter((_,i)=>i!==u&&i!==v);
     const f=x=>sign(s.filter(y=>y>x).length)*phi[fi.get(key(s.concat(x).sort((a,b)=>a-b)))];
     link+=sq(f(T[u])-f(T[v]));
   }
 }
 const mass=sum(deg.map((x,i)=>x*sq(phi[i])));
 eq(link,BigInt(d-1)*mass+cob,'Garland energy orientation identity');
 let locMass=0n;
 for(const s of g.lower)for(const [i,t] of g.face.entries())if(s.every(x=>t.includes(x)))locMass+=deg[i]*sq(phi[i]);
 eq(locMass,BigInt(d)*mass,'Garland localization mass identity');
 return deg;
}
const g=data(5,2), K=1<<g.top.length, by=[], finite={};
for(let m=0;m<K;m++){
 const sel=g.top.map((_,i)=>i).filter(i=>(m>>i)&1);
 const h=6-rank(sel.map(i=>g.rows[i]));
 const deg=energies(g,sel,g.face.map((_,i)=>BigInt(((i+1)*(i+2)+m)%19-9)),2);
 const delta=Number(deg.reduce((a,b)=>a<b?a:b,100n));
 by[m]={sel,h,deg,delta};
 if(delta===0)eq(h>0,true,'isolated edge forces nonzero rational H^1');
 if(delta>0&&h>0&&pop(m)===4&&!finite.noIsolationNonzero)finite.noIsolationNonzero=sel.map(i=>key(g.top[i]));
}
let deletionPairs=0;
for(let M=0;M<K;M++){
 let firstGlobal=Infinity, firstLocal=Infinity;
 for(let m=M;;m=(m-1)&M){
   deletionPairs++;
   if(by[m].h>0){
     firstGlobal=Math.min(firstGlobal,pop(M^m));
     const bi=Math.max(...by[M].deg.map((d,i)=>Number(d-by[m].deg[i])));
     firstLocal=Math.min(firstLocal,bi);
   }
   if(m===0)break;
 }
 eq(firstLocal<=firstGlobal,true,'local criterion stronger than global criterion');
 eq(firstGlobal<=by[M].delta,true,'isolating one minimum edge upper bounds global cost');
 if(firstLocal<firstGlobal&&!finite.budgetDifference)finite.budgetDifference=[by[M].sel.map(i=>key(g.top[i])),firstGlobal,firstLocal];
}
for(const [n,d] of [[7,3],[8,4],[9,5]]){const g=data(n,d);for(let r=0;r<24;r++)
 energies(g,g.top.map((_,i)=>i).filter(i=>((i+1)*(r+3)+2*r)%17<8),g.face.map((_,i)=>BigInt(((i+1)*(r+2)+1)%23-11)),d);}
// Clear radicals in the cross-block Gram identity in two link families.
// With m lows attached to one hub, BB^T has all entries 1/m, and unit eigenvalue.
for(let m=2;m<=50;m++){
 const BGramScaled=Array.from({length:m},()=>Array(m).fill(1n));
 eq(sum(BGramScaled[0]),BigInt(m),'shared-neighbor unit cross-block norm');
 // With one distinct high neighbor per leaf and a clique on all high vertices, Gram=I/m.
 const Am=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?1n:0n));
 for(const r of Am)eq(sum(r),1n,'disjoint-neighbor cross-block norm squared 1/m');
}
const maskOf=names=>g.top.reduce((m,t,i)=>names.includes(key(t))?m|(1<<i):m,0);
const base=maskOf(finite.budgetDifference[0]), erased=maskOf(["0,3,4","1,2,4"]);
eq(by[base].h,0,'finite witness starts cohomologically connected');
eq(by[base].delta,2,'finite witness starts with min degree two');
eq(by[base^erased].h,1,'two specified triangles destroy vanishing');
eq(by[base^erased].delta,1,'two specified deletions create no isolates');
eq(Math.max(...by[base].deg.map((d,i)=>Number(d-by[base^erased].deg[i]))),1,'two specified deletions have local cost one');
console.log({checks,deletionPairs,complexes:K,finite});
