'use strict';
const I=n=>Array.from({length:n},(_,i)=>i);
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const W=(a,b)=>pc(a&b)%2?-1:1;
const Dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0),sum=x=>x.reduce((s,v)=>s+v,0);
function choose(A,k,fn,p=[],at=0){if(p.length===k){fn(p);return;}for(let i=at;i<=A.length-k+p.length;i++){p.push(A[i]);choose(A,k,fn,p,i+1);p.pop();}}
function comp(s,n,fn,p=[]){if(n===1){fn([...p,s]);return;}for(let a=0;a<=s;a++)comp(s-a,n-1,fn,[...p,a]);}
function spec(A){return I(A.length).map(a=>A.reduce((s,b,j)=>s+b*W(a,j),0));}
function pairs(A,f){for(let i=1;i<A.length;i++)for(let j=0;j<i;j++)f(A[i]^A[j]);}
function step(n){return Math.floor(n/3);}
const norm=A=>sum(A.map(step));
function rows(p,z){
 const out=[],S=I(9).map(i=>2*i-8);
 for(let c0 of S)for(let c1 of S)for(let c2 of S){
  const c=[c0,c1,c2];
  if(Dot(c,c)!==37+6*z-p*p-28*p-49)continue;
  const k=c.map((v,i)=>((2*p+7)*v+c[(i+1)%3]*c[(i+2)%3])/3);
  if(k.every(v=>Number.isInteger(v)&&v%2===0&&Math.abs(v)<=8))out.push([...c,...k]);
 }return out;
}
function projection(){
 let Mq=[],cache=new Map, results=[];
 comp(7,3,B=>Mq.push([3,...B]));
 for(const M of Mq){
  const p=spec(M);
  if(p.slice(1).some(v=>Math.abs(v)===10||v>2))continue;
  comp(12,4,N=>{
   const z=spec(N);
   let leftover=62+3*N[0]-21-3-42;
   if(leftover<sum(M.slice(1).map(x=>x*(x-1)/2)))return;
   if(M.some((m,j)=>j&&N[j]===0&&7*m>32))return;
   if(z.slice(1).some((v,t)=>v===12?p[t+1]!==2:p[t+1]>0))return;
   const R=I(3).map(i=>{
    let key=[p[i+1],z[i+1]].join();
    if(!cache.has(key))cache.set(key,rows(p[i+1],z[i+1]));return cache.get(key);
   });
   let invs=[];
   for(let a of R[0])for(let b of R[1])for(let c of R[2]){
    const L=I(6).map(i=>I(4).map(j=>(8+a[i]*W(1,j)+b[i]*W(2,j)+c[i]*W(3,j))/4));
    if(L.every(t=>t.every(x=>Number.isInteger(x)&&x>=0)))invs.push(L);
   }
   if(invs.length)results.push({M,N,invs});
  });
 }
 let by={};
 for(const {M,N,invs} of results){
  const k=N[0];by[k]=(by[k]??0)+1;
  if(M[1+(N[1]>0?0:N[2]>0?1:2)]!==3||M.slice(1).sort((a,b)=>a-b).join()!=='2,2,3'||N.slice(1).filter(x=>x>0).length!==1)throw Error('wrong common projection');
  if(invs.length!==(k===7?1:16)||![7,11].includes(k))throw Error('wrong named inverse count');
  for(const X of invs){
   if(X.slice(0,3).some(y=>y.some(i=>i&1)))throw Error('odd true exterior source occupancy');
   if(k===11){
    const last=N.findIndex((x,j)=>j>0&&x>0);const ord=[0,...[1,2,3].filter(j=>j!==last),last];
    const shift=X.map(L=>I(4).find(i=>ord.every((j,h)=>L[j]===[0,2,2,4][i^h])));
    if(shift.includes(undefined)||(shift[0]^shift[1]^shift[2])||shift.slice(0,3).join()!==shift.slice(3).join())throw Error('wrong compatible true shear');
   }
  }
 }
 if(JSON.stringify(by)!=='{"7":3,"11":3}')throw Error('projection incorrectly reduced');
 return results.map(({M,N,invs})=>({M,N,count:invs.length,first:invs[0]}));
}
const T=I(32),Ft=T.map(l=>T.map(x=>W(l,x)));
const character=(A,l)=>sum(A.map(x=>Ft[l][x]));
function rowE(){
 const U=[],X=[];for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)U.push([a,b,c]);
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++)X.push([a,b,c]);
 const E={};
 for(let D of [0,2])for(let c of [-3,-1,1,3]){
  const M=E[[D,c]]=new Map;
  for(let u of U)for(let x of X){
   const h=Dot(u,x);if(!D&&h)continue;
   for(let y of X){
    if(Dot(u,y)!==h)continue;
    if(I(3).some(i=>c*u[i]+D*(x[i]+y[i])+u[(i+1)%3]*u[(i+2)%3]+x[(i+1)%3]*x[(i+2)%3]+y[(i+1)%3]*y[(i+2)%3]))continue;
    const e=Dot(u,u)+Dot(x,x)+Dot(y,y);
    M.set(h,(M.get(h)??0)|(1<<e));
    if(D===0&&Math.abs(c)===3&&u.some(Boolean))throw Error('true anti high amplitude lemma');
   }
  }
 }return E;
}
function terminal(Q,E){
 const QQ=I(32).fill(0);pairs(Q,d=>QQ[d]++);
 const complement=T.filter(x=>!Q.includes(x)), qh=T.map(l=>character(Q,l));
 const places=T.map(d=>{
  const groups=new Map;
  if(d&&!QQ[d]){
   const sites=complement.filter(x=>!Q.includes(x^d));
   choose(sites,3,A=>{
    const f=[A[0]^A[1],A[0]^A[2],A[1]^A[2]].sort((a,b)=>a-b),key=f.join();
    if(!groups.has(key))groups.set(key,{f,n:0,phases:[]});
    const g=groups.get(key);
    g.n++;g.phases.push(T.map(l=>character(A,l)));
   });
  }return groups;
 });
 let min7=Infinity, eligible7=0,k7pairs=0,distinct7=0, distinct7d={};
 const before={},named={in:0,out:0}, survivors={in:0,out:0};
 choose(complement,3,A=>{
  const a=T.map(l=>character(A,l)), base=QQ.slice(), forbidden=new Set;
  pairs(A,x=>base[x]++);
  for(let x of A)for(let q of Q){base[x^q]+=2;forbidden.add(x^q);}
  if(norm(base)<=7){
   eligible7++;
   const ds=T.slice(1).filter(d=>!QQ[d]&&!forbidden.has(d));
   for(let i=0;i<ds.length;i++)for(let j=i;j<ds.length;j++){
    const L=base.slice();L[ds[i]]++;L[ds[j]]++;
    if(norm(L)<=7){k7pairs++;if(i===j)distinct7++;const k=[ds[i],ds[j]].join();distinct7d[k]=(distinct7d[k]??0)+1;}
   }
  }
  if(norm(base)>11)return;
  for(let d of T.slice(1)){
   if(QQ[d]||forbidden.has(d))continue;
   const B=base.slice();B[d]+=2;
   min7=Math.min(min7,norm(B));if(norm(B)>11)continue;
   for(let g of places[d].values()){
    const L=B.slice();for(let x of g.f)L[x]++;
    const K=L.map(step),budget=sum(K);if(budget>11)continue;
    const flag=g.f.includes(d)?'in':'out', nm=flag+','+budget;
    before[nm]=(before[nm]??0)+1;
    if(flag==='out'){
     const spare=[d,...g.f.map(x=>x^d)].reduce((s,x)=>s+2+3*K[x]-L[x],0)+3*(11-budget);
     if(spare<6)continue;
    }
    named[flag]+=g.n;
    const kh=spec(K),tol=11-budget;
    for(const c of g.phases){
     let ok=true;
     for(let l=1;l<32;l++){
      const D=1+Ft[l][d],b=qh[l],H=-D*(a[l]+c[l]+2*b)/4;
      const e=E[[D,c[l]]].get(H)??0;
      const lo=a[l]*a[l]+4*a[l]*b+b*b+c[l]*c[l]+2*D*D;
      let yes=false;
      for(let diff=-tol;diff<=tol;diff+=2){
       const en=(37+6*(kh[l]+diff)-lo)/4;if(Number.isInteger(en)&&en>=0&&en<=18&&(e>>en&1)){yes=true;break;}
      }
      if(!yes){ok=false;break;}
     }
     if(ok)survivors[flag]++;
    }
   }
  }
 });
 return {Q,min7,eligible7,k7pairs,same7:distinct7,k7Directions:distinct7d,before,named,survivors};
}
const P=projection(),E=rowE();
const rows6=I(13).map(k=>rows(0,2*k-12).length);
if(rows6.flatMap((v,k)=>v?[k]:[]).join()!=='7,8,9,11')throw Error('rank6 one-role spectral gate');
const four=terminal([0,1,2,3,4,8,16],E), six=terminal([0,1,2,4,8,15,16],E);
if(four.same7||six.same7||four.k7pairs!==9||four.min7!==8||six.k7pairs||six.before['out,11']!==27780||Object.keys(six.before).length!==1||sum(Object.values(six.named))!==0||four.named.in!==81432||four.named.out!==134424||Object.values(four.survivors).some(Boolean))throw Error(JSON.stringify({four,six}));
console.log(JSON.stringify({P,rows6,four,six}));
