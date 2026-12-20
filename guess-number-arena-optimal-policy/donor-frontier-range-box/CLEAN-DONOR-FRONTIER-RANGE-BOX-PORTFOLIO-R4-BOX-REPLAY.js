
'use strict';
const ROOT='023456789';
const F=[1];for(let j=1;j<=9;j++)F.push(F[j-1]*j);
const pop=Array.from({length:512},(_,j)=>j.toString(2).replaceAll('0','').length);
const RMAP=[[],[]],Rdecode=[[],[]];
for(let a=2;a<=9;a++){
 let M=new Map, tab=[];
 for(let b=0;b<1<<(a-1);b++){
  let h=Array(a-1).fill(0);
  for(let i=0;i<a-1;i++){let z=0;for(let j=i;j<a-1&&(b>>j&1);j++)h[z++]++;}
  let s=h.join(',');if(!M.has(s))M.set(s,M.size);tab.push(M.get(s));
 }RMAP[a]=tab;Rdecode[a]=M;
}
function stage(k){
 const W=[],P=new Uint8Array(F[k]*k);
 function gen(t,m){if(t.length===k){let i=W.length;W.push(t);for(let j=0;j<k;j++)P[i*k+Number(t[j])]=j;return;}
 for(let j=0;j<k;j++)if(!(m>>j&1))gen(t+j,m|1<<j);}
 gen('',0);
 const obs=(i,M,q,c)=>{
  let A=i*k;
  if(M==='G'){let l=0,r=0;for(let j=0;j<q.length;j++)if(P[A+q[j]]===j)j<c?l++:r++;return 10*l+r;}
  if(M==='L'){let s=0;for(let x of q){let z=s|1<<P[A+x];s=z&~(z-((s<<1)|1));}return pop[s];}
  let b=0;for(let j=0;j<q.length-1;j++)if(P[A+q[j+1]]===P[A+q[j]]+1)b|=1<<j;
  return RMAP[q.length][b];
 };
 const enc=t=>[...t].map(Number),A=[],keys=new Set();
 function add(m,q,c){let z=[m,q,c].join(':');if(keys.has(z))return;keys.add(z);A.push([m,enc(q),c]);}
 const s=[...Array(k).keys()].join('');
 for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){add('L',''+i+j,0);if((j-i)%2===1)add('G',String(i).repeat(k>>1)+String(j).repeat(k-(k>>1)),k>>1);}
 for(let j=0;j<k;j++)for(let a of [s,s.split('').reverse().join('')]){
   let t=a.slice(j)+a.slice(0,j);
   if(j%2===0){add('L',t.slice(0,k-1),0);add('L',t.slice(0,k-3),0);add('R',t.slice(0,k-1),0);}
   add('G',t.slice(0,k-1),k>>1);
 }
 const tab=A.map(([m,q,c])=>Uint8Array.from({length:W.length},(_,i)=>obs(i,m,q,c)));
 const log=Array.from({length:W.length+1},(_,x)=>x?x*Math.log(x):0),bq=[0,5,10,30,110,400,1500,6500,25000,100000];
 function predict(n,b){if(n===0||!b)return 0;let z=0;
 for(let d=0;d<b;d++)z+=Math.min(n,bq[d+1]);
 let r=Math.max(0,b+1-n);return Math.max(r,z*(n>1?0.86:1));
 }
 let nodes=0,questions=0;
 function build(I,b,p,routing){
  let n=I.length,stop=Math.max(0,b+1-n);nodes++;
  if(n<=1||b<=1)return {v:stop,g:stop?I[0]:-1};
  let plans=A.slice(), local=new Set();
  function addL(m,q,c){let z=[m,q,c].join(':');if(local.has(z)||keys.has(z))return;local.add(z);plans.push([m,enc(q),c]);}
  for(let v=0;v<Math.min(n,n<50?6:3);v++){
   let t=W[I[Math.floor((n-1)*v/Math.max(1,Math.min(n-1,n<50?5:2)))]];let u=t.slice(v)+t.slice(0,v);
   addL('G',t.slice(0,k-1),k>>1);addL('G',t.slice(0,k-2),1);
   addL('L',u.slice(0,k-1),0);addL('L',u.slice(0,k-3),0);
   addL('R',u.slice(0,k-1),0);if(n<200)addL('R',u.slice(0,5),0);
  }
  if(n<1000){
   let C=Array.from({length:k},()=>new Uint32Array(k));for(let i of I)for(let x=0;x<k;x++)C[P[i*k+x]][x]++;
   for(let delta=0;delta<2;delta++){
    let q=C.map(row=>[...row.keys()].sort((a,b)=>row[b]-row[a]||a-b)[delta]).join('');
    addL('G',q.slice(0,k-1),k>>1);addL('G',q,k>>1);addL('G',q.slice(0,k-2),1);
   }
  }
  let best=-Infinity,Q=null,w0=0,bb0=0,Qid=0;
  for(let j=0;j<plans.length;j++){
   let [m,q,c]=plans[j],w=q.length;while(w<=9&&(p>>w&1))w++;if(w>9)w=q.length;
   let b1=b-1-(p>>w&1);if(b1<=0)continue;
   let h=new Uint32Array(128),f=tab[j];
   for(let i of I)h[f?f[i]:obs(i,m,q,c)]++;
   let live=0,v=0,t=0;
   for(let h0 of h)if(h0){live++;v+=log[h0];t+=predict(h0,b1);}
   if(live<2)continue;
   let value=(log[n]-v)/(n*(b-b1));
   if(routing){let d=0;for(let h0 of h)if(h0)d+=Math.max(0,b1+1-h0);value=(t+0.6*d)/n +0.075*value;}
   else if(n<60){let d=0;for(let h0 of h)if(h0)d+=Math.max(0,b1+1-h0);value+=0.25*d/n;}
   if(value>best){best=value;Q=plans[j];w0=w;bb0=b1;Qid=j;}
  }
  if(Q===null)return {v:stop,g:stop?I[0]:-1};
  let H=new Map, f=tab[Qid];
  for(let i of I){let o=f?f[i]:obs(i,Q[0],Q[1],Q[2]);if(!H.has(o))H.set(o,[]);H.get(o).push(i);}
  let z=0,B=new Map;questions++;
  for(let [r,J] of H){let x=build(J,bb0,p|1<<w0,routing);z+=x.v;B.set(r,x);}
  return z>stop?{v:z,Q,w:w0,B}:{v:stop,g:stop?I[0]:-1};
 }

 return {W,build};
}

