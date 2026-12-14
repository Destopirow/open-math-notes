'use strict';
// Recompute the six-variable lowest-ternary-digit linear compatibility test.
// Polynomial is a list of triples exponents with nonzero coefficients.
const V=[1,8,12,21,25,16].map(a=>[a%3,Math.floor(a/3)%3,Math.floor(a/9)]);
const triples=[];for(let i=0;i<3;i++)for(let j=0;j<=i;j++)for(let k=0;k<=j;k++)triples.push([i,j,k]);
const rhs=Array.from({length:10},(_,i)=>Math.floor(2220/3**i)%3);
const E=[1,16,256];
function consistent(columns,b){
 // Check b belongs to the column space directly over F_3.
 const basis=[];
 for(const col of columns.concat([b])){
  let w=col.slice(),reduced=false;
  for(let j=0;j<10;j++)if(w[j]){
   const a=w[j];
   if(basis[j])w=w.map((x,i)=>(x+6-a*basis[j][i])%3);
   else{
    if(col===b)return false;
    basis[j]=w.map(x=>x*a%3);reduced=true;break;
   }
  }
  if(col===b&&!reduced)return true;
 }
 throw Error('unreachable');
}
const survivors=[];
for(let q=0;q<3**6;q++){
 const m=V.map((_,i)=>Math.floor(q/3**i)%3),n=m.reduce((a,b)=>a+b,0);
 if(n%3||V[0].some((_,j)=>V.reduce((u,v,i)=>u+(1+m[i])*v[j],0)%3))continue;
 let p=new Map([[0,1]]);
 for(let i=0;i<6;i++)for(let j=0;j<m[i];j++){
  const b=new Map;
  for(const [k,a] of p)for(let r=0;r<3;r++){const u=k+E[r];b.set(u,((b.get(u)||0)+a*V[i][r])%3);}
  p=b;
 }
 const cols=[];
 for(let a=2;a<=n-1;a+=3)for(let b=2;b<=n+1-a;b+=3){
  const c=n+3-a-b;
  const e=[a,b,c];
  cols.push(triples.map(I=>{
   const f=e.slice();for(const j of I)--f[j];
   return f.some(x=>x<0)?0:p.get(f[0]+16*f[1]+256*f[2])||0;
  }));
 }
 if(consistent(cols,rhs))survivors.push(m);
}
if(JSON.stringify(survivors)!=='[[2,2,2,2,2,2]]')throw Error(JSON.stringify(survivors));
console.log('PASS: in the 12-direction ternary compatibility problem every pair count is 2 mod 3.');
