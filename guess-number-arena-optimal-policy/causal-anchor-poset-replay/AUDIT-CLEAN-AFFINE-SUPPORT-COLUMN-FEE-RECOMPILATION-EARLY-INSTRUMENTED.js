const selected=(()=>{
const C=Array.from({length:512},(_,n)=>n.toString(2).replaceAll('0','').length);
function fast(P,i,m,q,c){let p=P[i];if(m==='L'){let s=0;for(let d of q){let x=s|(p[d]<0?0:1<<p[d]);s=x&~(x-((s<<1)|1));}return C[s];}
let a=0,b=0;for(let j=0;j<q.length;j++)if(p[q[j]]===j)j<c?a++:b++;return 10*a+b;}
function build(W,P,b,p){const ob=(i,m,q,c)=>fast(P,i,m,q,c);
const A=[];for(let a=0;a<9;a++)for(let b=a+1;b<9;b++)A.push(['L',''+a+b,0]);
for(let a=0;a<9;a++){let d='';for(let j=0;j<9;j++)d+=(a+4*j)%9;A.push(['L',d.slice(0,4),0],['L',d.slice(0,6),0],['G',d.slice(0,8),4]);}
const Hfixed=A.map(([m,q,c])=>{let h=new Uint8Array(W.length);for(let i=0;i<W.length;i++)h[i]=ob(i,m,q,c);return h;});
const ML=Array.from({length:W.length+1},(_,x)=>x?x*Math.log(x):0);
function chooseWidth(p,x){for(let j=x;j<=9;j++)if(!(p>>j&1))return j;return x;}
function compute(I,b,p,dynamic){const n=I.length,stop=Math.max(0,b+1-n);
if(n<=1||b<=1)return{v:stop,g:stop?I[0]:-1};
let M=A.slice(),best=null,bq=Infinity;
if(dynamic){for(let v=0;v<(n>=24?4:Math.min(4,n));v++){let t=W[I[Math.floor((n-1)*v/Math.max(1,Math.min(3,n-1)))]];
for(let r of [3,5,7]){let off=(2*v+r)%9,q=t.slice(off)+t.slice(0,off);M.push(['L',q.slice(0,r),0]);}
M.push(['G',t.slice(0,7),3],['G',t,4]);}}
for(let idx=0;idx<M.length;idx++){let [m,q,c]=M[idx],w=chooseWidth(p,q.length),f=1+(p>>w&1),bb=b-f;if(bb<=0)continue;
let F=new Uint32Array(100),obs=Hfixed[idx];for(let i of I)F[obs?obs[i]:ob(i,m,q,c)]++;
let h=0,live=0,u=0;for(let z of F)if(z){h+=ML[z];live++;u+=Math.max(0,bb+1-z);}if(live<2)continue;
let eq=(h-ML[n])/n/f-(n<80?0.25*u/n:0);
if(eq<bq){bq=eq;best=[idx,[m,q,c],w,bb]}}
if(!best)return {v:stop,g:stop?I[0]:-1};
let [idx,Q,w,bb]=best,[m,q,c]=Q,S=new Map(),tmp=Hfixed[idx];
for(let i of I){let o=tmp?tmp[i]:ob(i,m,q,c);if(!S.has(o))S.set(o,[]);S.get(o).push(i)}
let v=0,R=new Map();for(let [o,I0]of S){let z=compute(I0,bb,p|1<<w,dynamic);v+=z.v;R.set(o,z);}
return v>stop?{v,Q,w,R}:{v:stop,g:stop?I[0]:-1}
}

return compute(Array.from(W.keys()),b,p,true);
}
function getRaw(t){let x=0,y=0;for(let i=0;i<6;i++)if(t[i]==='012889'[i])i<3?x++:y++;return [x,y];}
const table=new Map();
for(let k=7;k<=9;k++){
 const all='0123456789'.replace(String(k),''),a=[...all],group=new Map();
 function store(t,m){
  let [r,s]=getRaw(t), v=[...'34567'].reduce((z,x)=>z+(m>>x&1),0);
  if((s&&v===k-4)||(!s&&k===9)){const code=10*k+r,tag=100*s+code;
   let A=group.get(tag);if(!A)group.set(tag,A=[]);A.push([...t].map(x=>a.indexOf(x)).join(''));}
 }
 function gen(t,m){if(t.length===k){if((m&7)===7&&(!m||m>>8&1||m>>9&1))store(t,m);return}for(let d of a)if(!(m>>d&1))gen(t+d,m|1<<d)}
 gen('',0);for(let [z,A] of group){let P=A.map(t=>[...t].reduce((r,d,i)=>(r[d]=i,r),Array(9).fill(-1)));let marked=z>=100,b=marked?7:6,p=marked?224:450;
  // Compute normalized physical G8/9 features on the honest support union.
  let T=build(A,P,b,p);table.set(z,{A,T,a,k});}
}
return function(k,r,side,rawG,l){
 let z=table.get(100*side+10*k+r);if(!z)throw Error('missing reachable k/r');
 let {A,T,a}=z;
 while(T.Q){let [m,q,c]=T.Q; q=[...q].map(x=>a[+x]).join('');q=q.padEnd(T.w,m==='L'?q.at(-1):String(k));let o=m==='L'?l(q):rawG(q,c).reduce((s,z,i)=>s+z*(i?1:10),0);T=T.R.get(o);if(!T)throw Error('wrong physical receipt partition');}
 return T.g===-1?null:[...A[T.g]].map(x=>a[+x]).join('');
};
})();
const FLAGS=typeof process==='undefined'?[]:process.argv.slice(2), USE_BANK=!FLAGS.includes('--baseline'), USE_CHAIN=!FLAGS.includes('--no-chain');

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
function lay(k,b,q,edge){if(k===4||k===5||k===6){let guard=edge?!!edge[2]:null,p=896|(q?4:0),m=guard===null?NB[k].F:guard?NB[k].pairs[0][1]:NB[k].F^NB[k].pairs[0][1];return F[9-k]*Math.max(V(k,maskGuard(k,guard),b,p)[0],(USE_BANK?bfs(k,m,b,p,5)[0]:0));}if(k>6)return 0;let m=(1n<<BigInt(P[k].length))-1n;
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
const NB={},BMC={};function newBank(k){
const W=[];function per(t,m){if(t.length===k){W.push(t);return}for(let a=0;a<k;a++)if(!(m>>a&1))per(t+a,m|1<<a)}per('',0);
const b=[];function add(m,q,c){let M=new Map();W.forEach((t,i)=>{let r=nbobs(t,m,q,c);M.set(r,(M.get(r)||0n)|(1n<<BigInt(i)))});if(M.size>1)b.push({m,q,c,v:[...M.values()],M});}
let s=W[0];for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){add('L',''+i+j,0);for(let z=j+1;z<k;z++)for(let q of [''+i+j+z,''+z+j+i])add('L',q,0)}
for(let i=0;i<k;i++)for(let a of [s,s.split('').reverse().join('')]){let q=a.slice(i)+a.slice(0,i);add('L',q,0);add('G',q,k>>1);add('G',q,1);}
for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){add('G',String(i).repeat(k>>1)+String(j).repeat(k-(k>>1)),k>>1)}
const pairs=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>W.reduce((z,t,h)=>t.indexOf(String(i))<t.indexOf(String(j))?z|(1n<<BigInt(h)):z,0n)));NB[k]={W,b,pairs,F:(1n<<BigInt(W.length))-1n};
}
function nbobs(t,m,q,c){if(m==='G')return g3(t,q,c);let row=Array(t.length+1).fill(0);for(let d of q){let p=0;for(let i=1;i<=t.length;i++){let x=row[i];row[i]=t[i-1]===d?p+1:Math.max(row[i-1],row[i]);p=x}}return row[t.length]}
const bitc=new Map();function nCount(m){let z=bitc.get(m);if(z!==undefined)return z;z=0;for(let p=m;p;p&=p-1n)z++;bitc.set(m,z);return z;}
function fresh(p,lo){for(let i=lo;i<=9;i++)if(!(p>>i&1))return i;return lo}
function forcedChain(k,m){let seq='',P=NB[k].pairs;function rec(s,u){if(s.length>seq.length)seq=s;for(let i=0;i<k;i++)if(!(u>>i&1)&&(!s||(P[+s.at(-1)][i]&m)===m))rec(s+i,u|1<<i);}rec('',0);return seq}
function bfs(k,m,b,p,h){if(!m||b<=0)return [0];const n=nCount(m),init=Math.max(0,b+1-n);if(n===1||h===0)return [init];const C=BMC[k]??=new Map(),key=[m,b,p,h].join('/');if(C.has(key))return C.get(key);let best=[init],a=[];const seq=forcedChain(k,m),holes=k-seq.length;if(USE_CHAIN&&(holes===1||holes===2)){let i=fresh(p,seq.length),pp=p|1<<i,j=holes===2?fresh(pp,k):0,fee=1+(p>>i&1)+(j?1+(pp>>j&1):0),score=Math.max(0,b-fee)*n;if(score>best[0])best=[score,seq,i,j];}
for(const q of NB[k].b){let v=q.v.map(z=>z&m).filter(Boolean);if(v.length<2)continue;let w=q.q.length;while(w<=9&&(p>>w&1))w++;if(w>9)w=q.q.length;const next=b-1-(p>>w&1);if(next<=0)continue;let quality=0;for(let x of v){const g=nCount(x);quality+=g*Math.log(g)+0.4*+(g>next);}quality-=0.5*next*n; a.push([quality,w,next,v,q]);}
a.sort((x,y)=>x[0]-y[0]);for(const [,w,next,v,q]of a.slice(0,2)){let z=0;for(let x of v)z+=bfs(k,x,next,p|1<<w,h-1)[0];if(z>best[0])best=[z,w,q];}
C.set(key,best);return best;
}
for(let k=4;k<=6;k++)newBank(k);
const ATLAS={d:0,M:0,w:0,g:null,a:null,H:new Map};let R=tr(4),total=0,st=[0,0,0],by=Array(10).fill(0);
let pop=(m)=>m.toString(2).replaceAll("0","").length;
function actual(t,m){
 let k=t.length,b=10,p=0,x=R.tt,h=0,guess=null;
 const wt=F[9-k];let X=ATLAS, trace=[];
 function enter(x){trace.push(x);x.P=p;x.M+=wt;x.U=(x.U||0)|m;x.K=Math.max(x.K||0,k);if(wt>x.w){x.w=wt;x.g=t;}}
 enter(X);
 function mark(mode,q,cut,r){let name=[mode,q,cut].join("|");if(X.a&&X.a!==name)throw Error("nonphysical action after same observable transcript");X.a=name;if(mode==='Y')(X.S??=new Set()).add(m);let d=X.d+1+(p>>q.length&1);if(!X.H.has(r))X.H.set(r,{d,M:0,w:0,g:null,a:null,H:new Map});X=X.H.get(r);if(X.d!==d)throw Error("unequal debit");enter(X);}
 function rawG(q,c){let a=0,v=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])i<c?a++:v++;mark("G",q,c,a+","+v);ask(q);return [a,v];}
 function ask(s){let w=s.length;b=Math.max(0,b-1-(p>>w&1));p|=1<<w;}
 function y(q){let r=[...q].reduce((z,d)=>z+(m>>d&1),0);mark('Y',q,0,r);ask(q);return r;}
 function l(q){let row=new Int8Array(q.length+1);for(let d of t){let p=0;for(let i=1;i<=q.length;i++){let v=row[i];row[i]=q[i-1]===d?p+1:Math.max(row[i-1],row[i]);p=v;}}mark('L',q,0,row[q.length]);ask(q);return row[q.length];}
 function digs(s){return Array.from({length:10},(_,i)=>i).filter(i=>s>>i&1);}
 let rr=[],early=null,markinfo=null;
 while(h<3&&x.cont){let o=y(R.y[h++]);rr.push(o);x=x.H.get(o);
 if(h===1&&o===7){
 markinfo=rawG('012889',3);if(markinfo[1]>2)throw Error('marker impossible');
 if(markinfo[1]){let v=y('34567');if(v>=3){if(k!==v+4||markinfo[1]!==1||p!==224||b!==7)throw Error('cross-length classifier');early=v+4;break;}}}
 if(h===2&&rr[0]===7&&rr[1]===8)break;
 }
 if(early!==null){guess=selected(early,markinfo[0],1,rawG,l);}
 else if(h===2&&rr[0]===7&&rr[1]===8){if(!markinfo||markinfo[1]||b!==7||p!==448)throw Error('ordering reroute price');if(y('8')){if(k!==9||b!==6||p!==450)throw Error('safe suffix');guess=selected(9,markinfo[0],0,rawG,l);}}

 else if(!x.cont){if(x.v){let c=x.D.find(([m,j])=>F[9-j]===x.c)[0];guess=digs(c).join("");}}
 else{
 let [C,L]=x.D[0],edge=null,n=0;
 if(x.D.length===2){
 let [a,j]=x.D.find(z=>!(z[0]>>R.d&1)),[d,i]=x.D.find(z=>z[0]>>R.d&1),e=[...digs(a).keys()].filter(j=>!(d>>digs(a)[j]&1)).slice(0,2);
 let [u,v]=e.map(i=>digs(a)[i]);let r=l(String(u)+String(v));n=1;if(r===0){C=d;L=i;}else{C=a;L=j;edge=[...e,r===2];}}
 
if(L===4||L===5||L===6){
 let ds=digs(C).map(String),e=edge?edge.slice(0,2):[0,1],anc=[...e,...[...ds.keys()].filter(i=>!e.includes(i))].slice(0,L-2).map(i=>ds[i]),extra=ds.filter(d=>!anc.includes(d)),miss=String(digs((~C)&1023)[0]);let M=maskGuard(L,edge?!!edge[2]:null);
 let g0=edge?!!edge[2]:null,zm=g0===null?NB[L].F:g0?NB[L].pairs[0][1]:NB[L].F^NB[L].pairs[0][1];
const allRoles=[...e,...[...ds.keys()].filter(i=>!e.includes(i))].map(i=>ds[i]);
 if(markinfo){const G=NB[L].W.reduce((z,w,i)=>{let t=[...w].map(x=>allRoles[+x]).join(''),r=g3(t,'012889',3);return r===10*markinfo[0]+markinfo[1]?z|1n<<BigInt(i):z},0n);zm&=G;if(!zm)throw Error('short support literal guard');}
 if(USE_BANK&&(markinfo&&bfs(L,zm,b,p,5)[0]>0||bfs(L,zm,b,p,5)[0]>V(L,M,b,p)[0])){
 const ord=[...e,...[...ds.keys()].filter(i=>!e.includes(i))].map(i=>ds[i]);
 const phys=q=>[...q].map(i=>ord[+i]).join('');
 let h=5;
 for(;;){let [v,w,Q,J]=bfs(L,zm,b,p,h);
 if(!v)break;
 if(w===undefined){guess=phys(NB[L].W.find((_,i)=>zm>>BigInt(i)&1n));break;}
 if(typeof w==='string'){let B=[...phys(w)],extra=ord.filter(d=>!B.includes(d)),pre=rawG(B.join('').padEnd(Q,miss),1).reduce((a,b)=>a+b,0);
 if(!J){guess=[...B.slice(0,pre),extra[0],...B.slice(pre)].join('');}
 else {let a=Array(J).fill(miss);for(let i=0;i<B.length;i++)if(i+2>pre)a[i+2]=B[i];a[pre]=extra[0];let [x,suf]=rawG(a.join(''),pre+1),last=L-1-suf,z=[],j=0;for(let i=0;i<L;i++)z.push(i===pre?extra[x?0:1]:i===last?extra[x?1:0]:B[j++]);guess=z.join('');}
 if(guess!==t)throw Error('wrong generated forced chain');break;}
 let q=phys(Q.q).padEnd(w,miss),r=Q.m==='L'?l(q):rawG(q,Q.c).reduce((s,z,i)=>s+z*(i?1:10),0);
 zm&=Q.M.get(r);if(!zm)throw Error('response replay');h--;
 }
}else for(;;){let [v,q]=V(L,M,b,p);if(!v)break;
 if(q[0]==="finish"){
 let z=HP[L].find((_,i)=>M>>BigInt(i)&1n),B=[...z].map(d=>anc[d]);
 function G(q,c){return rawG(q,c);}
 let pref=G(B.join("").padEnd(q[1],miss),1).reduce((a,b)=>a+b,0),w=Array(q[2]).fill(miss);
 for(let i=0;i<B.length;i++)if(i+2>pref)w[i+2]=B[i];
 w[pref]=extra[0];let [x,suf]=G(w.join(""),pref+1),last=L-1-suf;
 let g=[],j=0;for(let i=0;i<L;i++)g.push(i===pref?extra[x?0:1]:i===last?extra[x?1:0]:B[j++]);guess=g.join("");if(guess!==t)throw Error("wrong holes");break;
 }
 let [_,a,w,H]=q,s=[...a].map(d=>anc[d]).join("").padEnd(w,miss);let r=l(s);M&=H[r];}
}
else if(L<=4){let v=digs(C),s=(1n<<BigInt(P[L].length))-1n;
 if(edge){let[u,w,r]=edge,a=A[L].find(([i,j])=>i===u&&j===w)[2];s=r?a:s^a;}
 if(markinfo&&L===3){let M=P[L].reduce((z,w,i)=>{let t=[...w].map(x=>String(v[+x])).join('');return g3(t,'012889',3)===10*markinfo[0]+markinfo[1]?z|1n<<BigInt(i):z;},0n);s&=M;if(!s)throw Error('short triple literal guard');}
 if(L===3&&three(s,b,p)[0]>cmp(L,s,b,n)[0]){
 let [_,x]=three(s,b,p),miss=String(digs((~C)&1023)[0]),phys=q=>[...q].map(i=>i==="3"?miss:String(v[i])).join(""),q=phys(x.q);rawG(q,1);
 let z=x.tail[g3(t,q,1)],word=z.g;
 if(z.q){let q=phys(z.q);rawG(q,q.length===1?1:q.length-1);word=t[z.j]===q[z.j]?z.yes:z.no;}
 if(word)guess=[...word].map(i=>v[i]).join("");
 }else for(;;){let [w,a]=cmp(L,s,b,n);if(!a){if(w){let i=0;while(!(s>>BigInt(i)&1n))i++;guess=[...P[L][i]].map(c=>v[c]).join("");}break;}
 let [u,j,f]=a,period=n<5?n+2:2,miss=String(digs((~C)&1023)[0]);let w0=(String(v[u])+String(v[j])).padEnd(period,miss);let r=l(w0);s=r===2?s&f:s&~f;n++;}}
 }
 if(b===0)guess=null;
 if(guess===null){let a=[];for(let i=0;i<10;i++)if(m>>i&1){let d=String(i),h=0;while(h<a.length&&t.indexOf(a[h])<t.indexOf(d))h++;a.splice(h,0,d);}if(a.join("")!==t)throw Error("zero decoder");st[2]++;return;}
 let ok=guess===t,z=(ok?b:-1)*F[9-k];for(let a of trace)a.real=(a.real||0)+z;total+=z;by[k]+=z;st[ok?0:1]++;
}
function walk(t,m){let k=t.length;if(!(m>>k&1))actual(t,m);if(k<9)for(let d=0;d<10;d++)if(!(m>>d&1))walk(t+d,m|1<<d);}walk("",0);


