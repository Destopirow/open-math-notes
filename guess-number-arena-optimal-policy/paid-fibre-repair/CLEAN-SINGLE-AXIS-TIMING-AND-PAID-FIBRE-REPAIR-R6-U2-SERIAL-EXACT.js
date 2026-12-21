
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


const VAL=new Map,SM=new Map,ORDCOUNT=new Map;
const Bchoice={2:'02',3:'023'},Lchoice={2:'02',3:'0230'},LYs={2:[[0],[1],[1,2]],3:[[0],[1],[1,2],[2,3]]};
function decode(u,y,t){let v=[];for(let j=u%2;j<=t;j+=2)if(LYs[t][j].includes(y))v.push(j);
 if(v.length!==1)throw Error('parity');return [v[0],(u-v[0])/2];}
function lookup(k,Qproj,l,b,p,paired){
 if(!stages.has(k))stages.set(k,stage(k));const {W,build}=stages.get(k);
 const key=[k,Qproj,l,b,p,paired].join('/');if(orderCache.has(key))return orderCache.get(key);
 const baseKey=[k,-1,-1,b,p,false].join('/');
 let base=orderCache.get(baseKey);if(!base){base=build(Array.from(W.keys()),b,p,false);orderCache.set(baseKey,base);VAL.set(baseKey,base.v);}
 if(!paired){VAL.set(key,base.v);return base;}
 let I=Array.from(W.keys()).filter(i=>real(W[i],'L',Qproj)===l);
 if(I.length===W.length){orderCache.set(key,base);VAL.set(key,base.v);return base;}
 let z=build(I,b,p,false),baseScore=0;
 for(let i of I){let t=W[i],bb=b,pp=p,T=base;
  while(T.Q){let [m,q,c]=T.Q;let v=real(t,m,q.join('').padEnd(T.w,'9'),c);if(m==='R')v=Rdecode[q.length].get(v.slice(0,q.length-1).join(','));
   bb=Math.max(0,bb-1-(pp>>T.w&1));pp|=1<<T.w;T=T.B.get(v);if(!T)throw Error('compatible base');
  }
  if(T.g>=0)baseScore+=T.g===i?bb:-1;
 }
 const node=z.v>baseScore?z:base;orderCache.set(key,node);VAL.set(key,Math.max(z.v,baseScore));return node;
}
function roles(M,B){
 return [...B].map(Number).filter(x=>M>>x&1).concat(D.filter(x=>(M>>x&1)&&!B.includes(String(x))));
}
function projection(M,B,lq){let a=roles(M,B);return [...lq].map(x=>a.indexOf(+x)).filter(x=>x>=0).join('');}
function ordern(k,Q,l,has){
 let key=[k,Q,l,has].join('/');if(ORDCOUNT.has(key))return ORDCOUNT.get(key);
 if(!stages.has(k))stages.set(k,stage(k));let W=stages.get(k).W;
 const n=has?W.filter(w=>real(w,'L',Q)===l).length:W.length;
 ORDCOUNT.set(key,n);return n;
}
function solveSupport(A,k,palette,l,has,b,p,h) {
 const key=[A.map(x=>x.M).join('.'),k,palette,l,has,b,p,h].join('/');if(SM.has(key))return SM.get(key);
 let B=Bchoice[palette],lq=Lchoice[palette];
 if(A.length===1){const Q=projection(A[0].M,B,lq),T=lookup(k,Q,l,b,p,has),K=[k,Q,l,b,p,has].join('/');if(!VAL.has(K))throw Error('tail value');const Z={z:VAL.get(K),T};SM.set(key,Z);return Z;}
 let best={z:0};if(h<=0||b<=1){SM.set(key,best);return best;}
 let mu=A.reduce((x,t)=>x|t.M,0),mi=A.reduce((x,t)=>x&t.M,1023),vary=D.filter(d=>(mu^mi)>>d&1),Q=[],dup=new Set;
 const put=(q)=>{if(!dup.has(q)){dup.add(q);Q.push(q);}};
 for(let a of vary){put(''+a);for(let z of vary)if(z!==a){put(''+a+z+z);put(''+a+z+z+z);for(let w of vary)if(w!==a&&w!==z){put(''+a+z+z+w+w+w+w);put(''+a+z+z+w+w+w);}}}

 if(A.length<=15&&k===6){
   function gen(j,left,q){if(j===vary.length){if(q)put(q);return;}for(let n=0;n<=left;n++)gen(j+1,left-n,q+String(vary[j]).repeat(n));}
   // all physical semantic Y vectors through width 6 on live names; pad to any affordable actual width below
   if(h>=2||A.length<=6)gen(0,6,'');
 }
 let bestBy=new Map,wt=new Map();
 for(let s of A){wt.set(s.M,ordern(k,projection(s.M,B,lq),l,has));}
 for(let q of Q){let H=new Map;
  for(let t of A){let r=maskY(q,t.M);if(!H.has(r))H.set(r,[]);H.get(r).push(t);}
  if(H.size<2)continue;
  const sig=[...H.values()].map(B=>B.map(x=>x.M).join('.')).sort().join(';');
  for(let m=q.length;m<=9;m++){
   let c=1+(p>>m&1),bb=b-c;if(bb<=0)continue;let pp=p|1<<m,zkey=sig+':'+m;
   if(bestBy.has(zkey))continue;
   let free=D.filter(j=>j>=k-1&&j<=9&&!(pp>>j&1)).length;
   let u=[...H.values()].reduce((s,X)=>{let ec=X.length===1?0:Math.max(1,Math.log2(X.length)*0.46);return s+X.reduce((a,t)=>a+wt.get(t.M),0)*(bb-ec+0.20*free);},0);
   bestBy.set(zkey,{u,m,q:q.padEnd(m,String(k)),H,bb,pp});
  }
 }
 let opts=[...bestBy.values()].sort((x,y)=>y.u-x.u||x.m-y.m).slice(0,h===3?10:h===2?4:2);
 for(let o of opts){let score=0,Z=new Map;
  for(let [r,S] of o.H){let x=solveSupport(S,k,palette,l,has,o.bb,o.pp,h-1);score+=x.z;Z.set(r,x);}
  if(score>best.z)best={z:score,q:o.q,Z};
 }
 SM.set(key,best);return best;
}

