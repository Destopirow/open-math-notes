// Pure literal verifier for rank closure plus true native paths.
function perm(a){return !a.length?[[]]:a.flatMap((x,i)=>perm(a.slice(0,i).concat(a.slice(i+1))).map(w=>[x,...w]));}
function LIS(w){let d=[];for(let x of w){let j=d.findIndex(y=>y>=x);if(j<0)d.push(x);else d[j]=x;}return d.length;}
function close(a){a=a.slice();for(let j=0;j<a.length;j++)for(let i=0;i<a.length;i++)if(a[i]>>j&1)a[i]|=a[j];return a.some((x,i)=>x>>i&1)?null:a;}
function maxRank(P,active=(1<<P.length)-1){if(!P)return -1;let n=P.length,mat=Array(n).fill(-1),cnt=0;for(let i=0;i<n;i++)if(active>>i&1){let seen=0;function aug(x){for(let y=x+1;y<n;y++)if((active>>y&1)&&(P[y]>>x&1)&&!(seen>>y&1)){seen|=1<<y;if(mat[y]<0||aug(mat[y])){mat[y]=x;return true;}}return false;}if(aug(i))cnt++;}
let k=0;for(let i=0;i<n;i++)k+=active>>i&1;return k-cnt;}
function force(P,h,active=(1<<P.length)-1){let out=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let a=P.slice(),b=P.slice();a[i]|=1<<j;b[j]|=1<<i;let A=maxRank(close(a),active),B=maxRank(close(b),active);out.push({i,j,A,B,forced:A<h?j+'<'+i:B<h?i+'<'+j:''});}return out;}
let seed=725,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32),stats=[];
for(let n=2;n<=7;n++){let all=perm(Array.from({length:n},(_,i)=>i)),t=n<=5?200:100,checked=0;for(let it=0;it<t;it++){let order=all[Math.floor(rand()*all.length)],P=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rand()<.3)P[order[i]]|=1<<order[j];P=close(P);let active=(1<<n)-1;if(it%3===0)active^=1<<Math.floor(rand()*n);let ext=all.filter(w=>w.every((x,i)=>w.slice(0,i).every(y=>!(P[x]>>y&1)))),M=Math.max(...ext.map(w=>LIS(w.filter(x=>active>>x&1))));if(M!==maxRank(P,active))throw Error('width');for(let h=1;h<=M;h++){let T=ext.filter(w=>LIS(w.filter(x=>active>>x&1))>=h),F=force(P,h,active);for(let e of F){let A=T.some(w=>w.indexOf(e.i)<w.indexOf(e.j)),B=T.some(w=>w.indexOf(e.j)<w.indexOf(e.i));if(A!==(e.A>=h)||B!==(e.B>=h))throw Error('orientation');checked++;}}}
stats.push({n,t,checked});}
function L(w,q){let d=Array(q.length+1).fill(0);for(let x of w){let p=0;for(let j=1;j<=q.length;j++){let v=d[j];d[j]=x===q[j-1]?p+1:Math.max(d[j-1],v);p=v;}}return d.at(-1);}
let F=[1,1,2,6,24,120,720,5040,40320,362880],N=0,C=Array(6).fill(0),raw=Array(6).fill(0),unique=[],local=[],other=[],two=[];
for(let k=0;k<=9;k++){function rec(w,m){if(w.length===k){N++;if(L(w,'123456789')!==3)return;C[0]++;raw[0]+=F[9-k];if(L(w,'654321')===6)two.push(w);if([...'1235'].some(x=>!(m>>x&1)))return;C[1]++;raw[1]+=F[9-k];if([...'046789'].some(x=>m>>x&1))return;C[2]++;raw[2]+=F[9-k];other.push(w);if(L(w,'52')===2){C[3]++;raw[3]+=F[9-k];if(L(w,'153')===3){C[4]++;raw[4]+=F[9-k];unique.push(w);}}if(L(w,'315')===3&&L(w,'25')===2)local.push(w);return;}for(let x=0;x<=9;x++)if(x!==k&&!(m>>x&1))rec(w+x,m|1<<x);}rec('',0);}
let T={};for(let w of two){let k=w.length;T[k]??=[];T[k].push(w);}
let only=unique[0],proper=[];for(let m=1;m<15;m++){let q=[...only].filter((_,i)=>m>>i&1).join('');if(other.filter(w=>L(w,q)===q.length).length===1)proper.push(q);}
if(unique.join()!=='1523'||proper.length||local.sort().join()!=='2315,3125'||two.length!==210)throw Error('native fixtures');
console.log(JSON.stringify({stats,N,C,raw,unique,proper,local,other:(other.sort()),two:Object.fromEntries(Object.entries(T).map(([k,w])=>[k,{n:w.length,supports:[...new Set(w.map(x=>[...x].sort().join('')))]}]))}));
