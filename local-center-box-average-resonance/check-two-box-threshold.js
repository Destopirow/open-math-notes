'use strict';
// Exact integer-grid diagnostic. Separating x=j+s, 0<s<1, gives the same finite
// difference graph for almost every s, so this part is exact, not midpoint quadrature.
const assert=require('node:assert/strict');
function freeChains(L,A){
 const p=Array.from({length:L+1},(_,j)=>j), z=L;
 const find=(i)=>{while(i!==p[i]){p[i]=p[p[i]];i=p[i];}return i;};
 const join=(i,j)=>{p[find(i)]=find(j);};
 const loc=i=>(i>=0&&i<L)?i:z;
 for(const a of A)for(let j=0;j<L;j++)join(loc(j-a),loc(j+a));
 const C=new Map;
 for(let j=0;j<L;j++)if(find(j)!==find(z)){
  const i=find(j);if(!C.has(i))C.set(i,[]);C.get(i).push(j);
 }
 return Array.from(C.values());
}
function one(L,a){
 const q=Math.floor(L/(2*a)),r=L%(2*a);
 return Math.max(0,Math.min(a,r)-Math.max(0,r-a));
}
function candidateTwo(L,a,b){
 if(L>=2*b)return 0;
 const q=Math.floor(L/(2*a)),r=L%(2*a);
 return Math.max(0,Math.min(a,r,b-2*a*q)-Math.max(0,r-a,L-b));
}
function moments(C,A){
 // In a derivative-free component T_c is constant; evaluating at x=0
 // gives the integral over precisely the cells with index less than c.
 return C.map(row=>A.map(a=>row.filter(j=>j<a).length));
}
let single=0, originalLarge=0,originalBlind=0,extended=0,boundaries=0;
for(let a=1;a<=12;a++)for(let L=1;L<=90;L++){
 const C=freeChains(L,[a]);
 assert.equal(C.length,one(L,a));assert.ok(moments(C,[a]).every(m=>m[0]===1));single++;
 for(let b=a+1;b<=16;b++){
  const K=freeChains(L,[a,b]),M=moments(K,[a,b]);
  if(L>=2*(a+b)){assert.equal(K.length,0);originalLarge++;}
  if(L<2*a){assert.ok(K.length>0);originalBlind++;}
  assert.equal(K.length,candidateTwo(L,a,b));extended++;
  assert.ok(M.every(m=>m[0]===1&&m[1]===1+Math.floor(L/(2*a))));
  if(L===2*b){assert.equal(K.length,0);boundaries++;}
 }
}
function mulX(P){return [0n,...P];}
function plus(P,Q,c){return Array.from({length:Math.max(P.length,Q.length)},(_,i)=>(P[i]??0n)+c*(Q[i]??0n));}
function characteristic(n){let P=[1n],vac=[0n];for(let j=1;j<=n;j++){
 const d=j===n?1n:2n, next=plus(plus(mulX(P),P,-d),vac,-1n);vac=P;P=next;
}return P.map(String);}
assert.equal(JSON.stringify(characteristic(3)),JSON.stringify(['-1','6','-5','1']));
console.log(JSON.stringify({single,originalLarge,originalBlind,extended,boundaries,
  fixtures:[[8,2,3],[9,2,3],[13,2,3],[10,3,5],[15,3,8],[17,3,9],[5,2,3],[6,2,3]].map(([L,a,b])=>({L,a,b,oneA:freeChains(L,[a]),oneB:freeChains(L,[b]),pair:freeChains(L,[a,b])})),gram:[1,2,3,4].map(characteristic)}));
