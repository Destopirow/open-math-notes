// Team mathematical authored planner with auditor's literal verifier/fallback and graft counters.
const longGraft=(()=>{'use strict';
const W=[],P=[],C=Array.from({length:512},(_,n)=>n.toString(2).replaceAll('0','').length);
function perm(s,u){if(s.length===9){W.push(s);let p=[];for(let i=0;i<9;i++)p[+s[i]]=i;P.push(p);return}for(let a=0;a<9;a++)if(!(u>>a&1))perm(s+a,u|1<<a)}perm('',0);
function ob(i,m,q,c){let p=P[i];if(m==='L'){let s=0;for(let d of q){let x=s|1<<p[d];s=x&~(x-((s<<1)|1));}return C[s];}
let a=0,b=0;for(let j=0;j<q.length;j++)if(p[q[j]]===j)j<c?a++:b++;return 10*a+b;}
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
function trueob(t,m,q,c){if(m==='G'){let a=0,b=0;for(let j=0;j<q.length;j++)if(q[j]===t[j])j<c?a++:b++;return 10*a+b}let s=Array(10).fill(0);for(let d of q){let p=0;for(let j=1;j<=9;j++){let v=s[j];s[j]=d===t[j-1]?p+1:Math.max(s[j-1],s[j]);p=v;}}return s[9];}

const I=Array.from(W.keys()),part=(a,b)=>I.filter(i=>P[i][8]>=a&&P[i][8]<b);
const forest=[compute(part(0,3),7,448,true),compute(part(3,6),7,448,true),compute(part(6,9),6,450,true)];
if(forest.reduce((s,x)=>s+x.v,0)!==13872)throw Error('long opening strategy');
return function(rawG,l,y){let [a,b]=rawG('888888',3),code=a?0:b?1:2;if(a+b>1)throw Error('marker');
 if(code===2&&!y('8'))return null;
 let x=forest[code];
 while(x.Q){let [m,q,c]=x.Q;q=q.padEnd(x.w,m==='G'?'9':q.at(-1));let r=m==='L'?l(q):rawG(q,c).reduce((s,z,i)=>s+z*(i?1:10),0);x=x.R.get(r);if(!x)throw Error('graft literal reply');}
 return x.g===-1?null:W[x.g];
};})();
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
let worlds=0,newT=[0,0,0],oldT=0,rawN=0;let pop=(m)=>m.toString(2).replaceAll("0","").length;
function actual(t,m){
 worlds++; let k=t.length,b=10,p=0,x=R.tt,h=0,guess=null;
 const wt=F[9-k];let X=ATLAS, trace=[];
 function enter(x){trace.push(x);x.P=p;x.M+=wt;x.U=(x.U||0)|m;x.K=Math.max(x.K||0,k);if(wt>x.w){x.w=wt;x.g=t;}}
 enter(X);
 function mark(mode,q,cut,r){let name=[mode,q,cut].join("|");if(X.a&&X.a!==name)throw Error("nonphysical action after same observable transcript");X.a=name;let d=X.d+1+(p>>q.length&1);if(!X.H.has(r))X.H.set(r,{d,M:0,w:0,g:null,a:null,H:new Map});X=X.H.get(r);if(X.d!==d)throw Error("unequal debit");enter(X);}
 function rawG(q,c){if(!(/^[0-9]{1,9}$/.test(q)) || (q.length>1&&!(c>0&&c<q.length)) || b<=0)throw Error('G legality '+q+' '+c+' '+b);
 const a=[...q.slice(0,c)].filter((d,j)=>d===t[j]).length,v=[...q.slice(c)].filter((d,j)=>d===t[j+c]).length;mark("G",q,c,a+","+v);ask(q);return [a,v];}
 function ask(s){let w=s.length;b=Math.max(0,b-1-(p>>w&1));p|=1<<w;}
 function y(q){if(!(/^[0-9]{1,9}$/.test(q))||b<=0)throw Error('Y legality');let r=[...q].filter(d=>t.includes(d)).length;mark('Y',q,0,r);ask(q);return r;}
 function l(q){if(!(/^[0-9]{1,9}$/.test(q))||b<=0)throw Error('L legality');let ends=[];for(let d of q){let j=t.indexOf(d);if(j<0)continue;let i=0;while(i<ends.length&&ends[i]<j)i++;ends[i]=j;}let r=ends.length;mark('L',q,0,r);ask(q);return r;}
 function digs(s){return Array.from({length:10},(_,i)=>i).filter(i=>s>>i&1);}
 let rr=[];while(h<3&&x.cont){let o=y(R.y[h++]);rr.push(o);x=x.H.get(o);if(h===2&&rr[0]===7&&rr[1]===8)break;}
 let ing=h===2&&rr[0]===7&&rr[1]===8;
 if(ing){rawN++;if(b!==8||p!==384)throw Error('graft history price');guess=longGraft(rawG,l,y);}
 else if(!x.cont){if(x.v){let c=x.D.find(([m,j])=>F[9-j]===x.c)[0];guess=digs(c).join("");}}
 else{
 let [C,L]=x.D[0],edge=null,n=0;
 if(x.D.length===2){
 let [a,j]=x.D.find(z=>!(z[0]>>R.d&1)),[d,i]=x.D.find(z=>z[0]>>R.d&1),e=[...digs(a).keys()].filter(j=>!(d>>digs(a)[j]&1)).slice(0,2);
 let [u,v]=e.map(i=>digs(a)[i]);let r=l(String(u)+String(v));n=1;if(r===0){C=d;L=i;}else{C=a;L=j;edge=[...e,r===2];}}
 
if(L===4||L===5||L===6){
 let ds=digs(C).map(String),e=edge?edge.slice(0,2):[0,1],anc=[...e,...[...ds.keys()].filter(i=>!e.includes(i))].slice(0,L-2).map(i=>ds[i]),extra=ds.filter(d=>!anc.includes(d)),miss=String(digs((~C)&1023)[0]);let M=maskGuard(L,edge?!!edge[2]:null);
 let g0=edge?!!edge[2]:null,zm=g0===null?NB[L].F:g0?NB[L].pairs[0][1]:NB[L].F^NB[L].pairs[0][1];
if(USE_BANK&&bfs(L,zm,b,p,5)[0]>V(L,M,b,p)[0]){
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

 if(L===3&&three(s,b,p)[0]>cmp(L,s,b,n)[0]){
 let [_,x]=three(s,b,p),miss=String(digs((~C)&1023)[0]),phys=q=>[...q].map(i=>i==="3"?miss:String(v[i])).join(""),q=phys(x.q);rawG(q,1);
 let z=x.tail[g3(t,q,1)],word=z.g;
 if(z.q){let q=phys(z.q);rawG(q,q.length===1?1:q.length-1);word=t[z.j]===q[z.j]?z.yes:z.no;}
 if(word)guess=[...word].map(i=>v[i]).join("");
 }else for(;;){let [w,a]=cmp(L,s,b,n);if(!a){if(w){let i=0;while(!(s>>BigInt(i)&1n))i++;guess=[...P[L][i]].map(c=>v[c]).join("");}break;}
 let [u,j,f]=a,period=n<5?n+2:2,miss=String(digs((~C)&1023)[0]);let w0=(String(v[u])+String(v[j])).padEnd(period,miss);let r=l(w0);s=r===2?s&f:s&~f;n++;}}
 }
 if(guess===null){while(b)ask("0");let a=[];for(let d of "0123456789"){ask(d);if(!t.includes(d))continue;let i=0;while(i<a.length){ask(a[i]+d);if(t.indexOf(a[i])>=t.indexOf(d))break;i++;}a.splice(i,0,d);}if(a.join("")!==t||b!==0)throw Error("zero decoder");st[2]++;if(ing)newT[2]++;return;}
 let ok=guess===t,z=(ok?b:-1)*F[9-k];for(let a of trace)a.real=(a.real||0)+z;if(ing)newT[ok?0:1]++;else oldT+=z;total+=z;by[k]+=z;st[ok?0:1]++;
}
function walk(t,m){let k=t.length;if(!(m>>k&1))actual(t,m);if(k<9)for(let d=0;d<10;d++)if(!(m>>d&1))walk(t+d,m|1<<d);}walk("",0);
if(total!==R.v+13872||total!==12412038)throw Error('composed value');

console.log(JSON.stringify({total,counts:st,by,worlds,newT,oldT,rawN,state:Object.fromEntries(Object.entries(BMC).map(([k,v])=>[k,v.size]))}));
