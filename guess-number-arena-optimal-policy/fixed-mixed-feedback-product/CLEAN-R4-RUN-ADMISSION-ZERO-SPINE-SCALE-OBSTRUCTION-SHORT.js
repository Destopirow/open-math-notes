const F=[1,1,2,6,24,120,720,5040,40320,362880],C=[];for(let m=0;m<1024;m++){let A=Array.from({length:10},(_,i)=>i).filter(i=>m>>i&1),k=A.length;if(k<=4&&!(m>>k&1))C.push([A,k]);}
const ar=[1,4,10,0,0];for(let k=3;k<=4;k++){function p(i,b){if(i===k)return 1;let v=0;for(let j=0;j*i<=b;j++)v+=p(i+1,b-j*i);return v;}ar[k]=p(1,8);}
let z=Array(10).fill(0),H=new Int32Array(50),best=[0,null],n=0;
function go(i,b){if(i===10){if(b===9)return;n++;H.fill(0);for(let[A,k]of C){let r=0;for(let d of A)r+=z[d];H[r*5+k]+=F[k];}let v=0;
for(let h=0;h<50;h+=5){let v0=0,p=0,w=0;for(let k=0;k<=4;k++){let N=H[h+k],a=ar[k],wk=F[9-k];v0+=(6*N+Math.min(a,N)+Math.min(a*a,N))*wk;w+=N*wk;if(N)p=Math.max(p,wk);}v+=Math.max(v0,10*p-w);}
if(v>best[0])best=[v,z.join('')];return;}for(let j=0;j<=b;j++){z[i]=j;go(i+1,b-j);}}go(0,9);console.log(n,ar,best);
let x=0;for(let k=5;k<=9;k++){let c=F[9]/F[k]/F[9-k];x+=c*F[9-k]*6*F[k-3];}console.log(x,[8,15,21,26].map(a=>best[0]+a*x));
