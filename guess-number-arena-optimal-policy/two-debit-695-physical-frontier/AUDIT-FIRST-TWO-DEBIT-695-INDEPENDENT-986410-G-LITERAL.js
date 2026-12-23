 const factorial=[1];for(let i=1;i<=9;i++)factorial.push(factorial[i-1]*i);
 const pow2=Array.from({length:32},(_,x)=>{let n=0;while(x){n++;x&=x-1;}return n;});
 const shapes=[[0,0,1,0,2],[0,0,0,1,2]],names=["00102","00012"],scale=1000000n,p=Array.from({length:12},(_,j)=>j===0?450000:Math.floor(j/4)+j%4<=2?100000:0);
 function hist(K,q,taboo){
  const n=Math.min(K,5),N=1<<n,M=Array(N).fill(0),a=Array(12).fill(0);
  for(let U=0;U<N;U++){let V=0,ok=true;for(let j=0;j<n;j++)if(U>>j&1){const d=q[j];if(d===taboo||(V>>d&1)){ok=false;break;}V|=1<<d;}
   if(ok)M[U]=factorial[9-pow2[U]]/factorial[9-K];}
  for(let j=0;j<n;j++)for(let U=0;U<N;U++)if(!(U>>j&1))M[U]-=M[U|1<<j];
  for(let U=0;U<N;U++){if(M[U]<0)throw Error("hist negative");a[4*pow2[U&3]+pow2[U>>2]]+=M[U];}
  if(a.reduce((r,x)=>r+x,0)!==factorial[9]/factorial[9-K])throw Error("hist mass");return a;
 }

const literal=shapes.map(q=>Array.from({length:10},()=>Array(12).fill(0)));let count=0;
for(let k=0;k<10;k++){const w=[];function dfs(M){if(w.length===k){count++;shapes.forEach((q,i)=>{let l=0,r=0;for(let j=0;j<Math.min(5,k);j++)if(q[j]===w[j]){if(j<2)l++;else r++;}literal[i][k][4*l+r]++;});return;}
 for(let a=0;a<10;a++)if(a!==k&&!(M>>a&1)){w.push(a);dfs(M|1<<a);w.pop();}}
dfs(0);}
if(count!==986410||literal.some((h,i)=>h.some((v,k)=>v.join()!==hist(k,shapes[i],k).join())))throw Error("literal universe mismatch");
console.log(JSON.stringify({count,literal}));