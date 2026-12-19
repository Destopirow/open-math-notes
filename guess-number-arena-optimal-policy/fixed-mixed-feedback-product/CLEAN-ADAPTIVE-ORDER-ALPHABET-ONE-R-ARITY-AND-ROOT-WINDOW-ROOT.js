function f(n){let a=1;for(let i=2;i<=n;i++)a*=i;return a;}function C(n,r){return r<0||r>n?0:f(n)/(f(r)*f(n-r));}
let S=[];for(let m=0;m<1024;m++){let A=Array.from({length:10},(_,i)=>i).filter(i=>m>>i&1),k=A.length;if(k>=5&&k<=9&&!(m>>k&1))S.push([m,A,k,f(9-k)]);}
let B=[];for(let m=0;m<1024;m++)if(m.toString(2).replaceAll("0","").length===4)B.push(m);
let qs=[...Array.from({length:10},(_,j)=>Array.from({length:10},(_,i)=>i).filter(i=>i!==j).join("")),"011233489","001234589"];
for(let q of qs){let z=Array(10).fill(0);for(let d of q)z[d]++;
let H=Array.from({length:10},()=>new Int32Array(B.length));for(let[m,A,k,w]of S){let label=A.reduce((s,d)=>s+z[d],0);for(let i=0;i<B.length;i++){let r=A.filter(d=>B[i]>>d&1).length,p=0;for(let j=0;j<=k-r;j++)p+=C(r-1,j);if(!r)p=1;H[label][i]+=Math.max(9,8*p*f(r))*w;}}
let a=H.reduce((s,l)=>s+Math.max(...l),0),fixed=Math.max(...B.map((_,i)=>H.reduce((s,l)=>s+l[i],0)));console.log(q,fixed,a,H.map(l=>Math.max(...l)));}