const D=[...Array(10).keys()],S=[];const splitCache=new Map,orderCache=new Map,stages=new Map;
function maskY(q,M){let z=0;for(let x of q)z+=M>>+x&1;return z;}
function probe(A,b,p,k) {
 let key=[k,b,p,A.map(x=>x.M).join('.')].join('/');if(splitCache.has(key))return splitCache.get(key);
 const N=A.length,mu=A.reduce((x,t)=>x|t.M,0),mi=A.reduce((x,t)=>x&t.M,1023),vary=D.filter(d=>(mu^mi)>>d&1),Q=[];
 for(let a of vary){Q.push(''+a);for(let z of vary)if(z!==a){Q.push(''+a+z+z);for(let w of vary)if(w!==a&&w!==z)Q.push(''+a+z+z+w+w+w+w);}}
 let best=null,seen=new Set;
 for(let q of Q){let H=new Map;for(let a of A){let r=maskY(q,a.M);if(!H.has(r))H.set(r,[]);H.get(r).push(a);}
  if(H.size<2)continue;
  const sig=[...H.values()].map(B=>B.map(x=>x.M).join('.')).sort().join(';');
  for(let m=q.length;m<=9;m++){
   const fee=1+(p>>m&1);if(fee>=b||seen.has(sig+':'+m))continue;seen.add(sig+':'+m);
   const v=[...H.values()].reduce((s,X)=>s+X.length*Math.log2(X.length),0)/N+2.6*(fee-1)+m*0.015;
   if(!best||v<best.v)best={q:q.padEnd(m,String(k)),v,m,H};
  }
 }
 splitCache.set(key,best);return best;
}
function real(t,m,q,c=0){
 if(m==='Y')return [...q].reduce((z,d)=>z+t.includes(d),0);
 if(m==='G'){if(!(c>=1&&c<q.length))throw Error('cut');let z=0;for(let i=0;i<q.length;i++)if(q[i]===t[i])z+=i<c?10:1;return z;}
 if(m==='R'){let z=[];for(let l=2;l<=q.length;l++){let n=0;for(let j=0;j+l<=q.length;j++)if(t.includes(q.slice(j,j+l)))n++;z.push(n);}return z;}
 let D=Array.from({length:q.length+1},()=>Array(t.length+1).fill(0));
 for(let j=1;j<=q.length;j++)for(let i=1;i<=t.length;i++)D[j][i]=q[j-1]===t[i-1]?1+D[j-1][i-1]:Math.max(D[j-1][i],D[j][i-1]);return D[q.length][t.length];
}



const SC=new Map;
function rmask(t,q){let h=0;let a=real(t,'R',q);for(let i=0;i<a.length;i++)h|=a[i]<<(4*i);return h;}
function qm(q,z){return [...q].map(x=>z.indexOf(x)<0?'9':String(z.indexOf(x))).join('');}
function worlds(r){
  const A=[];
  for(let M=0;M<1024;M++){
   let k=D.filter(a=>M>>a&1).length;
   if(k-(M>>1&1)!==r||(M>>k&1))continue;
   const P=D.filter(a=>M>>a&1).join('');
   if(!stages.has(k))stages.set(k,stage(k));const {W}=stages.get(k);
   A.push({P,M,k,W,T:W.map(w=>[...w].map(i=>P[+i]).join(''))});
  }return A;
}
function cell(k,O,b,p){
 const {I}=O,key=[k,O.sig,b,p].join('/');if(SC.has(key))return SC.get(key);
 const z=stages.get(k).build(I,b,p,true);SC.set(key,z);return z;
}
function freeze(A,K,id){
 const O=new Map;for(let s of A){const u=new Map;for(let i=0;i<s.T.length;i++){let x=K(s.T[i]);if(!u.has(x))u.set(x,[]);u.get(x).push(i);}
  for(let [x,z] of u){if(!O.has(x))O.set(x,[]);O.get(x).push({...s,I:z,sig:id(s,x,z)});}
 }return O;
}

