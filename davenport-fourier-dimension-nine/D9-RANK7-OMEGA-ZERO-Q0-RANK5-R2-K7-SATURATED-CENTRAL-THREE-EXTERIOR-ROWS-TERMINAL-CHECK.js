function rows(p,k){
 const R=[];
 for(let a=-8;a<=8;a+=2)for(let b=-8;b<=8;b+=2)for(let c=-8;c<=8;c+=2){
  if(a*a+b*b+c*c!==37+6*(2*k-12)-p*p-28*p-49)continue;
  const K=[((2*p+7)*a+b*c)/3,((2*p+7)*b+a*c)/3,((2*p+7)*c+a*b)/3];
  if(K.every(x=>Number.isInteger(x)&&Math.abs(x)<=8))R.push([a,b,c,...K]);
 }return R;
}
function paired(R){
 let out=[];
 for(const a of R)for(const b of R){
  let x=a.map((u,j)=>(u+b[j])/2),y=a.map((u,j)=>(u-b[j])/2);
  if([...x,...y].every(v=>v%2===0&&Math.abs(v)<=4))out.push([...x,...y]);
 }return out;
}

function gate(n){
const w=(x,i)=>((x&i)^((x&i)>>1))&1?-1:1;
const comp=(m,i=0,t=[],R=[])=>{if(i===n-1){R.push([...t,m]);return R;}for(let v=0;v<=m;v++)comp(m-v,i+1,[...t,v],R);return R;};
const spec=x=>Array.from({length:n-1},(_,j)=>x.reduce((s,v,i)=>s+v*w(j+1,i),0));
let RR={},out=[],counts={},rowsCost=0;
for(let M of comp(10)){
 if(M[0]>7 || M[0]<0)continue;
 let p=spec(M);if(p.some(x=>x===-10||x===10))continue;
 for(let N of comp(12)){
 let z=spec(N),L=[];
 if(p.some((v,i)=>z[i]===12?v!==2:v>0))continue;
 let A=2*(128/n-1)+3*N[0]-21-(M[0]*(M[0]-1)/2)-14*M[0];
 if(A<0||N.some((v,i)=>i&&v===0&&7*M[i]>128/n))continue;
 if(M.slice(1).reduce((s,v)=>s+v*(v-1)/2,0)>A)continue;
 for(let i=0;i<n-1;i++){let key=p[i]+","+z[i];L.push(RR[key]??=rows(p[i],(z[i]+12)/2));}
 if(L.some(a=>!a.length))continue;
 let W=Array.from({length:n},(_,i)=>Array.from({length:n-1},(_,j)=>w(j+1,i)));
 let pool=[];
 for(let a of L[0])for(let b of n===2?[[]]:L[1])for(let c of n===2?[[]]:L[2]){
  let B= n===2?[a]:[a,b,c];
  let inv=Array.from({length:6},(_,j)=>W.map(r=>(8+B.reduce((s,v,i)=>s+v[j]*r[i],0))/n));
  if(inv.some(x=>x.some(v=>!Number.isInteger(v)||v<0)))continue;
  pool.push(inv);
 }
 if(pool.length){
 let key=M[0]+","+N[0];counts[key]=(counts[key]??0)+1;
 out.push({M,N,sz:pool.length,inv:pool[0],pool});
 }
 }
}
return {counts,out};
}