const AK='023',BK='45789',POOL=AK+BK,N=15,ALL=(1<<15)-1,A=[];
for(let a of AK)for(let d of BK){let P='02345789'.replace(a,'').replace(d,'');A.push({P,M:[...P].reduce((z,x)=>z|1<<+x,0),k:6});}
function pmt(l){return l.length?l.flatMap((x,i)=>pmt(l.slice(0,i).concat(l.slice(i+1))).map(v=>[x,...v])):[[]];}
const PERM=[];
for(let x of pmt([0,1,2]))for(let y of pmt([0,1,2,3,4])){
 const px=[];
 for(let i=0;i<3;i++)for(let j=0;j<5;j++)px.push(5*x[i]+y[j]);
 PERM.push({px,roles:[...x,...y.map(t=>t+3)]});
}
const CN=new Uint16Array(1<<N),CP=new Uint16Array(1<<N);
function image(S,px){let z=0;for(;S;S&=S-1)z|=1<<px[31-Math.clz32(S&-S)];return z;}
for(let S=1;S<=ALL;S++){
 let v=S,p=0;for(let j=0;j<PERM.length;j++){let t=image(S,PERM[j].px);if(t<v){v=t;p=j;}}
 CN[S]=v;CP[S]=p;
}
const Q=[];
function vec(v,m){
 if(v.length===8){
  const w=v.reduce((z,x)=>z+x,0);if(!w)return;
  if(Math.min(...v.slice(0,3))!==0||Math.min(...v.slice(3))!==0)return;
  Q.push({c:v,w});return;
 }
 for(let x=0;x<=m;x++)vec([...v,x],m-x);
}vec([],9);
function groups(S,c){
 const H=new Uint16Array(10);
 for(let s=S;s;s&=s-1){const i=31-Math.clz32(s&-s);H[c[Math.floor(i/5)]+c[3+i%5]]|=1<<i;}
 return [...H].filter(Boolean);
}
const MC=new Map();
function menu(S){
 if(MC.has(S))return MC.get(S);
 const B=new Map;
 for(let q of Q){
  const P=groups(S,q.c);if(P.length<2)continue;
  const V=P.map(x=>CN[x]).sort((a,b)=>a-b),key=V.join('.');
  if(!B.has(key)||B.get(key).w>q.w)B.set(key,{...q,V});
 }
 const R=[...B.values()];
 MC.set(S,R);return R;
}
const T=new Map(),MC2=new Map();let called=0;
function known(b,p){
 if(b<=0)return {v:0};
 const key=[b,p&~2].join('/');
 if(!T.has(key)){called++;T.set(key,lookup(6,'',0,b,p&~2,false));}
 return T.get(key);
}
function opt(S,b,p,h){
 S=CN[S];if(!(S&(S-1)))return {v:known(b,p).v};
 if(b<=1||!h)return {v:0};
 const key=[S,b,p,h].join('/');
 if(MC2.has(key))return MC2.get(key);
 let best={v:0};
 for(let A of menu(S))for(let w=A.w;w<=9;w++){
   const f=1+(p>>w&1);if(f>=b)continue;
   const bb=b-f,pp=p|1<<w;
   let t=0;for(let D of A.V)t+=opt(D,bb,pp,h-1).v;
   if(t>best.v)best={v:t,A,w};
 }
 MC2.set(key,best);return best;
}
function literal(S,b,p,h){
 let plan=opt(S,b,p,h);
 if(!plan.A)return null;
 const P=PERM[CP[S]].roles;
 return POOL.split('').map((d,i)=>d.repeat(plan.A.c[P[i]])).join('').padEnd(plan.w,'6');
}
function check(h0=3){
 const {W}=stages.get(6);
 let score=0,C=[0,0,0];
 for(let [i,K] of A.entries()){
  let ord=roles(K.M,AK);
  for(let t0 of W){
   const t=[...t0].map(x=>ord[+x]).join('');
   let b=10,p=0,S=ALL,h=h0;
   function act(m,q,c){b=Math.max(0,b-1-(p>>q.length&1));p|=1<<q.length;return real(t,m,q,c);}
   if(act('Y','023456789')!==6||act('Y','0231166')!==2)throw Error('root');
   while(S&(S-1)){
    let q=literal(S,b,p,h);if(!q)break;
    let u=act('Y',q);h--;
    for(let j=0;j<N;j++)if(S>>j&1&&maskY(q,A[j].M)!==u)S^=1<<j;
    if(!(S>>i&1))throw Error('canonical physical lift');
   }
   let T=!(S&(S-1))?known(b,p):null;
   while(T?.Q){let [m,q,c]=T.Q,z=act(m,q.map(x=>ord[x]).join('').padEnd(T.w,'6'),c);
    if(m==='R'){if(z.slice(q.length-1).some(Boolean))throw Error('physical R pad');z=Rdecode[q.length].get(z.slice(0,q.length-1).join(','));}
    T=T.B.get(z);if(!T)throw Error('true missing branch');
   }
   if(!T||T.g==null||T.g<0){
    while(b)act('Y','0');let A=[];for(let d=0;d<10;d++)if(act('Y',String(d))){
     let j=0;while(j<A.length&&act('L',A[j]+String(d))===2)j++;A.splice(j,0,String(d));
    }
    if(A.join('')!==t)throw Error('active zero submit');C[2]++;
   }else{
    const g=[...W[T.g]].map(x=>ord[+x]).join('');
    if(g===t){score+=b*6;C[b?0:2]++;}
    else{score-=6;C[1]++;}
   }
  }
 }
 if(score!==6*opt(ALL,8,640,h0).v||C.reduce((a,b)=>a+b,0)!==10800)throw Error('real score mismatch');
 return {score,C,paid0:640,targets:10800,widthVectors:Q.length,tailCalls:called,menuShapes:MC.size,state:MC2.size};
}
const optimum=opt(ALL,8,640,3);
console.log(JSON.stringify({optimum,physicalRoot:literal(ALL,8,640,3),tailCalls:called,menuShapes:MC.size,states:MC2.size}));
console.log(JSON.stringify(check(3)));

if(process.argv.includes('--support-tree')){
 function dump(S,b,p,h){
  let q=literal(S,b,p,h);
  const support=A.flatMap((K,j)=>S>>j&1?[K.P]:[]);
  if(!q)return {support,b,p,value:opt(S,b,p,h).v};
  const H=new Map;
  for(let j=0;j<N;j++)if(S>>j&1){let z=maskY(q,A[j].M);H.set(z,(H.get(z)??0)|1<<j);}
  const c=1+(p>>q.length&1);
  return {support,b,p,q,value:opt(S,b,p,h).v,children:[...H].map(([z,T])=>[z,dump(T,b-c,p|1<<q.length,h-1)])};
 }
 console.log(JSON.stringify({tree:dump(ALL,8,640,3)}));
}
