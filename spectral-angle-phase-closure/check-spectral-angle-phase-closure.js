'use strict';
const assert=require('node:assert/strict');
const mod=(x,q)=>q?((x%q)+q)%q:x;
function propagation(G,S,q,exact=false){
 const n=G.length, live=S.map((x,i)=>x?i:-1).filter(i=>i>=0);
 let C=[...Array(n).keys()], P=Array(n).fill(0), changed;
 function known(i,j,k){return C[i]===C[j] && mod(P[j]-P[i]-k,q)===0;}
 function add(i,j,k){
  if(C[i]===C[j])return known(i,j,k);
  const c=C[j], d=mod(P[i]+k-P[j],q);changed=true;
  for(let h=0;h<n;h++)if(C[h]===c){C[h]=C[i];P[h]=mod(P[h]+d,q);}
  return true;
 }
 do {
  changed=false;
  for(let i=0;i<n;i++){
   const J=G[i].filter(j=>S[j]);
   if(S[i]){
    if(!J.length)return false;
    if(J.every(j=>known(J[0],j,0))&&!add(i,J[0],1))return false;
    if(exact)for(const j of J)if(J.every(h=>h===j||known(i,h,1))&&!add(i,j,1))return false;
   }else if(exact){
    if(J.length===1)return false;
    if(J.length>=2)for(const j of J){const H=J.filter(h=>h!==j);
     if(H.every(h=>known(H[0],h,0))&&!add(H[0],j,0))return false;
    }
   }
  }
 }while(changed);
 return true;
}
function brute(G,S,q,exact=false){
 const n=G.length,L=n+1,M=q*L;
 let live=S.map((x,i)=>x?i:-1).filter(i=>i>=0), ph=Array(n).fill(0);
 const rowOK=i=>{
  let t=mod(ph[i]+L,M), J=G[i].filter(j=>S[j]).map(j=>ph[j]), U=new Set(J);
  if(!S[i]){
   if(!exact||!J.length)return true;
   if(J.length===1)return false;
   if(U.size===1)return true;
   return U.size!==2||J.every(p=>J.filter(x=>x===p).length!==1);
  }
  if(!J.length)return false;
  if(U.size===1)return J[0]===t;
  if(!exact||U.size>2)return true;
  for(const p of U)if(J.filter(x=>x===p).length===1 && J.some(x=>x!==p&&x===t))return false;
  return true;
 };
 // One global phase can always be removed.
 function loop(i){if(i===live.length)return G.every((_,h)=>rowOK(h));
  for(let p=0;p<M;p++){ph[live[i]]=p;if(loop(i+1))return true;}
  return false;
 }
 return loop(1);
}
let tested=0,shifts=0;
for(let n=1;n<=3;n++)for(let mask=0;mask<1<<(n*n);mask++){
 const G=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>mask&1<<(i*n+j)));
 for(let sm=1;sm<1<<n;sm++){
  const S=Array.from({length:n},(_,i)=>!!(sm&1<<i));
  for(let q=2;q<=n+1;q++)for(const exact of [false,true]){
   assert.equal(propagation(G,S,q,exact),brute(G,S,q,exact),JSON.stringify({G,S,q,exact}));
   tested++;
  }
  for(const exact of [false,true]){
    assert.equal(propagation(G,S,0,exact),propagation(G,S,n+1,exact)); shifts++;
  }
 }
}
console.log({tested,shifts});