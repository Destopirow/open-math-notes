"use strict";
// Independent exact arithmetic diagnostics; Node.js or Bun; no dependencies.
const abs=x=>x<0n?-x:x;
function gcd(a,b){while(b)[a,b]=[b,a%b];return abs(a);}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");const g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g];}
const add=([a,b],[c,d])=>Q(a*d+b*c,b*d),mul=([a,b],[c,d])=>Q(a*c,b*d),div=([a,b],[c,d])=>Q(a*d,b*c);
const pow=([a,b],n)=>Q(a**BigInt(n),b**BigInt(n));
const cmp=([a,b],[c,d])=>a*d-c*b;
const str=([a,b])=>a+"/"+b;
const A=[[Q(3,4),Q(1,4)],[Q(1,4),Q(3,4)]], ID=[[Q(1),Q(0)],[Q(0),Q(1)]];
function mm(A,B){return A.map(row=>[0,1].map(j=>add(mul(row[0],B[0][j]),mul(row[1],B[1][j]))));}
function tr(M){return add(M[0][0],M[1][1]);}
const f=[],thresh=[];
let M=ID;
for(let j=0;j<=25;j++){
  const B=[[Q(3,8),Q(9,8)],[Q(1,8),Q(3,8)]];
  f[j]=tr(mm(B,M));
  if(cmp(f[j],Q((2n**BigInt(j+2))-1n,2n**BigInt(j+2))))throw Error("reset gain mismatch");
  M=mm(A,M);
}
for(let j=0;j<25;j++){
  thresh[j]=div(pow(f[j+1],j+1),pow(f[j],j+2));
  if(cmp(thresh[j],Q(1))<=0n||(j&&cmp(thresh[j-1],thresh[j])<=0n))throw Error("wrong threshold order");
}
function check(c,N,first=0,boundary=false) {
  const score=f.map(v=>mul(c,v)), k=N+1;
  for(let j=first;j<f.length;j++) {
    const comparison=cmp(pow(score[N],j+1),pow(score[j],k));
    if(comparison<0n || (comparison===0n && j!==N && (!boundary||j!==N+1)))throw Error("wrong phase");
  }
  // z-hull inclusion: R f_N >= f_{N+1}, with R represented exactly by R^(N+1).
  const closure=cmp(mul(score[N],pow(f[N],k)),pow(f[N+1],k));
  if(closure<0n||((closure===0n)!==boundary))throw Error("tail closure failed");
  // At each marked point i, its suffix certificate j is strict if i!=j in the open phase.
  if(!boundary)for(let i=first;i<=N;i++)for(let j=first;j<=N;j++){
    const word=N-j+i, test=cmp(pow(score[N],word+1),pow(score[word],k));
    // For Q only first>=1 and here word>=first.
    if(test<0n||((test===0n)!==(i===j)))throw Error("exclusive suffix support failed");
  }
  return str(score[N]);
}
const thresholds=thresh.slice(0,4).map(str), phases=[];
if(thresholds.join(",")!=="14/9,450/343,59582/50625,31505922/28629151")throw Error("incorrect explicit data");
for(const [a,b,N] of [[2,1,0],[3,2,1],[5,4,2],[9,8,3],[17,16,4],[65,64,7]]){
  const c=Q(a,b);phases.push([str(c),N,check(c,N)]);
}
for(let N=0;N<10;N++){
  check(thresh[N],N,0,true);
  if(N>=1)check(thresh[N],N,1,true);
}
const noBB=[str(Q(2)),1,check(Q(2),1,1)];
console.log(JSON.stringify({thresholds,phases,boundaryTests:19,noBB}));