function newMissProbe(A,b,p,k){
 const U=A.reduce((m,x)=>m|x.M,0);
 let lens=A.map(x=>D.filter(d=>((x.M^U)>>d)&1));
 if(lens.some(a=>a.length!==1))throw Error('not one-hole');
 const a=A.map((x,j)=>({d:lens[j][0],w:x.I.length})).sort((a,b)=>a.d-b.d),n=a.length;
 const W=Array.from({length:1<<n},(_,u)=>a.reduce((z,x,j)=>z+((u>>j&1)?x.w:0),0));
 const cost=new Map, bank=new Map;
 function menu(S){
  if(bank.has(S))return bank.get(S);
  let R=[],I=a.map((_,j)=>j).filter(j=>S>>j&1);
  function go(i,P){
   if(i===I.length){
    if(P.length<2)return;
    const Z=P.map(z=>({...z})).sort((x,y)=>x.size===y.size?x.mask-y.mask:y.size-x.size);
    let g=Z.reduce((q,x,j)=>q+j*x.size,0);
    if(g<=9)R.push({Z,g});
    return;
   }
   for(let z of P){z.size++;z.mask|=1<<I[i];go(i+1,P);z.mask^=1<<I[i];z.size--;}
   P.push({size:1,mask:1<<I[i]});go(i+1,P);P.pop();
  }
  go(0,[]);bank.set(S,R);return R;
 }
 function solve(S,B,P){
  if(!(S&(S-1)))return [0,null,null];
  if(B<=1)return [Infinity,null,null];
  const K=S+'/'+B+'/'+P;if(cost.has(K))return cost.get(K);
  let best=[Infinity,null,null];
  // Every nontrivial node costs at least one coin; N is a valid pruning lower bound for child costs.
  for(let {Z,g} of menu(S))for(let m=g;m<=9;m++){
   let f=1+(P>>m&1),base=f*W[S];
   if(f>=B||base>=best[0])continue;
   let lb=base;for(let z of Z)if(z.size>1)lb+=W[z.mask];if(lb>=best[0])continue;
   let val=base;
   for(let z of Z){val+=solve(z.mask,B-f,P|1<<m)[0];if(val>=best[0])break;}
   if(val<best[0])best=[val,Z,m];
  }
  cost.set(K,best);return best;
 }
 let [v,Z,m]=solve((1<<n)-1,b,p);if(!Z)return null;
 let q=Z.map((z,j)=>a.map((x,i)=>z.mask>>i&1?String(x.d).repeat(j):'').join('')).join('');
 q=q.padEnd(m,String(k));
 return {m,q,v};
}
const MPC=new Map;
function mp(A,b,p,k){
 const key=[k,b,p,...A.map(x=>x.M+':'+x.I.length)].join('/');
 if(!MPC.has(key))MPC.set(key,newMissProbe(A,b,p,k));
 return MPC.get(key);
}


