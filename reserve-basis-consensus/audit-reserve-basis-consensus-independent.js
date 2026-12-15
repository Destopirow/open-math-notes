'use strict';
// Independent small exact replay using rational nullspace steps, not an LP solver.
const chk=(v,m)=>{if(!v)throw Error(m)};
function abs(a){return a<0n?-a:a}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function f(a,b=1n){a=BigInt(a);b=BigInt(b);chk(b!==0n,'denominator');if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const Z=f(0),O=f(1),T=f(2),a=(x,y)=>f(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),n=x=>[-x[0],x[1]],s=(x,y)=>a(x,n(y)),m=(x,y)=>f(x[0]*y[0],x[1]*y[1]),d=(x,y)=>f(x[0]*y[1],x[1]*y[0]),lt=(x,y)=>x[0]*y[1]<x[1]*y[0],ab=x=>[abs(x[0]),x[1]];
const mk=(n,g)=>Array.from({length:n},(_,i)=>g(i));
function rr(A,M){
  const p=[];A=A.map(x=>[...x]);
  for(let j=0,k=0;j<M&&k<A.length;j++){
    const i=A.findIndex((r,l)=>l>=k&&r[j][0]!==0n);if(i<0)continue;
    [A[k],A[i]]=[A[i],A[k]];const b=A[k][j];A[k]=A[k].map(x=>d(x,b));
    for(let t=0;t<A.length;t++)if(t!==k&&A[t][j][0]!==0n){
      const c=A[t][j];A[t]=A[t].map((x,h)=>s(x,m(c,A[k][h])));
    }
    p.push(j);k++;
  }
  return [A,p];
}
const trans=(V,dim)=>mk(dim,i=>V.map(v=>v[i]));
function coords(B,v){
  const [A,p]=rr(trans([...B,v],v.length),B.length);
  chk(p.length===B.length&&A.every((r,i)=>i<p.length||r[B.length][0]===0n),'span');
  return p.map((_,i)=>A[i][B.length]);
}
function kernel(A,N){
  const [U,p]=rr(A,N);if(p.length===N)return null;
  const j=mk(N,i=>i).find(i=>!p.includes(i)),x=mk(N,()=>Z);x[j]=O;
  p.forEach((k,i)=>x[k]=n(U[i][j]));return x;
}
let totalLayers=0, swaps=0, drops=0, steps=0, signed=0, nonempty=0, multilayer=0, depleted=0, shrank=0;
function allocate(V,N,alpha,verbose=false){
  const dim=V[0].length,orig=V.map((_,i)=>i).filter(i=>V[i].some(x=>x[0]!==0n));
  let R=[...orig], B=[];
  const r=rr(trans(V,dim),V.length)[1].length;
  if(!r)return;
  const t=d(f(4*r*N),alpha);const k=(t[0]+t[1]-1n)/t[1];
  while(R.length&&BigInt(B.length)<k){
    let b=rr(trans(R.map(i=>V[i]),dim),R.length)[1].map(j=>R[j]);
    if(B.length&&b.length<B[B.length-1].length)shrank++;
    let repeat;
    do{
      repeat=false;
      for(const j of R){
        const c=coords(b.map(i=>V[i]),V[j]),h=c.findIndex(x=>lt(T,ab(x)));
        if(h>=0){b[h]=j;swaps++;repeat=true;break}
      }
    }while(repeat);
    B.push(b);totalLayers++;R=R.filter(j=>!b.includes(j));
  }
  if(!R.length)depleted++;
  else{nonempty++;if(B.length>1)multilayer++}
  const W=R.map(i=>V[i]),M=W.length;
  const mean=mk(dim,j=>d(W.reduce((b,v)=>a(b,v[j]),Z),f(N)));
  const x=mk(N,()=>mk(M,()=>f(1,N))), active=mk(N,()=>true);
  let q=0;
  while(true){
    chk(++q<=N*M+N+2,'too many steps');
    const P=[];for(let i=0;i<N;i++)for(let g=0;g<M;g++)if(lt(Z,x[i][g])&&lt(x[i][g],O))P.push([i,g]);
    if(!P.length)break;
    const A=mk(M,g=>P.map(([,h])=>g===h?O:Z));
    for(let i=0;i<N;i++)if(active[i])for(let j=0;j<dim;j++)
      A.push(P.map(([h,g])=>i===h?W[g][j]:Z));
    const z=kernel(A,P.length);
    if(z){
      let best;
      P.forEach(([i,g],h)=>{if(!z[h][0])return;
        const e=lt(Z,z[h])?d(s(O,x[i][g]),z[h]):d(n(x[i][g]),z[h]);
        if(best===undefined||lt(e,best))best=e
      });chk(best!==undefined&&lt(Z,best),'step');
      P.forEach(([i,g],h)=>{x[i][g]=a(x[i][g],m(best,z[h]))});steps++;
    }else{
      const i=active.findIndex((v,i)=>v&&P.filter(([j])=>i===j).length<=2*r);
      chk(i>=0,'light active block');active[i]=false;drops++;
    }
  }
  const loads=mk(N,i=>mk(dim,j=>W.reduce((p,v,g)=>a(p,m(v[j],x[i][g])),Z)));
  const del=loads.map(u=>u.map((p,j)=>s(mean[j],p)));
  const C=B.flat();chk(C.length<=orig.length&&BigInt(C.length)<=BigInt(r)*k,'conversion bound');
  for(const b of B){
    const D=del.map(v=>coords(b.map(i=>V[i]),v)); 
    for(let j=0;j<b.length;j++){
      let sum=Z;
      for(let h=0;h<N;h++){
        chk(!lt(f(4*r),ab(D[h][j])),'discrepancy bound');
        if(D[h][j][0]<0n)signed++;
        const share=R.length?a(f(1,N),d(D[h][j],m(f(k),alpha))):f(1,N);
        chk(!lt(share,Z)&&!lt(O,share),'share box');sum=a(sum,share);
        for(let l=0;l<dim;l++)loads[h][l]=a(loads[h][l],m(m(alpha,share),V[b[j]][l]));
      }
      chk(!s(sum,O)[0],'share sum');
    }
  }
  for(let h=1;h<N;h++)for(let j=0;j<dim;j++)chk(!s(loads[0][j],loads[h][j])[0],'exact consensus');
  if(verbose)console.log(JSON.stringify({reserves:B,loads:loads.map(L=>L.map(([x,y])=>x+'/'+y))}));
}
let S=14373;
function gen(u){S=(Math.imul(S,1664525)+1013904223)>>>0;return S%u}
const reps=80;
for(let t=0;t<reps;t++){
  const dim=1+t%3,N=2+(t%4),M=7+t%4;
  const V=mk(M,i=>mk(dim,j=>f(i===0&&t%4===0?(j+1)*40:gen(13)-6,1+gen(7))));
  const alpha=t%5===0?f(1,983):((t%3===0)?f(8*dim*N,3):f(9*dim*N,2));
  allocate(V,N,alpha);
}
// First rank-2 basis consumes the unique second direction, so later rank drops to 1.
allocate([[25,0],[0,2],[19,0],[5,0],[3,0],[1,0],[1,0]].map(v=>v.map(x=>f(x))),3,f(12));
const V=[[1,0],[0,1],[1,-1],[-1,1],[1,1]];
const share=[[2,5,2],[5,2,2]];
for(let i=0;i<3;i++)for(let j=0;j<2;j++)
  chk(9*V[i+2][j]+6*(share[0][i]*V[0][j]+share[1][i]*V[1][j])===21,'signed example');
console.log(JSON.stringify({instances:reps+1,totalLayers,swaps,drops,steps,signed,nonempty,multilayer,depleted,shrank}));
