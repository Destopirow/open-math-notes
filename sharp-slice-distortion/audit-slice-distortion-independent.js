"use strict";
// Independently rebuild actual clouds, exact critical axes and both sorted
// projection tie partitions. No code from the author's angle-cell checker.
const assert=(w,m)=>{if(!w)throw Error(m)};
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const norm2=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n;
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
const sgn=x=>x>0n?1:x<0n?-1:0;
function build(k0,rigid,pad){
 const k=BigInt(k0),q=k*k,C=q*q-1n,S=2n*q,D=2n*q*(q*q+1n);
 function sample(s){
  const P=[];
  for(let b=0;b<2;b++)for(let h=0;h<2;h++)for(let i=0n;i<k;i++){
   const a=h===0?[-4n*i*k,-q]:[4n*i-2n*q+2n,q];
   let [x,y]=b?[-a[1],a[0]]:a;
   if(rigid&&b)x+=20n*q;
   [x,y]=[C*x-s*S*y,s*S*x+C*y];
   if(!rigid&&b)x+=10n*D;
   P.push([x,y,2*b+h]);
  }
  for(let i=0;i<pad;i++)P.push(rigid?[0n,0n,4]:[BigInt(20+i)*D,0n,4]);
  return P;
 }
 return [sample(-1n),sample(1n),D];
}
function rays(X,Y){
 const K=new Map();
 for(const P of [X,Y])for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){
  let a=P[i][1]-P[j][1],b=P[j][0]-P[i][0];
  if(a===0n)continue;  // vertical is added as both endpoints of this half-circle
  if(a<0n){a=-a;b=-b;}
  const g=gcd(a,b);a/=g;b/=g;K.set([a,b].join(),[a,b]);
 }
 return [[0n,-1n],...[...K.values()].sort((a,b)=>sgn(a[1]*b[0]-b[1]*a[0])),[0n,1n]];
}
function rank(P,u){
 const Q=P.map((v,i)=>[dot(v,u),i]).sort((a,b)=>sgn(a[0]-b[0]));
 const intervals=[];
 for(let a=0;a<Q.length;){
  let b=a+1;
  while(b<Q.length&&Q[b][0]===Q[a][0])b++;
  for(let k=a;k<b;k++)intervals[Q[k][1]]=[a,b];
  a=b;
 }
 return [Q.map(z=>z[1]),intervals];
}
function capSame(X,Y,lx,ly){
 const E=lx.map(([a,b],i)=>ly.flatMap(([c,d],j)=>X[i][2]===Y[j][2]&&a<d&&c<b?[j]:[]));
 const own=Array(Y.length).fill(-1);
 function add(i,seen){for(const j of E[i])if(!seen[j]){
  seen[j]=true;if(own[j]<0||add(own[j],seen)){own[j]=i;return 1;}
 }return 0;}
 return E.reduce((v,_,i)=>v+add(i,Array(Y.length).fill(false)),0);
}
function lower(k,rigid,pad){
 const [X,Y,D]=build(k,rigid,pad),R=rays(X,Y),N=X.length,K=BigInt(k)**2n;
 assert(X.every((x,i)=>norm2(x,Y[i])*K*K <= (rigid?2500n:100n)*D*D),'identity displacement');
 assert(X.every(x=>Y.every(y=>x[2]===y[2]||16n*norm2(x,y)>D*D)),'cross-track separation');
 let strict=0,closed=0,gap=N,min2=null;
 function examine(u,generic){
  const [Q,I]=rank(X,u),[Z,J]=rank(Y,u);
  const nonSame=N-capSame(X,Y,I,J);
  assert(nonSame>=1,'Hall obstruction to same-track flow');
  gap=Math.min(gap,nonSame);
  if(generic){
   strict++;
   const sq=Q.reduce((a,i,t)=>a+norm2(X[i],Y[Z[t]]),0n);
   assert(16n*sq>D*D,'actual generic sorted p=2 cost');
   if(min2===null||sq<min2)min2=sq;
  }else closed++;
 }
 for(let i=0;i+1<R.length;i++){
  examine(R[i],false);
  examine([R[i][0]+R[i+1][0],R[i][1]+R[i+1][1]],true);
 }
 return {k,rigid,pad,N,strict,closed,minCrossMassNumerator:gap,minGenericSquaredCost:Number(min2)/Number(D*D)/N};
}
// Cell widths provide an independent deterministic check of the mean total
// length; pair-side integral is evaluated via the asinh primitive.
function meancheck(X0,Y0){
 const X=X0.map(v=>v.map(BigInt)),Y=Y0.map(v=>v.map(BigInt)),R=rays(X,Y);
 const ang=u=>Math.atan2(Number(u[1]),Number(u[0]));
 let avg=0;
 for(let i=0;i+1<R.length;i++){
  const u=[R[i][0]+R[i+1][0],R[i][1]+R[i+1][1]];
  const [a]=rank(X,u),[b]=rank(Y,u);
  avg+=(ang(R[i+1])-ang(R[i]))/Math.PI*a.reduce((z,j,t)=>z+Math.sqrt(Number(norm2(X[j],Y[b[t]]))),0);
 }
 let move=0,sw=0,J=0;
 for(let i=0;i<X.length;i++){
  move+=Math.sqrt(Number(norm2(X[i],Y[i])));
  for(let j=0;j<i;j++){
   const [a,b]=[X0[i][0]-X0[j][0],X0[i][1]-X0[j][1]];
   const [c,d]=[Y0[i][0]-Y0[j][0]-a,Y0[i][1]-Y0[j][1]-b];
   const len=Math.hypot(c,d),det=Math.abs(a*d-b*c);
   J+=len;
   if(det){
    const h=det/len,s0=(a*c+b*d)/len;
    sw+=h*(Math.asinh((s0+len)/h)-Math.asinh(s0/h))/Math.PI;
   }
  }
 }
 assert(avg<=move+2*sw+1e-9&&sw<=J/Math.PI+1e-9,'distance vs crossing budgets');
 return [R.length-1,avg,move,sw];
}
const heads=[
 lower(4,false,0),lower(5,false,3),lower(6,false,0),lower(8,false,0),
 lower(16,true,0),lower(17,true,3)
];
const mean=[
 meancheck([[-2,0],[0,4],[2,1],[1,10],[1,10]],[[2,0],[0,4],[-2,1],[-1,10],[-1,10]]),
 meancheck([[0,0],[1,0]],[[0,1],[1,-1]]),
 meancheck([[-4,-4],[0,3],[1,-2],[4,-4]],[[-3,2],[2,2],[0,0],[2,-4]]),
 meancheck([[-1,0],[1,0],[0,3]],[[1,0],[-1,0],[0,3]])
];
console.log(JSON.stringify({heads,mean}));