function r2O(R){
 const K=R.filter(x=>String(x.M)==="2,2,3,3"&&x.N[0]===7);
 const generators=[[1,3,4,8],[1,2,8,4],[1,2,12,8],...[2,3].flatMap(b=>[0,1].map(a=>[1,2,4,8].map((x,i)=>i===b?x|(1<<a):x)))];
 function events({P,Q,D}){
  let O=[];for(let t=1;t<16;t++)if(!D[t]){
   let E=[];for(let [n,A,B] of [["M",P,Q],["P",P,P],["Q",Q,Q]]) for(let i=0;i<16;i++)if(A[i]&&B[i^t]&&(n==="M"||i<(i^t)))E.push([n,i,i^t,A[i],B[i^t]]);
   O.push([t,E]);
  }return O;
 }
 return K.map(({M,N,pool})=>{
  const k=N[0],P=[...M,...Array(12).fill(0)], flat=P=>P.flat();
  let T=pool.map(a=>({P,Q:[7,0,0,0,...flat(a.slice(0,3))],D:[...N,...flat(a.slice(3))]}));
  const key=({Q,D})=>Q.join()+":"+D.join(), map=new Map(T.map(x=>[key(x),x])),seen=new Set(), reps=[];
  for(let [b,a] of map){
   if(seen.has(b))continue;seen.add(b);let S=[a];
   for(let j=0;j<S.length;j++)for(let g of generators){
    let Q=[],D=[];for(let i=0;i<16;i++){let x=g.reduce((s,v,t)=>s^(i>>t&1?v:0),0);Q[x]=S[j].Q[i];D[x]=S[j].D[i];}
    let id=key({Q,D});if(!map.has(id))throw Error('closure');
    if(!seen.has(id)){seen.add(id);S.push(map.get(id));}
   }
   reps.push({n:S.length,a,E:events(a)});
  }
  return {k,reps};
 });
}
function rank5Aff(Q){
 const G=[];
 function go(p,L){
  if(L.length){for(let v of L)go([...p,v],L.filter(x=>x!==v));return;}
  let A=Q.map(x=>x^Q[0]),B=p.map(x=>x^p[0]), F=Array(32).fill(null);F[0]=0;
  for(let i=1;i<7;i++)for(let x=0;x<32;x++)if(F[x]!==null){let y=x^A[i],v=F[x]^B[i];if(F[y]!==null&&F[y]!==v)return;F[y]=v;}
  if(new Set(F).size===32)G.push({F,o:p[0]^F[Q[0]]});
 }
 go([],Q);return G;
}

