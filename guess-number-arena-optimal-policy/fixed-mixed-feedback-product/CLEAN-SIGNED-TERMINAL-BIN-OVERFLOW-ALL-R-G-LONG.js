const F=[1,1,2,6,24,120,720,5040,40320,362880],pc=Array.from({length:256},(_,i)=>i.toString(2).replaceAll("0","").length);
const code=[];
for(let n=0;n<=8;n++){let M=new Map,H=[];for(let m=0;m<1<<n;m++){let r=[],z=0;for(let j=0;j<=n;j++){if(m>>j&1)z++;else if(z){r.push(z);z=0;}}let g=r.sort().join(",");if(!M.has(g))M.set(g,M.size);H.push(M.get(g));}code[n]=H;}
function spec(k){let A0=[11,15,19,24,29][k-5],out=[0],cnt=0;
function gen(q,a){if(q.length){let n=q.length-1,C=code[n],H=new Uint32Array(256),M=new Map,X=[],Y=[],V=[];
for(let i=0;i<n;i++){let x=q[i],y=q[i+1];if(x===y||x===k||y===k)continue;let d=x*10+y,j=M.get(d);
if(j===undefined){j=M.size;M.set(d,j);X.push(x);Y.push(y);V.push(0);}V[j]|=1<<i;}
let d=M.size,U=new Int32Array(1<<d),bits=new Uint16Array(1<<d),succ=new Int8Array(k);
for(let m=0;m<1<<d;m++){if(pc[m]>=k)continue;let a=0,b=0,ok=true;succ.fill(-1);
for(let j=0;j<d;j++)if(m>>j&1){let x=X[j],y=Y[j];if(a>>x&1||b>>y&1){ok=false;break;}a|=1<<x;b|=1<<y;succ[x]=y;bits[m]|=V[j];}
if(ok){for(let j=0;j<d;j++)if(m>>j&1){let y=Y[j];while(succ[y]>=0){y=succ[y];if(y===X[j]){ok=false;break;}}if(!ok)break;}}
if(ok)U[m]=F[k-pc[m]];}
for(let j=0;j<d;j++)for(let m=0;m<1<<d;m++)if(!(m>>j&1))U[m]-=U[m|1<<j];
let v=0,total=0;for(let m=0;m<1<<d;m++){if(U[m]<0)throw Error("negative");H[C[bits[m]]]+=U[m];total+=U[m];}
if(total!==F[k])throw Error("count");for(let x of H)if(x)v+=Math.max(0,10-x,8*Math.min(A0,x)-Math.min(8,Math.max(0,x-A0)));if(v>out[0])out=[v,q,Array.from(H).filter(Boolean)];cnt++;}
if(q.length<9){for(let d=0;d<Math.min(k,a+1);d++){if(q.length>=2&&q[q.length-1]===d&&q[q.length-2]===d)continue;gen([...q,d],Math.max(a,d+1));}
if(q.at(-1)!==k)gen([...q,k],a);}}
gen([],0);return {k,out,cnt};}
console.log([5,6,7,8,9].map(spec));