const Lift=(function(){
'use strict';
const OR='017',POOL='234569',NAMES=OR+POOL,LONG=8,DECK=9;
function perm(s,fn){function go(q,M){if(q.length===s.length){fn(q);return;}for(let i=0;i<s.length;i++)if(!(M>>i&1))go(q+s[i],M|1<<i);}go('',0);}
function maj(s){let u=0;for(let i=1;i<s.length;i++)if(s[i-1]>s[i])u+=i;return u;}
function projected(t){return [...t].filter(x=>OR.includes(x)).join('');}
function prior(t){return ['170','701'].includes(projected(t));}
function drop(s,i){return s.slice(0,i)+s.slice(i+1);}
const pop=Array.from({length:64},(_,i)=>i.toString(2).replaceAll('0','').length);
const cut=(a,q,c)=>{if(!q.length||q.length>9||a==='G'&&!(c>=1&&c<q.length))throw Error('real action');};
function deck(u){
 const p=Array(10).fill(-1);for(let i=0;i<u.length;i++)p[+u[i]]=i;
 return {u,p,h:[...POOL].map(x=>p[+x])};
}
function lc(d,q){
 let val=Array(d.length+1).fill(0),C=val.slice();
 for(let x of q){let p=0,m=0;
  for(let i=1;i<=d.length;i++){
    let p0=val[i],m0=C[i],l=val[i-1],z=C[i-1];
    if(p0>l){l=p0;z=m0;}else if(p0===l)z&=m0;
    if(x===d[i-1]){
      const w=m|1<<+x;
      if(p+1>l){l=p+1;z=w;}else if(p+1===l)z&=w;
    }
    val[i]=l;C[i]=z;p=p0;m=m0;
  }
 }return [val[d.length],C[d.length]];
}
function litG(t,q,c){let z=0;for(let i=0;i<Math.min(t.length,q.length);i++)if(t[i]===q[i])z+=i<c?10:1;return z;}
function direct(t,m,q,c=0){
 if(m==='G')return litG(t,q,c);
 if(m==='Y')return [...q].reduce((z,x)=>z+t.includes(x),0);
 if(m==='L'){
  const A=Array.from({length:t.length+1},()=>Array(q.length+1).fill(0));
  for(let i=1;i<=t.length;i++)for(let j=1;j<=q.length;j++)A[i][j]=t[i-1]===q[j-1]?A[i-1][j-1]+1:Math.max(A[i][j-1],A[i-1][j]);
  return A[t.length][q.length];
 }
 let p=0;for(let m=2;m<=q.length;m++)for(let j=0;j+m<=q.length;j++)p+=t.includes(q.slice(j,j+m))?1<<(4*(m-2)):0;
 return p;
}
function query(D,m,q,c=0){
 cut(m,q,c);let {u,p,h}=D;
 if(m==='Y'){
  const P=Array(10).fill(0);let n=0;for(let x of q){P[+x]++;n+=p[+x]>=0;}
  return [...POOL].map(x=>n-P[+x]);
 }
 if(m==='L'){let [n,C]=lc(u,q);return [...POOL].map(x=>n-(C>>+x&1));}
 if(m==='G'){
  const out=[litG(u.slice(1),q,c)];
  for(let i=0;i<u.length-1;i++)out.push(out[i]+((q[i]===u[i])-(q[i]===u[i+1]))*(i<c?10:1));
  return h.map(i=>out[i]);
 }
 if(m!=='R')throw Error('mode');
 let out=Array(h.length).fill(0),w=1;
 for(let l=2;l<=q.length;l++,w*=16)for(let i=0;i+l<=q.length;i++){
   let a=p[+q[i]],b=a,gap=-1;if(a<0)continue;
   let valid=true;
   for(let j=i+1;j<i+l;j++){
    const x=p[+q[j]],diff=x-b;
    if(diff===2&&gap<0)gap=b+1;
    else if(diff!==1){valid=false;break;}
    b=x;
   }
   if(!valid)continue;
   for(let k=0;k<h.length;k++)if(gap>=0?h[k]===gap:h[k]<a||h[k]>b)out[k]+=w;
 }
 return out;
}
function build(){
 const T=[],levels=Array(9).fill(0),lift=[...POOL].map(()=>new Map),lit=[...POOL].map(()=>new Set);
 perm(NAMES,u=>{if(!prior(u))return;let m=maj(u)%9;levels[m]++;if(m===0){
   const D=deck(u);T.push(D);
   D.h.forEach((j,i)=>{const t=drop(u,j);lift[i].set(t,(lift[i].get(t)??0)+1);});
 }});
 for(let [i,x] of [...POOL].entries())perm(NAMES.replace(x,''),t=>{if(prior(t))lit[i].add(t);});
 for(let i=0;i<6;i++)if(lift[i].size!==lit[i].size||[...lit[i]].some(t=>lift[i].get(t)!==1))throw Error('checksum bijection');
 if(levels.some(z=>z!==13440))throw Error('modular mass');
 return {T,lit,levels};
}

return {build,query,drop,direct,deck};})();
const seed=1;
const result=(function(seed){
'use strict';
const alph='0123456789',W=[];
for(let k of [4,5]){function go(q,M){if(q.length===k){if(k-(M>>1&1)===4)W.push({q,M,k,w:k===4?120:24});return;}for(let z=0;z<10;z++)if(z!==k&&!(M>>z&1))go(q+z,M|1<<z);}go('',0);}
if(W.length!==10080)throw Error('posterior');
let rng0=seed;const rand=n=>{rng0^=rng0<<13;rng0^=rng0>>>17;rng0^=rng0<<5;return (rng0>>>0)%n},pick=a=>a[rand(a.length)];
function rep(a,n){return a.repeat(n)}
function H(Q,t){const {a,q,c}=Q,m=q.length,k=t.k;if(a==='Y'){let v=0;for(let x of q)v+=t.M>>+x&1;return v;}
 if(a==='G'){let u=0,v=0;for(let i=0;i<Math.min(k,m);i++)if(q[i]===t.q[i]){if(i<c)u++;else v++;}return u*10+v;}
 if(a==='R'){let z=0;for(let l=2;l<=Math.min(m,k);l++)for(let j=0;j+l<=m;j++)if(t.q.includes(q.slice(j,j+l)))z+=1<<(4*(l-2));return z;}
 let D=[0,0,0,0,0,0];for(let x of q){let p=0;for(let i=1;i<=k;i++){let b=D[i];D[i]=x===t.q[i-1]?p+1:Math.max(D[i-1],D[i]);p=b;}}return D[k];
}
function split(S,Q){const B=new Map();for(let t of S){let z=H(Q,t),a=B.get(z);if(a)a.push(t);else B.set(z,[t]);}return B;}
const value=(n,b)=>n===1?b:b<=1?b+1-n:Math.max(b+1-n,n*(b-0.68*Math.log(n)-0.25));
let nodes=0;
function solve(S,b,M,d){
 nodes++;const w=S[0].w;let best={p:(b+1-S.length)*w,guess:S[0].q};if(S.length===1||b<=0)return best;
 let k=S[0].k,bank=[],used=new Set();
 const add=(a,q,c=0)=>{let key=a+q+':'+c,m=q.length;if(!used.has(key)&&m>=1&&m<=9&&1+(M>>m&1)<=b){used.add(key);bank.push({a,q,c});}};
 function branch(Q){let A=split(S,Q),nb=b-1-(M>>Q.q.length&1),NM=M|1<<Q.q.length,Z={},score=0;for(let [z,B] of A){let T=solve(B,nb,NM,d+1);score+=T.p;Z[z]=T;}return {p:score,...Q,next:Z};}
 if(d===0)return branch({a:'Y',q:'1111223',c:0});
 if(d===1){
 if(S.some(x=>x.k!==k))throw Error('membership type leak');return branch({a:'Y',q:'0000667'+k,c:0});}
 if(S.some(x=>x.k!==k||x.w!==w))throw Error('mixed after data');
 const mask0=S.reduce((t,x)=>t&x.M,1023),mask1=S.reduce((t,x)=>t|x.M,0);
 const extra=[...alph].filter(x=>(mask0^mask1)>>+x&1);const common=[...alph].filter(x=>mask0>>+x&1);
 const maxm=9;const allow=Array.from({length:maxm},(_,i)=>i+1).filter(m=>1+(M>>m&1)<=b);
 function pad(a,q,c=0){for(let m of allow)if(m>=q.length){if(a==='G'&&m>q.length&&q.length<k)continue;let tail=rep(String(k),m-q.length);add(a,q+tail,c);}}
 function g(q){if(q.length===1)add('G',q,1);else for(let c=1;c<q.length;c++)pad('G',q,c);}
 if(extra.length){let y=extra.map((x,i)=>rep(x,i)).join('');if(y)pad('Y',y);}
 const tries=S.length<6?6:S.length<28?10:S.length<120?16:30;
 for(let i=0;i<tries;i++){
 let t=pick(S),v=pick(S),q=t.q;
 for(let l=k;l>=Math.max(1,k-2);l--)g(q.slice(0,l));
 let G=q.split('').map((x,j)=>rand(4)?x:(v.q[j]||x)).join('');g(G);
 pad('L',q);pad('L',q.split('').reverse().join(''));pad('R',q);
 const z=[...new Set(q+v.q)].join('');
 if(z.length<=9){pad('L',z);pad('L',z.split('').reverse().join(''));}
 const m=pick(allow);if(m===undefined)continue;let R='',L='',Y='';for(let j=0;j<m;j++){R+=pick(q+v.q);L+=j<q.length&&rand(2)?q[j]:pick(q+v.q);Y+=extra.length?pick(extra):pick(q);}
 add('R',R);add('L',L);if(extra.length)add('Y',Y);
 }
 let plans=[];
 for(let Q of bank){let B=split(S,Q);if(B.size<2)continue;let nb=b-1-(M>>Q.q.length&1),p=0;for(let q of B.values())p+=value(q.length,nb);plans.push({p,Q});}
 plans.sort((a,b)=>b.p-a.p);
 for(let {Q} of plans.slice(0,S.length<=2||b<=2?1:d===2?3:1)){let a=branch(Q);if(a.p>best.p)best=a;}
 return best;
}
const T=solve(W,9,1<<9,0);
let p=0,ok=0,wrong=0;for(let t of W){let z=T,b=9,M=1<<9;while(z.a){let m=z.q.length,c=1+(M>>m&1);if(c>b)throw Error('afford');b-=c;M|=1<<m;z=z.next[H(z,t)];if(!z)throw Error('unhandled');}
 if(t.q===z.guess){p+=b*t.w;ok++;}else{p-=t.w;wrong++;}}
if(p!==T.p)throw Error('score');return {p,ok,wrong,nodes,T};

})(seed);