console.log(JSON.stringify({total,counts:st,by,state:Object.fromEntries(Object.entries(BMC).map(([k,v])=>[k,v.size]))}));
const RUNS=new WeakMap;
function physicalMenu(x,reg){
 const [mode,q,s]=x.a.split('|'),c=+s,m=q.length;const P=new Map([[m,{mode,q,c,d:0}]]);
 if(reg==='literal')return P;
 const absent=Array.from({length:10},(_,i)=>i).find(i=>!(x.U>>i&1));
 const put=(q,d=0)=>{if(q.length>0&&q.length<=9)P.set(q.length,{mode,q,c,d});};
 if(mode==='L'){
  const a=[...q].filter(d=>x.U>>d&1).filter((d,i,v)=>!i||d!==v[i-1]);if(!a.length)a.push(q[0]);
  for(let w=a.length;w<=9;w++)put(a.join('').padEnd(w,a.at(-1)));
 }else if(mode==='G'){
  let n=m,lo=m===1?1:c+1;
  while(n>lo&&(!(x.U>>q[n-1]&1)||n>x.K))n--;
  for(let w=n;w<=(absent===undefined&&m<x.K?m:9);w++)put(q.slice(0,w).padEnd(w,String(absent??0)));
 }else{
  const S=[...x.S],A=Array.from({length:10},(_,i)=>S.map(m=>m>>i&1).join(''));
  let v=Array(10).fill(0);for(let y of q)v[+y]++;
  let base=q,delta=0;
  if((reg==='affine'||reg==='partition')){
   const G=new Map();
   for(let i=0;i<10;i++){
    let a=A[i],flip=[...a].map(b=>b==='1'?'0':'1').join('');
    if(!a.includes('0')){delta+=v[i];continue}
    if(!a.includes('1'))continue;
    let key=a<flip?a:flip,sgn=a===key?1:-1,z=G.get(key)||[0,-1,-1];
    z[0]+=sgn*v[i];if(sgn===1)z[1]=i;else{z[2]=i;delta+=v[i];}G.set(key,z);
   }
   base='';
   for(let [w,pos,neg]of G.values())if(w>0)base+=String(pos).repeat(w);else if(w<0){if(neg<0)throw Error('missing opposite orientation');base+=String(neg).repeat(-w);delta+=w;}
   for(let mask of S){let f=z=>[...z].reduce((r,d)=>r+(mask>>d&1),0);if(f(q)!==f(base)+delta)throw Error('affine normalized map');}
  }else if(absent!==undefined)base=[...q].filter(d=>x.U>>d&1).join('');
  const pads=[null,null,null,null];
  if((reg==='affine'||reg==='partition')){
   for(let d=0;d<10;d++)if(!A[d].includes('0')||!A[d].includes('1')){pads[1]=[String(d),+A[d][0]];break;}
   if(!pads[1])for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(S.every(mask=>(mask>>i&1)+(mask>>j&1)===1)){pads[2]=[''+i+j,1];}
   if(!pads[1])outer:for(let i=0;i<10;i++)for(let j=i;j<10;j++)for(let k=j;k<10;k++){let n=(S[0]>>i&1)+(S[0]>>j&1)+(S[0]>>k&1);if(S.every(z=>(z>>i&1)+(z>>j&1)+(z>>k&1)===n)){pads[3]=[''+i+j+k,n];break outer;}}
  }else if(absent!==undefined)pads[1]=[String(absent),0];
  const dp=[['',0]];for(let i=1;i<=9-base.length;i++)for(let j=1;j<=3&&j<=i;j++)if(dp[i-j]&&pads[j]){dp[i]=[dp[i-j][0]+pads[j][0],dp[i-j][1]+pads[j][1]];break;}
  for(let i=0;i<dp.length;i++)if(dp[i])put(base+dp[i][0],delta-dp[i][1]);
  if(reg==='partition'&&S.length<=32){
   const old=S.map(z=>[...q].reduce((r,d)=>r+(z>>d&1),0));
   let names=[],seen=new Set();for(let i=0;i<10;i++){let b=A[i];if(!b.includes('0')||!b.includes('1'))b='const';if(!seen.has(b)){seen.add(b);names.push(i);}}
   const z=new Uint8Array(S.length),bits=names.map(i=>S.map(m=>m>>i&1));
   function search(q0,i,w){
    if(w===0){const ab=Array(10).fill(-1),ba=Array(10).fill(-1);for(let j=0;j<S.length;j++){let a=old[j],b=z[j];if((ab[a]>=0&&ab[a]!==b)||(ba[b]>=0&&ba[b]!==a))return false;ab[a]=b;ba[b]=a;}P.set(q0.length,{mode,q:q0,c,d:0,map:ba});return true;}
    for(let j=i;j<names.length;j++){const v=bits[j];for(let t=0;t<S.length;t++)z[t]+=v[t];const ok=search(q0+names[j],j,w-1);for(let t=0;t<S.length;t++)z[t]-=v[t];if(ok)return true;}return false;
   }
   for(let w=1;w<=9;w++)if(!P.has(w))search('',0,w);
  }

 }
 return P;
}
function liveObs(Q,t,m){if(Q.mode==='G'){let a=0,b=0;for(let i=0;i<Q.q.length;i++)if(Q.q[i]===t[i])i<Q.c?a++:b++;return a+','+b;}
 if(Q.mode==='Y'){const r=[...Q.q].reduce((r,d)=>r+(m>>d&1),Q.d);return Q.map?Q.map[r]:r;}
 let r=new Uint8Array(t.length+1);for(let a of Q.q){let p=0;for(let j=1;j<=t.length;j++){let v=r[j];r[j]=t[j-1]===a?p+1:Math.max(r[j],r[j-1]);p=v;}}return r[t.length];}
