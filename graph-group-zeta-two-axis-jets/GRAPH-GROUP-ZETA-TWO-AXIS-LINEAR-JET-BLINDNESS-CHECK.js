function hist(ls){let n=1+ls.reduce((a,b)=>a+b), adj=Array(n).fill(0),edges=[];let x=1;for(let l of ls){let v=0;for(let j=0;j<l;j++){adj[v]|=1<<x;adj[x]|=1<<v;edges.push((1<<v)|(1<<x));v=x++;}}let H=Array.from({length:n+1},()=>Array(n).fill(0));for(let u=0;u<(1<<n);u++){let k=0,r=0;for(let v=0;v<n;v++){if((u>>v)&1)k++;else if(adj[v]&u)r++;}for(let e of edges)if((e&u)===e)r++;H[k][r]++}return H}
const a=hist([5,5,7]), b=hist([5,6,6]), d=a.map((r,i)=>r.map((v,j)=>v-b[i][j]));
if(d[0].some(Boolean)||d[1].some(Boolean)||d.some(row=>row.reduce((s,v,j)=>s+j*v,0)!==0||row.reduce((s,v)=>s+v,0)!==0))throw Error("jet discrepancy");
let q=d.flat().reduce((s,v,i)=>s+v*(i%18%2?-1:1),0);
if(q!==-192)throw Error(q);
console.log({n:18,expectedDifferenceAtTwoMinusOne:q});