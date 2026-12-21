'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
const N=16,T=Array.from({length:N},(_,i)=>i);
function xconv(a){
 const c=Array(N).fill(0);
 for(let i=0;i<N;i++)if(a[i]){
  c[0]+=a[i]*a[i];
  for(let j=i+1;j<N;j++)if(a[j])c[i^j]+=2*a[i]*a[j];
 }
 return c;
}
function bounded(x,y){return x.every((v,i)=>v<=y[i]);}
function add(A,B){return A.map((v,i)=>v+B[i]);}
function sub(A,B){return A.map((v,i)=>v-B[i]);}
function key(A){return A.join(',');}
function distributions(limits,m,emit){
 let a=[];
 function descend(i,left){
  if(i===limits.length){if(left===0)emit(a.slice());return;}
  for(let w=0;w<=Math.min(limits[i],left);w++){a[i]=w;descend(i+1,left-w);}
 }
 descend(0,m);
}
const ordinary=[],shifted=[];
distributions(T.map(()=>3),3,B=>{
 const c=xconv(B);
 ordinary.push(add(c,B));shifted.push(add(c,T.map(i=>B[i^1])));
});
check(ordinary.length===816&&shifted.length===816,'exact mass-three weak compositions for all three roles');
const limits=T.map(x=>x<=1?1:2).slice(1);
let generated=0,positiveA=0,candidates=0,reversePairChecks=0,hits=0,distinctResiduals=new Set();
let byCounts={};
distributions(limits,8,U=>{
 const A=[1,...U];generated++;
 const c=xconv(A);
 const R=T.map(i=>8+17*Number(i===0)-Number(i===1)-c[i]-2*A[i]-A[i^1]);
 if(R.some(x=>x<0))return;
 positiveA++;distinctResiduals.add(key(R));
 const L=ordinary.filter(B=>bounded(B,R)),H=shifted.filter(B=>bounded(B,R));
 candidates+=L.length*H.length;
 const shiftMap=new Map();for(const B of H){const k=key(B);shiftMap.set(k,(shiftMap.get(k)||0)+1);}
 const id=L.length+','+H.length;
 byCounts[id]=(byCounts[id]||0)+1;
 // Independent orientation: enumerate the two interchangeable unshifted
 // role contributions, then seek the exact shifted third contribution.
 for(let i=0;i<L.length;i++)for(let j=i;j<L.length;j++){
  const S=add(L[i],L[j]);if(!bounded(S,R))continue;
  reversePairChecks++;
  hits+=(shiftMap.get(key(sub(R,S)))||0)*(i===j?1:2);
 }
});
check(generated===138567&&positiveA===560&&candidates===149184&&hits===0,'true shifted central residual');
const rows=Array.from({length:5},()=>({tested:0,passes:0}));
distributions(T.map(()=>2).slice(2),7,U=>{
 const A=[0,2,...U],r=A.filter(x=>x===2).length;
 rows[r].tested++;
 const c=xconv(A);
 if(T.slice(1).every(i=>c[i]+3*A[i]<=8))rows[r].passes++;
});
check(rows.slice(1).map(x=>x.tested).join(',')==='3432,18018,20020,4004'&&rows.slice(1).map(x=>x.passes).join(',')==='0,0,0,224','unshifted p=1 doubled necessary rows');
const anti={sAnn:0,offFive:0,offThree:0,products:{},normalizedSums:{}};
const signed=[-5,-3,-1,1,3,5];
for(const a of signed)for(const x of signed)for(const y of signed)for(const z of signed){
 const sq=a*a+x*x+y*y+z*z;if(sq!==4&&sq!==28)continue;
 const tri=[x,y,z];if(tri.some(c=>c%3!==0)&&(a-x*y*z)%3!==0)continue;
 const mod4=(v)=>((v%4)+4)%4===1?1:-1; // a normalized by P XOR, c_i by minus their actual XOR
 const mode=[a,x,y,z].map(v=>Math.abs(v));
 const prod=-[a,x,y,z].reduce((r,v)=>r*mod4(v),1);
 const sum=[a,x,y,z].reduce((r,v)=>r+mod4(v)*v,0);
 const tag=sq===4?'sAnn':mode.includes(5)?'offFive':'offThree';
 anti[tag]++;anti.products[tag+':'+prod]=(anti.products[tag+':'+prod]||0)+1;
 anti.normalizedSums[tag+':'+sum]=(anti.normalizedSums[tag+':'+sum]||0)+1;
}
check(Object.keys(anti.products).filter(x=>x.startsWith('sAnn')).join(',')==='sAnn:-1','all anti S-ann rows determine actual XOR coset');
check(Object.keys(anti.products).filter(x=>x.startsWith('offFive')).join(',')==='offFive:1','peak five selected only by actual XOR anti-offset');
check(Object.keys(anti.normalizedSums).sort().join(',')==='offFive:8,offThree:-8,sAnn:4','same four normalized columns');
let saturatedPatterns=0;const saturatedCounts={};
for(let w=0;w<3**8;w++){
 let v=w,z=[],s=0;for(let i=0;i<8;i++){z[i]=v%3-1;v=Math.floor(v/3);s+=z[i];}
 if(s!==6)continue;
 let pairs=0;for(let i=0;i<8;i+=2)if(z[i]===1&&z[i+1]===1)pairs++;
 check(pairs>=2,'true combined s0 pair saturation lower');
 saturatedPatterns++;saturatedCounts[pairs]=(saturatedCounts[pairs]||0)+1;
}
check(saturatedPatterns===36&&saturatedCounts[2]===24&&saturatedCounts[3]===12,'actual normalized cap-two pattern');
console.log(JSON.stringify({final:{generated,positiveA,distinctResiduals:distinctResiduals.size,B:ordinary.length,candidates,reversePairChecks,hits,byCounts},core1:rows.slice(1),anti,saturation:{saturatedPatterns,saturatedCounts}}));
