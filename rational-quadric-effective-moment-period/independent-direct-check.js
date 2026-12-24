function v2(x,L=999){if(x===0n)return L;let v=0;while((x&1n)===0n){v++;x>>=1n}return v}
function invodd(x,M){let a=x,b=M,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}if(a!==1n)throw Error('not unit');return (u%M+M)%M}
function grid(d,k){let a=[];function rec(i,left,s){if(i===d){a.push(s);return}for(let j=0;j<=left;j++)rec(i+1,left-j,[...s,j])}rec(0,k,[]);return a}
function quat(a,b){let [w,x,y,z]=a,[t,u,v,s]=b;return [w*t-x*u-y*v-z*s,w*u+x*t+y*s-z*v,w*v-x*s+y*t+z*u,w*s+x*v-y*u+z*t]}
function solve(d,k,L=64){let M=1n<<BigInt(L),mask=M-1n,mod=x=>x&mask,mons=grid(d,k).filter(a=>a[d-1]<=1),r=mons.length,base=Array(r).fill(null),pivs=Array(r).fill(L),cols=0;
function insert(a){for(let i=0;i<r;i++){a[i]=mod(a[i]);if(!a[i])continue;let v=v2(a[i],L);if(v<pivs[i]){let div=1n<<BigInt(v),unit=a[i]/div,iv=invodd(unit,M);let t=a.map((x,j)=>j<i?0n:mod(x*iv)),old=base[i];base[i]=t;pivs[i]=v;if(!old)return;a=old}let q=a[i]>>BigInt(pivs[i]);for(let j=i;j<r;j++)a[j]=mod(a[j]-q*base[i][j])}}
let pars=grid(d-1,2*k),parity=Array.from({length:1<<(d-1)},(_,i)=>Array.from({length:d-1},(_,j)=>(i>>j)&1)).filter(a=>a.reduce((s,x)=>s+x,0)%2===0);
for(let axis=0;axis<d;axis++)for(let s of [-1n,1n])for(let b of parity)for(let v of pars){let u=v.map((x,i)=>BigInt(2*x+b[i])),Q=u.reduce((s,x)=>s+x*x,0n),D=1n+Q,x=[];for(let i=0,j=0;i<d;i++)x.push(i===axis?s*(1n-Q):2n*u[j++]);let ys=d===3?[x]:[x.map(t=>2n*t),...Array.from({length:16},(_,m)=>quat(Array.from({length:4},(_,i)=>m>>i&1?-1n:1n),x))];let Dpow=Array.from({length:k+1},(_,i)=>mod(D**BigInt(i)));for(let y of ys){let powers=y.map(v=>Array.from({length:k+1},(_,i)=>mod(v**BigInt(i))));let a=mons.map(E=>E.reduce((p,e,i)=>mod(p*powers[i][e]),Dpow[k-E.reduce((s,x)=>s+x,0)]));insert(a);cols++}}
if(pivs.some(v=>v===L)||pivs.reduce((s,x)=>s+x,0)>=L)throw Error('precision insufficient '+pivs.join(','));
let gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a<0n?-a:a},lcm=(a,b)=>a/gcd(a,b)*b;
let fractions=mons.map(E=>{if(E.some(e=>e%2))return [0n,1n];let a=BigInt(d===4?2:1)**BigInt(E.reduce((s,x)=>s+x,0)),b=1n,h=0;for(let e of E)for(let j=1;j<e;j+=2){a*=BigInt(j);b*=BigInt(d+2*h);h++}let g=gcd(a,b);return [a/g,b/g]});
let common=fractions.reduce((s,[,b])=>lcm(s,b),1n),cv=v2(common,L),odd=common>>BigInt(cv),iv=invodd(odd,M),target=fractions.map(([a,b])=>mod(a*(common/b)*iv));
function member(e){if(e<cv)return false;let a=target.map(x=>mod(x<<BigInt(e-cv)));for(let i=0;i<r;i++){if(v2(a[i],L)<pivs[i])return false;let q=a[i]>>BigInt(pivs[i]);for(let j=i;j<r;j++)a[j]=mod(a[j]-q*base[i][j])}return true}
let e=0;while(!member(e))e++;return {d,k,r,cols,e,period:2**e,cv,pivs,indexExp:pivs.reduce((s,x)=>s+x,0),L}}

const args=process.argv.slice(2).map(Number);if(args.length===0){for(const [d,k] of [[3,1],[3,2],[3,3],[3,4],[3,5],[3,6],[3,7],[3,8],[3,9],[4,1],[4,2],[4,3],[4,4]])console.log(JSON.stringify(solve(d,k,k<=5?256:1024)));}else console.log(JSON.stringify(solve(args[0],args[1],args[2]??1024)));