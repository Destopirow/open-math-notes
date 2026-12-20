function g3(t,q,c){let v=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])v+=i<c?10:1;return v;}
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
function bfs(k,m,b,p,h){if(!m||b<=0)return [0];const n=nCount(m),init=Math.max(0,b+1-n);if(n===1||h===0)return [init];const C=BMC[k]??=new Map(),key=[m,b,p,h].join('/');if(C.has(key))return C.get(key);let best=[init],a=[];const seq=forcedChain(k,m),holes=k-seq.length;if(k>=4&&(holes===1||holes===2)){let i=fresh(p,seq.length),pp=p|1<<i,j=holes===2?fresh(pp,k):0,fee=1+(p>>i&1)+(j?1+(pp>>j&1):0),score=Math.max(0,b-fee)*n;if(score>best[0])best=[score,seq,i,j];}
for(const q of NB[k].b){let v=q.v.map(z=>z&m).filter(Boolean);if(v.length<2)continue;let w=q.q.length;while(w<=9&&(p>>w&1))w++;if(w>9)w=q.q.length;const next=b-1-(p>>w&1);if(next<=0)continue;let quality=0;for(let x of v){const g=nCount(x);quality+=g*Math.log(g)+0.4*+(g>next);}quality-=0.5*next*n; a.push([quality,w,next,v,q]);}
a.sort((x,y)=>x[0]-y[0]);for(const [,w,next,v,q]of a.slice(0,2)){let z=0;for(let x of v)z+=bfs(k,x,next,p|1<<w,h-1)[0];if(z>best[0])best=[z,w,q];}
C.set(key,best);return best;
}
for(let k=2;k<=6;k++)newBank(k);

const F=[1];for(let i=1;i<=9;i++)F.push(F[i-1]*i);
const masks=[],table=Array(1024);
const ds=m=>[...Array(10).keys()].filter(j=>m>>j&1);
for(let m=0;m<1024;m++){let n=ds(m).length;if(n<=9&&!(m>>n&1)){table[m]={n,w:F[9-n],W:F[9-n]*F[n]};masks.push(m);}}
const root='023456789',Y=(q,m)=>[...q].reduce((r,d)=>r+(m>>d&1),0);
const BANK=[],have=new Set();
function put(q){q=q.split('').sort().join('');if(have.has(q))return;have.add(q);BANK.push({q,l:q.length,r:Uint8Array.from({length:1024},(_,m)=>Y(q,m))});}
for(let m=1;m<1023;m++)put(ds(m).join(''));
for(let i=0;i<10;i++)for(let j=0;j<10;j++)if(i!==j){for(let [x,y] of [[1,2],[1,3],[2,3]])put(String(i).repeat(x)+String(j).repeat(y));for(let k=0;k<10;k++)if(k!==i&&k!==j)for(let [x,y,z]of[[1,2,3],[1,2,4],[1,1,2],[1,1,3],[1,2,2]])put(String(i).repeat(x)+String(j).repeat(y)+String(k).repeat(z));}
let O=new Map();
function one(k,b,p){
 if(k<=1)return [b];if(k>=7||b<=1)return [0];
 let z=k+':'+b+':'+p;if(!O.has(z))O.set(z,bfs(k,NB[k].F,b,p,Math.min(5,b-1)));return O.get(z);
}
const app=(k,b)=>Math.max(0,b-[0,0,1,1.3,2.4,3.8,5.5,99,99,99][k]);
const K=new Map;let trials=0;
function build(D,b,p,d){
 const key=[b,p,d,D.join(',')].join(':');if(K.has(key))return K.get(key);
 const W=D.reduce((s,x)=>s+table[x].W,0),m=D.reduce((a,x)=>table[x].w>table[a].w?x:a,D[0]);
 let best={z:Math.max(0,(b+1)*table[m].w-W),guess:ds(m).join('')};
 if(D.length===1){const n=table[m].n,z=one(n,b,p)[0]*table[m].w;if(z>best.z)best={z,m,order:true};}
 else if(b>=2&&d){
 let moves=[],seen=new Set;
 for(let {q,l,r} of BANK){let e=1+(p>>l&1),bb=b-e;if(bb<=0)continue;let B=new Map;for(let m of D){let z=r[m];if(!B.has(z))B.set(z,[]);B.get(z).push(m);}if(B.size<2)continue;
 let sig=[...B.values()].sort((a,b)=>a[0]-b[0]).map(x=>x.join('.')).join(',')+':'+l;if(seen.has(sig))continue;seen.add(sig);
 let h=0;
 for(let A of B.values()){
  let u=A.reduce((s,m)=>s+table[m].W,0),maxW=Math.max(...A.map(m=>table[m].w));
  let est=A.reduce((s,m)=>s+table[m].W*app(table[m].n,bb-Math.log2(A.length)/2.3),0);
  h+=Math.max(est,(bb+1)*maxW-u);
 }
 moves.push([h,q,B,bb,p|1<<l]);
 }
 moves.sort((a,b)=>b[0]-a[0]);
 for(let [_,q,B,bb,pp] of moves.slice(0,D.length>32?2:3)){
  let M=new Map,z=0;for(let [r,A]of B){let Q=build(A,bb,pp,d-1);M.set(r,Q);z+=Q.z;}trials++;
  if(z>best.z)best={z,q,M};
 }
 }
 K.set(key,best);return best;
}
const groups=new Map;for(let m of masks){let r=Y(root,m);if(!groups.has(r))groups.set(r,[]);groups.get(r).push(m);}
const tree=new Map;let predicted=0;
for(let [g,D] of groups){let T=build(D,9,1<<9,4);tree.set(g,T);predicted+=T.z;console.log(JSON.stringify({g,supports:D.length,z:T.z,next:T.q??null,states:K.size,trials}));}

