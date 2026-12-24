
function det(a){if(!a.length)return 1n;if(a.length===1)return a[0][0];return a[0].reduce((s,x,j)=>s+(j%2?-1n:1n)*x*det(a.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
const minor=(a,i,j)=>a.filter((_,k)=>k!==i).map(r=>r.filter((_,k)=>k!==j));
const adj=(a,i,j)=>((i+j)%2?-1n:1n)*det(minor(a,j,i));
let seed=17394;const rand=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m};
let positive=0,sparse=0,triples=0,jacobi=0,normal=0,lead=0;
for(let n=2;n<=6;n++)for(let t=0;t<32;t++){
 let q=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0n:BigInt((t<16||j===(i+1)%n)?1+rand(9):rand(4)?0:1+rand(9))));
 for(let i=0;i<n;i++)q[i][i]=-q[i].reduce((s,x)=>s+x,0n);
 let d=q.map((r,i)=>-r[i]);let x=d.map(()=>1n+BigInt(rand(7))),M=q.map((r,i)=>r.map((v,j)=>-v+(i===j?x[i]:0n))),M0=q.map(r=>r.map(v=>-v)),D=det(M);
 if(t<16)positive++;else sparse++;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let a=adj(M,i,j),b=adj(M,j,i),dij=det(minor(minor(M,j,j),i,i));
  if(a*b!==adj(M,i,i)*adj(M,j,j)-D*dij)throw Error("Rayleigh");
  jacobi++;
  if(adj(M0,i,j)!==adj(M0,j,j)||adj(M0,j,i)!==adj(M0,i,i)||adj(M0,i,j)<=0n||adj(M0,j,i)<=0n)throw Error("normalization");normal+=2;
  // Highest-degree coefficient of adjugate, finite difference in all diagonal variables other than i,j.
  for(let [u,v] of [[i,j],[j,i]]){let rest=Array.from({length:n},(_,k)=>k).filter(k=>k!==u&&k!==v),coef=0n;for(let mask=0;mask<1<<rest.length;mask++){let Z=M0.map(r=>r.slice()),pc=0;for(let k=0;k<rest.length;k++)if(mask>>k&1){Z[rest[k]][rest[k]]++;pc++}coef+=((rest.length-pc)%2?-1n:1n)*adj(Z,u,v)}if(coef!==q[u][v])throw Error("leading");lead++}
 }
 if(t<16)for(let i=1;i<n;i++)for(let j=i+1;j<n;j++){
  let c=(u,v)=>q[u][v]*q[v][u],g=q[0][j]*q[j][i]*q[i][0],h=q[0][i]*q[i][j]*q[j][0],u=d.map((v,k)=>v+x[k]),S=[0,i,j],A=S.map(k=>S.map(l=>M[k][l]));
  let den=u[0]*(u[i]*u[j]-c(i,j))-u[i]*c(0,j)-u[j]*c(0,i)-g-h,nu=q[0][i]*u[j]+q[0][j]*q[j][i];if(det(A)!==den||adj(A,0,1)!==nu||g*h!==c(0,i)*c(i,j)*c(0,j))throw Error("triple");
  triples++;
 }
}
return {positive,sparse,triples,jacobi,normal,lead};