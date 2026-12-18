'use strict';
function orbits(P,D,rank,ell){
 const N=1<<D,gens=[];
 const rel=ell?Array.from({length:ell-1},(_,i)=>i).concat(6):null;
 const groups=rel?[rel,Array.from({length:7},(_,i)=>i).filter(i=>!rel.includes(i))]:[Array.from({length:7},(_,i)=>i)];
 for(const group of groups)for(let k=1;k<group.length;k++){
  const i=group[k-1],j=group[k],p=P.map((_,x)=>P[x===i?j:x===j?i:x]);
  gens.push(Array.from({length:N},(_,x)=>{
   let y=p[0]^(x&~((1<<rank)-1));
   for(let b=0;b<rank;b++) if((x>>b)&1)y^=p[0]^p[b+1];
   return y;
  }));
 }
 if(D===rank+1)for(let i=0;i<rank;i++)gens.push(Array.from({length:N},(_,x)=>(x>>rank)?x^(1<<i):x));
 const discharged=new Set(P),out=[];
 for(let x=0;x<N;x++)if(!discharged.has(x)){
  const orbit=[x];discharged.add(x);
  for(let n=0;n<orbit.length;n++)for(const g of gens){const y=g[orbit[n]];if(!discharged.has(y)){orbit.push(y);discharged.add(y);}}
  out.push(x);
 }
 return out;
}
function count(P,D,root){
 const size=1<<D,qsize=D===5?4:6,pairSupply=D===5?15:42;
 const others=Array.from({length:size},(_,i)=>i).filter(i=>i!==root&&!P.includes(i));
 const q=new Uint8Array(qsize),op=new Int8Array(size),qPair=new Int8Array(size),pPair=new Int8Array(size);
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)pPair[P[i]^P[j]]++;
 const dirs=Array.from({length:size-1},(_,i)=>i+1).sort((a,b)=>pPair[b]-pPair[a]);
 const depth=root===null?0:1;
 if(depth){q[0]=root;for(const p of P)op[p^root]++;}
 let visits=0,pass=0;
 function rec(at,d){
  if(d===qsize){
   visits++;let lower=0;
   for(const t of dirs){
    const base=pPair[t]+qPair[t]+2*op[t];
    if(pPair[t]||op[t]){
     if(base<2||base>11||base%3!==2)return;
    }else lower+=(2-qPair[t]+3)%3;
   }
   if(lower<=pairSupply&&(pairSupply-lower)%3===0)pass++;
   return;
  }
  for(let i=at;i<=others.length-(qsize-d);i++){
   const x=others[i];q[d]=x;
   for(const p of P)op[p^x]++;
   for(let j=0;j<d;j++)qPair[q[j]^x]++;
   rec(i+1,d+1);
   for(const p of P)op[p^x]--;
   for(let j=0;j<d;j++)qPair[q[j]^x]--;
  }
 }
 rec(0,depth);return {visits,pass};
}
let P5=[[0,1,2,4,8,16,3],[0,1,2,4,8,16,15]];
for(let a=1;a<16;a++)if(a&(a-1))for(let b=a+1;b<16;b++)if(b&(b-1))P5.push([0,1,2,4,8,a,b]);
let calls5=P5.map(P=>count(P,5,null));
if(calls5.length!==57||calls5.some(c=>c.visits!==12650||c.pass!==0))throw Error('rank five mismatch');
const report6=[];
for(const [rank,P,ell,want] of [[6,[0,1,2,4,8,16,32],0,[3,15,63]],[5,[0,1,2,4,8,16,3],4,[5,12,28,29,32]],[5,[0,1,2,4,8,16,15],6,[3,17,32]]]){
 const roots=orbits(P,6,rank,ell);
 if(JSON.stringify(roots)!==JSON.stringify(want))throw Error('orbit mismatch');
 const calls=roots.map(r=>count(P,6,r));
 if(calls.some(c=>c.visits!==3819816||c.pass!==0))throw Error('rank six mismatch');
 report6.push({rank,ell,roots,visitsEach:3819816,pass:0});
}
console.log(JSON.stringify({rank5:{calls:calls5.length,visitsEach:12650,pass:0},rank6:report6}));