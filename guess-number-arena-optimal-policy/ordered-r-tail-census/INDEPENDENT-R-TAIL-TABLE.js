function table(m){
let z=m-1,M=1<<z, C=Array.from({length:10},()=>Array(m).fill(0)),F=[1];for(let i=1;i<=9;i++)F[i]=i*F[i-1];for(let k=0;k<=9;k++)C[k][0]=F[9]/F[9-k];
let plans=[];for(let j=1;j<m;j++){let w=(1<<j)-1,T=new Int16Array(M);for(let b=1;b<1<<(m-j);b++){let mask=0,sgn=-1;for(let i=0;i<m-j;i++)if(b>>i&1){mask|=w<<i;sgn=-sgn}T[mask]+=sgn}plans.push([...T].flatMap((val,i)=>val?[i,val]:[]))}
let Q=new Int8Array(m),type=new Int16Array(M),A=new Int8Array(9),B=new Int8Array(9),pop=x=>{let s=0;while(x){x&=x-1;s++}return s};let FS=Array.from({length:100},(_,i)=>Array.from({length:10},(_,k)=>{let v=(i/10)|0,e=i%10;return k>=v?F[9-v]/F[k-v]/F[9-k]*F[k-e]:0;}));
let n=0;function go(i,t){if(i<m){Q[i]=9;go(i+1,t);for(let j=0;j<=t&&j<9;j++){Q[i]=j;go(i+1,Math.max(t,j+1))}return}n++;for(let mask=1;mask<M;mask++){A.fill(-1);B.fill(-1);let e=0,v=0,ok=true;for(let j=0;j<z;j++)if(mask>>j&1){let x=Q[j],y=Q[j+1];if(x===9||y===9||x===y||(A[x]>=0&&A[x]!==y)||(B[y]>=0&&B[y]!==x)){ok=false;break}if(A[x]<0){let k=y;while(k>=0&&k!==x)k=A[k];if(k===x){ok=false;break}A[x]=y;B[y]=x;e++;v|=(1<<x)|(1<<y)}}type[mask]=ok?10*pop(v)+e:-1}
for(let j=1;j<m;j++){let P=plans[j-1],w=new Int16Array(100);for(let i=0;i<P.length;i+=2)if(type[P[i]]>=0)w[type[P[i]]]+=P[i+1];for(let k=2;k<=9;k++){let h=0;for(let idx=21;idx<100;idx++)if(w[idx])h+=w[idx]*FS[idx][k];if(h>C[k][j])C[k][j]=h}}
}go(0,0);return {m,n,C}}
const T=Array.from({length:9},(_,i)=>table(i+1));
console.log(JSON.stringify(Array.from({length:10},(_,k)=>T.map(t=>t.C[k]))));
