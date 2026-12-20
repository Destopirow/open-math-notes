const F=[1,1,2,6,24,120,720,5040,40320,362880],pop=Array.from({length:1024},(_,i)=>i.toString(2).replaceAll('0','').length);
const l="0213041", g="01234567",cut=4,R=4, M=Array(10).fill(0);for(let i=0;i<l.length;i++)M[+l[i]]|=1<<i;
function step(S,d){let x=S|M[d];return x&~(x-((S<<1)|1));}
let D=Array.from({length:10},()=>new Map);D[0].set(0,{id:0,e:[],k:0,m:0,S:0});let L=[...D[0].values()];
for(let i=0;i<9;i++)for(let v of D[i].values()){for(let d=0;d<10;d++)if(!(v.m>>d&1)){let m=v.m|1<<d,S=step(v.S,d),z=(m<<7)|S, u=D[i+1].get(z);if(!u){u={id:L.length,e:[],k:i+1,m,S};D[i+1].set(z,u);L.push(u);}v.e.push([d,u]);}}
for(let i=9;i>=0;i--)for(let v of D[i].values()){v.accept=pop[v.S]===R&&!(v.m>>i&1);v.e=v.e.filter(([d,u])=>u.live);v.live=v.accept||v.e.length>0;}
let A=new Map([[0,new Map([[0,1]])]]),H=new Map,product=0,C=new Map;
for(let v of L)if(v.live){let B=A.get(v.id);if(!B)continue;product+=B.size;if(v.accept)for(let [z,n]of B){let k=(v.m<<8)|z;H.set(k,(H.get(k)||0)+n);}for(let [d,u]of v.e){if(!A.has(u.id))A.set(u.id,new Map);let Z=A.get(u.id),inc=+g[v.k]===d?(v.k<cut?16:1):0;for(let [z,n]of B)Z.set(z+inc,(Z.get(z+inc)||0)+n);}}
function direct(t,m,S,r){let n=t.length;if(pop[S]===R&&!(m>>n&1)){let k=(m<<8)|r;C.set(k,(C.get(k)||0)+1);}if(n<9)for(let d=0;d<10;d++)if(!(m>>d&1))direct(t+d,m|1<<d,step(S,d),r+(+g[n]===d?(n<cut?16:1):0));}direct('',0,0,0);
if(H.size!==C.size||[...C].some(([z,n])=>H.get(z)!==n))throw Error('check');
console.log({worlds:[...H.values()].reduce((a,b)=>a+b),mass:[...H].reduce((a,[z,n])=>a+F[9-pop[z>>8]]*n,0),allNodes:L.length,live:L.filter(x=>x.live).length,product,leaves:H.size});
let B=new Map();for(let [z,n]of H){let r=z&255,m=z>>8,k=pop[m],w=F[9-k],a=B.get(r)||[];a.push([m,n*w,w]);B.set(r,a);}
function stop(X,b){let w=0,c=0;for(let [m,a,z]of X){w+=a;c=Math.max(c,z);}return Math.max(0,(b+1)*c-w);}
let A2=[...B].map(([r,X])=>[r,X,stop(X,8),null]),best0=A2.reduce((s,x)=>s+x[2],0),v=new Uint8Array(1024),a=new Int8Array(10),words=0;
function run(w){if(!w)return;words++;let b=7-((w===7||w===8)?1:0);for(let m=1;m<1024;m++){let low=m&-m,d=31-Math.clz32(low);v[m]=v[m^low]+a[d];}
for(let z of A2){let W=new Int32Array(10),C=new Int32Array(10);for(let [m,u,c]of z[1]){let j=v[m];W[j]+=u;C[j]=Math.max(C[j],c);}let s=0;for(let j=0;j<=w;j++)s+=Math.max(0,(b+1)*C[j]-W[j]);if(s>z[2]){z[2]=s;z[3]=[...a];}}}
function gen(j,w){if(j===10){run(w);return;}for(let n=0;n+w<=9;n++){a[j]=n;gen(j+1,w+n);}}gen(0,0);
console.log({words,old:best0,now:A2.reduce((s,x)=>s+x[2],0),active:A2.filter(z=>z[3]!==null).length,labels:A2.length,rows:A2.filter(z=>z[3]).map(([r,_,s,a])=>[r,s,a])});
let policy=new Map(A2.map(([r,X,s,a])=>[r,a])),V=new Map;
function lis2(t){let a=Array(l.length+1).fill(0);for(let d of t){let p=0;for(let i=1;i<=l.length;i++){let u=a[i];a[i]=d===l[i-1]?p+1:Math.max(a[i],a[i-1]);p=u;}}return a.at(-1);}
function vr(t,m){let n=t.length;if(!(m>>n&1)&&lis2(t)===R){let a1=0,b1=0;for(let i=0;i<g.length;i++)if(t[i]===g[i]){if(i<cut)a1++;else b1++;}let r=16*a1+b1,a=policy.get(r),fee=0,j=0;
if(a){let w=a.reduce((s,n)=>s+n,0);fee=1+((w===7||w===8)?1:0);for(let d=0;d<10;d++)if(m>>d&1)j+=a[d];}
let z=10*r+j,x=V.get(z)||[0,0,8-fee,''];x[0]+=F[9-n];if(F[9-n]>x[1]){x[1]=F[9-n];x[3]=t;}V.set(z,x);
}if(n<9)for(let d=0;d<10;d++)if(!(m>>d&1))vr(t+d,m|1<<d);}vr('',0);
let final=0,wins=0,penalty=0;for(let [W,c,b,t]of V.values())if((b+1)*c>W){final+=(b+1)*c-W;wins++;penalty+=W-c;}
if(final!==A2.reduce((s,x)=>s+x[2],0))throw Error('direct replay');
console.log({final,wins,penalty});