function f(n){let a=1;for(let i=2;i<=n;i++)a*=i;return a;}function C(n,r){return r<0||r>n?0:f(n)/(f(r)*f(n-r));}
let best=[0,null], rows=[];
for(let m=0;m<1024;m++){let B=Array.from({length:10},(_,i)=>i).filter(i=>m>>i&1);if(B.length!==4)continue;let a=0,ones=0,z=[];
for(let k=5;k<=9;k++){let b=4-(m>>k&1),v=0;for(let r=0;r<=b;r++){let q=C(b,r)*C(9-b,k-r);let p=0;for(let j=0;j<=k-r;j++)p+=C(r-1,j);if(r===0)p=1;if(q){v+=q*f(r)*p*f(9-k);if(f(r)*p===1)ones+=q*f(9-k);}}a+=v;z.push(v);}
if(a>best[0])best=[a,B,z,ones];rows.push([a,ones]);
}console.log(rows.length,best,Math.max(...rows.map(([a,o])=>8*a+o)));
