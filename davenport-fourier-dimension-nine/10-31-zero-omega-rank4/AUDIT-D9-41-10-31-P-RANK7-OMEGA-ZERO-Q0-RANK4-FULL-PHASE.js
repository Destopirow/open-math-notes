const full=require('./AUDIT-D9-41-10-31-P-RANK7-OMEGA-ZERO-Q0-RANK4-FULL-J.js');
'use strict';
const grid=[5,6,7,9,10,11,13,14,15],q0=[0,1,2,3,4,8,12],P=[0,1,1,1,1,2,2,2,...Array(24).fill(0)],par=x=>{x^=x>>2;x^=x>>1;return x&1;};
const gridMaps=[];for(let u of [1,2,3])for(let v of [1,2,3])if(u!==v)for(let a of [4,8,12])for(let b of [4,8,12])if(a!==b)for(let s of [0,1]){
 let g=[u,v,a,b];if(s)g=g.map(x=>((x&3)<<2)|((x&12)>>2));gridMaps.push(Array.from({length:16},(_,z)=>g.reduce((x,k,i)=>x^((z>>i&1)?k:0),0)));}
const edges=grid.map(d=>grid.filter(x=>x<(x^d)&&grid.includes(x^d)));let gridChoices=[];
for(let m=0;m<512;m++){const a=Array(16).fill(0),g=edges.map((x,j)=>x[m>>j&1]);g.forEach((v,j)=>{a[v]++;a[v^grid[j]]++;});if(grid.every(x=>a[x]===2))gridChoices.push(g);}
function setup(C){
 const Q=[7,0,0,0,0,0,0,0,...C.cols.flat()],K=[...C.N,...C.K.flat()],M=[...P,...Q],ids=M.map((x,i)=>i).filter(i=>M[i]===2),roles=new Map();
 for(let j=1;j<32;j++)if(K[j]===0){
   const arr=[];for(let i=0;i<32;i++){
    const l=i^j;if(P[i]&&Q[l])arr.push([2,i,l+32]);
    if(i<l&&P[i]&&P[l])arr.push([1,i,l]);
    if(i<l&&Q[i]&&Q[l])arr.push([1,i+32,l+32]);
   }
   roles.set(j,arr);
 }
 const anchor=roles.get(4);if(anchor.length!==10||!anchor.some(e=>e[0]===2&&e[1]===4&&e[2]===32))throw Error('anchor');
 const orth=[...roles].filter(([k])=>k>=8).map(([k,R])=>{
  const by=(w,n)=>R.filter(e=>e[0]===w&&M[e[1]]*M[e[2]]===n);
  const a=[by(2,4),by(2,2),by(2,1),by(1,2),by(1,1)];if(String(a.map(x=>x.length))!=='2,1,3,2,2')throw Error('shape');
  return a;
 });if(orth.length!==6)throw Error('six');
 const sticks=orth.map(([A,B,C,D,E])=>[...A.flatMap(([,i,j])=>[i,j]),...[B[0],...D].map(([,i,j])=>M[i]===2?i:j)].map(x=>ids.indexOf(x)));
 return {M,Q,ids,anchor,orth,sticks};
}
const feasibleCache=new Map(),lifts=Array.from({length:16},(_,i)=>i);
function geometry(a){
 const k=a.join();if(feasibleCache.has(k))return feasibleCache.get(k);let [u,v,w,x,e,f,g]=a, U=[0,u,v,u^v], V=[0,w,x,w^x],ans=false;
 const containing=new Set(U.flatMap(a=>V.map(b=>a^b)));
 for(let b=0;b<16&&!ans;b++)if(!containing.has(b)){
  let free=lifts.filter(i=>!U.includes(i)&&!V.includes(i^b)),contains=new Set(free);
  for(let y of free)if(contains.has(y^f)&&contains.has(y^g)){
    const take=new Set([y,y^f,y^g]);if(free.some(z=>!take.has(z)&&!take.has(z^e)&&contains.has(z^e))){ans=true;break;}
  }
  break; // all disjoint pair placements equivalent by translations from U and B
 }
 feasibleCache.set(k,ans);return ans;
}
let directionCache=new Map();
function directions(S){
 const key=JSON.stringify(S.sticks);if(directionCache.has(key))return directionCache.get(key);
 const groups=Array.from({length:9},(_,i)=>S.sticks.filter(x=>Math.max(...x)===i));
 let a=[],score=0,rep=[];
 function go(mask){if(a.length===9){score++;if(gridMaps.every(p=>{
   for(let j=0;j<a.length;j++){let v=p[a[j]];if(v!==a[j])return v>a[j];}return true;
 }))rep.push([...a]);return;}
  for(let i=0;i<9;i++)if(!(mask>>i&1)){
   a.push(grid[i]);if(groups[a.length-1].every(r=>geometry(r.map(x=>a[x]))))go(mask|1<<i);a.pop();}}
 go(0);if(score!==288||rep.length!==4)throw Error('dir '+score);directionCache.set(key,rep);return rep;
}
function phase(S,a,edge){
 const max=64*4+1,unit=(t,j)=>t===4||t===32?0n:1n<<BigInt(1+4*t+j);
 const E=Array.from({length:64},(_,i)=>Array.from({length:4},(_,j)=>unit(i,j)));
 const D=Object.fromEntries(S.ids.map((v,i)=>[v,a[i]]));
 const c=x=>Array.from({length:4},(_,j)=>BigInt(x>>j&1));
 const vadd=(...z)=>Array.from({length:4},(_,j)=>z.reduce((v,p)=>v^p[j],0n));
 const bit=(u,X)=>X.reduce((s,x,j)=>((u>>j)&1)?s^x:s,0n);
 const annih=l=>lifts.slice(1).filter(u=>l.every(v=>!par(u&v)));
 let eq=[],sub=(X,span)=>{for(let u of annih(span))eq.push(bit(u,X));},nd=e=>D[S.M[e[1]]===2?e[1]:e[2]],f=e=>vadd(E[e[1]],E[e[2]]);
 for(let e of S.anchor)if(e[0]===1){const d=nd(e);sub(vadd(f(e),c(edge[grid.indexOf(d)])),[d]);}
 for(let [A,B,C,O,T] of S.orth){
  const ell=annih(A.flatMap(e=>[D[e[1]],D[e[2]]]));if(ell.length!==1)throw Error('plane');
  eq.push(bit(ell[0],vadd(...A.map(f)))^1n);
  const [u,v]=O.map(f),[a,b]=O.map(nd), m=vadd(u,v);sub(m,[a,b]);
  const pick=lifts.find(x=>par(x&a)&&!par(x&b)),r=bit(pick,m);
  const y=vadd(u,c(a).map(x=>x?r:0n));
  const [s,t]=T.map(f);sub(vadd(s,t,c(a^b)),[]);sub(vadd(s,y,c(a)),[a^b]);
 }
 // Row echelon by explicit column iteration, not the author's bit-length pivot insertion.
 let k=0;
 for(let j=1;j<max;j++){const bit=1n<<BigInt(j), i=eq.findIndex((x,l)=>l>=k&&(x&bit));if(i<0)continue;[eq[i],eq[k]]=[eq[k],eq[i]];
  for(let l=k+1;l<eq.length;l++)if(eq[l]&bit)eq[l]^=eq[k];
  k++;}
 return !eq.slice(k).some(x=>x===1n);
}
let n=0,success=0;for(let C of full){let S=setup(C);for(let a of directions(S))for(let g of gridChoices){n++;if(phase(S,a,g))success++;}}
console.log(JSON.stringify({proj:full.length,roleTypes:directionCache.size,gridChoices:gridChoices.length,phase:n,success}));
if(n!==1792||success)throw Error('phase');