function k7core(){
 const Qs=[[0,1,2,3,4,8,16],[0,1,2,4,8,15,16]], O=[];
 const V=Array.from({length:32},(_,i)=>i), M=[7,1,2,2];
 const key=x=>x.slice().sort((a,b)=>a-b).map(x=>String(x).padStart(2,"0")).join("");
 const df=S=>S.flatMap((x,i)=>S.slice(0,i).map(y=>x^y));
 const cx=(S,T,w=1)=>S.flatMap(s=>T.flatMap(t=>Array(w).fill(s^t)));
 for(let Q of Qs){
  const G=rank5Aff(Q), R=V.filter(x=>!Q.includes(x)), base=df(Q), H={};let all=[];
  for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){
   let A=[R[i],R[j]];
   if(G.some(({F,o})=>key(A.map(v=>F[v]^o))<key(A)))continue;
   const G1=G.filter(({F,o})=>key(A.map(v=>F[v]^o))===key(A));
   let W0=[...base,...df(A),...cx(Q,A,2)], c0=Array(32).fill(0);
   W0.forEach(x=>c0[x]++);
   if(c0.reduce((s,v)=>s+Math.floor(v/3),0)>7)continue;
   for(let d=1;d<32;d++){
    if(G1.some(({F})=>F[d]<d))continue;
    const G2=G1.filter(({F})=>F[d]===d), B=[0,d];
    for(let b=1;b<32;b++)for(let c=b+1;c<32;c++){
     let C=[0,b,c], ID=key(C);
     if(G2.some(({F})=>C.some(z=>key(C.map(x=>F[x^z]))<ID)))continue;
     let W=Array.from({length:4},()=>Array(32).fill(0));
     const L=[[...W0,...df(B),...df(C)],[...cx(Q,B,2),...cx(A,B)],[...cx(Q,C,2),...cx(A,C)],cx(B,C)];
     L.forEach((v,i)=>v.forEach(x=>W[i][x]++));
     const z=W.map(r=>r.reduce((s,v)=>s+Math.floor(v/3),0));
     if(z.some((v,i)=>v>M[i]))continue;
     let D=[];
     function go(j){
      if(D.length===3){
       let id=z.join();H[id]=(H[id]??0)+1;
       all.push({A,B,C,D:D.slice(),W:W.map(x=>x.slice()),need:z.slice()});return;
      }
      for(let x=j;x<=32-(3-D.length);x++){
       let L=[D.map(v=>x^v),C.map(v=>x^v),B.map(v=>x^v),[...Q.flatMap(v=>[x^v,x^v]),...A.map(v=>x^v)]];
       L.forEach((r,i)=>r.forEach(v=>{z[i]+=Math.floor(++W[i][v]/3)-Math.floor((W[i][v]-1)/3);}));
       if(z.every((v,i)=>v<=M[i])){D.push(x);go(x+1);D.pop();}
       L.forEach((r,i)=>r.forEach(v=>{z[i]+=Math.floor(--W[i][v]/3)-Math.floor((W[i][v]+1)/3);}));
      }
     }
     go(0);
    }
   }
  }
  O.push({H,all});
 }
 return O;
}
function k7spec(){
 const P=[-2,0,2], R=[-3,-1,1,3],F=Array.from({length:32},(_,a)=>Array.from({length:32},(_,i)=>([1,2,4,8,16].filter(x=>x&i&a).length%2)?-1:1));
 const Qs=[[0,1,2,3,4,8,16],[0,1,2,4,8,15,16]];
 const O=k7core();let total=0,survive=[],fail={};
 for(let j=0;j<2;j++)for(let {A,B,C,D,W,need} of O[j].all){
  const Q=Qs[j], K=W.map(r=>r.map(v=>Math.floor(v/3))), star=(x,k)=>x.reduce((s,v)=>s+F[k][v],0);
  let ok=true;total++;
  for(let l=1;l<32;l++){
   let [a,b,c,d,q]=[A,B,C,D,Q].map(x=>star(x,l)), [h0,h1,h2,h3]=K.map(r=>r.reduce((s,v,k)=>s+v*F[l][k],0));
   let E0=q*q+a*a+b*b+c*c+d*d+4*a*q, L1=3*h1-2*b*q-a*b-c*d,L2=3*h2-2*c*q-a*c-b*d,L3=3*h3-2*d*q-a*d-b*c;
   let yes=false, cnt=0;
   J: for(let u of P)for(let v=-6;v<=6;v+=2)for(let s of [-1,1])for(let S of [-1,1])for(let t of R)for(let T of R)for(let x of P)for(let y of P)for(let w of P)for(let z of P){
    if(2*c*u+2*d*v+s*w+t*z+x*S+y*T)continue;
    if(2*c*v+2*d*u+s*z+t*w+x*T+y*S)continue;
    if((2*a+q)*u+2*b*v+s*S+t*T+x*w+y*z)continue;
    if(u*v+s*t+x*y+w*z+S*T!==L1||s*x+t*y+w*S+z*T!==L2||s*y+t*x+w*T+z*S!==L3)continue;
    let N=E0+u*u+v*v+s*s+t*t+x*x+y*y+w*w+z*z+S*S+T*T;
    let h=(N-37)/6,e=7-need[0];
    if(Number.isInteger(h)&&Math.abs(h-h0)<=e&&(e-(h-h0))%2===0){yes=true;break J;}
   }
   if(!yes){ok=false;fail[l]=(fail[l]??0)+1;break;}
  }
  if(ok)survive.push({A,B,C,D,need});
 }
 return {total,survive,fail};
}
const P=r2O(gate(4).out)[0], Q=[7,0,0,0,0,0,2,6,1,3,2,2,2,2,1,3], D=[7,1,2,2,0,0,0,8,1,3,2,2,2,2,1,3];
if(P.reps.length!==1||P.reps[0].n!==48||String(P.reps[0].a.Q)!==String(Q)||String(P.reps[0].a.D)!==String(D))throw Error(JSON.stringify(P));
const F=k7core(), O=k7spec();
if(JSON.stringify(F[0].H)!=='{"6,1,2,2":10,"7,1,2,2":6}'||F[1].all.length||O.total!==16||O.survive.length||JSON.stringify(O.fail)!=='{"1":16}')throw Error(JSON.stringify({F: F.map(x=>x.H),O}));
console.log(JSON.stringify({P:P.reps[0].a,F:F.map(x=>x.H),O},null,2));