'use strict';
// node AUDIT-D9-41-19-22-P-RANK7-TWO-MODELS-INDEPENDENT.js
function assert(c,m){if(!c)throw Error(m);}
function pc(n){n=n-((n>>>1)&0x55555555);n=(n&0x33333333)+((n>>>2)&0x33333333);return (((n+(n>>>4))&0x0f0f0f0f)*0x01010101)>>>24;}
function W(v){return v.map((_,z)=>v.reduce((sum,a,x)=>sum+((pc(x&z)&1)?-a:a),0));}
function admissible(v,m){return Number.isInteger(v)&&Math.abs(v)<=m&&(v-m)%2===0;}
const pMass=19,qMass=22,kMass=(19*22-202)/3;
const PsignRows=[[],[]];
for(let q=-qMass;q<=qMass;q+=2){
 const k=(pMass**2+4*pMass*q+q*q-37)/6;
 if(admissible(k,kMass))PsignRows[((qMass-q)/2)&1].push([q,k]);
}
const models=[];
for(let omega=0;omega<4;omega++){
 for(const a of PsignRows[pc(1&omega)&1])for(const b of PsignRows[pc(2&omega)&1])for(const c of PsignRows[pc(3&omega)&1]){
    const qhat=[qMass,a[0],b[0],c[0]], khat=[kMass,a[1],b[1],c[1]];
    const Q=W(qhat).map(x=>x/4),K=W(khat).map(x=>x/4);
    if(![...Q,...K].every(x=>Number.isInteger(x)&&x>=0))continue;
    if(Q.reduce((d,w,x)=>w%2?d^x:d,0)===omega)models.push({omega,Q,K,qhat,khat});
 }
}
const chosen=models.filter(m=>m.omega===0||m.omega===2);
assert(models.length===7&&chosen.length===3,'physical quotient types');
assert(chosen.map(m=>m.Q.join(',')+':'+m.K.join(',')).sort().join(';')==='1,7,7,7:6,22,22,22;1,8,5,8:7,32,1,32;2,7,6,7:17,22,11,22','canonical models');
const [lo,hi]=[chosen.find(m=>m.Q[1]===8),chosen.find(m=>m.Q[0]===2)];
const lowSigned={tested:0,ambient:0,trueBoxes:0,unit:0,plus:0,table:{}};
for(let p=-19;p<=19;p+=2)for(let a=-8;a<=8;a+=2)for(let b=-5;b<=5;b+=2)for(let c=-8;c<=8;c+=2){
  lowSigned.tested++;
  const k=W([1,a,b,c]).map(q=>(p*p+4*p*q+q*q-37)/6);
  if(!k.every(x=>admissible(x,72)))continue;
  lowSigned.ambient++;
  const h=W(k).map(x=>x/4);
  if(!h.every((x,j)=>admissible(x,lo.K[j])))continue;
  lowSigned.trueBoxes++;
  assert((2*p+1)*b+a*c===3*h[2],'ambient and actual grouped equations agree');
  if(h[2]!==1)continue;
  lowSigned.unit++;
  if((7-h[0])%4)continue;
  lowSigned.plus++;const id=p+':'+h[0];lowSigned.table[id]=(lowSigned.table[id]||0)+1;
}
assert(Object.keys(lowSigned.table).sort().join(';')==='-1:-5;-7:3;1:-5;1:3;3:-1','low-one true plus table');
const mods=[];
for(const [N,e,t] of [[128,0,0],...Array.from({length:10},(_,i)=>[[64,0,i],[64,1,i]]).flat()]){
  const R=N-1,z=N/2-1;
  const x=N*e-19-R+2*z; const y=N*(19+2*t)-361-R;
  const a=(y-2*x)/64,b=(x+8*a)/4;
  assert(-8*a+4*b-2*z===N*e-19-R&&48*a+8*b===y,'real P first/second moment solve');
  assert((((15*N+48-16*b)%N)+N)%N!==0,'true K polynomial must be divisible by N');
  mods.push({N,e,t,a,b,bmod:b%(N/16)});
}
// True Q2 affine 3-flat (8 points): independent joint capacity allocation.
const cost=(m,s)=>Math.max(0,Math.ceil((12*m+6*s-16)/3));
const terms=[];for(let m=0;m<=4;m++)for(let s=0;s<=2;s++)if(cost(m,s)<=11)terms.push({m,s,cost:cost(m,s)});
const rank3Alloc=[];
function alloc3(from,slots,p,q,b,a){
 if(!slots){if(p===0&&q===0)rank3Alloc.push({coarse:a,b});return;}
 for(let i=from;i<terms.length;i++){
   const t=terms[i]; if(t.m>p||t.s>q||t.cost>b||p-t.m>4*(slots-1)||q-t.s>2*(slots-1))continue;
   alloc3(i,slots-1,p-t.m,q-t.s,b-t.cost,[...a,[t.m,t.s,t.cost]]);
 }
}
alloc3(0,16,19,2,11,[]);
assert(rank3Alloc.length===1&&rank3Alloc[0].b===0,'true rank3 unique mass pattern');
assert(rank3Alloc[0].coarse.map(x=>x.join('')).join(',')===Array(11).fill('100').concat(['111','111','203','203','203']).join(','),'rank3 exact types');
let rank3Rows=0,rank3Product=0,rank3Pass=0;
for(const p of [-3,3])for(const a of [-2,0,2])for(let u=-7;u<=7;u+=2)for(let v=-7;v<=7;v+=2){
 rank3Rows++;
 if(u*v!==-3*(p+a))continue;
 rank3Product++;
 if((a*a+u*u+v*v-1)%3===0)rank3Pass++;
}
assert(rank3Pass===0,'rank3 real bounded signs');
function toys(N,Q){
 return Array.from({length:N},(_,x)=>Q.reduce((m,y)=>m|1<<(x^y),0));
}
// At-least multiplicity masks f>=j. Disjoint ordered Q0 candidates B can be
// evaluated as a union/intersection crossing, independently of incremental pointwise tables.
function extend(H,XX){const G=H.slice();for(let j=6;j>=2;j--)G[j]|=H[j-1]&XX;G[1]|=XX;return G;}
function base(H){return pc(H[2])+pc(H[3])+pc(H[5])+pc(H[6]);}
const zero=[0,0,0,0,0,0,0];
function localRank4(Q){
  const TT=toys(16,Q), mins=Array(6).fill(Infinity), freq={}, exc={};
  let A=0,minTwoPositive=Infinity;
  for(let mask=0;mask<65536;mask++){
    const m=pc(mask);if(m>5)continue;A++;
    let H=zero;
    const c=[0,0,0,0];
    for(let i=0;i<16;i++)if(mask&(1<<i)){H=extend(H,TT[i]);c[i>>2]++;}
    const v=base(H);mins[m]=Math.min(mins[m],v);
    if(m===2&&v>0)minTwoPositive=Math.min(minTwoPositive,v);
    if(m===5&&v<=11){const a=c.join('')+':'+v;exc[a]=(exc[a]||0)+1;}
    freq[m+':'+v]=(freq[m+':'+v]||0)+1;
  }
  return {mins,freq,exc,A,minTwoPositive};
}
const rank4Plane=localRank4([0,1,2,3,4,8]),rank4Circuit=localRank4([0,1,2,4,8,15]);
assert(rank4Plane.mins.join(',')==='0,0,0,4,8,10'&&rank4Plane.minTwoPositive===2,'four-circuit local minima');
assert(Object.entries(rank4Plane.exc).sort().map(x=>x.join(':')).join(';')==='0140:10:4;0410:10:4;1004:10:4;4001:10:4','all exceptional rank4 plane shapes');
assert(rank4Circuit.mins.every((v,m)=>m===0||v>=2*(m-1)),'six-circuit local minima');
const TT=toys(32,[0,1,2,4,8,16]);
const mins=Array.from({length:9},()=>[12,12,12]),witness=Array.from({length:9},()=>[null,null,null]),visited=Array(8).fill(0),admitted=Array(8).fill(0);
function rank5(A,mask,H,begin){
 const m=A.length,z=base(H);visited[m]++;
 if(z<=11){
   admitted[m]++;
   if(z<mins[m][0]){mins[m][0]=z;witness[m][0]=[A,[]];}
   if(z<mins[m][1]||z<mins[m][2]){
     const residue2=(H[1]&~H[2])|(H[4]&~H[5]); // 2f mod 3 is two
     const residue1=(H[2]&~H[3])|(H[5]&~H[6]); // 2f mod 3 is one
     for(let i=0;i<32;i++)if(!(mask&(1<<i))){
       const v=z+pc(TT[i]&residue2);
       if(v<mins[m][1]){mins[m][1]=v;witness[m][1]=[A,[i]];}
       if(v>=mins[m][2])continue;
       for(let j=i+1;j<32;j++)if(!(mask&(1<<j))){
         const s=z+pc((TT[i]|TT[j])&residue2)+pc((TT[i]&TT[j])&residue1);
         if(s<mins[m][2]){mins[m][2]=s;witness[m][2]=[A,[i,j]];}
       }
     }
   }
 }
 // No local-baseline subtree pruning: all normalized A through m=7 are seen.
 if(!m||m===7)return;
 for(let a=begin;a<32;a++)rank5([...A,a],mask|(1<<a),extend(H,TT[a]),a+1);
}
rank5([],0,zero,0);rank5([0],1,extend(zero,TT[0]),1);
assert(visited.join(',')==='1,1,31,465,4495,31465,169911,736281','all subset candidates modulo origin normalization');
assert(mins.map(row=>row.join(',')).join(';')==='0,0,0;0,0,0;0,0,0;0,0,2;0,4,4;4,6,8;6,8,8;10,10,12;12,12,12','rank5 exact <=11 local minima');
for(let m=0;m<8;m++)for(let s=0;s<=2;s++)if(mins[m][s]<12){
 const [A,B]=witness[m][s],F=Array(32).fill(0);
 assert(A.length===m&&B.length===s&&!A.some(x=>B.includes(x)),'true witness roles');
 for(const [role,w] of [[A,2],[B,1]])for(const x of role)for(const y of [0,1,2,4,8,16])F[x^y]+=w;
 assert(F.reduce((r,x)=>r+Math.floor(x/3),0)===mins[m][s],'witness literal score matches bit-crossing');
}
let prev=new Map([['0,0',0]]);
for(let g=0;g<4;g++){
 const next=new Map();
 for(const [key,c] of prev){
   const [m,s]=key.split(',').map(Number);
   for(let i=0;i<9&&m+i<=19;i++)for(let j=0;j+s<=2;j++){
      const id=(m+i)+','+(s+j),cost=c+mins[i][j];next.set(id,Math.min(next.get(id)??Infinity,cost));
   }
 }
 prev=next;
}
const aggregate=prev.get('19,2');
assert(aggregate===12,'four common true cosets: no cost <=11');
console.log(JSON.stringify({profile:{PsignRows,models},low:{...lowSigned,mods},rank3:{rank3Alloc,rank3Rows,rank3Product,rank3Pass},rank4:{rank4Plane,rank4Circuit},rank5:{mins,witness,visited,admitted,aggregate}}));