const Targets=[];
for(let k of [4,5]){
 function go(t,M){if(t.length===k){if(k-(M>>1&1)===4)Targets.push({t,M,k,w:F[9-k],id:Targets.length});return;}
 for(let d=0;d<10;d++)if(d!==k&&!(M>>d&1))go(t+d,M|1<<d);
 }go('',0);
}
if(Targets.length!==10080||Targets.reduce((a,T)=>a+T.w,0)!==403200)throw Error('real r4 cell');
const Full=Targets.map(t=>t.id),B0=9,P0=1<<9;
const IDQ=new Map;let us=0;
function ask(a,q,c=0){
 if(!q||q.length>9||a==='G'&&!(c>=1&&c<q.length))throw Error('physical query '+[a,q,c]);
 const key=a+q+':'+c;
 if(!IDQ.has(key))IDQ.set(key,{a,q,c,u:us++,m:q.length});
 return IDQ.get(key);
}
let passes=0;
const AC=new Map;
function arr(Q){
 if(AC.has(Q.u))return AC.get(Q.u);
 const C=new Uint32Array(Full.length);
 if(AC.size>=180)AC.delete(AC.keys().next().value);
 AC.set(Q.u,C);return C;
}
function sig(Q,i,C){if(C[i])return C[i]-1;C[i]=1+Lift.direct(Targets[i].t,Q.a,Q.q,Q.c);passes++;return C[i]-1;}
function splitIDs(S,Q){
 const C=arr(Q),U=new Map;
 for(let i of S){let z=sig(Q,i,C);if(!U.has(z))U.set(z,[]);U.get(z).push(i);}
 return U;
}
function histogram(S,Q){
 const C=arr(Q),U=new Map;
 for(let i of S){let z=sig(Q,i,C),w=Targets[i].w;if(!U.has(z))U.set(z,[0,0,0]);const A=U.get(z);A[0]++;A[1]+=w;A[2]=Math.max(A[2],w);}
 return U;
}
const supports=new Map;
for(let K of worlds(4)){K.byT=new Map(K.T.map((t,i)=>[t,i]));supports.set(K.M,K);}
const nativeR=Array.from({length:10},()=>[]);
for(let m=2;m<=9;m++)for(let [z,i] of Rdecode[m])nativeR[m][i]=z.split(',').reduce((a,v,j)=>a+(Number(v)<<(4*j)),0);
function native(x,W){
 const k=W.k;
 if(!x.Q)return leave(x.g<0?null:W.T[x.g]);
 const [m,q,c]=x.Q,Q=ask(m,q.map(j=>W.P[j]).join('').padEnd(x.w,String(k)),c);
 const C=new Map;for(let [z,Y] of x.B)C.set(m==='R'?nativeR[q.length][z]:z,native(Y,W));
 return node(Q,C);
}
let seq=0,donorNodes=0;
const leaves=new Map;
function leave(t){if(leaves.has(t))return leaves.get(t);const v={id:seq++,t};leaves.set(t,v);return v;}
function node(Q,V){donorNodes++;return {id:seq++,Q,V};}
function stateSupports(S){
 const B=new Map;
 for(let i of S){const v=Targets[i].M;if(!B.has(v))B.set(v,[]);B.get(v).push(i);}
 return B;
}
function stop(S,b){let w=0,t=null,m=0;for(let i of S){let a=Targets[i];m+=a.w;if(a.w>w){w=a.w;t=a.t;}}const z=(b+1)*w-m;return z>0?[z,leave(t)]:[0,leave(null)];}
function fee(m,p){return 1+(p>>m&1);}
const KT=new Map;let knownCalls=0;
function known(S,B,b,p){
 const [m,ids]=B.entries().next().value,K=supports.get(m),k=K.k,I=ids.map(i=>K.byT.get(Targets[i].t)).sort((a,b)=>a-b);
 if(I.some(i=>i===undefined))throw Error('normalize');
 const sr=[m,b,p,...I].join('/');
 if(!KT.has(sr)){
  if(!stages.has(k))stages.set(k,stage(k));
  let g=stages.get(k).build(I,b,p,true);knownCalls++;
  KT.set(sr,{v:g.v*F[9-k],t:native(g,K)});
 }
 return KT.get(sr);
}
function firstSupport(S,b,p){
 const B=stateSupports(S);
 if(S.length<=1||b<=1)return stop(S,b)[1];
 if(B.size===1)return known(S,B,b,p).t;
 if(new Set(S.map(i=>Targets[i].k)).size>1)return force(S,b,p,ask('Y','1'),(J,C,M)=>firstSupport(J,C,M));
 const D=[...B.entries()].map(([m,I])=>({M:m,I}));
 let Q=probe(D,b,p,Targets[S[0]].k);if(!Q)return stop(S,b)[1];
 return force(S,b,p,ask('Y',Q.q),(J,C,M)=>firstSupport(J,C,M));
}
function force(S,b,p,Q,kernel){
 const f=fee(Q.m,p);if(f>b)throw Error('donor afford');
 const C=new Map;
 for(let [r,J] of splitIDs(S,Q))C.set(r,kernel(J,b-f,p|1<<Q.m,r));
 return node(Q,C);
}
function candidate(S,b,p,depth){
 const q=new Map;function add(a,w,c=0){
  if(elegible(a,w,c)){const Q=ask(a,w,c);
   if(fee(Q.m,p)<b)q.set(Q.u,Q);}
 }
 function elegible(a,w,c){return w&&w.length<=9&&(a!=='R'||w.length>=2)&&(a!=='G'||c>0&&c<w.length);}
 const K=new Set(S.map(i=>Targets[i].k)),k=K.size===1?Targets[S[0]].k:null;
 function lift(a,w,c=0){add(a,w,c);if(k!==null&&w.length<9)add(a,w+String(k),c);}
 const B=stateSupports(S),common=[...B.keys()].reduce((z,x)=>z&x,1023),all=[...B.keys()].reduce((z,x)=>z|x,0);
 const tags=[...'0123456789'].filter(d=>(all^common)>>d&1);
 if(tags.length>0){
  if(k!==null){
   const A=[...B.entries()].map(([m,I])=>({M:m,I}));
   let p0=probe(A,b,p,k);if(p0)add('Y',p0.q);
  }
  for(let [i,d] of tags.entries()){
    if(i>2&&S.length>1500)break;
    lift('Y',d);if(b>=3)lift('G',d.repeat(5),2);
    if(i<2&&S.length>50)lift('L','1'+d+'4');
  }
 }
 const ex=Math.min(S.length,depth<2?5:3),T=[];
 for(let j=0;j<ex;j++)T.push(Targets[S[ex===1?0:Math.floor(j*(S.length-1)/(ex-1))]].t);
 for(let [j,t] of T.entries()){
  const last=j%2===0?t:t.split('').reverse().join('');
  for(let m of (depth<2?[t.length,t.length-1]:[t.length])){
    lift('G',last.slice(0,m),m>>1);lift('L',last.slice(0,m));lift('R',last.slice(0,m));
  }
  if(j===0&&S.length<100)for(let c of [1,3,4])lift('G',t,c);
 }
 if(depth<2){
  for(let w of ['14','1401','1234','10237','71238'])add('L',w);
  for(let w of ['1414','142132','1023239'])add('R',w);
  for(let w of ['1','1110','1111223','1112330','11113388'])add('Y',w);
 }
 return [...q.values()];
}
const ne=[0,5,10,30,110,400,1500,6500,25000,100000];
function proxy(n,b){
 if(n===0||!b)return 0;let z=0;
 for(let d=0;d<b;d++)z+=Math.min(n,ne[d+1]);
 let r=Math.max(0,b+1-n);return Math.max(r,z*(n>1?0.86:1));
}
function constructive(S,b,p,d=0){
 const B=stateSupports(S),[a,T]=stop(S,b);
 if(S.length<=1||b<=1)return {v:a,t:T};
 if(B.size===1)return known(S,B,b,p);
 let best=0,Q0=null,mass=S.reduce((a,i)=>a+Targets[i].w,0);
 const ls=Math.log(S.length);
 for(let q of candidate(S,b,p,d)){
   const F=histogram(S,q);if(F.size<=1)continue;
   const b1=b-fee(q.m,p);let v=0,e=0,z=0;
   for(let [n,w,wmax] of F.values()){v+=proxy(n,b1)*w/n;z+=Math.max(0,(b1+1)*wmax-w);e+=w*Math.log(n);}
   const score=(v+0.6*z)/mass+0.075*(ls-e/mass);
   if(score>best){best=score;Q0=q;}
 }
 if(Q0===null)return{v:a,t:T};
 let Z=0,C=new Map;
 for(let [h,J] of splitIDs(S,Q0)){
  let x=constructive(J,b-fee(Q0.m,p),p|1<<Q0.m,d+1);C.set(h,x.t);Z+=x.v;
 }
 return Z>a?{v:Z,t:node(Q0,C)}:{v:a,t:T};
}
function verify(tree, worlds=Full){
 let signed=0,good=0,bad=0,zero=0,paidN=0;
 for(let i of worlds){
   let t=Targets[i].t,w=Targets[i].w,b=10,p=0,T=tree;
   function act(Q){let f=fee(Q.m,p);if(f>b)throw Error('arithmetic illegal prefix');
    b-=f;p|=1<<Q.m;paidN++;return Lift.direct(t,Q.a,Q.q,Q.c);}
   if(act(ask('Y','023456789'))!==4)throw Error('true root');
   if(b!==B0||p!==P0)throw Error('paid mask');
   while(T.Q){
    let h=act(T.Q);T=T.V.get(h);if(!T)throw Error('no real branch');
   }
   if(T.t!==null){
     if(T.t===t){signed+=b*w;if(b)good++;else zero++;}
     else{signed-=w;bad++;}
   }else{
    const Y=(a,q,c=0)=>{const u=1+(p>>q.length&1);b=Math.max(0,b-u);p|=1<<q.length;return Lift.direct(t,a,q,c);};
    while(b)Y('Y','0');
    let S=[];for(let j=0;j<10;j++)if(Y('Y',String(j))){
     let i=0;while(i<S.length&&Y('L',S[i]+j)===2)i++;S.splice(i,0,String(j));
    }
    if(S.join('')!==t)throw Error('zero submission');
    zero++;
   }
 }
 return {signed,good,bad,zero,N:worlds.length,paidN};
}
function importOld(q){
 if(!q.a)return leave(q.guess);
 return node(ask(q.a,q.q,q.c),new Map(Object.entries(q.next).map(([z,T])=>[Number(z),importOld(T)])));
}
function normalize(T,S){
 for(;;){
   if(!T.Q)return T;
   const C=arr(T.Q);let v=sig(T.Q,S[0],C);
   let c=1;for(;c<S.length;c++)if(sig(T.Q,S[c],C)!==v)break;
   if(c<S.length)return T;
   T=T.V.get(v);if(!T)throw Error('donor normalization legal');
 }
}
function normRoll(T,S,b,p){
 T=normalize(T,S);
 let [v,t]=stop(S,b);
 if(!T.Q||fee(T.Q.m,p)>=b)return {v,t};
 let w=0,C=new Map;
 for(let [z,J] of splitIDs(S,T.Q)){
  let X=normRoll(T.V.get(z),J,b-fee(T.Q.m,p),p|1<<T.Q.m);
  w+=X.v;C.set(z,X.t);
 }
 return w>v?{v:w,t:node(T.Q,C)}:{v,t};
}

