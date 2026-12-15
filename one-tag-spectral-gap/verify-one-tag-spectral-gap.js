'use strict';
const start=Date.now();
function ck(x,m='assertion'){if(!x)throw Error(m)}
function near(x,y,eps=1e-8){ ck(Math.abs(x-y)<=eps*Math.max(1,Math.abs(x),Math.abs(y)),x+' != '+y); }
function range(n){return Array.from({length:n},(_,i)=>i)}
function mat(n){return range(n).map(()=>Array(n).fill(0))}
function cart(radix){let out=[[]];for(const k of radix)out=out.flatMap(x=>range(k).map(a=>x.concat(a)));return out}
function pop(x){let k=0;for(;x;x&=x-1)++k;return k}
function C(n,r){if(r<0||r>n)return 0;let a=1;for(let i=1;i<=r;++i)a=a*(n+1-i)/i;return Math.round(a)}
const key=r=>r.join(',');
function diag(A){
  A=A.map(a=>a.slice());const n=A.length;
  for(let sw=0;sw<64;++sw){
    let mg=0;
    for(let i=0;i<n;++i)for(let j=i+1;j<n;++j){
      const b=A[i][j];mg=Math.max(mg,Math.abs(b));if(Math.abs(b)<1e-13)continue;
      const a=A[i][i],d=A[j][j], u=(d-a)/(2*b),
            t=(u>=0?1:-1)/(Math.abs(u)+Math.hypot(u,1)),v=1/Math.hypot(t,1),w=v*t;
      for(let k=0;k<n;++k)if(k!==i&&k!==j){
        const x=A[k][i],y=A[k][j];A[i][k]=A[k][i]=v*x-w*y;A[j][k]=A[k][j]=w*x+v*y;
      }
      A[i][i]=a-t*b;A[j][j]=d+t*b;A[i][j]=A[j][i]=0;
    }
    if(mg<1e-12)return range(n).map(i=>A[i][i]).sort((a,b)=>a-b);
  }
  throw Error('Jacobi convergence');
}
const P=65521,mod=a=>((a%P)+P)%P;
function det(A,z){
  const n=A.length; A=A.map((a,i)=>a.map((x,j)=>mod(x-(i===j?z:0))));
  function inv(a){let b=1,p=P-2;for(;p;p>>=1,a=(a*a)%P)if(p&1)b=(a*b)%P;return b}
  let ans=1;
  for(let j=0;j<n;++j){
    let i=j;while(i<n&&!A[i][j])++i;if(i===n)return 0;
    if(i!==j){[A[i],A[j]]=[A[j],A[i]];ans=P-ans}
    const q=A[j][j],iq=inv(q);ans=(ans*q)%P;
    for(let k=j+1;k<n;++k)if(A[k][j]){
      const f=(A[k][j]*iq)%P;
      for(let l=j+1;l<n;++l)A[k][l]=mod(A[k][l]-f*A[j][l]);
    }
  }
  return ans;
}
function sym(A){
  const B=A.map(a=>a.slice());for(let i=0;i<A.length;++i)for(let j=0;j<A.length;++j)if(i!==j)B[i][j]=-Math.sqrt(A[i][j]*A[j][i]);return B;
}
function quotient(A,sig){
  const seen=new Map(),lab=sig.map(k=>{if(!seen.has(k))seen.set(k,seen.size);return seen.get(k)}),B=mat(seen.size);
  const old=new Set();for(let i=0;i<A.length;++i)if(!old.has(lab[i])){
    old.add(lab[i]);for(let j=0;j<A.length;++j)B[lab[i]][lab[j]]+=A[i][j];
  }
  for(let i=0;i<A.length;++i){
    const row=Array(B.length).fill(0);for(let j=0;j<A.length;++j)row[lab[j]]+=A[i][j];
    ck(row.every((x,j)=>x===B[lab[i]][j]),'not lumpable');
  }
  return B;
}
function make(ns,R,p) {
  const N=ns.reduce((a,b)=>a+b,0),cut=ns.map((n,i)=>ns.slice(0,i).reduce((a,b)=>a+b,0)),
        ranks=x=>ns.map((n,i)=>pop((x>>cut[i])&((1<<n)-1))),
        words=range(1<<N).filter(x=> R.has(key(ranks(x)))),ix=new Map(words.map((x,i)=>[x,i])), A=mat(words.length);
  for(let i=0;i<words.length;++i)for(let t=0;t<ns.length;++t)for(let k=cut[t];k<cut[t]+ns[t];++k){
    const x=words[i],y=x^(1<<k);if(!ix.has(y))continue;const j=ix.get(y),q=p(ranks(x),ranks(y),t);A[i][j]=-q;A[i][i]+=q;
  }
  return {A,words,ranks,cut};
}
function block(ns,R,j,p){
  const rows=Array.from(R.values()).filter(r=>r.every((x,i)=>x>=j[i]&&x<=ns[i]-j[i])),
        ix=new Map(rows.map((r,i)=>[key(r),i])), A=mat(rows.length);
  for(let v=0;v<rows.length;++v)for(let t=0;t<ns.length;++t)for(const d of [1,-1]){
    const r=rows[v],s=r.slice();s[t]+=d;if(!R.has(key(s)))continue;
    const c=d===1?ns[t]-r[t]:r[t],q=p(r,s,t);
    A[v][v]+=c*q;if(ix.has(key(s)))A[v][ix.get(key(s))]-=(c-j[t])*q;
  }
  return A;
}
let seed=0x6a2f5b39;
function rand(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return ((seed^(seed>>>16))>>>0)%m;}
function pieces(A){let c=0,seen=new Set();for(let i=0;i<A.length;++i)if(!seen.has(i)){
  c++;const q=[i];seen.add(i);for(let k=0;k<q.length;++k)for(let j=0;j<A.length;++j)if(j!==q[k]&&A[q[k]][j]<0&&!seen.has(j)){seen.add(j);q.push(j)}
}return c;}
let count=0,charChecks=0,eigs=0,tagChecks=0,maxSize=0;
for(let trial=0;trial<66;++trial){
  const shapes=[[1],[2],[3],[4],[5],[2,2],[3,2],[3,3],[2,2,2],[2,3,1],[4,1,1]],
        ns=shapes[trial%shapes.length],R=new Map(cart(ns.map(x=>1+x)).filter(r=>trial<11||rand(4)>0).map(r=>[key(r),r]));
  if(!R.size)continue;
  const mass=new Map(Array.from(R.keys(),k=>[k,1+rand(7)])),conduct=new Map();
  for(const [k,r] of R)for(let i=0;i<ns.length;++i){
    const s=r.slice();++s[i];const l=key(s);if(R.has(l))conduct.set([k,l].sort().join('|'),rand(5));
  }
  const p=(r,s)=>conduct.get([key(r),key(s)].sort().join('|'))*mass.get(key(s));
  const {A,words,ranks,cut}=make(ns,R,p);
  const B=cart(ns.map(x=>1+Math.floor(x/2))).map(j=>({
    j,A:block(ns,R,j,p),m:j.reduce((z,k,i)=>z*(C(ns[i],k)-C(ns[i],k-1)),1)
  })).filter(b=>b.A.length);
  ck(B.reduce((z,b)=>z+b.A.length*b.m,0)===A.length);
  const S=diag(sym(A)),T=B.flatMap(b=>diag(sym(b.A)).flatMap(x=>Array(b.m).fill(x))).sort((a,b)=>a-b);
  S.forEach((s,i)=>near(s,T[i]));eigs+=S.length;
  const zs=A.length<=16?range(A.length+1):[0,1,P-1,299,777,2005,41050];
  for(const z of zs){
    const l=det(A,z);let r=1;
    for(const b of B){const d=det(b.A,z);for(let k=0;k<b.m;++k)r=(r*d)%P;}
    ck(l===r,'modular determinant');charChecks++;
  }
  if(A.length>=2&&pieces(A)===1){
    const sig=words.map(x=>key(ranks(x))), Q=quotient(A,sig);
    let g=Q.length>=2?diag(sym(Q))[1]:Infinity;
    for(let i=0;i<ns.length;++i){
      const V=quotient(A,sig.map((r,t)=>r+'|'+((words[t]>>cut[i])&1))),E=diag(sym(V));
      const split=B.filter(b=>b.j.every((j,k)=>j===0||(j===1&&k===i)));
      const es=split.flatMap(b=>diag(sym(b.A))).sort((a,b)=>a-b);
      ck(E.length===es.length);E.forEach((v,k)=>near(v,es[k]));
      if(E.length>=2)g=Math.min(g,E[1]);tagChecks++;
    }
    near(S[1],g);
  }
  count++;maxSize=Math.max(maxSize,A.length);
}
let chambers=[];
for(let m=1;m<=5;++m){
  const R=new Map(cart([3,m+1]).filter(([r,s])=>r===1||(r===0&&s===0)).map(r=>[key(r),r]));
  const {A}=make([2,m],R,()=>1), G=diag(A)[1],F=x=>x*(1+2**(-m)*range(m).reduce((a,t)=>a+C(m,t+1)/(2*(t+1)-x),0))-2**(-m);
  near(F(G),0);let q=diag(sym(block([2,m],R,[0,0],()=>1)))[1];ck(q>=1-1e-11);chambers.push([m,A.length,G,q]);
}
function lapAF(n,h,j){
  const m=Math.floor(n/2),A=mat(n-2*j+1),phi=t=>t>=0?Math.exp(-h*t)/(1+Math.exp(-h*t)):1/(1+Math.exp(h*t));
  for(let r=j;r<=n-j;++r){
    const p=phi(2*r-n+1),q=phi(n-2*r+1),i=r-j;
    A[i][i]=(n-r)*p+r*q;
    if(r<n-j)A[i][i+1]=A[i+1][i]=-Math.sqrt(p*phi(n-2*(r+1)+1)*(n-r-j)*(r+1-j));
  }
  return A;
}
const intEig=(A,k)=>{
  const n=A.length;let M=0;
  for(let i=0;i<n;++i)M=Math.max(M,A[i].reduce((z,x)=>z+Math.abs(x),0));
  let l=-M-1,r=M+1;
  for(let t=0;t<65;++t){
    const x=(l+r)/2;let d=A[0][0]-x,c=0;
    for(let i=0;i<n;++i){
      if(i){if(Math.abs(d)<1e-100)d=-1e-100;d=A[i][i]-x-A[i][i-1]**2/d;}
      if(d<0)c++;
    }
    if(c>k)r=x;else l=x;
  }
  return (l+r)/2;
};
let af=0,worst=[0,0],lowM=[];
for(const m of [1,2,3,4,5,8,13,31,75,250])for(const odd of [0,1])for(const e of [0.01,0.001,0.0001]){
  const n=2*m+odd,h=-Math.log(e)/(odd+1), g=intEig(lapAF(n,h,1),0),q=intEig(lapAF(n,h,0),1);
  const approx=odd?0.5+(3*m+2)/(2*m+3)*e:4*m/(m+1)*e;
  worst[odd]=Math.max(worst[odd],Math.abs(g-approx)/e**2);ck(Math.abs(g-approx)<=16*e**2);
  ck(q>0.75*(m+1));ck(g<q);af++;
  if(m<=3){
    const R=new Map(range(n+1).map(r=>[[r].join(','),[r]]));
    const {A}=make([n],R,([r],[s])=>1/(1+Math.exp(h*((s-n/2)**2-(r-n/2)**2))));
    near(diag(sym(A))[1],g);lowM.push([n,e,g]);
  }
}
function puzzle(n,e){
  const W=[];function add(w){if(w.length===n+1){W.push(w);return}
    for(let k=0;k<=n;++k)if(!w.includes(k))add(w.concat(k));
  }add([]);const I=new Map(W.map((w,i)=>[key(w),i])),A=mat(W.length);
  function p(v,u){if((v<2)!==(u<2))return 1;if(v<2||n===3)return e;
    if(Math.abs(v-u)===1||Math.abs(v-u)===n-2)return e/2;return 0;}
  for(let i=0;i<W.length;++i){const w=W[i];for(let j=0;j<n;++j){
    const y=w.slice();[y[n],y[j]]=[y[j],y[n]];
    const s=p(w[n],w[j]);if(s){A[i][I.get(key(y))]=-s;A[i][i]+=s}
  }}return {W,A};
}
const puzzles=[];
for(let n=3;n<=5;++n){
  const {W,A}=puzzle(n,0);ck(pieces(A)===2);
  for(let k=0;k<=n-2;++k)ck(pieces(quotient(A,W.map(w=>key(w.slice(0,k).concat(w[n])))))===1);
  ck(pieces(quotient(A,W.map(w=>key(w.slice(0,n-1).concat(w[n])))))===2);
  const sign=w=>{let b=Number(w[n]<2);for(let i=0;i<w.length;++i)for(let j=i+1;j<w.length;++j)b^=Number(w[i]>w[j]);return (-1)**b;};
  const F=puzzle(n,.01).A;ck(pieces(F)===1);
  F.forEach((row,i)=>near(row.reduce((a,x,j)=>a+x*sign(W[j]),0),.02*sign(W[i])));
  if(n<=4){const S=diag(A),T=diag(F);if(S[2]>.02)near(T[1],.02);}
  if(n===3){const Q=quotient(A,W.map(w=>key([w[0],w[n]])));near(diag(Q)[1],2-Math.sqrt(3));}
  puzzles.push([n,W.length]);
}
console.log(JSON.stringify({count,charChecks,eigs,tagChecks,maxSize,chambers,af,afObservedMaxErrorOverESq:worst,smallAF:lowM,puzzles,ms:Date.now()-start}));
