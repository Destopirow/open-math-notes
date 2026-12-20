'use strict';
const seq=n=>Array.from({length:n},(_,i)=>i);
const wt=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
const sum=A=>A.reduce((s,v)=>s+v,0), d3=v=>Math.floor(v/3);
const pair=(S,f)=>{for(let i=1;i<S.length;i++)for(let j=0;j<i;j++)f(S[i]^S[j]);};
function fill(U,n,accept,visit,A=[],i=0){
 if(!accept(A))return;
 if(A.length===n){visit(A);return;}
 for(let j=i;j<=U.length-n+A.length;j++){A.push(U[j]);fill(U,n,accept,visit,A,j+1);A.pop();}
}
const Q=seq(7).map(i=>1<<i),odd=seq(128).filter(x=>wt(x)&1),even=seq(128).filter(x=>!(wt(x)&1));
const qd=new Uint8Array(128);pair(Q,t=>qd[t]++);
const order=A=>[...A].sort((a,b)=>a-b);
const key=A=>order(A).reduce((s,x)=>128*s+x,0); // r<=4, exact Number keys
const xor=(A)=>A.reduce((s,v)=>s^v,0),DX=A=>A.reduce((r,n,i)=>n%2?r^i:r,0);
const budget=A=>A.reduce((s,v)=>s+d3(v),0);
function al(A){const L=qd.slice();pair(A,t=>L[t]++);for(let x of A)for(let q of Q)L[x^q]+=2;return L;}
function rotations(){
 const ans=[];
 function gen(p,V){
  if(V.length){for(let j=0;j<V.length;j++)gen([...p,V[j]],V.filter((_,k)=>k!==j));return;}
  const row=new Uint8Array(128);
  for(let i=1;i<128;i++){const t=i&-i;row[i]=row[i^t]|1<<p[31-Math.clz32(t)];}
  ans.push(row);
 }gen([],seq(7));return ans;
}
const ROT=rotations();
function compact(r,maximum){
 const raw=new Map, partial=[];
 for(const a of [7,31]){
  let count=0;
  fill(odd.filter(x=>x!==a&&wt(x)>=wt(a)),r,A=>budget(al(A))<=maximum,A=>{raw.set(key(A),[...A]);count++;},[a]);
  partial.push(count);
 }
 const reps=[];
 while(raw.size){
  const A=raw.values().next().value,L=al(A);
  reps.push({A,L,c:budget(L)});
  for(const z of ROT)raw.delete(key(A.map(x=>z[x])));
 }
 return {reps,partial};
}
function roles(r){
 const p=2*r-10,vals=seq(9).map(i=>2*i-8),out={};
 for(let k=0;k<=12;k++){
  if(k===12&&p!==2)continue; // previously audited real w=0 removes exceptional p=-6
  const zz=2*k-12;
  for(let a of vals)for(let b of vals)for(let c of vals){
   const s=[a,b,c];
   if(p*p+28*p+49+a*a+b*b+c*c!==37+6*zz)continue;
   const T=s.map((v,i)=>((2*p+7)*v+s[(i+1)%3]*s[(i+2)%3])/3);
   if(T.some(v=>!Number.isInteger(v)||v%2||Math.abs(v)>8))continue;
   (out[k]??=[]).push({c:s,kappa:T});
  }
 }
 return out;
}
function types(rows){
 const T=new Set;
 for(const {c} of rows){
  const key=c.map(x=>Math.abs(x)).sort((a,b)=>b-a).map(x=>[4-x/2,4+x/2].join('/')).join(',');
  T.add(key);
 }
 return [...T];
}
function isMinTranslation(B){
 for(const x of B){
  const A=order(B.map(y=>y^x));
  for(let i=0;i<A.length;i++){if(A[i]<B[i])return false;if(A[i]>B[i])break;}
 }return true;
}
function joint(rep,r,k){
 const {A,L,c}=rep, need=10-r, h=12-k;
 const X=L.slice(),Y=new Uint8Array(128),B=[0];
 const a0=A.map(x=>x), q0=Q.slice();
 let c0=c,c1=0,nodes=0,unquotiented=0;
 const yes=[];
 let mn=null;
 if(r===2){
  const fixes=ROT.filter(z=>A.every(x=>A.includes(z[x])));
  mn=seq(128).map(x=>fixes.reduce((m,z)=>Math.min(m,z[x]),128));
 }
 function advance(x,sign){
  for(const a of a0){const t=x^a;c1+=d3(Y[t]+sign)-d3(Y[t]);Y[t]+=sign;}
  for(const q of q0){const t=x^q;c1+=d3(Y[t]+2*sign)-d3(Y[t]);Y[t]+=2*sign;}
  for(const b of B){const t=x^b;c0+=d3(X[t]+sign)-d3(X[t]);X[t]+=sign;}
 }
 for(const a of A)Y[a]++;
 for(const q of Q)Y[q]+=2;
 c1=budget(Y);
 function walk(L,d){
  nodes++;
  if(B.length===need){
   unquotiented++;
   if(isMinTranslation(B))yes.push({A,B:[...B],cost:[c0,c1],X:[...X],Y:[...Y]});return;
  }
  for(let j=0,n=L.length-(need-B.length);j<=n;j++){
   const x=L[j],Xmin=B.length===1&&mn?mn[x]:d;
   if(B.length===1&&mn&&Xmin!==x)continue;
   let y0=c0,y1=c1;
   for(const b of B)if(X[x^b]%3===2)++y0;
   if(y0>k)continue;
   for(const q of Q)if(Y[x^q]%3!==0)++y1;
   for(const a of A)if(Y[x^a]%3===2)++y1;
   if(y1>h)continue;
   // For r2 the future candidate pool is the induced clique neighborhood
   // of the current point at the fixed global-minimum stabilizer level.
   const V=L.slice(j+1).filter(t=>!mn||(mn[t]>=Xmin&&mn[t^x]>=Xmin));
   if(V.length<need-B.length-1)continue;
   advance(x,1);B.push(x);
   if(c0!==y0||c1!==y1)throw Error('wrong dynamic increment');
   walk(V,Xmin);
   B.pop();advance(x,-1);
  }
 }
 if(c1<=h)walk(even.slice(1),0);
 return {yes,nodes,unquotiented};
}
const direction=even.slice(1);
function physicalResidual(record,k){
 if(record.cost.join()!==[k,12-k].join())throw Error('budgets not both saturated');
 const V=record.X.map(d3),U=record.Y.map(d3);
 const D0=direction.map(x=>2+3*V[x]-record.X[x]),D1=odd.map(x=>2+3*U[x]-record.Y[x]);
 if([...D0,...D1].some(v=>v<0))throw Error('negative residual');
 return {D0,D1,outerXor:DX(U)};
}
function availableProfile(A,B,{D0,D1}){
 const X=new Uint8Array(128),Y=new Uint8Array(128);
 pair(A,t=>X[t]++);pair(B,t=>X[t]++);
 for(let a of A)for(let b of B)Y[a^b]++;
 if(direction.some((t,j)=>X[t]>D0[j])||odd.some((t,j)=>Y[t]>D1[j]))return null;
 return direction.map(x=>X[x]).concat(odd.map(x=>Y[x]));
}
function listPairs(C,a,b){
 const pos0=direction.filter((x,i)=>C.D0[i]>0),pos1=odd.filter((x,i)=>C.D1[i]>0),
       P1=new Set(pos1), table=new Set;
 let anchored=0;
 fill(pos0,a,X=>availableProfile(X,[],C)!==null,X=>{
  const V=pos1.filter(y=>X.every(x=>P1.has(x^y)));
  fill(V,b,Y=>availableProfile(X,Y,C)!==null,Y=>{
   anchored++;const x=availableProfile(X,Y,C);if(!x)throw Error('lost true fit');table.add(x.join());
  });
 },[0]);
 return {n:table.size,anchored};
}
function verify(r){
 const R=roles(r),ks=Object.keys(R).map(Number), {reps,partial}=compact(r,Math.max(...ks)),O=[];
 for(const k of ks){
  let A=0,nodes=0,named=0,raw=0,terminals=[];
  const TP=types(R[k]);
  for(const h of reps){
   if(h.c>k)continue;A++;
   const ans=joint(h,r,k);nodes+=ans.nodes;named+=ans.yes.length;raw+=ans.unquotiented;
   for(const record of ans.yes){
    const C=physicalResidual(record,k), row={A:record.A,B:record.B,lower:record.cost,outerXor:C.outerXor};
    if(r===4&&k===8&&C.outerXor){ // all P and Q known half masses are even
     if(C.outerXor!==12||TP.join()!=='0/8,4/4,4/4')throw Error('unexpected XOR gate');
    }else{
     const sizes=(r===2?[[2,6]]:k===4?[[2,6],[4,4]]:k===7?[[1,7],[2,6],[4,4]]:[[4,4]]);
     row.fit=sizes.map(([a,b])=>listPairs(C,a,b));
     if(r===2?row.fit[0].n!==0:k===4?row.fit.some(e=>e.n!==0):k===7?row.fit.map(e=>e.n).join()!=='4,0,0':row.fit[0].n!==0)throw Error('unexpected pair result '+JSON.stringify(row));
    }
    terminals.push(row);
   }
  }
  O.push({k,A,named,raw,nodes,types:TP,terminals});
 }
 return {r,ks,partial,O};
}
const allRoles=Object.fromEntries(seq(7).slice(1).map(r=>[r,Object.keys(roles(r)).map(Number)]));
if(JSON.stringify(allRoles)!=='{"1":[],"2":[4,5],"3":[0,1,2,3,5],"4":[3,4,6,7,8,10],"5":[7,8,9,11],"6":[12]}')throw Error('unexpected sign rows '+JSON.stringify(allRoles));
console.log(JSON.stringify({allRoles}));
const ans=[4,3,2].map(verify);
const c=ans.map(x=>x.O.map(y=>y.named).join()).join(';'),z=ans.map(x=>x.O.map(y=>y.A).join()).join(';');
if(c!=='0,1,0,1,3,0;0,0,0,0,0;1,0'||z!=='0,1,11,19,48,122;0,0,1,3,13;6,7')throw Error(JSON.stringify(ans));
console.log(JSON.stringify({ans}));
