
const F=[1,1,2,6,24,120,720,5040,40320,362880],C=(n,r)=>r>n?0:F[n]/F[r]/F[n-r],Ar=[1,4,7,9,12];
function hist(q,c,k){
 let D=new Map;
 for(let i=0;i<Math.min(k,q.length);i++)if(+q[i]!==k){let a=D.get(q[i])||[0,0];a[i<c?0:1]++;D.set(q[i],a);}
 let R=Array.from({length:5},()=>Array(5).fill(0));R[0][0]=1;let d=0;
 for(let[a,b]of D.values()){for(let i=d+1;i>=0;i--)for(let j=d+1-i;j>=0;j--)R[i][j]+=(i?a*R[i-1][j]:0)+(j?b*R[i][j-1]:0);d++;}
 let H=new Int32Array(50);
 for(let u=0;u<=d;u++)for(let v=0;u+v<=d;v++)if(R[u][v])for(let i=0;i<=u;i++)for(let j=0;j<=v;j++)H[10*i+j]+=(-1)**(u-i+v-j)*C(u,i)*C(v,j)*F[9-u-v]/F[9-k]*R[u][v];
 return H;
}
let best=[0,null],N=0,by=[0,0,0,0,0];function go(q){if(q)for(let c=1;c<=q.length;c++){let V=Array.from({length:5},(_,k)=>hist(q,c,k)),v=0;for(let r=0;r<50;r++){let S=0,w=0,p=0;for(let k=0;k<=4;k++){let n=V[k][r],t=F[9-k],a=Ar[k];if(n)p=Math.max(p,t);w+=n*t;S+=(6*n+Math.min(n,a)+Math.min(n,a*a))*t;}v+=Math.max(S,10*p-w);}N++;if(v>best[0])best=[v,[q,c]];by[q.length]=Math.max(by[q.length],v);}
if(q.length<4)for(let d=0;d<10;d++)go(q+d);}
go("");console.log(N,best,by);
