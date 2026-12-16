'use strict';
// Run: node audit-zero-forcing-sparse-complement.js
const A=(p,m)=>{if(!p)throw Error(m)};
const mod=x=>((x%7)+7)%7;
const pc=w=>{let k=0;for(;w;w&=w-1)k++;return k;};
const isSingle=w=>w>0&&(w&(w-1))===0;
function core(punctured){
  const F=Array(14).fill(0),P=[[0,1,3],[1,2,4],[2,3,5],[3,4,6],[4,5,0],[5,6,1],[6,0,2]];
  const masks=P.map(L=>L.reduce((w,j)=>w|(1<<j),0));
  for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(!P[i].includes(j)&&(!punctured||i!==0||j===6)){
    F[j]|=1<<(7+i);F[7+i]|=1<<j;
  }
  A(masks.every((w,i)=>masks.every((z,j)=>i===j||pc(w&z)===1)),'Fano incidence');
  A(Math.max(...F.map(pc))===4&&F.every(Boolean),'core degrees');
  return F;
}
function exact(F){
  const N=F.length,U=(1<<N)-1,H=F.map((f,i)=>U^f^(1<<i)),
    work=new Uint8Array(1<<N),b=Array(N+1).fill(0),a=b.slice(),shapes=new Map();
  work[0]=1;
  for(let w=0;w<=U;w++){
    const j=pc(w);
    let probe=w;
    // Independent greedy clearing in numerical vertex order; a stopped white
    // fort cannot be cleared by any other sequence, by the first-entry argument.
    while(probe){
      let bit=0;
      for(let v=0;v<N;v++)if(!(probe>>v&1)&&isSingle(H[v]&probe)){
        bit=H[v]&probe;break;
      }
      if(!bit)break;
      probe^=bit;
    }
    // Replay all first moves, evaluating smaller masks earlier.
    if(w)for(let v=0;v<N;v++)if(!(w>>v&1)){
      const h=H[v]&w;
      if(isSingle(h)&&work[w^h]){work[w]=1;break;}
    }
    A((!probe)===Boolean(work[w]),'DP versus greedy');
    if(work[w]){
      b[j]++;
      if(F.some(f=>(f&w)===w))a[j]++;
      if(N===14&&j===4){
        const r=pc(w&127);shapes.set(r,(shapes.get(r)||0)+1);
      }
    }
  }
  return {a,b,shapes:[0,1,2,3,4].map(k=>shapes.get(k)||0),masks:U+1};
}
const C=(n,k)=>{if(k<0||k>n)return 0;let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return x;};
function lift(F,m,z){
  const N=F.length,n=N+2*m+z, graph=Array.from({length:n},(_,i)=>F[i]===undefined?new Set():new Set(Array.from({length:N},(_,j)=>j).filter(j=>F[i]>>j&1)));
  for(let i=0;i<m;i++){graph[N+2*i].add(N+2*i+1);graph[N+2*i+1].add(N+2*i);}
  const b=Array(6).fill(0);let orbit=0;
  function succ(W){
    const white=new Set(W);
    while(white.size){
      let force=-1;
      for(let i=0;i<n&&force<0;i++)if(!white.has(i)){
        let candidate=-1;
        for(const j of white)if(!graph[i].has(j)) {
          if(candidate!==-1){candidate=-1;break;}
          candidate=j;
        }
        if(candidate!==-1)force=candidate;
      }
      if(force<0)return false;
      white.delete(force);
    }
    return true;
  }
  for(let w=0;w<(1<<N);w++)if(pc(w)<=5){
    const I=Array.from({length:N},(_,i)=>i).filter(i=>w>>i&1);
    for(let d=0;d<=m&&I.length+2*d<=5;d++)
    for(let s=0;s<=m-d&&I.length+2*d+s<=5;s++)
    for(let r=0;r<=z&&I.length+2*d+s+r<=5;r++){
      const W=I.slice();
      for(let j=0;j<2*d;j++)W.push(N+j);
      for(let j=0;j<s;j++)W.push(N+2*d+2*j);
      for(let j=0;j<r;j++)W.push(N+2*m+j);
      const ways=C(m,d)*C(m-d,s)*2**s*C(z,r);
      if(succ(W))b[W.length]+=ways;
      orbit++;
    }
  }
  return {b,orbit};
}
let report=[];
for(const punctured of [false,true]){
  const F=core(punctured),X=exact(F),n=punctured?75:81,Y=lift(F,30,n-74);
  const b=punctured?[1,14,91,334,316,0]:[1,14,91,364,392,0];
  const a=punctured?[1,14,39,43,0,0]:[1,14,42,56,0,0];
  const shape=punctured?[30,114,0,144,28]:[28,168,0,168,28];
  const big=punctured?[1,75,2745,2713,2939,0]:[1,81,3189,3178,4144,0];
  A(X.b.slice(0,6).join()===b.join()&&X.b.slice(6).every(x=>x===0),'core b');
  A(X.a.slice(0,6).join()===a.join()&&X.a.slice(6).every(x=>x===0),'core a');
  A(X.shapes.join()===shape.join(),'same and mixed class tetrads');
  A(Y.b.join()===big.join(),'full graph on symmetry orbits, not exterior formula');
  report.push({punctured,coreMasks:X.masks,b,a,shape,n,big,weightedRepresentatives:Y.orbit});
}
let small=0,corrected=0;
const E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
for(let e=0;e<64;e++){
  const F=[0,0,0,0];
  E.forEach(([i,j],k)=>{if(e>>k&1){F[i]|=1<<j;F[j]|=1<<i;}});
  if(F.some(f=>pc(f)===3))continue; // H must have no isolates.
  const X=exact(F),ic=F.filter(x=>!x).length;
  for(let m=0;m<=2;m++)for(let z=0;z<=2;z++){
    const n=4+2*m+z,Y=lift(F,m,z).b;
    const correctedPair=C(n,2)-m-C(z,2)-(6-X.b[2])-z*ic;
    A(Y[0]===1&&Y[1]===n&&Y[2]===correctedPair,'pair correction with core isolates');
    for(let j=3;j<=5;j++)A(Y[j]===(X.b[j]||0)+(n-4)*(X.a[j-1]||0),'higher shadow boundary');
    if(z*ic)corrected++;
    small++;
  }
}
console.log(JSON.stringify({report,small,corrected},null,2));
