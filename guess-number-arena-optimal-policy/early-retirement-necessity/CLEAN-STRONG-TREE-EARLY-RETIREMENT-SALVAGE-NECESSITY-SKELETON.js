
const HA=[],HP=[],FULL=[], MEM=new Map;
function prep(k){let a=k-2,T=[]; function perm(w,x){if(w.length===a){T.push(w);return;}for(let d=0;d<a;d++)if(!(x>>d&1))perm(w+d,x|1<<d);}perm("",0);
let A=[],S=new Map;
function l(q,t){let r=Array(q.length+1).fill(0);for(let d of t){let p=0;for(let i=1;i<=q.length;i++){let x=r[i];r[i]=q[i-1]===d?p+1:Math.max(r[i-1],r[i]);p=x;}}return r[q.length];}
function go(q,m){if(q.length>=2){let H=[];for(let i=0;i<T.length;i++){let r=l(q,T[i]);H[r]=(H[r]||0n)|1n<<BigInt(i);}
let u=H.filter(Boolean).sort((a,b)=>a<b?-1:1).join(",");
if(!S.has(u)||S.get(u)[0].length>q.length)S.set(u,[q,H]);}
if(q.length<a)for(let d=0;d<a;d++)if(!(m>>d&1))go(q+d,m|1<<d);}go("",0);
HA[k]=[...S.values()];HP[k]=T;FULL[k]=(1n<<BigInt(T.length))-1n;}
prep(4);prep(5);prep(6);
function fee(p,w){return 1+(p>>w&1);}
function holes(k,p){let b=[99,0,0];for(let i=k-2;i<=9;i++)for(let j=k;j<=9;j++){let v=fee(p,i)+fee(p|1<<i,j);if(v<b[0])b=[v,i,j];}return b;}
function V(k,m,b,p){if(!m||b<=0)return [0,null];let key=[k,m,b,p].join(":"),z=MEM.get(key);if(z)return z;
let [c,i,j]=holes(k,p),best=[0,null];if((m&m-1n)===0n){best=[Math.max(0,b-c)*k*(k-1),["finish",i,j]];}
else if(b>c+1)for(let [q,H]of HA[k]){let B=H.map(x=>m&x);if(B.filter(Boolean).length<2)continue;
for(let w=q.length;w<=9;w++){let d=fee(p,w);if(b<=d+c)continue;let v=B.reduce((z,x)=>z+V(k,x,b-d,p|1<<w)[0],0);if(v>best[0])best=[v,["L",q,w,H]];}}
MEM.set(key,best);return best;}
function maskGuard(k,r){if(r===null)return FULL[k];return HP[k].reduce((z,t,i)=>((t.indexOf("0")<t.indexOf("1"))===r)?(z|1n<<BigInt(i)):z,0n);}

const F=[1,1,2,6,24,120,720,5040,40320,362880],S=[];for(let m=0;m<1024;m++){let a=Array.from({length:10},(_,i)=>i).filter(i=>m>>i&1),k=a.length;if(k<10&&!(m>>k&1))S.push([m,k,F[k]*F[9-k]]);}

