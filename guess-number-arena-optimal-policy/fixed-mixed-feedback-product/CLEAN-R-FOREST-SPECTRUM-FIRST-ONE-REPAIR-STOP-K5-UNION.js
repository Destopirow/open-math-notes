
const F=[1,1,2,6,24,120,720,5040,40320,362880],a=[1,4,7,12,18];
let S=[];
for(let k=0;k<=4;k++){let N=F[9]/F[9-k],n=k<2?N:N-4*(k-1)*F[7]/F[9-k];S.push([k,n,(6*N+Math.min(n,a[k])+Math.min(n,a[k]*a[k])+3*(N-n))*F[9-k]]);}console.log(S,S.reduce((z,x)=>z+x[2],0));
