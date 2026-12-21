const C=(n,k)=>k<0||k>n?0:k===0?1:C(n-1,k-1)+C(n-1,k);
const cnt=[];for(let n=5;n<=8;n++){let r=0;for(let i=0;i<=5;i++)for(let j=0;j<=i;j++)if(0<=8-n-j&&8-n-j<=n-i&&0<=n-i&&n-i<=5)r+=C(5,i)*C(i,j);cnt.push(r)}let f=[1];for(let i=1;i<=9;i++)f[i]=f[i-1]*i;
const L=(s,q)=>{let a=Array(q.length+1).fill(0);for(let x of s){let b=[0];for(let j=0;j<q.length;j++)b.push(x===q[j]?a[j]+1:Math.max(a[j+1],b[j]));a=b}return a.at(-1)};
let m=[Array(10).fill(0),Array(10).fill(0)],short=[Array(10).fill(0),Array(10).fill(0)],qs=[[0,1,1,2,4,0,0,0,0,1],[0,1,0,1,1,0,0,0,2,4]],count=0;
function rec(k,s,a){if(!k){count++;let l=L(s,'06578906');if(l>1)return;
let y=Array.from(s,d=>qs[l][+d]).reduce((u,v)=>u+v,0);if(s.length<=1)short[l][y]=Math.max(short[l][y],f[9-s.length]);else m[l][y]+=f[9-s.length];return;}
for(let i=0;i<a.length;i++)rec(k-1,s+a[i],a.slice(0,i)+a.slice(i+1));}
for(let k=0;k<=5;k++)rec(k,'','0123456789'.replace(''+k,''));
let Y9=0,keys=new Set(),newgroup=0;function comp(i,n,arr){if(i===9){let a=[...arr,n],g=a.filter(Boolean).sort((a,b)=>a-b).join()+':'+n;keys.add(g);Y9++;newgroup+=g==='1,1,1,1,1,2,2:0';return;}for(let j=0;j<=n;j++)comp(i+1,n-j,[...arr,j]);}comp(0,9,[]);
console.log({cnt,count,values:short.map((a,i)=>a.reduce((z,x,j)=>z+Math.max(0,11*x-4*m[i][j]),0)),m1:[m[1][0],m[1][2],m[1][4]],Y9,keys:keys.size,newgroup,control:String(21493591649768n-60000n*(6975360n-6410880n)),drop:21474238-21471199});