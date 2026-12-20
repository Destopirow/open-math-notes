const F=[1,1,2,6,24,120,720,5040,40320,362880], out=[];
for(let k=5;k<=9;k++){const h=9;let best=Infinity,word='',count=0;
function run(q){let a=[...new Set(q.slice(1).map((y,i)=>q[i]*10+y).filter(z=>Math.floor(z/10)!==z%10&&Math.floor(z/10)!==h&&z%10!==h))],v=0;
for(let m=0;m<1<<a.length;m++){let succ=Array(h).fill(-1),heads=0,c=0,ok=true;
for(let j=0;j<a.length;j++)if(m>>j&1){let x=Math.floor(a[j]/10),y=a[j]%10;if(succ[x]>=0||(heads>>y&1)){ok=false;break;}succ[x]=y;heads|=1<<y;c++;}
if(!ok||c>=h)continue;
for(let i=0;i<h&&ok;i++){let x=i,t=0;while(x>=0&&t<=h){x=succ[x];t++;}if(t>h&&x>=0)ok=false;}if(ok){let u=0;for(let i=0;i<h;i++)if(succ[i]>=0||(heads>>i&1))u++;if(u<=k)v+=(c%2?-1:1)*F[k-c]*F[9-u]/F[k-u]/F[9-k];}}
count++;if(v<best){best=v;word=q.join('');}}
function gen(q,a){if(q.length)run(q);if(q.length===9)return;for(let d=0;d<Math.min(h,a+1);d++)gen([...q,d],Math.max(a,d+1));gen([...q,h],a);}
gen([],0);out.push({k,best,word,count});}
console.log(JSON.stringify(out));
