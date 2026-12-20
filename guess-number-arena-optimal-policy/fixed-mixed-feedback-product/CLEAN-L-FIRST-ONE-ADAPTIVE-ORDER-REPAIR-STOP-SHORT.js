
const F=[1,1,2,6,24,120,720,5040,40320,362880],pop=m=>m.toString(2).replaceAll("0","").length,C=(n,r)=>r>n?0:F[n]/F[r]/F[n-r],a=[1,4,7,10,15];
let best=[0];
for(let m=1;m<1023;m++){let n=pop(m),z=0,w=0,p=0,plus=0;
for(let k=0;k<=4;k++){let d=n-(m>>k&1),N=F[9]/F[9-k],N0=C(9-d,k)*F[k],N1=N-N0,ell=Math.min(n,k),w0=F[9-k];
if(N0)p=Math.max(p,w0);w+=w0*N0;z+=w0*(6*N0+Math.min(N0,a[k])+Math.min(N0,a[k]**2));
plus+=w0*(6*N1+Math.min(N1,ell)+Math.min(N1,ell*a[k])+Math.min(N1,ell*a[k]*a[k]));}
let v=Math.max(z,10*p-w)+plus;if(v>best[0])best=[v,m,n,z,plus];}
console.log(best);
