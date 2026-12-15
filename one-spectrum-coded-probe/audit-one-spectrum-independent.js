'use strict';
// Independent Newton-trace Fuzzy Ball replay, direct exceptional ranks,
// independent Laurent box/unit transfer check and DDE code.
const seq=n=>Array.from({length:n},(_,i)=>i), ok=(b,w)=>{if(!b)throw Error(w)};
const I=(n,one=1n,zero=0n)=>seq(n).map(i=>seq(n).map(j=>i===j?one:zero));
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((a,x,i)=>a+x*B[i][j],0n)));
const pmul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);a.forEach((x,i)=>b.forEach((y,j)=>c[i+j]+=x*y));return c};
const ppow=(a,n)=>seq(n).reduce(u=>pmul(u,a),[1n]);
const gcd=(a,b)=>!b?a:gcd(b,a%b);
function graph(s){
  const c=s.reduce((a,b)=>a+b,0),t=s.length,n=c+t;
  const edges=[];for(let i=0;i<c;i++)for(let j=i+1;j<c;j++)edges.push([i,j]);
  let k=0;for(let i=0;i<t;i++)for(let j=0;j<s[i];j++)edges.push([k++,c+i]);
  const A=I(n,0n),d=Array(n).fill(0n);
  for(const [i,j] of edges){A[i][j]=A[j][i]=1n;d[i]++;d[j]++;}
  return{c,t,n,A,d,edges};
}
function charNewton(M){
  const n=M.length,P=[1n],trace=[0n];let A=I(n);
  for(let k=1;k<=n;k++){A=mul(A,M);trace.push(A.reduce((s,r,i)=>s+r[i],0n));}
  for(let k=1;k<=n;k++){let x=0n;for(let j=1;j<=k;j++)x-=P[k-j]*trace[j];ok(x%BigInt(k)===0n,'Newton');P.push(x/BigInt(k));}
  return P.reverse();
}
const p=65537, m=x=>(x%p+p)%p;
const inv=x=>{let r=1;for(let k=p-2;k;k>>=1,x=m(x*x))if(k&1)r=m(r*x);return r;};
function rank(A,n=A[0].length){
  A=A.map(r=>r.map(m));let r=0;
  for(let k=0;k<n&&r<A.length;k++){
    const a=A.findIndex((row,i)=>i>=r&&row[k]);if(a<0)continue;
    [A[r],A[a]]=[A[a],A[r]];const v=inv(A[r][k]);
    for(let i=r+1;i<A.length;i++)if(A[i][k]){
      const t=m(A[i][k]*v);for(let j=k;j<n;j++)A[i][j]=m(A[i][j]-t*A[r][j]);}
    r++;
  }
  return r;
}
let newtonCoefficients=0,exceptional=0;
for(const [s,t] of [[[2,2],[1,3]],[[4,4],[3,5]],[[3,4,4,4,5],[3,3,4,5,5]]]){
  const G=graph(s),H=graph(t),L=[...G.d,...H.d].reduce((x,y)=>x*y/gcd(x,y),1n);
  for(const g of [G,H]){
    const c=BigInt(g.c),n=g.n,E=g.edges.length;
    const cp=charNewton(g.A.map((r,i)=>r.map(x=>x*(L/g.d[i]))));
    const want=pmul([-L,1n],pmul(ppow([L/c,1n],g.c-g.t+1),ppow([-L*L/c,L/c,1n],g.t-1)));
    ok(cp.every((x,i)=>x===want[i]),'independent exact characteristic');newtonCoefficients+=cp.length;
    for(const eps of [-1,1])for(const a of [0,1,2]){
      const R=I(n+E,0,0);
      for(const [j,[u,v]] of g.edges.entries()){
        R[j][u]=1;R[j][v]=-eps;R[E+u][n+j]=1;R[E+v][n+j]=-eps;
      }
      for(let v=0;v<n;v++)R[E+v][v]=-a*Number(g.d[v]);
      ok(n+E-rank(R)===E-n+(eps===1?1+(a===0):0),'exceptional exact finite-field rank');
      exceptional++;
    }
  }
}
// Compare alternative edge initial data [f(0), f'(0)/x] with glued DtN over F_p.
// (cosh,sinh) directly from t^(length), t=e^x; compare normalized determinant ratio
// by evaluating at y and y+1 (no determinant orientation choices).
function md(A){
  A=A.map(r=>r.slice());let z=1;
  for(let k=0;k<A.length;k++){
    const i=A.findIndex((r,j)=>j>=k&&r[k]);if(i<0)return 0;
    if(i!==k){[A[i],A[k]]=[A[k],A[i]];z=m(-z);}
    const b=A[k][k],c=inv(b);z=m(z*b);
    for(let i=k+1;i<A.length;i++)if(A[i][k]){
      const u=m(c*A[i][k]);for(let j=k;j<A.length;j++)A[i][j]=m(A[i][j]-u*A[k][j]);}
  }
  return z;
}
let transfer=0;
for(const [n,E] of [[3,[[0,1,1],[1,2,2],[2,0,3],[0,1,2],[1,1,3],[0,0,2]]],[4,[[0,1,1],[1,2,2],[2,3,1]]],[2,[[0,0,2],[1,1,3]]]]){
  for(const t of [2,3,5]){
    const f=seq(n).map(()=>[]),N=2*E.length,K=I(n,0,0);
    E.forEach(([u,v,l],i)=>{
      const a=t**l,c=m((a+inv(a))*inv(2)),s=m((a-inv(a))*inv(2)),r=inv(s);
      f[u].push([i,1,0,0,1]);f[v].push([i,c,s,-s,-c]);
      K[u][u]=m(K[u][u]-c*r);K[v][v]=m(K[v][v]-c*r);
      K[u][v]=m(K[u][v]+r);K[v][u]=m(K[v][u]+r);
    });
    for(const a of [0,1,3])for(const dir of [-1,0]){
      const R=[],to=[];
      for(let v=0;v<n;v++){
        const [e,X,Y]=f[v][0],y=a+v;
        for(const [j,b,c] of f[v].slice(1)){const q=Array(N).fill(0);q[e*2]-=X;q[e*2+1]-=Y;q[j*2]+=b;q[j*2+1]+=c;R.push(q);}
        const q=Array(N).fill(0);
        if(v===dir){q[e*2]=X;q[e*2+1]=Y;}
        else {for(const [j,b,c,d,l] of f[v]){q[j*2]+=d;q[j*2+1]+=l;}q[e*2]-=y*X;q[e*2+1]-=y*Y;}
        R.push(q);if(v!==dir)to.push(v);
      }
      const A=to.map(v=>to.map(w=>m((v===w?a+v:0)-K[v][w])));
      const norm=E.reduce((z,[u,v,l])=>{const T=t**l;return m(z*(T-inv(T))*inv(2));},1);
      const x=md(R.map(r=>r.map(m))),y=m(md(A)*norm);
      ok(x===y||x===m(-y),'initial-data hyperbolic transfer including loops and fixed Dirichlet');transfer++;
    }
  }
}
const e=(N,i)=>2*N*N*i+i*i;
let sidon=0;
for(let N=2;N<=64;N++){
  const S=new Set;
  for(let i=1;i<=N;i++)for(let j=i+1;j<=N;j++){const a=e(N,i)+e(N,j);ok(!S.has(a),'Sidon');S.add(a);sidon++;}
}
ok(e(9,1)+e(9,5)+e(9,6)===e(9,2)+e(9,3)+e(9,7),'triple collision');
const coeff=[[[2n,1n],[0n,2n,1n],[1n,0n,3n]],[[0n,2n,1n],[1n,0n,3n],[1n,2n]],[[1n,0n,3n],[1n,2n],[2n,0n,1n]]];
const B=3001n,L=seq(3).map(i=>B**BigInt(e(3,i+1)));
const P=seq(3).flatMap(i=>seq(3).slice(i+1).map(j=>[i,j]));
const D=P.map(([i,j])=>{
  const a=pmul(coeff[i][i],coeff[j][j]),b=pmul(coeff[i][j],coeff[j][i]);
  return seq(Math.max(a.length,b.length)).map(k=>(a[k]??0n)-(b[k]??0n));});
let dde=0;
for(let k=0;k<5;k++){
  let v=P.reduce((r,[i,j],f)=>r+L[i]*L[j]*(D[f][k]??0n),0n);
  const digs=new Map();for(let a=0;v!==0n;a++){
    let d=v%B;if(d>B/2n)d-=B;if(d< -B/2n)d+=B;v=(v-d)/B;digs.set(a,d);}
  P.forEach(([i,j],f)=>{ok((digs.get(e(3,i+1)+e(3,j+1))??0n)===(D[f][k]??0n),'delay with polynomial-exponent collisions');dde++;});
}
console.log(JSON.stringify({newtonCoefficients,exceptional,initialDataAndDtN:transfer,sidonPairs:sidon,nonuniformDelayDigits:dde}));
