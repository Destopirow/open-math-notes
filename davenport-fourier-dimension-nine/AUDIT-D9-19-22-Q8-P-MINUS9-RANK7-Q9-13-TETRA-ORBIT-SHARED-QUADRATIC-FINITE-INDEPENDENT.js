"use strict";
const I=n=>Array.from({length:n},(_,i)=>i), total=x=>x.reduce((s,v)=>s+v,0);
function weight(x){let c=0;for(;x;x&=x-1)c++;return c;}
const signs=I(16).map(u=>I(16).map(v=>1-2*(weight(u&v)%2)));
function walsh(a){const z=a.slice();for(let gap=1;gap<z.length;gap*=2)for(let i=0;i<z.length;i+=gap*2)for(let k=i;k<i+gap;k++){const a=z[k],b=z[k+gap];z[k]=a+b;z[k+gap]=a-b;}return z;}
function orbitCost(){
 const A=[0,1,2,4], group=I(8);
 const rules={};
 for(let v=0;v<=40;v++){let k=0;while(k%2!==v%2||2+3*k<v)k++;rules[v]=k;}
 const hist={}, loses={}, cheap={planes:0,tetras:0,otherwiseEvenFour:0}, per=[];
 for(let mask=0;mask<256;mask++){
  const B=group.filter(i=>mask>>i&1),m=B.length, bv=Uint8Array.from(group.map(i=>Number(B.includes(i))));
  const loads=group.map(u=>total(A.map(a=>bv[u^a]))); 
  const base=total(loads.map(v=>rules[v])),odd=loads.filter(v=>v%2).length;
  const plane=m===4&&B.reduce((s,v)=>s^v,0)===0&&B.every(v=>bv[v^7]);
  const tetra=m===4&&group.some(u=>A.every(a=>bv[u^a]));
  const tag=plane?"P":tetra?"T":m?"S":"empty";
  if(m===4){if(plane)cheap.planes++;else if(tetra)cheap.tetras++;else if(!odd)cheap.otherwiseEvenFour++;}
  if(m%2&&odd!==4)throw Error("not complementary odd actual tetrahedron");
  if((tag==="P"&&base!==0)||(tag==="T"&&base!==2)||(tag==="S"&&base<4))throw Error("false local budget");
  const bucket=hist[m]??={};bucket[base]=(bucket[base]??0)+1;
  for(let u=0;u<8;u++){
   const shift=rules[loads[u]+1]-rules[loads[u]];
   loses[shift]=(loses[shift]??0)+1;
   if(shift< -1)throw Error("single site drops too much");
  }
  per.push({B,loads,base,odd,tag});
 }
 return {hist,loses,cheap,per};
}
function combinations(A,n,fn){
 const s=[];function go(k){if(s.length===n){fn(s);return;}for(let i=k;i<=A.length-(n-s.length);i++){s.push(A[i]);go(i+1);s.pop();}}go(0);
}
function weightTuples(n,m,lo,hi,fn){
 const a=Array(n).fill(0);
 function fill(i,left){
  if(i===n){if(left===0)fn(a);return;}
  for(let x=Math.max(lo,left-(n-i-1)*hi);x<=Math.min(hi,left-(n-i-1)*lo);x++){a[i]=x;fill(i+1,left-x);}
 }fill(0,m);
}
function errorsByMass(){
 const out=[];
 for(let n=5;n<=13;n++)for(let p=0;p<=3;p++)for(let t=0;t<=3;t++){
  const s=n-p-t, r=13-4*(p+t), budget=4*s+2*t;
  if(s<0||r<s||r>8*s||budget>20)continue;
  out.push({n,p,t,s,r,budget,Ex:(20-budget)/2});
 }return out;
}
function gates(){
 const allowed=new Map(), samples=[];
 for(let c=-13;c<=13;c+=2)for(const e of [1,-1]){
  const v=new Uint8Array(261), pairs=[];
  for(let t=-9;t<=9;t+=2)for(let w=-13;w<=13;w+=2)if((t+8)*w+2*e*t+c+4*e===0){
   const L=w+c*t;
   if(Math.abs(L)>130)throw Error("invalid L bound");
   v[L+130]=1;pairs.push([t,w,L]);
  }
  allowed.set(c+":"+e,v);samples.push({c,e,pairs});
 }
 // Check the stated false lift in exact doubled inverse coordinates.
 const x=[1,1,1,-1],z=[3,-1,-1,1],circle=I(4).map(i=>x[i]*z[i]+x[i]+z[i]+1);
 if(circle.join()!=="8,0,0,0")throw Error("false lift counterexample wrong");
 const inv4=walsh(x);
 return {allowed,samples,falseLift:{xHat:x,zHat:z,walshEquation:circle,xTimesFour:inv4}};
}
function extras(){
 const list=[];
 for(let m=0;m<=4;m++){
  const y=[];
  function go(p,left,A,mask){
   if(!left){y.push({support:mask,ft:walsh(A),locations:A.flatMap((x,i)=>Array(x).fill(i))});return;}
   for(let j=p;j<16;j++){A[j]++;go(j,left-1,A,mask|(1<<j));A[j]--;}
  }
  go(0,m,Array(16).fill(0),0);list[m]=y;
 }
 return list;
}
function rowsByN(allowed){
 const ext=extras(), sheet={5:{},6:{}}, modes=I(16).slice(1), sigGroup=[1,-1];
 const gateArr=I(16).map(i=>I(2).map(j=>allowed.get((2*i-13)+":"+sigGroup[j])));
 let bestDepth={depth:0}, unpassed=0;
 function check(n,P,T,S,f){
  const k=[P.length,T.length].join(","), E=(20-4*S.length-2*T.length)/2;
  const row=sheet[n][k]??={fRoles:0,tried:0,passed:0,failAt:Array(16).fill(0),Ex:E};
  row.fRoles++;
  const F=walsh(f), base=walsh(I(16).map(i=>6*Number(S.includes(i))+3*Number(T.includes(i))-2*f[i]));
  const tablePlus=modes.map(i=>gateArr[(F[i]+13)/2][0]), tableMinus=modes.map(i=>gateArr[(F[i]+13)/2][1]);
  const mask=S.concat(T).reduce((a,v)=>a|(1<<v),0);
  for(const z of ext[E]){
   const g=(z.support|mask)>>>0;
   // Actual condition K(b)>=0: no unnecessary zero-cosection estimate.
   let N=g;
   while(N){
    const d=N&-N,b=31-Math.clz32(d);N^=d;
    row.tried++;
    let u=1;
    for(;u<16;u++){
     const v=base[u]+3*z.ft[u]+130;
     if(signs[u][b]===1){if(!tablePlus[u-1][v-2])break;}
     else if(!tableMinus[u-1][v+2])break;
    }
    if(u<16)row.failAt[u]++;
    else{row.passed++;unpassed++;}
    if(u>bestDepth.depth)bestDepth={depth:u,n,P:P.slice(),T:T.slice(),S:S.slice(),f:f.slice(),b,E:z.locations.slice()};
   }
  }
 }
 const base=[0,1,2,4,8];
 weightTuples(5,13,1,8,values=>{
  const four=base.filter((_,k)=>values[k]===4),
    f=I(16).map(i=>base.includes(i)?values[base.indexOf(i)]:0), cap=3**four.length;
  for(let c=0;c<cap;c++){
   const P=[],T=[];let d=c;
   for(const v of four){if(d%3===1)P.push(v);else if(d%3===2)T.push(v);d=Math.floor(d/3);}
   check(5,P,T,base.filter(i=>!P.includes(i)&&!T.includes(i)),f);
  }
 });
 for(const [P,T] of [[[0],[]],[[],[0,1]],[[0],[1]],[[0,1],[]]]){
  const Ssize=6-P.length-T.length,left=13-4*(P.length+T.length);
  const rest=I(16).filter(i=>!P.includes(i)&&!T.includes(i));
  combinations(rest,Ssize,S=>weightTuples(Ssize,left,1,8,values=>{
   const f=I(16).map(i=>P.includes(i)||T.includes(i)?4:S.includes(i)?values[S.indexOf(i)]:0);
   check(6,P,T,S,f);
  }));
 }
 if(unpassed!==0)throw Error("unexpected surviving common spectral row");
 return {sheet,bestDepth,extSizes:ext.map(z=>z.length)};
}
function exteriorRankArithmetic(){
 const data={4:{rhs:4*16+121, Fterm:196}};
 for(const [r,m,s] of [[5,8,5],[6,4,10]]){
  // Scaled denominator 4*m: Cauchy on sum s_i^2, and sum a_i^2 <= 25.
  const numerator=196*4*m+49*49+(30*s-75)*m;
  data[r]={rhs:4*2**r+121,lower:[numerator,4*m]};
 }
 const zz=[];
 for(let s=0;s<=49;s++)if((14*s>=256)&&(14*(49-s)>=256)&&(14*s-256)%3===0&&(14*(49-s)-256)%3===0&&s<=49-s){
  const u=[s,49-s], lines=[];
  for(let a=0;a<=5;a++){
   const A=[a,5-a];
   if(A.some((x,i)=>x>u[i]||(u[i]-x)%2!==0))continue;
   lines.push(196+total(u.map((v,i)=>v*v+6*v*A[i]-3*A[i]*A[i]))/4);
  }
  zz.push({u,min:Math.min(...lines),all:lines});
 }
 data[7]={rhs:4*128+121,lines:zz};return data;
}
const t=Date.now(), C=orbitCost(), G=gates(),t1=Date.now(), E=errorsByMass(),R=rowsByN(G.allowed),t2=Date.now();
const expected={5:{"0,0":2450,"1,0":206080,"0,1":25480,"2,0":1334160,"1,1":587520,"0,2":51360},
                6:{"1,0":1051050,"0,2":24024,"1,1":364364,"2,0":2946944}};
for(const [n,obj] of Object.entries(expected))for(const [k,v] of Object.entries(obj)){const a=R.sheet[n][k];if(a?.tried!==v||a.passed>0||total(a.failAt)!==v)throw Error("different numeric ledger");}
const result={physical:C,types:E,spectral:{samples:G.samples,falseLift:G.falseLift},arithmeticRankOnly:exteriorRankArithmetic(),rows:R,timing:{physical:t1-t,enumeration:t2-t1,total:t2-t}};
if(typeof module!=="undefined"&&module.exports)process.stdout.write(JSON.stringify(result)+"\n");
return result;