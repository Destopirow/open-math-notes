
let A=Array(10).fill(0),T=[];
for(let q of ["01234567","01345678","02345678","03456789"]){
const S=[...q].map(Number).filter(x=>x!=1), P=[];
for(let a=0;a<10;a++)for(let b=a+1;b<10;b++)if(a!=2&&b!=2&&(q.includes(a)||q.includes(b)))P.push([a,b]);
let TAB=[];for(let m=1;m<=9;m++)TAB[m]=[];
function run(m){if(!m)return;let a=Array(10).fill(0),b=a.slice();for(let x of S)a[A[x]]++;for(let [x,y] of P)b[A[x]+A[y]]++;let cs=a.map((n,j)=>[8*(n-1)+b[j],j]).filter(([c,j])=>a[j]).sort((x,y)=>x[0]-y[0]);let w=0;for(let h=1;h<=cs.length;h++){w+=cs[h-1][0];let r=TAB[m][h];if(!r||w<r.w)TAB[m][h]={w,A:A.join(''),labs:cs.slice(0,h).map(x=>x[1]),e:cs.slice(0,h).map(([,j])=>[a[j]-1,b[j]])};}}
function gen(j,n){if(j==10)return run(9-n);for(let a=0;a<=n;a++){A[j]=a;gen(j+1,n-a)}}gen(0,9);
T.push({q,tab:TAB.map((R,m)=>[m,R.slice(1).map(o=>o.w)]),examples:[8,9].map(m=>TAB[m])});
}
text(T);
