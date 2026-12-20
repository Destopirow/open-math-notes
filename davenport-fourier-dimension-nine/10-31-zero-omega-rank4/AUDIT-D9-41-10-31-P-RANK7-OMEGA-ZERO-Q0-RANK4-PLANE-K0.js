const phys=require('./AUDIT-D9-41-10-31-P-RANK7-OMEGA-ZERO-Q0-RANK4-COMMON-PLANE.js');
'use strict';
const pop=x=>{let z=0;for(;x;x&=x-1)z++;return z},T=Array.from({length:16},(_,i)=>i),G=[5,6,7,9,10,11,13,14,15],q0=[0,1,2,3,4,8,12],mask=a=>a.reduce((s,x)=>s|1<<x,0);
function span(a){let B=[0];for(let x of a)if(!B.includes(x))B.push(...B.map(y=>y^x));return B;}
function maps(d){const R=[],L=Array.from({length:1<<d},(_,i)=>i);function go(a){if(a.length===d){R.push(L.map(x=>a.reduce((z,v,i)=>z^((x>>i&1)?v:0),0)));return;}
 const S=span(a);for(let x=1;x<L.length;x++)if(!S.includes(x))go([...a,x]);}go([]);return R;}
function setup(x){
 let F=[...x.P,...x.Q],jobs=[];for(let t=1;t<32;t++)if(!x.K[t]){let E=[];for(let i=0;i<32;i++){
   let j=i^t;if(F[i]&&F[j+32])E.push([i,j+32,2]);
   if(i<j&&F[i]&&F[j])E.push([i,j,1]);
   if(i<j&&F[i+32]&&F[j+32])E.push([i+32,j+32,1]);}
  jobs.push([t,E]);}
 return {F,jobs};
}
const valid=[];
for(let c of [0,1]){const Nx=c?[0,4,4,4]:[0,3,3,6], R=phys.filter(a=>String(a.K.slice(0,4))===String(Nx));let A=[];
 for(let x of R){const {F,jobs}=setup(x);if(x.Q.filter(k=>k===3).length>1&&!x.Q.slice(8).some(k=>k>=4))throw Error('multiple 3');
 if(x.Q.slice(8).some(k=>k>=4))continue;
 if(jobs.filter(([t,E])=>t<8).some(([t,E])=>E.some(([i,j,w])=>w===1&&Math.min(F[i],F[j])>1)))continue;
 A.push(x);}
 valid.push(A);
}
if(String(valid.map(x=>x.length))!=='0,384')throw Error('prune');
const key=x=>[x.P,x.Q,x.K].map(a=>a.join(',')).join(':');
let M=new Map(valid[1].map(x=>[key(x),x])),seen=new Set(),O=[];
for(let [z,x] of M){if(seen.has(z))continue;let orbit=new Set;
for(let f of maps(3).filter(g=>g.every((k,i)=>x.P[k]===x.P[i]&&x.K[k]===x.K[i])))for(let g of maps(2))for(let a=0;a<8;a++)for(let b=0;b<8;b++){
 let A={P:[],Q:[],K:[]};for(let i=0;i<32;i++){const j=i>>3,k=8*g[j]+(f[i&7]^(j&1?a:0)^(j&2?b:0));for(let s of ['P','Q','K'])A[s][k]=x[s][i];}
 const u=key(A);if(!M.has(u))throw Error('group');orbit.add(u);seen.add(u);}
 O.push({x,n:orbit.size});}
