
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
  const S=V.filter(d=>!Q.some(q=>[...Q,...A].some(p=>(q^p)===d)));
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
function k8pairTest(sel,limit){
 const dims=k68Core().map(x=>({...x,all:x.all.filter(a=>!sel||sel.some(e=>[a.A,a.C,a.d,a.e].flat().join()===[e.A,e.C,e.d,e.e].flat().join()))}));
 const V=Array.from({length:32},(_,i)=>i);
 const req=x=>x<=2?0:Math.floor(x/3);
 const ld=(w,L)=>{let r=0;for(let x of L)r+=req(++w[x])-req(w[x]-1);return r;};
 const ud=(w,L)=>{for(let x of L)w[x]--;};
 const df=C=>C.flatMap((x,i)=>C.slice(0,i).map(y=>x^y));
 const mask=A=>A.reduce((s,v)=>(s|(1<<v))>>>0,0);
 const key=x=>x.map(x=>String(x).padStart(2,"0")).join();
 let root=[];
 for(let a=1;a<32;a++)for(let b=a+1;b<32;b++)for(let c=b+1;c<32;c++){
  let U=[0,a,b,c], ID=key(U);
  if(U.some(x=>key(U.map(y=>x^y).sort((a,b)=>a-b))<ID))continue;
  root.push({U,D:df(U),M:mask(df(U))});
 }
 function test({C,W:W0,r},d,R,stop=1){ const W=W0.slice();
  const bad=mask([...df(C),d]), shifted=V.map(x=>mask(V.filter(y=>R[x^y])));
  const C2=[...new Set(C.flatMap(x=>[x,x^d]))];
  let N=0,first,all=[];
  for(let {U,D,M} of root){
   if(M&bad)continue;
   let permit=U.reduce((s,x)=>s&shifted[x],-1)>>>0;
   for(let p of C2)for(let q of U)permit&=~(1<<(p^q));
   let Z=V.filter(x=>permit>>>x&1);
   if(Z.length<4)continue;
   let k=r+ld(W,D);
   if(k<=8){
    const R1=R.slice(), R2=[];
    function go(i,cost){
     if(R2.length===4){N++;let a={U,V:R2.slice(),cost};all.push(a);first??=a;return N>=stop;}
     for(let j=i;j<=Z.length-(4-R2.length);j++){
      let x=Z[j], D1=R2.map(y=>x^y);
      if(D1.some(t=>bad>>>t&1)||U.some(y=>!R1[x^y]))continue;
      let t=cost+ld(W,D1);
      if(t<=8){
       R2.push(x);for(let y of U)R1[x^y]--;
       if(go(j+1,t))return true;
       for(let y of U)R1[x^y]++;R2.pop();
      }
      ud(W,D1);
     }
     return false;
    }
    if(go(0,k)){ud(W,D);return {N,first,all};}
   }
   ud(W,D);
  }
  return {N,first,all};
 }
 const O=[];
 for(let {all} of dims){
  let one=0,both=0,first,remain=[];
  for(let e of all){let u=test(e,e.e,e.R0,limit),v={};if(u.N){one++;v=test(e,e.d,e.R1,limit);}if(v.N){both++;first??={e,u,v};remain.push({e,u,v});}}
  O.push({all:all.length,one,both,first,remain});
 }
 return O;
}
function comb(sel){
 const df=C=>C.flatMap((x,i)=>C.slice(0,i).map(y=>x^y));
 let O=[];
 for(let {remain} of k8pairTest(sel,Infinity))for(let {e,u,v} of remain){
 let min=99,N=0,first;
 for(let a of u.all)for(let b of v.all){
  let W=e.W.slice();for(let x of [...df(a.U),...df(a.V),...df(b.U),...df(b.V)])W[x]++;
  let c=W.reduce((s,v)=>s+Math.floor(v/3),0);
  min=Math.min(min,c);if(c<=8){N++;first??={a,b,W};}
 }
 O.push({A:e.A,C:e.C,d:e.d,e:e.e,u:u.N,v:v.N,min,N,first});
 }
 return O;
}
const O=k8pairTest(null,1), R=comb(O.flatMap(x=>x.remain.map(y=>y.e)));
if(String(O.map(x=>[x.all,x.one,x.both]))!=="12415,4,4,795,0,0"||R.length!==4||R.some(x=>x.u!==4||x.v!==4||x.min!==14||x.N))throw Error(JSON.stringify({O,R}));
console.log(JSON.stringify({core:O.map(({all,one,both})=>({all,one,both})),R},null,2));