// Node.js, exact BigInt. Compressed multiplicities are counts of actual loops.
const assert=require("node:assert/strict");
const seq=(d)=>Array.from({length:d},(_,i)=>i);
const perms=(a)=>a.length===0?[[]]:a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p]));
const detSign=(p)=>p.reduce((s,v,i)=>p.slice(i+1).reduce((t,w)=>w<v?-t:t,s),1);
const choose=(m,max,lo=0)=>m===0?[[]]:seq(max-lo+1).flatMap(j=>choose(m-1,max,lo+j).map(a=>[lo+j,...a]));
function h(z,K){
 const H=[1n,...Array(K).fill(0n)];
 for(const v of z)for(let k=1;k<=K;k++)H[k]+=v*H[k-1];
 return H;
}
function build(d,e){
 const A=[],P=perms(seq(d));
 for(let b=0;b<(1<<d);b++)for(const p of P){
  const z=[],eps=[];let weight=1n,sign=detSign(p);
  for(let i=0;i<d;i++){
   const bit=b>>i&1;eps.push(bit);if(bit)sign=-sign;
   z.push(3n**BigInt(i)*(bit?2n:1n));
   weight*=z[i]**BigInt(d-1-p[i])*(bit?1n:2n**BigInt(e));
  }
  A.push({z,weight,sign,b,p});
 }
 for(const row of A){
  const f=row.p.indexOf(d-1-e);
  const other=A[(row.b^(1<<f))*P.length+P.findIndex(p=>String(p)===String(row.p))];
  assert.equal(other.sign,-row.sign);assert.equal(other.weight,row.weight);
 }
 return A;
}
let tested=0;
for(const [d,r] of [[1,1],[2,2],[3,2],[3,3],[4,3],[4,4]]){
 const A=build(d,d-r);
 for(let n=1;n<=4;n++){
  const t=A.map(o=>({z:o.z.map(z=>z**BigInt(n)),b:BigInt(o.sign)*o.weight**BigInt(n)}));
  for(const K of choose(r-1,4)){
   const sum=t.reduce((a,{z,b})=>{const H=h(z,4);return a+b*K.reduce((p,k)=>p*H[k],1n)},0n);
   assert.equal(sum,0n);tested++;
  }
  let direct=0n;
  for(const {z,b} of t){
   let er=[1n,...Array(r).fill(0n)];
   for(const v of z)for(let j=r;j>=1;j--)er[j]+=er[j-1]*v;
   direct+=b*er[r];
  }
  assert.notEqual(direct,0n);
 }
}
const R=build(3,1).reduce((sum,{z,weight,sign})=>{
 const H=h(z,4),s31=H[3]*H[1]-H[4],s22=H[2]*H[2]-H[1]*H[3];
 return [sum[0]+BigInt(sign)*weight*s31,sum[1]+BigInt(sign)*weight*s22];
},[0n,0n]);
assert.notEqual(R[0]-R[1],0n);
// Short ladder, common eigenvalue 1 included with common denominator 100.
for(let n=1;n<=8;n++){
 const f=(x,y)=>h([100n**BigInt(n),x**BigInt(n),y**BigInt(n)],12);
 const A=f(1n,2n),B=f(2n,4n),C=f(1n,4n),m=2n**BigInt(n);
 for(let k=0;k<=12;k++)assert.equal(A[k]+m*B[k],(1n+m)*C[k]);
 assert.notEqual((2n**BigInt(n)+m*8n**BigInt(n)),(1n+m)*4n**BigInt(n));
}
console.log("same-path moment tests",tested,"target e_r differences",24);
console.log("s31/s22 difference numerators",R.map(String).join(","));
console.log("ladder: 104 equal ordered coefficients, 8 determinant differences");
