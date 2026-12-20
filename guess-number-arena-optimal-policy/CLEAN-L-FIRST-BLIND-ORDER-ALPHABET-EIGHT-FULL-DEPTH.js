const F=[1,1,2,6,24,120,720,5040,40320,362880],C=(n,r)=>r<0||r>n?0:F[n]/F[r]/F[n-r],pc=x=>x.toString(2).replaceAll('0','').length;
let mem=new Map;function D(h,b,p,l){if(b<=l)return 0;let key=[h,b,p,l].join(',');if(mem.has(key))return mem.get(key);let v=b-l;
for(let w=1;w<=9;w++){let c=1+(p>>w&1);if(b>c+l)v=Math.max(v,Math.min(w,h)*D(h,b-c,p|1<<w,l));}mem.set(key,v);return v;}
function longone(k,h,w){let b=h===k?9:10-k,v=Infinity;for(let l=0;l<=b;l++)v=Math.min(v,l*F[h]+Math.min(w,h)*D(h,b,1<<w,l));return v;}
let a=[1,4,7,9,10];function short(m){let d=pc(m),z=0,w=0,p=0,plus=0;
for(let k=0;k<=4;k++){let c=d-(m>>k&1),N=F[9]/F[9-k],n=C(9-c,k)*F[k],r=N-n,l=Math.min(d,k),u=F[9-k];
if(n)p=Math.max(p,u);w+=u*n;z+=u*(6*n+Math.min(n,a[k])+Math.min(n,a[k]**2));plus+=u*(6*r+Math.min(r,l)+Math.min(r,l*a[k])+Math.min(r,l*a[k]**2));}return Math.max(z,10*p-w)+plus;}
let best=[0];for(let A=0;A<1024;A++)if(pc(A)===8)for(let w=1;w<=9;w++){let L=0;for(let k=5;k<=9;k++){let h=8-(A>>k&1);L+=F[9-k]*(C(h,k)*longone(k,k,w)+(9-h)*C(h,k-1)*longone(k,k-1,w));}let S=0,t=0;for(let m=A;m;m=(m-1)&A)if(pc(m)<=w&&short(m)>S){S=short(m);t=m;}let T=L+S;if(T>best[0])best=[T,A,w,L,S,t];}console.log(best);