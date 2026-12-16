'use strict';
const check=(x,s)=>{if(!x)throw Error(s)};
const rg=n=>Array.from({length:n},(_,i)=>i);
const inc=(A,i,j)=>A[i].has(j);
function bip(s,t,p){const A=rg(s+t).map(()=>new Set());for(let i=0;i<s;i++)for(let j=0;j<t;j++)if(p(i,j)){A[i].add(s+j);A[s+j].add(i);}return A;}
const connected=A=>{let s=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(const j of A[q[i]])if(!s.has(j)){s.add(j);q.push(j);}return s.size===A.length;};
function dirs(A){
 const out=new Set();
 for(const x of rg(A.length))for(const y of rg(A.length))if(x!==y && [...A[x]].some(z=>A[y].has(z)))
  out.add([...A[x]].filter(z=>!A[y].has(z)).length);
 return [...out].sort((a,b)=>a-b);
}
function* subset(n,k,lo=0,a=[]){
 if(k===0){yield a;return;}
 for(let i=lo;i+k<=n;i++)yield*subset(n,k-1,i+1,[...a,i]);
}
function noninc(q){
 const V=[];
 for(let a=0;a<q;a++)for(let b=0;b<q;b++)for(let c=0;c<q;c++){
  const z=[a,b,c];if(z.find(x=>x!==0)===1)V.push(z);}
 const n=q*q+q+1,A=bip(n,n,(i,j)=>V[i].reduce((r,x,k)=>r+x*V[j][k],0)%q!==0);
 check(connected(A)&&A.every(z=>z.size===q*q),'projective nonincidence degree/connectivity');
 check(JSON.stringify(dirs(A))===JSON.stringify([q]),'projective difference');
 if(q===2){
  let test=0;
  for(const S of subset(A.length,6)){
   const de=S.map(i=>S.filter(j=>inc(A,i,j)).length).sort((a,b)=>a-b);
   check(de.join(',')!=='1,1,1,1,2,4','induced forbidden degree pattern');
   test++;
  }
  check(test===3003,'six-point subsets');
 }
 return [q,n,q*q,q+1];
}
function dom(A,Q,total){return A.every((N,v)=>!total&&Q.includes(v)||Q.some(w=>N.has(w)));}
function testsCyclic(c,s){
 const A=bip(s,s,(i,j)=>(j-i+s)%s>=c);
 check(connected(A)&&A.every(z=>z.size===s-c)&&Math.max(...dirs(A))<=c,'cyclic deletion data');
 let checked=0;
 for(let k=1;k<=3;k++)for(const q of subset(A.length,k)){check(!dom(A,q,false),'small ordinary dominating set');checked++;}
 const k=Math.floor(s/2);
 for(let i=0;i<k;i++)check(dom(A,[i,i+k,i+s,i+s+k],true),'four-set not totally dominating');
 return [c,s,s-c,k,checked];
}
console.log(JSON.stringify({primePlanes:[2,3,5].map(noninc),cyclic:[testsCyclic(3,14),testsCyclic(4,28)]}));
