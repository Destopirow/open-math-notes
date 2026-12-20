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

const pop10=Array.from({length:1024},(_,m)=>m.toString(2).replaceAll('0','').length);
const digits=Array.from({length:1024},(_,m)=>[...Array(10).keys()].filter(i=>m>>i&1));
const extCache=new Map;
function ext(m,g){
 if(!g.length)return F[pop10[m]];
 let E=[];for(let xy of g){let [a,b]=xy;if((m>>a&1)&&(m>>b&1))E.push(xy);}if(!E.length)return F[pop10[m]];
 let key=m+':'+E.join(','),v=extCache.get(key);if(v!==undefined)return v;
 let pre=Array(10).fill(0),succ=Array(11).fill(-1),pred=Array(10).fill(-1),forb=Array(11).fill(0);
 for(let [a,b,t]of E){if(!t)pre[b]|=1<<a;else if(t==='N')forb[a]|=1<<b;else{if(succ[a]>=0&&succ[a]!==b||pred[b]>=0&&pred[b]!==a){extCache.set(key,0);return 0;}succ[a]=b;pred[b]=a;}}
 let me=new Map();function f(x,last){if(!x)return +(succ[last]<0);let u=11*x+last;if(me.has(u))return me.get(u);let z=0;for(let a of digits[x])if(!(pre[a]&x)&&(pred[a]<0||pred[a]===last)&&(succ[last]<0||succ[last]===a)&&!(forb[last]>>a&1))z+=f(x^(1<<a),a);me.set(u,z);return z;}v=f(m,10);extCache.set(key,v);return v;
}
function holds(t,a,b,w){let x=t.indexOf(String(a)),y=t.indexOf(String(b));return w==='A'?x>=0&&y===x+1:w==='N'?x<0||y!==x+1:x<0||y<0||x<y;}
function witness(m,g){let t=null;function dfs(s,x){if(t!==null)return;if(!x){if(g.every(([a,b,w])=>holds(s,a,b,w)))t=s;return;}for(let a of digits[x])dfs(s+a,x^(1<<a));}dfs('',m);if(t===null)throw Error('cycle witness');return t;}
const Y=[];const Yseen=new Set;
function addY(q){q=[...q].sort().join('');if(Yseen.has(q))return;Yseen.add(q);Y.push({m:'Y',q,h:Array.from({length:1024},(_,m)=>[...q].reduce((r,d)=>r+(m>>d&1),0))});}
for(let i=0;i<10;i++){addY(String(i));let a=String(i),b=String((i+1)%10),c=String((i+2)%10),d=String((i+3)%10),e=String((i+4)%10);
addY(a+b.repeat(2)+c.repeat(4));addY(a+b+c+d);addY(a+b+c+d+e);addY(a+b+c.repeat(2)+d.repeat(3));}
for(let q of ['012345678','0123456','0112222','35566664','788999944','3456789','036914725','2581367'])addY(q);
const pairs=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)pairs.push({m:'L',q:''+i+j,i,j});
const arcs=[];for(let a=0;a<10;a++)for(let b=0;b<10;b++)if(a!==b)arcs.push({m:'R',q:''+a+b,i:a,j:b});
const POS={};function words(k){if(POS[k])return POS[k];const W=[];function go(s,m){if(s.length===k){W.push(s);return;}for(let i=0;i<k;i++)if(!(m>>i&1))go(s+i,m|1<<i);}go('',0);return POS[k]=W;}
function terminal(m,k,g,b,p){
 if(k>6)return [0];const D=digits[m].map(String),w=F[9-k],W=words(k),GG=g.filter(([a,b])=>(m>>a&1)&&(m>>b&1)).map(([a,b,t])=>[D.indexOf(String(a)),D.indexOf(String(b)),t]);
 let mask=W.reduce((s,t,i)=>GG.every(([a,b,w])=>holds(t,a,b,w))?s|1n<<BigInt(i):s,0n);
 if(pop10[m]!==k||nCount(mask)!==ext(m,g))throw Error('order count');
 if(k===0)return[b*w,'T',m,k,mask];
 if(k<=3){const v3=k===3?three(mask,b,p)[0]:0;let v=short(k,mask,b,p);return [w*Math.max(v[0],v3),v3>v[0]?'3':'T',m,k,mask];}
 return [w*bfs(k,mask,b,p,5)[0],'B',m,k,mask];
}
const SM=new Map;
function short(k,m,b,p){if(!m||!b)return[0];let key=[k,m,b,p].join(':'),v=SM.get(key);if(v)return v;let n=nCount(m),best=[Math.max(0,b+1-n)];if(k>=2&&b>1)for(let [a,d,h]of A[k]){let x=m&h,y=m&~h;if(!x||!y)continue;let w=fresh(p,2),z=b-1-(p>>w&1);if(z<=0)continue;let sc=short(k,x,z,p|1<<w)[0]+short(k,y,z,p|1<<w)[0];if(sc>best[0])best=[sc,a,d,h,w];}SM.set(key,best);return best;}
function info(D){let M=0,w=0,tm=-1,U=0,I=1023,P=0,J=0;for(let [m,k,n]of D){const ww=F[9-k],z=ww*n;M+=z;U|=m;I&=m;if(ww>w){w=ww;tm=m;}if(k<=6){P+=z*Math.log(n);J+=z;}}return {M,w,tm,U,I,P,J};}
function split(D,g,Q){
 let Z=[];
 function push(r,m,k,n,gg){if(n===0)return;const a=Z[r]??={D:[],g:gg};a.D.push([m,k,n]);}
 if(Q.m==='Y')for(let [m,k,n]of D)push(Q.h[m],m,k,n,g);
 else if(Q.m==='R'){
 let {i,j}=Q,g0=[...g,[i,j,'N']],g1=[...g,[i,j,'A']];
 for(let [m,k,n]of D){if((m>>i&1)&&(m>>j&1)){let u=ext(m,g1);push(1,m,k,u,g1);push(0,m,k,n-u,g0);}else push(0,m,k,n,g0);}
 }else{
 let {i,j}=Q,g1=[...g,[j,i]],g2=[...g,[i,j]];
 for(let [m,k,n]of D){let a=m>>i&1,b=m>>j&1;
 if(a&&b){let u=ext(m,g2);push(2,m,k,u,g2);push(1,m,k,n-u,g1);}
 else if(a||b)push(1,m,k,n,g1);else push(0,m,k,n,g);}
 }return Z;
}
function attach(Q,{U,I},p){
 if(Q.m==='L'||Q.m==='R'){let w=fresh(p,2);return{...Q,w,word:Q.q.padEnd(w,Q.q.at(-1)),delta:0};}
 const kept=[...Q.q].filter(d=>(U>>d&1)&&!(I>>d&1)).join(''),d0=[...Q.q].filter(d=>I>>d&1).length;
 if(!kept.length)return null;
 let d=[...Array(10).keys()].find(i=>!(U>>i&1));if(d===undefined)d=[...Array(10).keys()].find(i=>I>>i&1);
 if(d===undefined)return {...Q,w:Q.q.length,word:Q.q,delta:0};
 let w=fresh(p,kept.length),delta=d0-(I>>d&1)*(w-kept.length);
 return {...Q,w,word:kept.padEnd(w,String(d)),delta};
}
let examined=0;
function plan(D,g,b,p,h,opts,forced=null){
 const I=info(D);
 let score=Math.max(0,(b+1)*I.w-I.M),best={score,guess:score?witness(I.tm,g):null};
 if(D.length===1){const [m,k]=D[0],T=terminal(m,k,g,b,p);if(T[0]>score)best={score:T[0],T};}
 if(h===0||b<=1||D.length===1)return best;
 let todo=[];
 for(let Q0 of forced?[forced]:[...Y,...(opts.pair?pairs:[]),...(opts.arc?arcs:[])]){
 let Q=attach(Q0,I,p);if(!Q)continue;const bb=b-1-(p>>Q.w&1);if(bb<=0)continue;
 let C=split(D,g,Q),r=C.filter(Boolean).length;if(r<2&&!forced)continue;
 let rank=0,direct=0;
 for(let a of C)if(a){let x=info(a.D),s=Math.max(0,(bb+1)*x.w-x.M);direct+=s;
  // Upper-surrogate just ranks candidates: short worlds get credit for light branches,
  // inexpensive physical width, and early declaration. Not used as a certificate.
  const pen=a.D.reduce((z,[m,k,n])=>{if(k>6)return z;const ww=F[9-k]*n;return z+ww*(Math.log2(Math.max(1,x.M/ww))*0.85+Math.log2(n)*0.46)},0);
  rank+=Math.max(s,bb*x.J-pen);}
 todo.push({Q,bb,C,rank:rank+opts.stop*direct});
 }
 todo.sort((a,b)=>b.rank-a.rank);
 for(let {Q,bb,C}of todo.slice(0,forced?1:opts.beam)){examined++;
  let H=C.map(x=>plan(x.D,x.g,bb,p|1<<Q.w,h-1,opts)),s=H.reduce((z,x)=>z+x.score,0);
  if(s>best.score||forced)best={score:s,Q,H};}
 return best;
}
const D=S.map(([m,k,w])=>[m,k,F[k]]);
function y(t,q){return [...q].reduce((r,d)=>r+ +t.includes(d),0)}
function l(t,q){let r=[];for(let d of q){let n=t.indexOf(d);if(n<0)continue;let i=0;while(i<r.length&&r[i]<n)i++;r[i]=n;}return r.length;}
function obsR(t,Q){let a=[];for(let w=Q.word.length;w>=2;w--){let n=0;for(let i=0;i+w<=Q.word.length;i++)n+=+t.includes(Q.word.slice(i,i+w));a.push(n);}if(a.slice(0,-1).some(Boolean))throw Error('literal R normalizer');return a.at(-1);}
function caseRun(first,opts){
 let P=plan(D,[],10,0,opts.depth,opts,Y.find(x=>x.q===first)),raw=0,by=Array(10).fill(0),T=[0,0,0],head={};
 function game(t,m){let k=t.length,b=10,p=0,z=P,g=null,trail=[];
 function charge(q){if(!/^[0-9]{1,9}$/.test(q))throw Error('illegal word');b-=1+(p>>q.length&1);p|=1<<q.length;if(b<=0)throw Error('positive route overdraw');}
 function qG(q,c){if(q.length>1&&(c<1||c>=q.length))throw Error('G cut');charge(q);return g3(t,q,c);}
 while(z.Q){let Q=z.Q;charge(Q.word);let r=Q.m==='Y'?y(t,Q.word)+Q.delta:Q.m==='R'?obsR(t,Q):l(t,Q.word);trail.push(r);z=z.H[r];if(!z)throw Error('invalid causal posterior');}
 if(z.T){
  let [_,mode,M,K,h]=z.T,D=digits[M].map(String),miss=String(digits[(~M)&1023][0]),phys=q=>[...q].map(i=>D[+i]??miss).join('');
  if(M!==m||K!==k)throw Error('support not observed');
  if(mode==='3'){let [,a]=three(h,b,p);if(a){
   let q=phys(a.q);let r=qG(q,1),B=a.tail[r],w=B.g;if(B.q){let q=phys(B.q);qG(q,q.length===1?1:q.length-1);w=t[B.j]===q[B.j]?B.yes:B.no}if(w)g=phys(w);
  }else if(nCount(h)===1)g=phys(words(k).find((_,i)=>h>>BigInt(i)&1n));}
  else if(mode==='T'){for(;;){let u=short(k,h,b,p);if(u.length===1){if(u[0])g=phys(words(k).find((_,i)=>h>>BigInt(i)&1n));break;}
   let [,a,d,x,w]=u,q=(D[a]+D[d]).padEnd(w,D[d]);charge(q);h=l(t,q)===2?h&x:h&~x;}}
  else for(let j=5;;j--){let [v,w,Q,J]=bfs(k,h,b,p,j);if(!v)break;if(w===undefined){g=phys(words(k).find((_,i)=>h>>BigInt(i)&1n));break;}
   if(typeof w==='string'){let B=[...phys(w)],X=D.filter(d=>!B.includes(d)),r=qG(B.join('').padEnd(Q,miss),1),pre=Math.floor(r/10)+r%10;if(!J)g=[...B.slice(0,pre),X[0],...B.slice(pre)].join('');
    else{let a=Array(J).fill(miss);for(let i=0;i<B.length;i++)if(i+2>pre)a[i+2]=B[i];a[pre]=X[0];let u=qG(a.join(''),pre+1),last=k-1-u%10,h=0;g='';for(let i=0;i<k;i++)g+=i===pre?X[u>=10?0:1]:i===last?X[u>=10?1:0]:B[h++];}
    if(g!==t)throw Error('reconstructed hole');break;}
   let q=phys(Q.q).padEnd(w,miss),r=Q.m==='L'?(charge(q),l(t,q)):qG(q,Q.c);h&=Q.M.get(r);if(!h)throw Error('lost true order');}
 }else g=z.guess;
 const w=F[9-k],t0=trail[0],H=head[t0]??=Array(10).fill(0);if(g===null){let a=[];for(let d of digits[m]){let j=0;while(j<a.length&&t.indexOf(a[j])<t.indexOf(String(d)))j++;a.splice(j,0,String(d));}if(a.join('')!==t)throw Error('zero');T[2]++;return;}
 let s=g===t?b:-1;raw+=s*w;by[k]+=s*w;H[k]+=s*w;T[g===t?0:1]++;}
 function walk(t,m){let k=t.length;if(!(m>>k&1))game(t,m);if(k<9)for(let x=0;x<10;x++)if(!(m>>x&1))walk(t+x,m|1<<x);}walk('',0);
 if(raw!==P.score)throw Error('planned/replayed '+[raw,P.score]);
 return {first,opts,raw,by,T,head,examined};
}
for(let opts of [{pair:true,arc:true,depth:4,beam:2,stop:.6}])console.log(JSON.stringify(caseRun('012345678',opts)));
