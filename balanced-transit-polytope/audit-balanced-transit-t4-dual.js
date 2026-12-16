// Independent exact primal-dual t=4 boundary certificate. Node.js, no dependencies.
"use strict";
const ck=(b,s)=>{if(!b)throw new Error(s);};
// Entries: [slope, intercept, lambda_12, lambda_13, lambda_23].
const L=[
 [1,0,3,8,0],[9,-8,3,8,0],[15,-16,5,10,0],[19,-22,7,12,0],
 [47,-78,35,40,9],[55,-96,45,50,11],[65,-120,59,64,13],[73,-140,71,76,15],[79,-156,81,86,17]
].map(row=>row.map(BigInt));
// Explicit witness type multiset at each breakpoint. Coefficients are integer multiplicities.
const W=[
 [[0,[],1]],
 [[1,[1],1]],
 [[1,[2],2],[2,[1,1],1]],
 [[1,[2],1],[2,[1,2],1]],
 [[2,[2,2],1]],
 [[2,[2,3],3],[3,[2,2,2],1]],
 [[2,[3,3],3],[3,[2,2,2],2]],
 [[2,[3,3],1],[3,[2,2,3],1]],
 [[2,[3,3],1],[3,[2,3,3],2]],
 [[3,[3,3,3],1]]
];
const XY=[[0,1,0,1],[1,1,1,1],[4,3,4,1],[3,2,13,2],[2,1,16,1],
 [9,4,111,4],[12,5,36,1],[5,2,85,2],[8,3,164,3],[3,1,81,1]].map(row=>row.map(BigInt));
function stats(a,B){
 const h=[0,0,0,0];for(const z of B)h[z]++;
 const s=BigInt(B.reduce((sum,k)=>sum+k,0));
 const b=(i,j)=>BigInt((a===i?h[j]:0)-(a===j?h[i]:0));
 return {v:BigInt(a),w:s*s,b:[b(1,2),b(1,3),b(2,3)]};
}
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0n);
function verify(d){
 const lines=L.slice(0,d===2?4:9),witness=W.slice(0,d===2?5:10),points=XY.slice(0,witness.length);
 let min=lines.map(()=>null),zeros=lines.map(()=>0),tested=0;
 const residual=[];
 for(let a=0;a<=d;a++)for(let i=0;i<=a;i++)for(let j=0;j<=a-i;j++){
  const k=a-i-j;if(k&&d===2)continue;
  const B=[...Array(i).fill(1),...Array(j).fill(2),...Array(k).fill(3)];
  const S=stats(a,B);
  const row=lines.map(([A,C,...lambda],e)=>{
   const slack=S.w-A*S.v-C-dot(lambda,S.b);
   ck(slack>=0n,"dual supporting inequality fails");
   if(min[e]===null||slack<min[e])min[e]=slack;
   if(slack===0n)zeros[e]++;
   tested++;
   return slack;
  });
  residual.push([a,i,j,k,...row]);
 }
 for(const [u,profile] of witness.entries()){
  let v=0n,w=0n,n=0n,b=[0n,0n,0n];
  for(const [a,B,c0] of profile){
   ck(a<=d&&B.length===a&&B.every(x=>x>=1&&x<=d),"legal type");
   const S=stats(a,B),c=BigInt(c0);
   n+=c;v+=c*S.v;w+=c*S.w;b=b.map((x,i)=>x+c*S.b[i]);
  }
  ck(n>0n&&b.every(x=>x===0n),"integer primal profile reciprocal balance");
  const [x,xd,y,yd]=points[u];ck(v*xd===n*x&&w*yd===n*y,"primal coordinate");
  for(const j of [u-1,u])if(j>=0&&j<lines.length)
   ck(w===lines[j][0]*v+lines[j][1]*n,"attainment of both adjacent lines");
  if(u>0&&u<lines.length)ck(lines[u-1][0]<lines[u][0],"strictly increasing slopes");
 }
 return {d,typeRows:residual.length,tests:tested,witnesses:witness.length,lowerSlopes:lines.map(row=>row[0]),minimumDualSlack:min,zeroDualRows:zeros,residual};
}
console.log(JSON.stringify([verify(2),verify(3)],(_,x)=>typeof x==="bigint"?x.toString():x));
