// Run with Node.js. Exact planar splice and endpoint minimization regression.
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

 const [D]=base(12), U=splice(D,D.R.map(()=>G6));
 const F=splice(ring(8,true),Array.from({length:8},()=>ring(8,false)));
 const B=splice(F,F.R.map(()=>G6)),J=splice(U,U.R.map((_,i)=>i===0?B:null));
 function w(G){
   ck(G.R.every(R=>R.filter((d,i)=>(d&1)!==(R[(i+1)%R.length]&1)).length===2),"not grouped");
   const L=Array.from({length:G.R.length},()=>[]);G.E.forEach(([u,v],i)=>L[u].push(i));
   const S=[0],T=[];const hit=new Set();
   while(S.length){const v=S[S.length-1],i=L[v].pop();if(i===undefined)T.push(S.pop());else{S.push(G.E[i][1]);hit.add(i);}}
   ck(T.length===G.E.length+1&&hit.size===G.E.length&&T[0]===T[T.length-1],"Euler traversal is not all arcs");
   const E=new Set(G.E.map(([u,v])=>u+","+v));T.reverse();
   for(let i=0;i+1<T.length;i++)ck(E.delete(T[i]+","+T[i+1]),"arc repeated or absent");
   ck(!E.size,"arc lost");
   return {...verifyGraph(G,true),eulerLength:T.length-1};
 }
 const pc=(x)=>{let n=0;while(x){n++;x&=x-1;}return n;};
 function fam(n,graph){
   const S=[0];let d=0;
   const A=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
     if(graph>>d&1){A[i]|=1<<j;A[j]|=1<<i;}d++;
   }
   const p=[1];
   for(let X=1;X<1<<n;X++){
     let x=X&(-X),i=31-Math.clz32(x),m=A[i]&X,r=0;
     while(m){let y=m&(-m);m^=y;r^=p[X^x^y];}
     p.push(r);if(r)S.push(X);
   }return S;
 }
 function profile(n,S,v){
  const C=[Infinity,Infinity,Infinity,Infinity];
  for(const X of S)for(const Y of S){const l=2*(X>>v&1)+(Y>>v&1);C[l]=Math.min(C[l],n-pc(X^Y));}
  return C;
 }
 function del(x,v){const u=(1<<v)-1;return(x&u)|((x>>1)&~u);}
 function run(){
  let cases=0;
  for(let n=2;n<=4;n++)for(let m=2;m<=4;m++)for(let a=0;a<1<<(n*(n-1)/2);a++)for(let b=0;b<1<<(m*(m-1)/2);b++){
   const S=fam(n,a),T=fam(m,b);
   for(let v=0;v<n;v++)for(let p=0;p<m;p++){
    const A=profile(n,S,v),B=profile(m,T,p);
    for(let x=0;x<2;x++){
     const Z=[];
     for(const X of S)for(const Y of T)if(((X>>v&1)^(Y>>p&1))===x)Z.push(del(X,v)|(del(Y,p)<<(n-1)));
     if(!Z.length)continue;
     const wanted=Math.min(...A.map((s,i)=>s+B[i^(x?3:0)]-((i===0||i===3)?2:0)));
     let mu=n+m;
     for(const X of Z)for(const Y of Z)mu=Math.min(mu,n+m-2-pc(X^Y));
     ck(mu===wanted&&mu>=Math.min(...A)+Math.min(...B)-2,"min-plus deficit formula");
     cases++;
    }
   }
  }return cases;
 }
 return {G60:w(U),thresholdBlock280:w(B),firstSplice338:w(J),minPlusChecks:run()};
})()));
