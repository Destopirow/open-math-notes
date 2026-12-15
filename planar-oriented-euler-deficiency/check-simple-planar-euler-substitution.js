// Run with Node.js. Rotation, genuine Euler circuits, matching, connectivity and lift checks.
console.log(JSON.stringify((() => {
 const ck=(ok,m="assert")=>{if(!ok)throw Error(m);};
 const dart=(G,e,v)=>{ck(G.E[e][0]===v||G.E[e][1]===v);return 2*e+(G.E[e][0]===v?0:1);};
 const bip=G=>{ // quotient of dart rotations: connected planar iff chi=2 (when connected)
   const S=Array(2*G.E.length);
   G.R.forEach((R,v)=>R.forEach((d,i)=>{ck(G.E[d>>1][d&1]===v,"lost dart");S[d]=R[(i+1)%R.length];}));
   ck(S.every(x=>x!==undefined)&&new Set(S).size===S.length,"dart rotation");
   let f=0,A=new Set();
   for(let i=0;i<S.length;i++)if(!A.has(i)){f++;let p=i;do{A.add(p);p=S[p^1];}while(p!==i);}
   return {faces:f,chi:G.R.length-G.E.length+f};
 };
 function ring(n,bi){
  const E=[];
  for(let i=0;i<n;i++){const j=(i+1)%n;E.push([i,j],bi?[j,i]:[i,j]);}
  const G={E,R:[]};
  for(let v=0;v<n;v++){
   const p=(v+n-1)%n, pi=2*p+(bi?(p&1):0), qi=2*v+(bi?(v&1):0);
   G.R.push([dart(G,pi^1,v),dart(G,pi,v),dart(G,qi,v),dart(G,qi^1,v)]);
  }ck(bip(G).chi===2,"base rotation");return G;
 }
 function cir(n,p,q){const E=[];for(let i=0;i<n;i++)E.push([i,(i+p)%n],[i,(i+q)%n]);return{E,R:[]};}
 function fromXY(G,xy){
   G.R=xy.map(([x,y],v)=>G.E.flatMap((e,i)=>e.includes(v)?[dart(G,i,v)]:[]).sort((a,b)=>{
     const [u0,u1]=xy[G.E[a>>1][(a&1)^1]],[v0,v1]=xy[G.E[b>>1][(b&1)^1]];
     return Math.atan2(u1-y,u0-x)-Math.atan2(v1-y,v0-x);
   }));ck(bip(G).chi===2,"circulant rotation");return G;
 }
 function H4(){
   const G=cir(4,3,2);G.R=[[0,2,11,5],[4,9,6,15],[3,13,8,10],[1,14,7,12]];
   ck(bip(G).chi===2,"H4 explicit plane rotation");return G;
 }
 function Hm(n){
   return fromXY(cir(n,1,2),Array.from({length:n},(_,i)=>{const r=i%2?3:1,a=2*Math.PI*i/n;return[r*Math.cos(a),r*Math.sin(a)];}));
 }
 function splice(G,gadgets){
  const V=G.R.length, lab=[],pa=[],links=[],blocks=[];
  let N=0;
  for(let v=0;v<V;v++){
   const H=gadgets[v];
   if(!H){lab[v]=[N++];blocks.push(lab[v]);continue;}
   lab[v]=[-1,...Array.from({length:H.R.length-1},()=>N++)];blocks.push(lab[v].slice(1));
   const p=H.R[0].slice().reverse(),R=G.R[v];let Q;
   for(let i=0;i<4;i++){const q=p.slice(i).concat(p.slice(0,i));if(q.every((d,j)=>(d&1)!==(R[j]&1))){Q=q;break;}}
   ck(Q!==undefined,"ports not grouped");
   pa[v]=new Map(R.map((d,j)=>[d,Q[j]]));links[v]=new Map(Q.map((d,j)=>[d^1,R[j]]));
  }
  function port(v,d){const H=gadgets[v];if(!H)return lab[v][0];const q=pa[v].get(d);return lab[v][H.E[q>>1][(q&1)^1]];}
  const E=G.E.map(([v,u],e)=>[port(v,2*e),port(u,2*e+1)]),R=Array(N);
  for(let v=0;v<V;v++){
   const H=gadgets[v];
   if(!H){R[lab[v][0]]=G.R[v];continue;}
   const MapE=new Map();
   H.E.forEach(([a,b],j)=>{if(a&&b){MapE.set(j,E.length);E.push([lab[v][a],lab[v][b]]);}});
   for(let u=1;u<H.R.length;u++)
    R[lab[v][u]]=H.R[u].map(d=>links[v].has(d)?links[v].get(d):2*MapE.get(d>>1)+(d&1));
  }
  const J={E,R,blocks};ck(bip(J).chi===2,"splice rotation");return J;
 }
 function base(n){
   const a=[n-9,3,3,3],D=splice(ring(4,true),a.map(x=>ring(x+1,false)));
   const cover=D.blocks.flatMap(L=>L.filter((_,i)=>i%2===1));
   ck(cover.length===(n-4)/2,"cover");
   return [D,cover];
 }
 function verifyGraph(G,oriented=false){
   const n=G.R.length,S=new Set(G.E.map(([u,v])=>u+","+v));
   ck(S.size===G.E.length,"parallel arcs");
   const I=Array(n).fill(0),O=Array(n).fill(0);
   for(const [u,v] of G.E){ck(u!==v,"loop");if(oriented)ck(!S.has(v+","+u),"digon");I[v]++;O[u]++;}
   ck(I.every((x,i)=>x===2&&O[i]===2),"degree");
   return {n,e:G.E.length,...bip(G)};
 }
 function vconn(G,t){
  const n=G.R.length,A=Array.from({length:n},()=>[]);
  G.E.forEach(([u,v])=>{A[u].push(v);A[v].push(u);});
  let tests=0;const bad=new Set();
  function conn(){
   let a=0;while(bad.has(a))a++;
   const seen=new Set([a]),Q=[a];for(let j=0;j<Q.length;j++)for(const u of A[Q[j]])if(!bad.has(u)&&!seen.has(u)){seen.add(u);Q.push(u);}
   ck(seen.size===n-bad.size,"small separating vertex set");tests++;
  }
  function go(i,k){conn();if(k===0)return;for(let j=i;j<n;j++){bad.add(j);go(j+1,k-1);bad.delete(j);}}
  go(0,t);return tests;
 }
 const G4=H4(),G6=Hm(6),G8=Hm(8);
 const [D,c]=base(12),S=new Set(c),x=c[0],y=Array.from({length:12},(_,i)=>i).find(i=>!S.has(i));
 const res=[];
 for(const [name,G] of [["simple",G4],["oriented",G6]]){
  const all=D.R.map((_,i)=>S.has(i)?G:null),J=splice(D,all);res.push({name,...verifyGraph(J,G!==G4)});
  const alt=all.slice();if(G===G4)alt[y]=G4;else alt[x]=G8;
  res.push({name:name+"+2",...verifyGraph(splice(D,alt),G!==G4)});
 }
 const C=splice(D,D.R.map(()=>G6));
 res.push({name:"4-vertex",...verifyGraph(C,true),cutsChecked:vconn(C,3)});

 function checkTours(G,Q){
  const ind=new Map(G.E.map(([u,v],e)=>[u+","+v,e]));
  ck(Q.every(w=>w.length===G.E.length),"word length");
  const P=Q.map(w=>w.map((u,i)=>ind.get(u+","+w[(i+1)%w.length])));
  ck(P.every(p=>!p.includes(undefined)&&new Set(p).size===G.E.length),"word arc coverage");
  const Q0=P.map(p=>{const s=[];p.forEach((e,i)=>s[e]=p[(i+1)%p.length]);return s;});
  ck(Q0[0].every((s,i)=>s!==Q0[1][i]),"word pair not orthogonal");
  return P;
 }
 const words=[
 [[0,3,2,0,2,1,3,1],[0,3,1,3,2,1,0,2]],
 [[0,1,2,4,5,1,3,4,0,2,3,5],[0,1,3,5,1,2,3,4,5,0,2,4]],
 [[0,1,3,5,6,0,2,3,4,6,7,1,2,4,5,7],[0,1,2,3,5,7,1,3,4,5,6,7,0,2,4,6]]
 ];
 const Hs=[G4,G6,G8], certs=Hs.map((G,i)=>checkTours(G,words[i]));
 function allEuler(G,doMu){
  const n=G.R.length,m=2*n,In=Array.from({length:n},()=>[]),Out=Array.from({length:n},()=>[]);
  G.E.forEach(([i,j],e)=>{Out[i].push(e);In[j].push(e);});
  const S=[],Mc=new Map(),pc=(x)=>{let n=0;while(x){n++;x&=x-1;}return n;};
  for(let f=0;f<1<<n;f++){
    const Q=[];for(let z=0;z<n;z++)for(let i=0;i<2;i++)Q[In[z][i]]=Out[z][i^((f>>z)&1)];
    const T=[];let e=0;do{T.push(e);e=Q[e];}while(e!==0);
    if(T.length!==m)continue;
    S.push(f);
    const X=Array.from({length:n},()=>[]);T.forEach((e,k)=>X[G.E[e][0]].push(k));
    const A=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
      const [p,q]=X[i],[r,s]=X[j];if((p<r&&r<q)!==(p<s&&s<q)){A[i]|=1<<j;A[j]|=1<<i;}
    }
    const id=A.join(","),memo=new Map([[0,true]]);
    function pm(U){if(memo.has(U))return memo.get(U);const k=31-Math.clz32(U&(-U)),V=U^(1<<k);let W=V&A[k],yes=false;while(W&&!yes){const z=W&(-W);W^=z;yes=pm(V^z);}memo.set(U,yes);return yes;}
    if(!Mc.has(id))Mc.set(id,pm((1<<n)-1));
    ck(Mc.get(id),"interlacement not perfect");
  }
  let mu=n;
  if(doMu)for(const x of S)for(const y of S)mu=Math.min(mu,n-pc(x^y));
  return {n,eligibleEulerSystems:S.length,interlacements:Mc.size,mu:doMu?mu:undefined};
 }
 function edgeConn(G){
  const n=G.R.length;
  for(let x=1;x<1<<(n-1);x++){
   const c=G.E.filter(([i,j])=>((x>>i&1)!==(x>>j&1))).length;ck(c>=4,"small edge cut");
  }
  return (1<<(n-1))-1;
 }
 const baseWitness=allEuler(D,true);ck(baseWitness.mu===2,"wrong macro mu");
 const ports=Hs.map(G=>({...allEuler(G,true),edgeCutsChecked:edgeConn(G)}));ck(ports.every(d=>d.mu===0),"wrong port mu");
 const hvc=[vconn(G6,3),vconn(G8,3)];
 // The 5-sheet directed cirulant lift of H6; verify both complete tours, with all visits labeled.
 const M=5,lift={E:[]},h=6,e0=12;
 for(let s=0;s<M;s++)for(const [u,v] of G6.E)lift.E.push([u+s*h,v+((s+1)%M)*h]);
 const lw=certs[1].map(p=>Array.from({length:M*e0},(_,i)=>lift.E[(i%M)*e0+p[i%e0]][0]));
 checkTours(lift,lw);
 return {expansions:res,baseWitness,baseEdgeCutsChecked:edgeConn(D),portCertificates:ports,hvc,liftEulerLength:lw[0].length};
})()));
