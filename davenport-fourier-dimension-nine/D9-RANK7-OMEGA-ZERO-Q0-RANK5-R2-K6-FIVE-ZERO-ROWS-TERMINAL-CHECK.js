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
 const K=R.filter(x=>String(x.M)==="2,2,2,4"&&[6,8].includes(x.N[0]));
 const generators=[[2,1,4,8],[1,2,8,4],[1,2,12,8],...[2,3].flatMap(b=>[0,1].map(a=>[1,2,4,8].map((x,i)=>i===b?x|(1<<a):x)))];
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

function k68Core(stop=Infinity){
 const Qs=[[0,1,2,3,4,8,16],[0,1,2,4,8,15,16]], O=[];
 const V=Array.from({length:32},(_,i)=>i);
 const req=x=>x<=2?0:Math.floor(x/3);
 const cost=x=>x.reduce((s,v)=>s+req(v),0);
 const key=x=>x.slice().sort((a,b)=>a-b).map(x=>String(x).padStart(2,"0")).join("");
 for(let Q of Qs){
 let G=rank5Aff(Q),R=V.filter(x=>!Q.includes(x)), base=Array(32).fill(0),H={},ans={},first={}, all=[];
 Q.forEach((v,i)=>{for(let j=0;j<i;j++)base[v^Q[j]]++;});
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){
  let A=[R[i],R[j]], W=base.slice();
  if(G.some(({F,o})=>key(A.map(v=>F[v]^o))<key(A)))continue;
  const G1=G.filter(({F,o})=>key(A.map(v=>F[v]^o))===key(A));
  W[A[0]^A[1]]++;
  for(let x of A)for(let y of Q)W[x^y]+=2;
  if(cost(W)>8)continue;
  const S=V.filter(d=>!Q.some(q=>[...Q,...A].some(p=>q^p^d?false:true)));
  for(let s=0;s<S.length;s++)for(let t=s;t<S.length;t++){
    let d=S[s],e=S[t],G=[0,d,e,d^e], m=V.filter(x=>!Q.some(q=>G.includes(x^q)));
    if(G1.some(({F})=>key([F[d],F[e]])<key([d,e])))continue;
    const G2=G1.filter(({F})=>key([F[d],F[e]])===key([d,e]));
    let R0=Array(32).fill(2),R1=R0.slice();
    for(let x of Q){R0[x]-=2;R0[x^d]-=2;R1[x]-=2;R1[x^e]-=2;}
    for(let x of A){R0[x]--;R0[x^d]--;R1[x]--;R1[x^e]--;}
    if(R0.some(x=>x<0)||R1.some(x=>x<0))throw Error("partial base");
    W[d]++;W[e]++;
    if(cost(W)<=8){
     for(let i=0;i<m.length;i++)for(let j=i+1;j<m.length;j++)for(let k=j+1;k<m.length;k++)for(let l=k+1;l<m.length;l++){
      let C=[m[i],m[j],m[k],m[l]], L=C.flatMap((x,i)=>C.slice(0,i).map(y=>x^y));
      if(G2.some(({F,o})=>key(C.map(v=>F[v]^o))<key(C)))continue;
      let a=R0.slice(),b=R1.slice();for(let x of C){a[x]--;a[x^e]--;b[x]--;b[x^d]--;}
      if(a.some(x=>x<0)||b.some(x=>x<0))continue;
      L.forEach(x=>W[x]++);
      let r=cost(W);if(r<=8){
       let id=[d===e?"same":"diff",r];H[id]=(H[id]??0)+1;first[id]??={A,C,d,e,need:r};
       if(all.length<stop)all.push({A,C,d,e,r,R0:a,R1:b,W:W.slice()});
      }
      L.forEach(x=>W[x]--);
     }
    }
    W[d]--;W[e]--;
  }
 }
 O.push({H,first,all});
 }
 return O;
}
function k6rows(){
 const cache=new Map(), F=Array.from({length:32},(_,a)=>Array.from({length:32},(_,i)=>([1,2,4,8,16].filter(x=>x&i&a).length%2)?-1:1));
 function row(a,b,d,c,q,f){
  let key=[a,b,d,c,q,f].join();if(cache.has(key))return cache.get(key);
  let E=new Set(), Y=f?[1,-1]:[0];
  for(let s1 of [-1,1])for(let s2 of [-1,1])for(let t1 of [-3,-1,1,3])for(let t2 of [-3,-1,1,3])
  for(let y1 of Y)for(let y2 of Y)for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++)for(let w=-1;w<=1;w++){
   if(2*b*t1+2*d*s1+4*c*u+s2*y1+t2*y2+2*v*w)continue;
   if(2*b*s2+2*d*t2+4*c*v+t1*y1+s1*y2+2*u*w)continue;
   for(let l=-1;l<=1;l++){
    if((8*a+2*q)*w+8*b*y2+8*d*y1+8*c*l+t1*t2+s1*s2)continue;
    if(2*b*(q+a)+2*d*c+s1*u+t2*v+2*(l*y1+y2*w))continue;
    if(2*d*(q+a)+2*b*c+t1*u+s2*v+2*(l*y2+y1*w))continue;
    E.add(2+t1*t1+t2*t2+4*(u*u+v*v+l*l+w*w+y1*y1+y2*y2));
   }
  }
  cache.set(key,E);return E;
 }
 const fs=(S,k)=>F[k]&&S.reduce((s,v)=>s+F[k][v],0);
 let O=[];
 const Qs=[[0,1,2,3,4,8,16],[0,1,2,4,8,15,16]];
 for(let {all} of k68Core()){
  const Q=Qs[O.length];
  let N=0,passed=0,first,sum=all.filter(x=>x.r<=6).length,survive=[];
  for(let e of all.filter(x=>x.r<=6)){
   const {A,C,W}=e,b1=e.d,b2=e.e;
   for(let f=1;f<32;f++){
    W[f]+=2;
    let K=W.map(v=>Math.floor(v/3)), r=K.reduce((s,v)=>s+v,0);
    if(r<=6){
     N++;
     let ok=true;let Ks=K.flatMap((v,i)=>v?[[i,v]]:[]);
     for(let l=1;l<32;l++){
      let a=fs(A,l)/2, b=(1+F[l][b1])/2,d=(1+F[l][b2])/2,c=fs(C,l)/2,q=fs(Q,l),p=(1+F[l][f])/2;
      let base=4*(a*a+b*b+d*d+c*c)+q*q+8*a*q, h=Ks.reduce((s,[x,v])=>s+F[l][x]*v,0);
      if(![...row(a,b,d,c,q,p)].some(u=>{let z=(base+u-37)/6;return Number.isInteger(z)&&Math.abs(z-h)<=6-r&&(6-r-(z-h))%2===0;})){ok=false;break;}
     }
     if(ok){passed++;first??={A,C,b1,b2,f,r};survive.push({A,C,b1,b2,f,r});}
    }
    W[f]-=2;
   }
  }
  O.push({sum,N,passed,first,survive});
 }
 return O;
}
const P=r2O(gate(4).out).find(e=>e.k===6);
const Q=[7,0,0,0,0,3,1,4,0,1,3,4,2,2,2,2],D=[6,0,0,6,0,3,1,4,0,1,3,4,4,2,2,0];
if(P.reps.length!==1||P.reps[0].n!==96||String(P.reps[0].a.Q)!==String(Q)||String(P.reps[0].a.D)!==String(D))throw Error(JSON.stringify(P));
const O=k6rows();if(String(O.map(x=>[x.sum,x.N,x.passed]))!=="1322,11501,0,74,358,0")throw Error(JSON.stringify(O));
console.log(JSON.stringify({profile:P.reps[0].a,O},null,2));