function run(t,m){
 let b=10,p=0,k=t.length;
 function ask(mode,q,c=0){
  const n=q.length;b=Math.max(0,b-1-(p>>n&1));p|=1<<n;
  if(mode==='Y')return Y(q,m);
  if(mode==='G'){if(n>1&&(c<1||c>=n))throw Error('cut');return g3(t,q,c);}
  return nbobs(t,'L',q,0);
 }
 function zero(){
  while(b)ask('Y','0');
  let A=[];for(let i=0;i<10;i++)if(ask('Y',String(i))){let j=0;while(j<A.length&&ask('L',A[j]+i)===2)j++;A.splice(j,0,String(i));}
  if(A.join('')!==t)throw Error('zero active submit decoder');return {z:0,k,a:2};
 }
 let Q=tree.get(ask('Y',root));
 while(Q.q)Q=Q.M.get(ask('Y',Q.q));
 if(!Q.z)return zero();
 let g=Q.guess;
 if(Q.order){
  let a=ds(Q.m).map(String),miss=String(ds((~Q.m)&1023)[0]);if(Q.m!==m)throw Error('support oracle');let n=a.length,h=Math.min(5,b-1),I=NB[n]?.F;
  const phys=q=>[...q].map(i=>a[Number(i)]).join('');
  for(;;){
   if(n<=1){g=a.join('');break;}
   let [val,w,A,J]=bfs(n,I,b,p,h);
   if(!val)return zero();
   if(w===undefined){g=phys(NB[n].W.find((_,i)=>I>>BigInt(i)&1n));break;}
   if(typeof w==='string'){let B=[...phys(w)],extra=a.filter(d=>!B.includes(d)),gg=ask('G',B.join('').padEnd(A,miss),1),pre=Math.floor(gg/10)+(gg%10);
    if(!J)g=[...B.slice(0,pre),extra[0],...B.slice(pre)].join('');
    else{let q=Array(J).fill(miss);for(let i=0;i<B.length;i++)if(i+2>pre)q[i+2]=B[i];q[pre]=extra[0];let gg=ask('G',q.join(''),pre+1),x=Math.floor(gg/10),suf=gg%10,last=n-1-suf,z=[],j=0;for(let i=0;i<n;i++)z.push(i===pre?extra[x?0:1]:i===last?extra[x?1:0]:B[j++]);g=z.join('');}
    if(g!==t)throw Error("hole code");break;
   }
   let q=phys(A.q).padEnd(w,miss),r=ask(A.m,q,A.c);I&=A.M.get(r);if(!I)throw Error("order posterior");h--;
  }
 }
 if(g===undefined)throw Error('no active guess');
 return {z:(g===t?b:-1)*F[9-k],k,a:g===t?0:1};
}
let out=0,by=Array(10).fill(0),C=[0,0,0];
function all(m,t){let k=t.length;if(!(m>>k&1)){let {z,a}=run(t,m);out+=z;by[k]+=z;C[a]++;}if(k<9)for(let i=0;i<10;i++)if(!(m>>i&1))all(m|1<<i,t+i);}
all(0,'');
if(out!==predicted)throw Error('independent forward total '+out+' != '+predicted);
console.log(JSON.stringify({out,predicted,by,C,states:K.size,trials}));
