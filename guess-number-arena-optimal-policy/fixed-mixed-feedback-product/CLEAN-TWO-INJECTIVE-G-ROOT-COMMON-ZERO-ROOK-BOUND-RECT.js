
const F=[1,1,2,6,24,120,720,5040,40320,362880];
function add(A,B){let C=Array(Math.max(A.length,B.length)).fill(0);A.forEach((v,i)=>C[i]+=v);B.forEach((v,i)=>C[i]+=v);return C;}
function path(n){let a=[1],b=[1];for(let i=2;i<=n;i++){let c=add(b,[0,...a]);a=b;b=c;}return b;}
function cyc(n){return add(path(n),[0,...path(n-2)]);}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;}
let out=[];
for(let k=0;k<=9;k++){let E=[[1,0,"e",[1,1]]],best=[Infinity,null],N=0;
for(let h=2;h<=k;h++)E.push([h,0,"c"+h,cyc(2*h)]);
for(let h=1;h<=k;h++)E.push([h,1,"p"+h,path(2*h+1)]);
function gen(r,z,g,A,P){if(!r){N++;let v=P.reduce((s,n,i)=>s+(-1)**i*n*F[9-i]/F[9-k],0);if(v<best[0])best=[v,A];return;}for(let i=z;i<E.length;i++){let [h,b,name,q]=E[i];if(h<=r&&g+b<=9-k)gen(r-h,i,g+b,[...A,name],mul(P,q));}}
gen(k,0,0,[],[1]);out.push([k,N,best,best[0]*F[9-k]]);}
console.log(out,out.reduce((s,a)=>s+a[3],0));
