// Exact degree-eight independent replay using signed Galois actions and global minors.
"use strict";
const R=n=>Array.from({length:n},(_,i)=>i), abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);for(;b;)[a,b]=[b,a%b];return a;}
function comb(n,k,f,i=0,A=[]){
  if(A.length===k){f(A);return;}
  for(let j=i;j<=n-k+A.length;j++){A.push(j);comb(n,k,f,j+1,A);A.pop();}
}
function det(A){
  const n=A.length; let old=1n,sgn=1n;
  for(let i=0;i<n-1;i++){
    let j=i;while(j<n&&!A[j][i])j++;
    if(j===n)return 0n;
    if(j!==i){[A[i],A[j]]=[A[j],A[i]];sgn=-sgn;}
    const pivot=A[i][i];
    for(let r=i+1;r<n;r++){
      for(let c=i+1;c<n;c++){
        const d=A[r][c]*pivot-A[r][i]*A[i][c];
        if(d%old)throw Error("nonintegral Bareiss");
        A[r][c]=d/old;
      }
      A[r][i]=0n;
    }
    old=pivot;
  }
  return sgn*A[n-1][n-1];
}
// Coordinates first factor fastest, then the two conjugate quadratic integers.
// T(a) uses z,z²,z⁴,z³ by automorphism z -> z².
// W(a) uses 1, sqrt(2), u=z+z^-1, v=z³+z^-3 under z -> z⁵.
function op(a,b,wild,i){
  const F=wild?[[0,1],[1,-1],[3,-1],[2,1]]:[[1,1],[2,1],[3,1],[0,1]];
  let j=i%4,sign=1;
  for(let t=0;t<a;t++){sign*=F[j][1];j=F[j][0];}
  return [j+4*((b+(i>>2))%2),sign];
}
function subgroup(gens){
  const Q=[0],seen=new Set(Q);
  for(let j=0;j<Q.length;j++)for(const g of gens){
    const c=((Q[j]%4+g%4)%4)+4*((Q[j]>>2)^(g>>2));
    if(!seen.has(c)){seen.add(c);Q.push(c);}
  }
  return Q.sort((a,b)=>a-b);
}
const groups=[];
for(let mask=0;mask<256;mask++){
  const H=subgroup(R(8).filter(j=>(mask>>j)&1));
  if(groups.some(I=>I.length===H.length&&I.every((x,j)=>x===H[j])))continue;
  if(R(8).some(g=>subgroup([...H,g]).length===8))groups.push(H);
}
function invariant(H,wild){
  const visited=new Set(),out=[];
  for(let j=0;j<8;j++)if(!visited.has(j)){
    const row=R(8).map(()=>0n);let good=true;
    for(const g of H){
      const [i,s]=op(g%4,g>>2,wild,j);visited.add(i);
      if(row[i]===BigInt(-s))good=false;
      row[i]=BigInt(s);
    }
    if(good)out.push(row);
  }
  return out;
}
function evidence(wild){
  const A=groups.flatMap(H=>invariant(H,wild)),D=[1n];
  for(let k=1;k<=8;k++){
    let d=0n;
    comb(A.length,k,I=>{if(d!==1n)comb(8,k,J=>{if(d!==1n)d=gcd(d,det(I.map(i=>J.map(j=>A[i][j]))));});});
    D.push(d);
  }
  return {r:A.length,divisors:D.slice(1).map(String),smith:D.slice(1).map((x,i)=>String(x/D[i]))};
}
const tame=evidence(false),wild=evidence(true);
if(tame.smith.join()!=="1,1,1,1,1,1,2,4"||wild.smith.join()!=="1,1,1,1,1,2,2,2")throw Error("wrong invariants");
console.log(JSON.stringify({groups,tame,wild}));
