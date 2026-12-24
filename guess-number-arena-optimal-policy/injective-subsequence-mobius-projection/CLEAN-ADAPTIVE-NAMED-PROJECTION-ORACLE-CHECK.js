const input={K:Number(process.argv[2]||6)};
// Hierarchical local projection inversion and adaptive free-name oracle, exact native weights.
const K=input.K,F=[1,1,2,6,24,120,720,5040,40320,362880],pc=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
let size=[1],off=[0];for(let l=1;l<=K;l++){off[l]=off[l-1]+size[l-1];size[l]=size[l-1]*(11-l);}let D=off[K]+size[K],N=new Int32Array(D*40),root=Array.from({length:4},()=>({n:0,raw:0}));
function L(w,q){let d=Array(q.length+1).fill(0);for(let x of w){let p=0;for(let j=1;j<=q.length;j++){let v=d[j];d[j]=x===q[j-1]?p+1:Math.max(d[j-1],v);p=v;}}return d.at(-1);}
function id(w){let z=0,m=0,l=0;for(let x of w){x=+x;l++;z=z*(11-l)+x-pc(m&((1<<x)-1));m|=1<<x;}return off[l]+z;}
let num=0;for(let k=0;k<=9;k++){function gen(w,m){if(w.length===k){num++;let r=L(w,'012'),col=r*10+k;root[r].n++;root[r].raw+=F[9-k];N[col]++;
 function sub(i,z,l,used){if(l===K)return;for(let j=i;j<k;j++){let x=+w[j],l1=l+1,z1=z*(11-l1)+x-pc(used&((1<<x)-1));N[(off[l1]+z1)*40+col]++;sub(j+1,z1,l1,used|1<<x);}}sub(0,0,0,0);return;}for(let x=0;x<10;x++)if(x!==k&&!(m>>x&1))gen(w+x,m|1<<x);}gen('',0);}
let states=new Map(),meta=[];
for(let qn=0;qn<=K;qn++){let masks=0,nwords=0;
for(let Q=0;Q<1024;Q++)if(pc(Q)===qn){let W=[],I=new Map();function gen(w,m){let z=id(w);I.set(z,W.length);W.push({w,m,z});for(let x=0;x<10;x++)if(Q>>x&1&&!(m>>x&1))gen(w+x,m|1<<x);}gen('',0);let data=new Int32Array(W.length*40),mass=new Int32Array(W.length*4),top=new Int32Array(W.length*4);
for(let l=qn;l>=0;l--)for(let i=0;i<W.length;i++){let {w,m,z}=W[i];if(w.length!==l)continue;let p=i*40;if(l===qn){for(let c=0;c<40;c++)data[p+c]=N[z*40+c];}else{let bit=(Q^m)&-(Q^m),x=String(31-Math.clz32(bit)),prev=states.get(Q^bit),j=prev.I.get(z)*40;for(let c=0;c<40;c++)data[p+c]=prev.data[j+c];for(let g=0;g<=l;g++){let zz=id(w.slice(0,g)+x+w.slice(g)),j=I.get(zz)*40;for(let c=0;c<40;c++)data[p+c]-=data[j+c];}}
 for(let r=0;r<4;r++)for(let k=0;k<=9;k++){let n=data[p+r*10+k];if(n<0)throw Error('negative');mass[i*4+r]+=n*F[9-k];if(n)top[i*4+r]=Math.max(top[i*4+r],F[9-k]);}}
for(let r=0;r<4;r++){let n=0;for(let i=0;i<W.length;i++)n+=mass[i*4+r];if(n!==root[r].raw)throw Error('mass');}
states.set(Q,{W,I,data,mass,top});masks++;nwords+=W.length;}
meta.push({qn,masks,nwords});}
let checks=[];for(let cap=1;cap<=K;cap++){let free=new Map(),charged=new Map(),fixed=Array(4).fill(0),bestQ=Array(4).fill('');for(let qn=cap;qn>=0;qn--)for(let [Q,T]of states){if(pc(Q)!==qn)continue;let A=new Int32Array(T.W.length*4),C=new Int32Array(T.W.length*4);
for(let i=0;i<T.W.length;i++){let w=T.W[i].w,z=T.W[i].z;for(let r=0;r<4;r++){let j=i*4+r;A[j]=Math.max(0,10*T.top[j]-T.mass[j]);C[j]=Math.max(0,(qn?9:10)*T.top[j]-T.mass[j]);}
if(qn<cap)for(let x=0;x<10;x++)if(!(Q>>x&1)){let Q1=Q|1<<x,U=states.get(Q1),a=free.get(Q1),b=charged.get(Q1),j=U.I.get(z)*4,s=[a[j],a[j+1],a[j+2],a[j+3]],t=[b[j],b[j+1],b[j+2],b[j+3]];for(let g=0;g<=w.length;g++){let j=U.I.get(id(w.slice(0,g)+x+w.slice(g)))*4;for(let r=0;r<4;r++){s[r]+=a[j+r];t[r]+=b[j+r];}}for(let r=0;r<4;r++){A[i*4+r]=Math.max(A[i*4+r],s[r]);C[i*4+r]=Math.max(C[i*4+r],t[r]);}}}
if(qn===cap){for(let r=0;r<4;r++){let s=0;for(let i=0;i<T.W.length;i++)s+=A[i*4+r];if(s>fixed[r]){fixed[r]=s;bestQ[r]=[...'0123456789'].filter(x=>Q>>x&1).join('');}}}
free.set(Q,A);charged.set(Q,C);}
let f=[...free.get(0)],c=[...charged.get(0)];checks.push({cap,fixed,bestQ,adaptive:f,chargeFirst:c,total:f.reduce((x,y)=>x+y,0),totalCharge:c.reduce((x,y)=>x+y,0)});}
// Direct sample projection verification independent of inversion.
let Qs=['0123','04567','012789'].filter(x=>x.length<=K),literal=Qs.map(q=>({q,counts:new Map()}));for(let k=0;k<=9;k++){function gen(w,m){if(w.length===k){let r=L(w,'012');for(let d of literal){let z=id([...w].filter(x=>d.q.includes(x)).join('')),key=z+':'+(r*10+k);d.counts.set(key,(d.counts.get(key)||0)+1);}return;}for(let x=0;x<10;x++)if(x!==k&&!(m>>x&1))gen(w+x,m|1<<x);}gen('',0);}
for(let d of literal){let Q=[...d.q].reduce((s,x)=>s|1<<x,0),T=states.get(Q);for(let i=0;i<T.W.length;i++)for(let c=0;c<40;c++)if(T.data[i*40+c]!== (d.counts.get(T.W[i].z+':'+c)||0))throw Error('literal');}
console.log(JSON.stringify({K,D,num,root,meta,checks,Qs}));