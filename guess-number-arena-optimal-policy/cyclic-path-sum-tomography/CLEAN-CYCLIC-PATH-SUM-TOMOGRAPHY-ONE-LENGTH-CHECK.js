function* perm(a,p=[]){if(!a.length){yield p;return;}for(let i=0;i<a.length;i++)yield* perm(a.slice(0,i).concat(a.slice(i+1)),p.concat(a[i]));}
function rank(m,k){let l=k-m+1,g=(a,b)=>b?g(b,a%b):a, G=g(k,l),C=[...perm(Array.from({length:k-1},(_,i)=>i+1),[0])],W=new Map,rows=C.map(t=>{
 let A=[];for(let i=0;i<G;i++){let P=[];for(let z=0;z<k;z+=G){let j=(i+z)%k;P.push(t[j]+":"+Array.from({length:G-1},(_,u)=>t[(j+1+u)%k]).sort().join(","));}
 let id=P.map((_,n)=>P.slice(n).concat(P.slice(0,n)).join(";")).sort()[0];if(!W.has(id))W.set(id,W.size);A.push(W.get(id));}return A;});
let mod=1009,sub=(a,b)=>((a-b)%mod+mod)%mod,inv=a=>{let v=1;for(let i=0;i<mod-2;i++)v=(v*a)%mod;return v},B=[];
for(let S of rows){let v=new Int32Array(W.size);for(let a of S)v[a]++;for(let i=0;i<W.size;i++)if(v[i]){if(!B[i]){let u=inv(v[i]);for(let j=i;j<W.size;j++)v[j]=v[j]*u%mod;B[i]=v;break;}let u=v[i];for(let j=i;j<W.size;j++)v[j]=sub(v[j],u*B[i][j]);}}
let free=Array.from({length:W.size},(_,i)=>i).filter(i=>!B[i]),nulls=[];
for(let j of free){let v=new Int32Array(W.size);v[j]=1;for(let i=W.size-1;i>=0;i--)if(B[i])for(let k=i+1;k<W.size;k++)v[i]=sub(v[i],B[i][k]*v[k]);let w=[...v].map(x=>x>mod/2?x-mod:x);nulls.push({j,size:Math.max(...w.map(Math.abs)),residual:Math.max(...rows.map(S=>Math.abs(S.reduce((z,i)=>z+w[i],0))))});}
let r=B.filter(x=>x).length;if(m!==4||k!==6||W.size!==90||rows.length!==120||r!==76||nulls.length!==14||nulls.some(x=>x.residual!==0))throw Error('rank/lift');return {m,k,g:G,cols:W.size,rows:rows.length,modrank:r,nulls};}console.log(rank(4,6));