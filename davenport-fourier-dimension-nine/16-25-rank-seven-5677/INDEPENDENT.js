
function Q(n){let out=[];for(let i=0;i<=(n+1)**3;i++){let b=n+1,x=Math.floor(i/b/b),y=Math.floor(i/b)%b,z=i%b;if(x+y+z<=n)out.push([x,y,z,n-x-y-z])}return out}
const T=v=>[v[0]+v[1]+v[2]+v[3],v[0]-v[1]+v[2]-v[3],v[0]+v[1]-v[2]-v[3],v[0]-v[1]-v[2]+v[3]], prod=(a,b)=>a.map((x,i)=>x*b[i]),inv=a=>T(a).map(x=>x/4);
let n=0,m=0, rows=[];
for(let [bi,B] of Q(7).entries())for(let C of Q(7).slice(0,bi+1)){
let b=T(B),c=T(C),h=inv(prod(b,c));if(h.some(x=>x%3!==1))continue;n++;
// choose M constrained by direct first exterior equation, not D enumeration.
let lists=h.map(x=>Array.from({length:38},(_,y)=>y).filter(y=>6*y+x>=64&&(6*y+x-64)%3===0&&6*y+x<=79));
for(let a of lists[0])for(let f of lists[1])for(let g of lists[2]){let j=37-a-f-g;if(!lists[3].includes(j))continue;let M=[a,f,g,j],t=T(M),D=M.map((v,i)=>(6*v+h[i]-64)/3);
if([[b,C],[c,B]].some(([w,V])=>inv(prod(w,t)).some((x,i)=>x+6*V[i]<64||(x+6*V[i]-64)%3)))continue;m++;
for(let P of Q(16)){let U=M.map((x,i)=>x-2*P[i]);if(U.some(x=>x<0))continue;
let p=T(P),u=T(U);
let z=inv(p.map((x,i)=>x*x+u[i]*u[i]+b[i]*b[i]+c[i]*c[i]+36+4*x*u[i]));
if(z.some((x,i)=>{let excess=x-(i?128:165);return excess<0||excess%6}))continue;
rows.push({P,U,D});
}}}
function calc(A,r,cap){let N=1<<r,f=Array(N+1).fill(Infinity),z=Array(N+1).fill(-Infinity),sets=Array.from({length:N},(_,i)=>A.reduce((s,j)=>s|(1<<(i^j)),0));
// exact pair collision counts via occupancy per site, not incidence union
function go(i,k,hit,counts,c){f[k]=Math.min(f[k],c);if(c===0)z[k]=Math.max(z[k],sets.filter(s=>!(hit&s)).length);for(let j=i;j<N;j++){let v=sets[j],e=0;for(let x=0;x<N;x++)if(v>>>x&1)e+=counts[x]++;go(j+1,k+1,hit|v,counts,c+e);for(let x=0;x<N;x++)if(v>>>x&1)counts[x]--;}}
if(r<5)go(0,0,0,Array(N).fill(0),0);
let best=[[0,0]];for(let j=0;j<1<<(5-r)&&r<5;j++){let u=Array.from({length:best.length+N},()=>[Infinity,-Infinity]);for(let i=0;i<best.length;i++)for(let k=0;k<=N;k++){u[i+k][0]=Math.min(u[i+k][0],best[i][0]+f[k]);u[i+k][1]=Math.max(u[i+k][1],best[i][1]+z[k]);}best=u;}
if(r===5)best=Array.from({length:33},(_,n)=>[Math.max(0,2*n*(n-1)-6*Math.floor(n*n/4)),n>=4?0:32]);
let count={};for(let {P,U,D} of rows){let key=[...D].sort().join(''),a=count[key]??=[0,0,0,0,0];a[0]++;if(P.some((v,i)=>best[v][0]>cap[D[i]]||(!D[i]&&U[i]>best[v][1])))continue;a[1]++;
let one=P.some((v,i)=>v===4&&D[i]===1&&U[i]>0),zero=P.some((v,i)=>v===3&&D[i]===0&&U[i]>=3);a[2]+=one;a[3]+=zero;a[4]+=!one&&!zero;}
return {f:f.slice(0,9),z:z.slice(0,9),count};}
const out={n,m,rows:rows.length, strong:[],weak:[]};for(let [A,r] of [[[0,1,2,3,4,5],3],[[0,1,2,3,4,8],4],[[],5]]){out.strong.push(calc(A,r,[0,1,6,10,12,16]));out.weak.push(calc(A,r,[0,1,6,10,21,28]));}console.log(JSON.stringify(out,null,2));