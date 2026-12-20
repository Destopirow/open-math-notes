
const F=[1,1,2,6,24,120,720,5040,40320,362880], C=(n,r)=>r>n||r<0?0:F[n]/F[r]/F[n-r],Ar=[1,4,7,12,18];
const CO=[];for(let n=0;n<=8;n++){let M=new Map,H=[];for(let m=0;m<1<<n;m++){let r=[],z=0;for(let j=0;j<=n;j++){if(m>>j&1)z++;else if(z){r.push(z);z=0;}}let g=r.sort().join(",");if(!M.has(g))M.set(g,M.size);H.push(M.get(g));}CO[n]=H;}
let best=[0,null],N=0,by=[];
function exam(q){let n=q.length-1,C0=CO[n],nodes=new Map,X=[],Y=[],V=[];for(let i=0;i<n;i++){let x=q[i],y=q[i+1];if(x===y)continue;let d=x*10+y,j=nodes.get(d);if(j===undefined){j=X.length;nodes.set(d,j);X.push(x);Y.push(y);V.push(0);}V[j]|=1<<i;}
let H=Array.from({length:5},()=>new Int32Array(32)),P=Array.from({length:5},()=>new Int32Array(1<<X.length)),bits=new Uint16Array(1<<X.length),succ=new Int8Array(10);
let pop=x=>x.toString(2).replaceAll("0","").length;
for(let m=0;m<1<<X.length;m++){let i0=pop(m);if(i0>=4)continue;let a=0,b=0,ok=true;succ.fill(-1);
for(let j=0;j<X.length;j++)if(m>>j&1){let x=X[j],y=Y[j];if(a>>x&1||b>>y&1){ok=false;break;}a|=1<<x;b|=1<<y;succ[x]=y;bits[m]|=V[j];}
if(ok){for(let j=0;j<X.length;j++)if(m>>j&1){let y=Y[j];while(succ[y]>=0){y=succ[y];if(y===X[j]){ok=false;break;}}if(!ok)break;}}
if(!ok)continue;let U=a|b,u=pop(U);for(let k=u;k<=4;k++)if(!(U>>k&1))P[k][m]=C(9-u,k-u)*F[k-i0];}
for(let k=0;k<=4;k++){let A=P[k];for(let j=0;j<X.length;j++)for(let m=0;m<1<<X.length;m++)if(!(m>>j&1))A[m]-=A[m|1<<j];for(let m=0;m<1<<X.length;m++)H[k][C0[bits[m]]]+=A[m];}
let v=0;for(let r=0;r<32;r++){let p=0,w=0,z=0;
for(let k=0;k<=4;k++){let n=H[k][r],t=F[9-k],a=Ar[k];if(n)p=Math.max(p,t);w+=n*t;z+=(6*n+Math.min(n,a)+Math.min(n,a*a))*t;}
v+=Math.max(z,10*p-w);}
if(v>best[0])best=[v,q];by[q.length]=Math.max(by[q.length]||0,v);N++;}
function go(q,n){if(q.length)exam(q);
if(q.length<6)for(let d=0;d<Math.min(10,n+6);d++)go([...q,d],Math.max(n,d-4));}
go([],0);console.log(N,best,by);
