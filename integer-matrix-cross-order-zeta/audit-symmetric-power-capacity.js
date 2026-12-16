"use strict";
// Independent exact finite diagnostic, runnable in Node.js or Bun.
const zero=n=>Array.from({length:n},()=>Array(n).fill(0n));
function identity(n){const I=zero(n);for(let j=0;j<n;j++)I[j][j]=1n;return I;}
function mul(A,B){const C=zero(A.length);for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++)for(let k=0;k<A.length;k++)C[i][j]+=A[i][k]*B[k][j];return C;}
function add(A,B){return A.map((r,i)=>r.map((v,j)=>v+B[i][j]));}
function tr(A){return A.reduce((s,r,j)=>s+r[j],0n);}
function choose(n,k){if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n+1-i)/BigInt(i);return v;}
function sym(A,k) {
  const B=zero(k+1),[[a,b],[c,d]]=A;
  // Quotient monomial basis e_1^(k-j)e_2^j. Use two binomial expansions.
  for(let j=0;j<=k;j++)for(let v=0;v<=j;v++)for(let u=0;u<=k-j;u++){
    B[v+u][j]+=choose(k-j,u)*a**BigInt(k-j-u)*c**BigInt(u)*choose(j,v)*b**BigInt(j-v)*d**BigInt(v);
  }
  return B;
}
function detSeries(B,K){
  const [a,b]=B[0],[c,d]=B[1],res=[1n],det=a*d-b*c;
  for(let k=1;k<=K;k++)res.push((a+d)*res[k-1]-det*(res[k-2]??0n));
  return res;
}
function exactFamily(M,N,K,known) {
  const Sn=[];
  for(let k=0;k<=K;k++)Sn.push(M.map(x=>sym(x,k)).reduce(add));
  let powers=Sn.map(z=>identity(z.length)),words=[identity(2)],cases=0;
  for(let n=1;n<=N;n++){
    words=words.flatMap(W=>M.map(A=>mul(A,W)));
    const ref=words.map(W=>detSeries(W,K)).reduce((A,B)=>A.map((v,j)=>v+B[j]));
    powers=powers.map((P,k)=>mul(Sn[k],P));
    for(let k=0;k<=K;k++) {
      const expected=known?.(n,k);
      if(ref[k]!==tr(powers[k])||(expected!==undefined&&expected!==ref[k]))throw Error("word versus lift");
      cases++;
    }
  }
  return cases;
}
const vals=M=>M.map(A=>A.map(row=>row.map(BigInt)));
const low=exactFamily(vals([[[1,1],[0,1]],[[1,0],[0,0]]]),7,8,(n,k)=>2n**BigInt(n)+BigInt(k));
const mixed=exactFamily(vals([[[1,1],[0,1]],[[0,1],[1,0]]]),7,8);
const signed=exactFamily(vals([[[0,-2],[2,0]]]),7,8,(n,k)=>{
  if(n%2===0)return BigInt(k+1)*((-1n)**BigInt(n/2)*2n**BigInt(n))**BigInt(k);
  if(k%2===1)return 0n;
  return (-1n)**BigInt(n*k/2)*2n**BigInt(n*k);
});
const B=vals([[[0,0],[2,0]],[[0,1],[0,0]]]),N=8,K=8;
let words=[{P:identity(2),bits:[]}],checks=0;
for(let n=1;n<=N;n++){
  words=words.flatMap(({P,bits})=>B.map((C,i)=>({P:mul(C,P),bits:[...bits,i]})));
  const anchored=words.filter(({bits})=>bits.length%2===0&&bits.every((i,j)=>j===0||i!==bits[j-1]));
  const all=words.map(W=>detSeries(W.P,K)).reduce((s,c)=>s.map((v,j)=>v+c[j]),Array(K+1).fill(0n));
  const closed=anchored.map(W=>detSeries(W.P,K)).reduce((s,c)=>s.map((v,j)=>v+c[j]),Array(K+1).fill(0n));
  for(let k=0;k<=K;k++) {
    const expected=n%2===0?2n*2n**BigInt(n*k/2):0n;
    if(closed[k]!==expected || all[k]-closed[k] !== (k===0?2n**BigInt(n)-BigInt(anchored.length):0n))
      throw Error("closed transfer is not the expected constant correction");
    checks++;
  }
}
console.log(JSON.stringify({low,mixed,signed,closedGraph:checks}));