if(O.map(o=>o.n).sort().join()!=='192,192')throw Error('orbit');
let plane=null,Four=0;
for(let {x} of O){let {F,jobs}=setup(x),outer=jobs.filter(z=>z[0]>=8);if(outer.length!==6)throw Error('6');
 if(outer.every(([t,E])=>E.filter(z=>z[2]===1).every(([i,j])=>F[i]*F[j]===2))){
  let groups=Array.from({length:3},(_,j)=>new Set(F.map((x,i)=>x===2&&(i>>3)===(5+j)?i:null).filter(x=>x!==null)));
  if(groups.some(g=>g.size!==2))throw Error('source pairs');
  let edgeTypes=new Set;
  for(let [t,E] of outer){
   let B=E.filter(z=>z[2]===1),A=E.filter(([i,j,w])=>w===2&&F[i]*F[j]===4);
   if(B.length!==4||A.length!==2||A[0][0]===A[1][0])throw Error('four edges');
   let G=new Set(B.map(([i,j])=>F[i]===2?i:j)),ix=groups.map((V,i)=>[...V].every(v=>G.has(v))?i:-1).filter(i=>i>=0);
   if(ix.length!==2||G.size!==4||!groups.some(V=>V.has(A[0][1])&&V.has(A[1][1])&&A[0][1]!==A[1][1]))throw Error('common xor or mixed');
   edgeTypes.add(ix.join());
  }
  if(edgeTypes.size!==3)throw Error('xor support');Four++;
 }else plane=x;
}
if(Four!==1||!plane)throw Error('two types');
const S=setup(plane),D=S.F.map((v,i)=>v===2?i:-1).filter(x=>x>=0),outer=S.jobs.filter(a=>a[0]>=8);let planes=[];
for(let [t,E] of outer){
 let a=E.filter(([i,j,w])=>S.F[i]*S.F[j]===4),z=E.filter(([i,j,w])=>w===1&&S.F[i]*S.F[j]===1);
 let n1=a.filter(e=>e[2]===1);if(a.length!==3||n1.length!==1||z.length!==4)throw Error('plane type');
 const j=a.indexOf(n1[0]);a.push(...a.splice(j,1));
 planes.push({a,z,t});
}
const H=maps(4).filter(g=>mask(q0.map(x=>g[x]))===mask(q0)), A=[];
let count=0;let inds=planes.map(x=>x.a.map(([i,j])=>[D.indexOf(i),D.indexOf(j)])),gates=Array.from({length:9},(_,i)=>inds.filter(E=>Math.max(...E.flat())===i));
function ok(E){
 const sets=E.map(z=>span(z.map(x=>A[x])));
 return sets[0].some(x=>x&&sets.every(y=>y.includes(x)))&&span(E.flat().map(x=>A[x])).length===16;
}
const orbits=[];
function assign(used){
 if(A.length===9){count++;if(H.every(f=>{for(let i=0;i<9;i++)if(f[A[i]]!==A[i])return f[A[i]]>A[i];return true;}))orbits.push([...A]);return;}
 let i=A.length;for(let v of G)if(!(used>>v&1)){A.push(v);if(gates[i].every(ok))assign(used|1<<v);A.pop();}
}
assign(0);
if(count!==720||orbits.length!==10||H.length!==72)throw Error('direction totals');
const par=x=>pop(x)%2,anns=a=>T.slice(1).filter(u=>a.every(x=>!par(u&x)));
function phase(dirs){
 let off=Object.fromEntries(D.map((v,i)=>[v,dirs[i]])),live=S.F.map((v,i)=>v>0&&i!==32&&i!==4?i:-1).filter(v=>v>=0),idx=Object.fromEntries(live.map((v,i)=>[v,i]));
 let n=live.length*4,eq=[];
 function expr(role,form,rhs=0){
  let r=BigInt(rhs);for(let v of role)if(v!==4){if(idx[v]===undefined)throw Error('position');for(let j=0;j<4;j++)if(form>>j&1)r^=1n<<BigInt(1+4*idx[v]+j);}eq.push(r);
 }
 for(let [t,E] of S.jobs)if(t<8)for(let [i,j,w] of E)if(w===1){
  const d=off[S.F[i]===2?i:j];const u=anns([d&3]).find(f=>f<4),v=anns([d&12]).find(f=>!(f&3));
  expr([i,j,t],u,1);expr([i,j,t],v,1);
 }
 for(let {a,z} of planes){
   for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
    const r=[...a[i].slice(0,2),...a[j].slice(0,2)],ell=anns(r.map(x=>off[x]));if(ell.length!==1)throw Error('planes');expr(r,ell[0],1);}
   for(let [x,y] of z)for(let f of anns(a[2].slice(0,2).map(i=>off[i])))expr([x,y,...a[2].slice(0,2)],f,0);
 }
 const piv=[];let k=0;
 for(let j=1;j<=n;j++){let b=1n<<BigInt(j),i=eq.findIndex((a,t)=>t>=k&&(a&b));if(i<0)continue;[eq[k],eq[i]]=[eq[i],eq[k]];
  for(let z=k+1;z<eq.length;z++)if(eq[z]&b)eq[z]^=eq[k];
  piv.push(j);k++;
 }
 if(eq.slice(k).some(x=>x===1n))return null;
 let z=1n;
 for(let i=k-1;i>=0;i--){let x=eq[i]&z,h=0;while(x){x&=x-1n;h^=1;}if(h)z|=1n<<BigInt(piv[i]);}
 const loc=x=>x===4?0:Number((z>>BigInt(1+4*idx[x]))&15n);
 const A=[],B=[];
 S.F.forEach((v,i)=>{if(!v)return;const arr=i>=32?B:A,t=i%32;
  if(i===32){arr.push(...q0);return;}let p=loc(i);arr.push(t*16+p);if(v===2)arr.push(t*16+(p^off[i]));});
 if(A.length!==10||B.length!==31)throw Error('point sum');
 const L=Array(512).fill(0);for(let R of [A,B])for(let i=0;i<R.length;i++)for(let j=0;j<i;j++)L[R[i]^R[j]]++;
 for(let i of A)for(let j of B)L[i^j]+=2;
 let bad=L.slice(64,80).flatMap((q,i)=>q===2?[]:[[i,q]]);
 let gauge=span(S.F.map((v,i)=>v===1?i%32:0)).length;
 return {dim:n-k,gauge,bad};
}
let outcomes=orbits.map(phase).filter(x=>x);
console.log(JSON.stringify({prune:valid.map(x=>x.length),quot:O.map(o=>o.n),count,orbits:orbits.length,outcomes}));
if(outcomes.length!==6||outcomes.some(x=>x.dim!==25||x.gauge!==32||!x.bad.length))throw Error('phase');