function boxPortfolio(D,lim){
 const occ=[],points=new Map,axes=[],originals=[];
 const Ls=[];let next=0,occLeaves=0,scans=0,rectangles=0,probed=0,matches=0,bounds=0,expanded=0,cut=0,states=0;
 for(let [a,t] of D.entries()){
  let ord=0,raw=new Uint32Array(Full.length);
  function traverse(N,S){
   const u={uid:next++,lo:ord,hi:null,N};
   occ[u.uid]=u;
   if(!N.Q){for(let i of S)raw[i]=ord;ord++;}
   else{
    u.C=new Map;
    for(let [z,J] of splitIDs(S,N.Q))u.C.set(z,traverse(N.V.get(z),J));
   }
   u.hi=ord-1;
   return u;
  }
  originals.push(traverse(t,Full));Ls.push(raw);occLeaves+=ord;
 }
 for(let i of Full){
  const vec=Ls.map(A=>A[i]),key=vec.join('.'),w=Targets[i].w??1;
  let c=points.get(key);
  if(!c){c={vec,n:0,weight:0,top:0,witness:i,ids:[]};points.set(key,c);}
  c.weight+=w;c.n++;c.ids.push(i);if(w>c.top){c.top=w;c.witness=i;}
 }
 const C=[...points.values()];
 for(let a=0;a<D.length;a++)axes.push(C.slice().sort((x,y)=>x.vec[a]-y.vec[a]));
 function lower(a,k){let lo=0,hi=C.length,A=axes[a];while(lo<hi){let j=(lo+hi)>>1;if(A[j].vec[a]<k)lo=j+1;else hi=j;}return lo;}
 function box(V){
  let a0=-1,lo0=-1,hi0=Number.MAX_SAFE_INTEGER;
  for(let i=0;i<V.length;i++){
   let l=lower(i,V[i].lo),r=lower(i,V[i].hi+1);
   if(a0<0||r-l<hi0-lo0){a0=i;lo0=l;hi0=r;}
  }
  const out=[],A=axes[a0];rectangles++;
  for(let j=lo0;j<hi0;j++){
   let c=A[j];probed++;
   let ok=true;for(let i=0;i<V.length;i++)if(i!==a0&&(c.vec[i]<V[i].lo||c.vec[i]>V[i].hi)){ok=false;break;}
   if(ok)out.push(c);
  }
  return out;
 }
 function normal(V,S){
  return V.map((u,j)=>{
   let lo=Infinity,hi=-1;for(let c of S){let x=c.vec[j];if(x<lo)lo=x;if(x>hi)hi=x;}
   while(u.C){
    let x=null;for(let w of u.C.values())if(w.lo<=lo&&hi<=w.hi){x=w;break;}
    if(x===null)break;u=x;scans++;
   }
   return u;
  });
 }
 function stopBox(S,b){
  let best=0,mass=0,i=-1;for(let c of S){mass+=c.weight;if(c.top>best){best=c.top;i=c.witness;}}
  const z=(b+1)*best-mass;return z>0?{v:z,t:leave(Targets[i].t)}:{v:0,t:leave(null)};
 }
 const FREE=(S,b)=>S.reduce((a,t)=>a+Math.max(0,(b+1)*t.top-t.weight),0);
 const memo=new Map();let keyChars=0,worldListChars=0,classListChars=0;
 function solve(V,b,p,S){
  if(!S.length)throw Error('empty reached');
  let best=stopBox(S,b),UB=FREE(S,b);
  if(b<=1||UB===best.v){bounds++;return best;}
  V=normal(V,S);
  const K=b+'/'+p+'/'+V.map(v=>v.uid).join(',');
  if(memo.has(K)){matches++;return memo.get(K);}
  if(states++>=lim){
   cut++;const J=S.flatMap(r=>r.ids);
   for(let v of V){let z=normRoll(v.N,J,b,p);if(z.v>best.v)best=z;}
   return best;
  }
  const tried=new Set();
  for(let i=0;i<V.length;i++){
   let x=V[i],q=x.N.Q;
   if(!q||fee(q.m,p)>=b||tried.has(q.u))continue;tried.add(q.u);
   const nb=b-fee(q.m,p),np=p|1<<q.m;
   if(FREE(S,nb)<=best.v){bounds++;continue;}
   expanded++;
   let sum=0,T=new Map;
   for(let [z,u] of x.C){
    const W=V.slice();W[i]=u;
    const J=box(W);if(!J.length)continue;
    const opt=solve(W,nb,np,J);
    sum+=opt.v;T.set(z,opt.t);
   }
   if(sum>best.v)best={v:sum,t:node(q,T)};
  }
  memo.set(K,best);
  keyChars+=K.length;
  for(let v of S){classListChars+=1+v.vec.join('.').length;for(let i of v.ids)worldListChars+=1+String(i).length;}
  return best;
 }
 let answer=solve(originals,B0,P0,C);
 const hist={};for(let c of C){(hist[c.n]??=[0,0])[0]++;hist[c.n][1]+=c.weight;}
 return {...answer,stats:{classes:C.length,occLeaves,hist,freeClassCap:FREE(C,B0),states,expanded,cut,matches,bounds,rectangles,probed,scans,keysCursor:keyChars,keysListedClasses:classListChars,keysListedWorlds:worldListChars,exact:cut===0}};
}