const P=[],A=[];
for(let k=0;k<=5;k++){let a=[];function gen(s,m){if(s.length===k){a.push(s);return;}for(let i=0;i<k;i++)if(!(m>>i&1))gen(s+i,m|1<<i);}gen("",0);P[k]=a;let q=[];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){let v=0n;for(let h=0;h<a.length;h++)if(a[h].indexOf(i)<a[h].indexOf(j))v|=1n<<BigInt(h);q.push([i,j,v]);}A[k]=q;}
let cache=new Map,pops=new Map;function cnt(m){if(pops.has(m))return pops.get(m);let n=0,x=m;while(x){x&=x-1n;n++;}pops.set(m,n);return n;}
function cmp(k,m,b,q){let key=[k,m,b,q].join(":"),z=cache.get(key);if(z)return z;
let n=cnt(m),v=Math.max(0,b+1-n),act=null,fee=q<5?1:2;
if(n>1&&b>fee)for(let [x,y,a]of A[k]){let u=m&a;if(!u||u===m)continue;let w=cmp(k,u,b-fee,q+1)[0]+cmp(k,m^u,b-fee,q+1)[0];if(w>v){v=w;act=[x,y,a];}}
z=[v,act];cache.set(key,z);return z;}
function lay(k,b,q,edge){if(k===4||k===5||k===6)return F[9-k]*V(k,maskGuard(k,edge?!!edge[2]:null),b,896|(q?4:0))[0];if(k>6)return 0;let m=(1n<<BigInt(P[k].length))-1n;
if(edge){let [x,y,r]=edge,a=A[k].find(([i,j])=>i===x&&j===y)[2];m=r?a:m^a;}
return F[9-k]*Math.max(cmp(k,m,b,q)[0],k===3?three(m,b,896|(q?4:0))[0]:0);}
function tr(d){let a="0123456789".replace(String(d),""),tt={H:new Map,w:0,c:0,D:[]},y=[...Array(3)].map((_,i)=>[...a.slice(3*i,3*i+3)].map((d,j)=>d.repeat(1<<j)).join("")+String(d).repeat(i));
 for(let[m,k,w]of S){let x=tt;for(let q of ["",...y]){if(q){let r=[...q].reduce((z,d)=>z+(m>>d&1),0);if(!x.H.has(r))x.H.set(r,{H:new Map,w:0,c:0,D:[]});x=x.H.get(r);}x.w+=w;x.c=Math.max(x.c,F[9-k]);x.D.push([m,k,w]);}}
 function f(x,h){let b=10-h,now=Math.max(0,(b+1)*x.c-x.w),v=0;
 if(h<3)for(let B of x.H.values())v+=f(B,h+1);
 else if(x.D.length===1)v=lay(x.D[0][1],7,0);
 else if(x.D.length===2){
 let [n,k]=x.D.find(z=>!(z[0]>>d&1)),[m,l]=x.D.find(z=>z[0]>>d&1);
 let digs=Array.from({length:10},(_,i)=>i).filter(i=>n>>i&1),e=[...digs.keys()].filter(i=>!(m>>digs[i]&1)).slice(0,2);
 if(e.length!==2)throw Error("bad guard");v=lay(l,6,1)+lay(k,6,1,[...e,0])+lay(k,6,1,[...e,1]);}
 else throw Error("not binary");x.cont=v>now;x.v=Math.max(now,v);return x.v;}
 let v=f(tt,0);return {d,y,v,tt};}


function g3(t,q,c){let v=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])v+=i<c?10:1;return v;}
const C3=new Map;
function three(m,b,p){let key=[m,b,p].join(':'),z=C3.get(key);if(z)return z;
let I=P[3].filter((_,i)=>m>>BigInt(i)&1n),best=[I.length===1?b:0,null];
if(I.length>1)for(let x of "012")for(let y of "012")if(x!==y)for(let wd=3;wd<=9;wd++){
 let q=(x+x+y).padEnd(wd,"3"),cost=1+(p>>wd&1),H=new Map;for(let t of I){let r=g3(t,q,1);if(!H.has(r))H.set(r,[]);H.get(r).push(t);}
 let value=0,tail={};
 for(let [r,A]of H){if(A.length===1){tail[r]={g:A[0]};value+=Math.max(0,b-cost);continue;}
 if(A.length!==2)throw Error("bad pattern");let j=0;while(A[0][j]===A[1][j])j++;let q0="3".repeat(j)+A[0][j],w=q0.length,pp=p|1<<wd;
 while(w<=9&&(pp>>w&1))w++;if(w>9)w=q0.length;
 q0=q0.padEnd(w,"3");let d=1+(pp>>w&1),v=b-cost-d;if(v>0){tail[r]={q:q0,j,yes:A[0],no:A[1]};value+=2*v;}else tail[r]={z:true};}
 if(value>best[0])best=[value,{q,tail}];}
C3.set(key,best);return best;}
let R=tr(4);let Z=[];function go(x,p){if(!x.cont){if(x.v===0){let a=Array(10).fill(0);for(let [,k,w]of x.D)a[k]+=w;Z.push([p,a,x.D.length]);}return;}if(p.length<3)for(let [z,t]of x.H)go(t,[...p,z]);}go(R.tt,[]);let M={};for(let [p,a,n]of Z){let m=M[p.length]??=[0,0,Array(10).fill(0)];m[0]++;m[1]+=n;a.forEach((v,k)=>m[2][k]+=v);}console.log(JSON.stringify({M,Z,y:R.y}));