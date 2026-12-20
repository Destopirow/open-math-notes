const phys=require('./AUDIT-D9-41-10-31-P-RANK7-OMEGA-ZERO-Q0-RANK4-COMMON-PLANE.js');
'use strict';
const grid=[5,6,7,9,10,11,13,14,15],qG=[0,1,2,3,4,8,12],qN=[0,1,2,3,4,5,8],T=Array.from({length:16},(_,i)=>i),pop=x=>{let s=0;while(x){x&=x-1;s++;}return s;};
const mask=a=>a.reduce((s,x)=>s|1<<x,0),sub=(m,a)=>a.every(x=>m>>x&1);
function maps(d){const G=[];let a=[],L=Array.from({length:1<<d},(_,i)=>i);function go(Sp){if(a.length===d){G.push(L.map(x=>a.reduce((z,v,i)=>z^((x>>i&1)?v:0),0)));return;}
 for(let x=1;x<L.length;x++)if(!Sp.includes(x)){a.push(x);go([...Sp,...Sp.map(t=>t^x)]);a.pop();}}
go([0]);return G;}
const key=x=>x.Q.join(',')+':'+x.K.join(',')+':'+x.P.join(',');
function quotientOrbits(A){
 const M=new Map(A.map(x=>[key(x),x])),seen=new Set(),out=[];
 for(let [s,x] of M){if(seen.has(s))continue;
  const js=maps(3).filter(g=>g.every((z,i)=>x.P[z]===x.P[i]&&x.K[z]===x.K[i]));const v=maps(2);let orbit=new Set();
  for(let f of js)for(let g of v)for(let a=0;a<8;a++)for(let b=0;b<8;b++){
   let Q=[],K=[],P=[];for(let i=0;i<32;i++){let j=i>>3,k=8*g[j]+(f[i&7]^(j&1?a:0)^(j&2?b:0));Q[k]=x.Q[i];K[k]=x.K[i];P[k]=x.P[i];}
   let z=key({Q,K,P});if(!M.has(z))throw Error('not invariant');orbit.add(z);seen.add(z);
  }out.push({x,n:orbit.size});
 }
 return out;
}
function tags(x){
 let F=[...x.P,...x.Q],jobs=[];for(let t=1;t<32;t++)if(!x.K[t]){let E=[];for(let i=0;i<32;i++){
   let j=i^t;if(F[i]&&F[j+32])E.push([i,j+32,2]);
   if(i<j&&F[i]&&F[j])E.push([i,j,1]);
   if(i<j&&F[i+32]&&F[j+32])E.push([i+32,j+32,1]);}
  jobs.push([t,E]);}
 return {F,jobs};
}
const diff=q=>T.map(t=>t?q.reduce((s,x,i)=>s+q.slice(0,i).includes(x^t),0):0);
const allShapes=[[],[[0]],[],[],[]];
for(let m=1;m<(1<<16);m+=2){const n=pop(m);if(n<2||n>4)continue;let a=T.filter(x=>m>>x&1);if(a.some(y=>mask(a.map(x=>x^y))<m))continue;
 allShapes[n].push(a);}
