function run(){
 const types=[[16,[0,1,2,4,8],[]],[8,[0,1,2,3,4],[]],[8,[0,1,2,3,4],[3]]],results=[];
 // Fraction-free direct solve of circulant, not Walsh inversion.
 function inv(a){let n=a.length,m=Array.from({length:n},(_,i)=>Array.from({length:n+1},(_,j)=>BigInt(j===n?(i===0?15:0):a[i^j]))),prev=1n;
 for(let k=0;k<n-1;k++){if(m[k][k]===0n){let i=k+1;while(i<n&&m[i][k]===0n)i++;if(i===n)throw 'singular';[m[k],m[i]]=[m[i],m[k]]}let p=m[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<=n;j++){let v=m[i][j]*p-m[i][k]*m[k][j];if(v%prev)throw 'nonexact';m[i][j]=v/prev}m[i][k]=0n}prev=p}
 let x=Array(n).fill(0n);for(let i=n-1;i>=0;i--){let y=m[i][n];for(let j=i+1;j<n;j++)y-=m[i][j]*x[j];if(y%m[i][i])throw 'noninteger';x[i]=y/m[i][i]}return x.map(Number)}
 for(let [N,S,neg] of types){let a=Array(N).fill(0);for(let i of S)a[i]=neg.includes(i)?-1:1;let J=inv(a);for(let i=0;i<N;i++)if(a.reduce((s,v,j)=>s+v*J[i^j],0)!==(i===0?15:0))throw 'inverse';
 let m=new Int16Array(N),out={},nodes=0,good=0;
 function examine(cost){nodes++;let p=0,q=0;for(let v of m){if(v===5||v===-5)p++;else if(v===10||v===-10)q++;else if(v!==0)return}good++;let key=p+','+q;if(out[key]===undefined||cost<out[key])out[key]=cost}
 function rec(start,remaining,cost){examine(cost);if(remaining===0)return;for(let i=start;i<N;i++)for(let v=1;v<=Math.min(3,remaining);v++)for(let s of [-v,v]){for(let j=0;j<N;j++)m[j]+=s*J[i^j];rec(i+1,remaining-v,cost+v);for(let j=0;j<N;j++)m[j]-=s*J[i^j]}}
 // No anchoring, all coordinate supports and all signs.
 rec(0,6,0);
 let dp=Array.from({length:7},()=>new Set);dp[0].add("0,0");
 for(let k=0;k<=6;k++)for(let x of dp[k]){let [a,b]=x.split(',').map(Number);for(let [s,w] of Object.entries(out))if(w>0&&k+w<=6){let [u,v]=s.split(',').map(Number);dp[k+w].add((a+u)+','+(b+v))}}
 let hits=[];for(let p=0;p<=5;p++)for(let q=0;q<=10;q++)for(let m=0;m<=10;m++){if(p+m>3||m>10-2*p||m>20-2*q)continue;let w=1+2+p+q+2*m,ke=(w-2)/3;if(ke%1||ke<0||ke>3)continue;let a=10-2*p,b=20-2*q-m,k=dp.findIndex(s=>s.has(a+','+b));if(k>=0)hits.push({p,q,m,a,b,c:k,k:ke})}
 results.push({N,S,neg,J,nodes,good,out,hits});
 }
 let tri=[];for(let z=-6;z<=6;z++){let rr=[];for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)for(let d=-3;d<=3;d++){let k=[a,b,c,d];if(a+b+c+d!==z||k.reduce((s,v)=>s+Math.abs(v),0)>6)continue;let v=k.map(x=>z-3*x);if(v.some(x=>Math.abs(x)>2))continue;rr.push({k,v})}if(rr.length)tri.push({z,count:rr.length,n1:rr[0].v.filter(x=>Math.abs(x)===1).length,n2:rr[0].v.filter(x=>Math.abs(x)===2).length,k:rr[0].k})}
 return{results,tri}}
console.log(JSON.stringify(run()))