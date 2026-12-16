// Node >= 16. Integer/cyclotomic diagnostic for the two annular covariogram examples.
const assert=require("node:assert/strict");
const arr=n=>Array.from({length:n},(_,i)=>i);
const mod=(j,n)=>((j%n)+n)%n;
const sign=(hit,j)=>hit.includes(j)?-1:1;
const cyclicRows=s=>s.map((_,m)=>arr((s.length-1)/2).map(i=>s[mod(m-i-1,s.length)]*s[mod(m+i+1,s.length)]));
const sortedDistinct=a=>new Set(a).size;
const colSums=H=>H[0].map((_,i)=>H.reduce((z,row)=>z+row[i],0));
const moment=(H,i,j)=>H.reduce((z,row)=>z+row[i-1]*row[j-1],0);
const noneq=(s,t)=> {
 const n=s.length;
 for(const shift of arr(n)) for(const rev of [-1,1]) for(const spin of [-1,1])
   assert(!s.every((v,i)=>v===spin*t[mod(rev*i+shift,n)]));
};
const a13=[0,2,3,7], b13=[0,2,5,6];
const A13=arr(13).map(i=>-sign(a13,i)), B13=arr(13).map(i=>-sign(b13,i));
for(const A of [a13,b13]){
 const orderedDiff=A.flatMap(i=>A.filter(j=>j!==i).map(j=>mod(i-j,13))).sort((a,b)=>a-b);
 assert.deepEqual(orderedDiff,arr(12).map(i=>i+1));
}
noneq(A13,B13);
const [HA,HB]=[A13,B13].map(cyclicRows);
assert.deepEqual(colSums(HA),Array(6).fill(1));
assert.deepEqual(colSums(HB),colSums(HA));
assert.deepEqual([moment(HA,1,3),moment(HB,1,3)],[5,-3]);
let a=x=>sign([0,1,3],mod(x,7)), b=y=>sign([0,1,3],mod(y,9));
const s=arr(63).map(i=>a(i)*b(i)), t=arr(63).map(i=>a(i)*b(-i));
const [Hs,Ht]=[s,t].map(cyclicRows);
assert.equal(s.filter(x=>x===1).length,33);assert.equal(t.filter(x=>x===1).length,33);
assert.deepEqual(Hs.map(row=>row.join(",")).sort(),Ht.map(row=>row.join(",")).sort());
// 8 is the CRT unit 1 mod 7, -1 mod 9. Audit every labeled column.
for(const m of arr(63)) assert.deepEqual(Ht[m],Hs[mod(8*m,63)]);
noneq(s,t);
const diffEdges=[];
for(let i=0;i<63;i++)for(let j=i+1;j<63;j++)if(s[i]*s[j]!==t[i]*t[j])diffEdges.push([i,j]);
assert(diffEdges.length>0);
const vec=(n,ls)=>{const v=Array(n+1).fill(0);for(const [i,k] of ls) v[i]+=k;return v;};
const trimmed=a=>{let i=a.length;while(i&&a[i-1]===0)i--;return a.slice(0,i)};
const divmod=(a,b)=>{
 let r=trimmed(a), q=Array(Math.max(0,r.length-b.length+1)).fill(0);
 while(r.length>=b.length){
  const k=r.length-b.length, c=r.at(-1);q[k]=c;
  for(let i=0;i<b.length;i++)r[k+i]-=c*b[i];
  r=trimmed(r);
 }
 return [trimmed(q),r];
};
const cyclo=(n)=>{
 let f=vec(n,[[n,1],[0,-1]]);
 for(let j=1;j<n;j++)if(n%j===0){const [q,r]=divmod(f,cyclo(j));assert.equal(r.length,0);f=q;}
 return f;
};
for(const n of [13,63]){
 const phi=cyclo(n);
 const z=ls=>divmod(vec(n-1,ls),phi)[1].join(",");
 const support=new Set(), rays=new Set(), chordRadiiSquared=new Set();
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
  for(const e of [-1,1])for(const f of [-1,1]){
   const key=[e+f,z([[i,e],[j,f]])].join(":");
   assert(!support.has(key));support.add(key);
   assert.notEqual(key,"0:");
  }
 for(let m=0;m<n;m++)for(const e of [-1,1])
  rays.add(z([[m,e]])); // multiplication by i is a common rotation
 for(let d=1;d<=(n-1)/2;d++)chordRadiiSquared.add(z([[0,2],[mod(2*d,n),-1],[mod(-2*d,n),-1]]));
 assert.equal(support.size,2*n*(n-1));assert.equal(rays.size,2*n);assert.equal(chordRadiiSquared.size,(n-1)/2);
 for(let i=0;i<n;i++)for(const e of [-1,1])assert(!support.has([2*e,z([[i,2*e]])].join(":")));
 console.log({n,lobes:support.size,orientedTangents:rays.size,distinctChordRadii:chordRadiiSquared.size});
}
console.log("N=13 mixed:",moment(HA,1,3),moment(HB,1,3));
console.log("N=63:",sortedDistinct(Hs.map(row=>row.join(","))),"distinct row types; first registered difference:",diffEdges[0],"different edges:",diffEdges.length);