const bitcat=(A,B)=>A[0]&B[1]||A[1]&B[0]?null:[A[0]|B[0],A[1]|B[1]|(A[0]&B[0])];
const shapeName=a=>a.join('.');
const PC=new Map();
function placements(a,b,w,Z){const k=[shapeName(a),shapeName(b),w,Z].join();if(PC.has(k))return PC.get(k);
 let hist=T.map(()=>0);for(let x of a)for(let y of b)hist[x^y]+=w;const ans=[];
 if(!hist.some(x=>x>2)){
  const C=T.filter(x=>hist[x]>0),D=T.filter(x=>hist[x]>1),seen=new Set();
  for(let t of T){let A=mask(C.map(x=>x^t)),B=mask(D.map(x=>x^t)),s=A+':'+B;if((A&Z)!==A||seen.has(s))continue;seen.add(s);ans.push([A,B]);}
 }
 PC.set(k,ans);return ans;
}
function packing(bits,lists,central){
 const L=lists.sort((a,b)=>a.length-b.length);let front=[[0,0]];
 for(let i=0;i<L.length;i++){
  const z=new Map(),l=i===0&&!central?L[i].slice(0,1):L[i];
  for(let U of front)for(let V of l){let W=bitcat(U,V);if(W)z.set(W.join(),W);}
  front=[...z.values()];if(!front.length)return false;
 }return front.some(a=>a[1]===bits);
}
function shapeSolve(x,q,def,fullPacking){
 const {F,jobs}=tags(x),bound=diff(q).map((u,i)=>i?2-u+3*def.filter(t=>t===i).length:0);if(bound.some(x=>x<0))return [0,0];
 const available=65535^mask(q),v=F.map((x,i)=>i!==32&&x>1?i:-1).filter(x=>x>=0),jobs1=jobs.map(([t,E])=>{
  if(t>=8)return [65535,E,0];
  const mixed=E.filter(y=>y[2]===2);if(mixed.length!==1||mixed[0][1]!==32||F[mixed[0][0]]!==1)throw Error('bad central');
  return [available,E.filter(y=>y[2]===1),1];
 });
 const restrictions=jobs1.flatMap(([cap,E,mode])=>E.map(([a,b,w])=>[a,b,w,cap]));const Q={};
 for(let i of v){if(!allShapes[F[i]])throw Error('shape size');
  Q[i]=allShapes[F[i]].map(a=>({a,D:diff(a)})).filter(({a,D})=>D.every((u,j)=>u<=bound[j])&&restrictions.every(([z,b,w,C])=>z===i&&F[b]===1||b===i&&F[z]===1?placements(a,[0],w,C).length:true));}
 const links=new Map();for(let [a,b,w,c] of restrictions)if(F[a]>1&&F[b]>1){let l=links.get(a)??[];l.push([b,w,c]);links.set(a,l);l=links.get(b)??[];l.push([a,w,c]);links.set(b,l);}
 const order=v.sort((a,b)=>Q[a].length-Q[b].length||(links.get(b)?.length??0)-(links.get(a)?.length??0));
 const A={};let came=0,win=0;
 function back(i){
  if(i===order.length){if(bound.some(x=>x))throw Error('budget equality');came++;
   if(fullPacking&&jobs1.every(([bits,E,central])=>packing(bits,E.map(([i,j,w])=>placements(A[i]??[0],A[j]??[0],w,bits)),central)))win++;return;}
  const j=order[i];for(let {a,D} of Q[j]){
   if(D.some((x,t)=>x>bound[t])||(links.get(j)??[]).some(([z,w,C])=>A[z]&&!placements(a,A[z],w,C).length))continue;
   A[j]=a;for(let t=1;t<16;t++)bound[t]-=D[t];back(i+1);for(let t=1;t<16;t++)bound[t]+=D[t];delete A[j];
  }
 }
 back(0);return [came,win];
}
function k1(A){
 const O=quotientOrbits(A);return O.map(({x,n})=>{
  const q=x.K.slice(0,4).join();let K=[],all=q==='1,2,3,6';
  for(let [S,t] of [[qG,1],[qG,5],[qN,1]])K.push(shapeSolve(x,S,[t],all));return {n,q,K};});
}
let aff;
function DS(q,k){
 aff??=maps(4);const a=aff.filter(f=>T.some(t=>mask(q.map(x=>f[x]^t))===mask(q)));let R=[];
 function add(z,l){if(z.length===k){if(q===qN&&!z.includes(1))return;let zz=z.join(',');if(a.every(f=>f.length&&z.map(x=>f[x]).sort((a,b)=>a-b).join(',')>=zz))R.push(z);return;}
 for(let x=l;x<16;x++)add([...z,x],x);}
 add([],1);if(a.length!==(q===qN?48:72))throw Error('sym size');return R;
}
function k23(A,k){
 let O=quotientOrbits(A),stats=[];
 for(let q of [qG,qN]){let def=DS(q,k);
 for(let {x,n} of O){let leaves=0;for(let D of def){let s=shapeSolve(x,q,D,false);leaves+=s[0];}stats.push([k,n,def.length,leaves]);}}
 return stats;
}
let one=k1(phys.filter(x=>x.K[0]===1)),two=k23(phys.filter(x=>x.K[0]===2),2),three=k23(phys.filter(x=>x.K[0]===3),3);
console.log(JSON.stringify({one,two,three}));
if(two.concat(three).some(x=>x[3])||two.concat(three).reduce((s,x)=>s+x[2],0)!==79||one.length!==4||one.some(x=>x.K.some((r,i)=>x.q!=='1,2,3,6'||i===2?r[0]!==0:r[1]!==0)))throw Error('packing');
