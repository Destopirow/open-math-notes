const F=[1];for(let i=1;i<=9;i++)F[i]=i*F[i-1];
const R=Array.from({length:10},()=>Array(10).fill(1));
for(let w=1;w<=9;w++){let q=[],cases=0;function f(n){if(q.length===w){cases++;let E=[],D=[];for(let i=0;i+1<w;i++){let a=q[i],b=q[i+1];if(a===9||b===9||a===b){D.push(-1);continue;}let e=10*a+b,j=E.indexOf(e);if(j<0){j=E.length;E.push(e);}D.push(j);}
let C=1<<E.length,K=new Int16Array(C).fill(-1),U=new Uint16Array(C),labs=Array(C);K[0]=0;
for(let s=1;s<C;s++){let O=new Int8Array(10).fill(-1),I=new Int8Array(10).fill(-1),a=s,L=0;for(;a;a&=a-1){let e=E[31-Math.clz32(a&-a)],u=Math.floor(e/10),v=e%10;if(O[u]>=0||I[v]>=0)break;O[u]=v;I[v]=u;L++;U[s]|=(1<<u)|(1<<v);}if(a)continue;
let seen=0;for(let u=0;u<10;u++)if(I[u]<0&&O[u]>=0)for(let v=u;O[v]>=0;v=O[v])seen++;if(seen===L)K[s]=L;}
for(let k=2;k<=4;k++){let A=Int32Array.from(K,(l,s)=>{if(l<0)return 0;let v=0;for(let x=U[s];x;x&=x-1)v++;if(v>k)return 0;return F[9-v]*F[k-l]/F[k-v]/F[9-k];});
 for(let j=0;j<E.length;j++)for(let s=0;s<C;s++)if(!(s>>j&1))A[s]-=A[s|1<<j];
 let P=new Set;for(let s=0;s<C;s++)if(A[s]>0){if(labs[s]===undefined){let h=[],r=0;for(let z of D.concat(-1)){if(z>=0&&(s>>z&1))r++;else if(r){h.push(r);r=0;}}labs[s]=h.sort().join();}P.add(labs[s]);}
 R[k][w]=Math.max(R[k][w],P.size);}
return;}for(let d=0;d<=n&&d<9;d++){q.push(d);f(Math.max(n,d+1));q.pop();}q.push(9);f(n);q.pop();}
f(0);console.log({w,cases,max:R.map(x=>x[w])});}
if(Math.max(...R[3])!==8)throw Error("k3");const h1=1330560+1098720+980*720+360000,total=4523040+h1+7404615;if(total!==15422535)throw Error("full delayed class");console.log({h1,total,shortfall:15442046-total});