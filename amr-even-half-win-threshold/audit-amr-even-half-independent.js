/* Independent exact physical-basis PSD witness and boundary pairing replay. */
"use strict";
const ok=(v,m)=>{if(!v)throw Error(m)}, R=n=>Array.from({length:n},(_,i)=>i);
const bit=(x,j)=>x>>j&1, pc=x=>x?1+pc(x&(x-1)):0;
function psd(A){
 const n=A.length;A=A.map(r=>r.slice());let prev=1n;
 for(let k=0;k<n;k++){
  let i=k;
  for(let j=k;j<n;j++)ok(A[j][j]>=0n,"negative Schur diagonal");
  while(i<n&&A[i][i]===0n)i++;
  if(i===n){
   for(let j=k;j<n;j++)for(let l=k;l<n;l++)ok(A[j][l]===0n,"nonzero zero-diagonal tail");
   return k;
  }
  if(i!==k){[A[k],A[i]]=[A[i],A[k]];for(const row of A)[row[k],row[i]]=[row[i],row[k]];}
  const p=A[k][k];
  for(let j=k+1;j<n;j++)for(let l=k+1;l<n;l++){
   const z=p*A[j][l]-A[j][k]*A[k][l];ok(z%prev===0n,"Bareiss division");A[j][l]=z/prev;
  }
  prev=p;
 }
 return n;
}
let sectors=0,subentries=0,rankDeficits=0;
for(const n of [2,4,6])for(const [C,S] of [[3n,4n],[4n,3n],[0n,5n],[5n,0n]])for(const [u,v] of [[1n,3n],[2n,1n],[1n,1n]]){
 const k=n/2,U=u*u,V=v*v,c2=C*C,s2=S*S,cross=C*S;
 const q00=U*s2*s2+V*c2*c2,q01=cross*(U*s2-V*c2),q11=c2*s2*(U+V);
 const G=[[q00,q01],[q01,q11]];
 const off=25n*u*v*cross, Z=[[u*v*(s2*s2-c2*c2),off],[off,0n]];
 const P0=25n*U*s2,P1=25n*V*c2,Z0=25n*u*v*s2,Z1=-25n*u*v*c2;
 for(let m=k;m<=n;m++)for(let l=0;l<=n-m;l++){
  const r=n-m-l,B=R(1<<m).filter(x=>pc(x)>=k),ones=(1<<m)-1;
  const D=B.map(x=>B.map(y=>{
   let p=P0**BigInt(r)*P1**BigInt(l),z=Z0**BigInt(r)*Z1**BigInt(l);
   for(let j=0;j<m;j++){p*=G[bit(x,j)][bit(y,j)];z*=Z[bit(x,j)][bit(y,j)];}
   const expected=m===n&&pc(x)===k&&y===(ones^x)?off**BigInt(n):0n;
   ok(z===expected,"direct physical parity compression");
   ++subentries;return p-z;
  }));
  if(psd(D)<B.length)rankDeficits++;sectors++;
 }
}
const a=[0n,1n],b=[2n,-1n],multiply=([x,y],[u,v])=>[x*u+2n*y*v,x*v+y*u];
const add=([x,y],[u,v])=>[x+u,y+v], sign=(x,s)=>x.map(z=>s*z);
let fibers=0;
for(const n of [2,4,6,8])for(const keep of R(1<<n).filter(x=>pc(x)===n/2-1)){
 const byWord=new Map(),all=(1<<n)-1;
 for(const x of R(1<<n)){
  let w=[1n,0n],phase=1n;
  for(let j=0;j<n;j++)if(!bit(keep,j))w=multiply(w,bit(x,j)?b:a);
  for(let j=0;j<n;j+=2)if((x>>j)&3)phase=-phase;
  const l=x&keep;byWord.set(l,add(byWord.get(l)||[0n,0n],sign(w,phase)));
 }
 for(const z of byWord.values()){ok(z.every(x=>x===0n),"paired critical physical contraction");fibers++;}
}
console.log({directPhysicalPSDSectors:sectors,directParityEntries:subentries,rankDeficients:rankDeficits,criticalExactFibers:fibers});