function run(reg, replay){
 const memory=new WeakMap(), opts=new WeakMap(), tally={n:0,q:0,skips:0};
 function opt(x,b,p){
  let key=b*1024+p,C=memory.get(x);if(C?.has(key))return C.get(key);if(!C)memory.set(x,C=new Map());
  tally.n++;let best=[Math.max(0,(b+1)*x.w-x.M),null];
  if(b>1&&x.a){
    if(reg!=='literal'&&x.H.size===1){const z=opt(x.H.values().next().value,b,p);if(z[0]>best[0])best=[z[0],-1];tally.skips++;}
    else {
      let P=opts.get(x);if(!P)opts.set(x,P=physicalMenu(x,reg));
      for(let [w,Q] of P){let bb=b-1-(p>>w&1);if(bb<=0)continue;let v=0;tally.q++;for(let z of x.H.values())v+=opt(z,bb,p|1<<w)[0];if(v>best[0])best=[v,Q];}
    }
  }C.set(key,best);return best;
 }
 let v=opt(ATLAS,10,0)[0],out={v,tally};
 if(replay){let sums=Array(10).fill(0),known=[0,0,0],raw=0,optsUsed=new Map();
  function full(t,m){let k=t.length;if(!(m>>k&1)){let x=ATLAS,b=10,p=0,ts=[];
   for(;;){let [v,Q]=opt(x,b,p);if(!Q){if(v){let z=(x.g===t?b:-1)*F[9-k];known[x.g===t?0:1]++;raw+=z;sums[k]+=z;}else{let a=[];for(let i=0;i<10;i++)if(m>>i&1){let d=String(i),h=0;while(h<a.length&&t.indexOf(a[h])<t.indexOf(d))h++;a.splice(h,0,d);}if(a.join('')!==t)throw Error('safe zero');known[2]++;}break;}
   if(Q===-1){if(x.H.size!==1)throw Error('bad skip');ts.push('skip');x=x.H.values().next().value;continue;}
   let rawObs=(mode,q,cut)=>{if(!/^[0-9]{1,9}$/.test(q))throw Error('illegal word');if(mode==='G'){if(q.length>1&&!(cut>0&&cut<q.length))throw Error('illegal cut');return [q.slice(0,cut),q.slice(cut)].map((v,b)=>[...v].filter((d,j)=>t[j+(b?cut:0)]===d).length).join(',');}if(mode==='Y')return [...q].filter(d=>t.includes(d)).length;let z=[];for(let d of q){let j=t.indexOf(d);if(j<0)continue;let i=0;while(i<z.length&&z[i]<j)i++;z[i]=j;}return z.length;};
   let [mo,qo,co]=x.a.split('|'),ro=rawObs(mo,qo,+co), rn=rawObs(Q.mode,Q.q,Q.c);if(Q.mode==='Y')rn=Q.map?Q.map[rn]:rn+Q.d;
   if(ro!==rn)throw Error('different true semantic child '+x.a+' vs '+JSON.stringify(Q));
   let r=rn,old=x.a,newq=[Q.mode,Q.q,Q.c].join('|');if(newq!==old&&Q.mode==='Y')optsUsed.set(ts.join(',')+':'+old+'->'+newq,Q.d);x=x.H.get(r);if(!x)throw Error('new physical response');
   let w=Q.q.length;b-=1+(p>>w&1);p|=1<<w;if(b<=0)throw Error('real fee');ts.push(r);
   }}
  if(k<9)for(let d=0;d<10;d++)if(!(m>>d&1))full(t+d,m|1<<d);
  }full('',0);if(raw!==v)throw Error('replay score');
  out={...out,raw,sums,known,examples:[...optsUsed].slice(0,8),nReports:optsUsed.size};}
 return out;
}
const results={};for(let reg of ['literal','base','affine','partition'])results[reg]=run(reg,true);
console.log(JSON.stringify({rawEarly:total,results}));