let Ds=[],rows=[];
function add(name,t){Ds.push(t);let v={label:name,...verify(t)};rows.push(v);console.log(JSON.stringify(v));}
if(result.p!==1521504)throw Error('clean r4 builder anchor');
add('clean',importOld(result.T));
add('sentinel-L',force(Full,B0,P0,ask('L','14'),(S,b,p)=>firstSupport(S,b,p)));
add('right-mixed-L',force(Full,B0,P0,ask('L','1401'),(S,b,p)=>firstSupport(S,b,p)));
add('shared-joint',constructive(Full,B0,P0).t);
const resultBox=boxPortfolio(Ds,220000),v={label:'range-box weighted portfolio',...verify(resultBox.t),provedScore:resultBox.v,stats:resultBox.stats};
if(v.signed!==resultBox.v)throw Error('literal replay disagrees');
console.log(JSON.stringify(v));

if(process.argv.includes('--dump-policy')){
 function exportPolicy(T){
  if(T.macro)return {verify:{mode:T.macro.a,word:T.macro.q,cut:T.macro.c,reply:T.pass,guess:T.witness},onFailure:'literal-zero-recovery-and-S'};
  if(!T.Q)return T.t===null?{zero:'literal-zero-recovery-and-S'}:{guess:T.t};
  return {mode:T.Q.a,word:T.Q.q,cut:T.Q.c,children:[...T.V].map(([z,U])=>[z,exportPolicy(U)])};
 }
 console.log(JSON.stringify({policy:exportPolicy(resultBox.t)}));
}
