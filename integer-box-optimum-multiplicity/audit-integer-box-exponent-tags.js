'use strict';
const assert=require('node:assert/strict');
const A=[[1367,59],[277,1],[87,-1],[107,-1],[1877,65],[193,1],[238,1],[61,-1],[2273,71]];
const gcd=(a,b)=>b?gcd(b,a%b):a<0?-a:a;
const prod = v=>v.reduce((a,b)=>a*b,1n);
const sort=(a,b)=>a<b?-1:a>b?1:0;
let wedgePairs=0;
for(let j=0;j<9;j++)for(let i=0;i<j;i++){
 assert.notEqual(A[i][0]*A[j][1]-A[j][0]*A[i][1],0);
 wedgePairs++;
}
assert.equal(gcd(A.reduce((s,[a])=>s*BigInt(a),1n),A.reduce((s,[,b])=>s*BigInt(b),1n)),1n);
function isPrime(n){
 if(n<2n)return false;
 for(let a=2n;a*a<=n;a++)if(n%a===0n)return false;
 return true;
}
function base(s,u){
 assert.equal(s>0&&100*u>=-494*s&&100*u<=96*s,true);
 const p=A.map(([a,b])=>BigInt(a*s+b*u)),N=prod(p);
 assert.equal(p.every(isPrime),true);
 assert.equal(new Set(p).size,9);
 const rows=[0,1,2].map(j=>prod(p.slice(3*j,3*j+3))).sort(sort);
 const cols=[0,1,2].map(j=>p[j]*p[j+3]*p[j+6]).sort(sort);
 const visit=[1n,1n,1n], counts=[0,0,0], all=[],triples=[];
 function rec(j,used){
  if(j===9){
   const B=visit.slice().sort(sort),F=B.reduce((z,d)=>z+N/d,0n);
   all.push([F,B]);
   if(counts.every(a=>a===3))triples.push([F,B]);
   return;
  }
  for(let h=0;h<=Math.min(2,used);h++){
   visit[h]*=p[j];counts[h]++;
   rec(j+1,h===used?used+1:used);
   counts[h]--;visit[h]/=p[j];
  }
 }
 rec(0,0);
 all.sort((x,y)=>sort(x[0],y[0]));
 assert.equal(all.length,3281);assert.equal(triples.length,280);
 assert.equal(all[0][0],all[1][0]);assert.equal(all[2][0]>all[0][0],true);
 const expected=new Set([rows.join(','),cols.join(',')]);
 assert.equal(expected.size,2);
 for(const [,B] of all.slice(0,2))assert.equal(expected.has(B.join(',')),true);
 return { N,p,triples,counts:[all.length,triples.length],first:String(all[0][0]),next:String(all[2][0]),bestBoxes:all.slice(0,2).map(([,B])=>B.join(',')) };
}
const x=base(282,-275),y=base(408,-1913);
assert.equal(x.p.every(q=>!y.p.includes(q)),true);
for(const q of [11n,13n])assert.equal(isPrime(q)&&!x.p.includes(q)&&!y.p.includes(q),true);
// This is only an assigned, balanced-dual-block sum, not a claim that the
// arbitrarily small demonstration tags force balance in the real factorization.
let best=null,bestN=0;const minimizerSets=new Set();
for(const [f,a] of x.triples)for(const [g,b] of y.triples){
 const weighted=13n*y.N*f+11n*x.N*g;
 if(best===null||weighted<best){best=weighted;bestN=0;minimizerSets.clear();}
 if(weighted===best){
  bestN++;
  minimizerSets.add([...a.map(t=>11n*t),...b.map(t=>13n*t)].sort(sort).join(','));
 }
}
assert.equal(bestN,4);assert.equal(minimizerSets.size,4);
let signatures=0,totalEqual=0;
for(let b=1;b<=3;b++){
 const M=20**b;
 assert.equal(2*9*(M-1)/19<M,true);
 for(let r=0;r<3;r++){
  let eq=0;
  function go(j,nT,v,lex){
   if(j===b){
    assert.equal(Math.sign(v),nT===1?lex:Math.sign(nT-1));
    if(v===0)eq++;
    signatures++;return;
   }
   const beta=20**j;
   for(let x=0;x<=9;x++)for(let z=0;z<=3;z++){
    const d=x-3*z,sg=Math.sign(d);
    go(j+1,nT+z,v+z*M+d*beta,sg===0?lex:sg);
   }
  }
  for(let z0=0;z0<=r;z0++)go(0,z0,(z0-1)*M,0);
  assert.equal(eq,b+(r>0?1:0));totalEqual+=eq;
 }
}
console.log({wedgePairs,signatures,totalEqual,local:[x,y].map(a=>({N:String(a.N),counts:a.counts,first:a.first,next:a.next,bestBoxes:a.bestBoxes})),testedBalancedChoices:280**2,balancedMinimum:bestN});
