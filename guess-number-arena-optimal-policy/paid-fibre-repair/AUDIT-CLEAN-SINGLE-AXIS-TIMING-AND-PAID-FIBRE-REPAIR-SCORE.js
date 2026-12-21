'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
const alphabet='0123456789', first='023456789',second='0231166';
const factorial=n=>n<=1?1:n*factorial(n-1);
const wt=k=>factorial(9-k);
function obs(t,m,q,c=0){
 check(/[0-9]/.test(q)&&q.length>=1&&q.length<=9,'query width and text');
 if(m==='Y'){let y=0;for(let i=0;i<q.length;i++)if(t.indexOf(q[i])>=0)y++;return y;}
 if(m==='G'){
   if(q.length===1)return Number(t[0]===q[0]);
   check(c>0&&c<q.length,'real cut');let L=0,R=0;
   for(let i=0;i<q.length;i++)if(t[i]===q[i]){if(i<c)L++;else R++;}
   return [L,R];
 }
 if(m==='L'){
  const positions=Array.from(q).map(d=>t.indexOf(d));let best=0;const len=[];
  for(let i=0;i<positions.length;i++){
    let a=positions[i];if(a<0){len[i]=0;continue;}let b=1;
    for(let j=0;j<i;j++)if(positions[j]>=0&&positions[j]<a)b=Math.max(b,len[j]+1);
    len[i]=b;best=Math.max(b,best);
  }
  return best;
 }
 check(m==='R','known action');
 const z=[];
 for(let width=q.length;width>=2;width--){
   let n=0;for(let i=0;i<=q.length-width;i++){let p=q.slice(i,i+width);if(t.indexOf(p)!==-1)n++;}
   z.push(n);
 }
 return z;
}
function perms(s,f,acc=''){
 if(!s.length){f(acc);return;}
 for(let i=0;i<s.length;i++)perms(s.slice(0,i)+s.slice(i+1),f,acc+s[i]);
}
function sets(s,n,f,acc=''){
 if(n===0){f(acc);return;}for(let i=0;i<=s.length-n;i++)sets(s.slice(i+1),n-1,f,acc+s[i]);
}
function worlds(){
 const support={r5:[],u6:[],u2:[]},lists={r5:[],u6:[],u2:[]};
 for(let k=0;k<=9;k++){
  const pool=alphabet.replace(String(k),'');
  sets(pool,k,s=>{
   const r=obs(s,'Y',first);const u=obs(s,'Y',second);
   let h=r===5?'r5':r===6&&u===6?'u6':r===6&&u===2?'u2':'';
   if(h){support[h].push(s);perms(s,t=>lists[h].push({t,w:wt(k),s}));}
  });
 }
 for(let h of Object.keys(lists))lists[h].sort((a,b)=>a.t.length-b.t.length||(a.t<b.t?-1:a.t>b.t?1:0));
 return {support,lists};
}
function tape(t){
 let b=10,mask=0,n=0,S=0,repeat=0,zeroQ=0,spent=0;
 function ask(m,q,c=0){
  check(!S,'action after S');const F=1<<q.length,f=(mask&F)?2:1;
  if(f===2)repeat++;if(!b)zeroQ++;spent+=Math.min(f,b);
  b=Math.max(0,b-f);mask|=F;n++;return obs(t,m,q,c);
 }
 function submit(q){check(!S&&/^[0-9]*$/.test(q),'explicit legal S');S++;return q===t?(b?['pos',b]:['zero',0]):['wrong',-1];}
 return {ask,submit,get b(){return b;},get mask(){return mask;},get stats(){return {n,S,repeat,zeroQ,spent};}};
}
function zeroS(tap){
 while(tap.b>0)tap.ask('Y','0');
 const membership=[];for(const x of alphabet)if(tap.ask('Y',x))membership.push(x);
 // Insertion with binary search using the actual order response; done only after reaching zero.
 const A=[];
 for(const x of membership){
  let l=0,r=A.length;while(l<r){const m=(l+r)>>1;if(tap.ask('L',A[m]+x)===2)l=m+1;else r=m;}A.splice(l,0,x);
 }
 const result=tap.submit(A.join(''));check(result[0]==='zero','real zero recovery and active S');
 return result;
}
function summary(){return {score:0,pos:0,wrong:0,zero:0,worlds:0,weight:0,tapes:0,repeat:0,zeroQ:0,spent:0,S:0};}
function tally(s,g,W,T){
 s.worlds++;s.weight+=W;s[g[0]]++;s.score+=g[1]*W;
 const z=T.stats;s.tapes+=z.n;s.repeat+=z.repeat;s.zeroQ+=z.zeroQ;s.spent+=z.spent;s.S+=z.S;
 check(z.S===1,'one explicit S per actual target');
}
function sourceR6(raw){
 const cut=raw.indexOf('const optimum=opt(ALL,8,640,3);');check(cut>0,'author tail/source boundary');
 const src=raw.slice(0,cut);
 // Use only authors' clean route search and known-length G/L/R tail generator;
 // do not call author check(), scorer, or continuation tests.
 return new Function(src+`
 function plan(S,b,p,h){
   const q=literal(S,b,p,h);
   const supporters=A.flatMap((K,j)=>S>>j&1?[K.P]:[]);
   if(!q)return {q:null,supporters,b,p};
   const by=new Map;
   for(let j=0;j<N;j++)if(S>>j&1){const z=maskY(q,A[j].M);by.set(z,(by.get(z)||0)|1<<j);}
   return {q,supporters,b,p,by:[...by].map(([z,T])=>[z,plan(T,b-1-(p>>q.length&1),p|1<<q.length,h-1)])};
 }
 const route=plan(ALL,8,640,3);
 return {route,known,Rdecode,count:{states:MC2.size,orbits:MC.size},
 words:(k)=>stages.get(k).W};`)();
}
function scoreR6(src,list,support,u){
 const a=sourceR6(src),scope=[],shape=[];
 const want=u===6?{A:'023',B:'4589',pool:'012345689',pad:'7',k:7}:{A:'023',B:'45789',pool:'02345789',pad:'6',k:6};
 const expected=[];
 for(const x of want.A)for(const y of want.B)expected.push(want.pool.replace(x,'').replace(y,''));
 const canon=x=>[...x].sort().join(';');
 check(canon(expected)===canon(support),'actual root+u6/u2 complete support cells');
 function routeCheck(V,S,b,p,h){
   check(canon(V.supporters)===canon(S)&&V.b===b&&V.p===p,'common public support-tree partition');
   if(V.q===null){check(S.length===1,'each routed leaf identifies its support');scope.push({b,p,S});return;}
   check(h>0,'at most 3 Y actions');
   const m=1<<V.q.length,f=(m&p)?2:1;check(f<b,'strict positive support debit');
   const H=new Map;
   for(const s of S){const z=obs(s,'Y',V.q);if(!H.has(z))H.set(z,[]);H.get(z).push(s);}
   check(H.size===V.by.length,'all and only visible support labels');
   for(const [z,T] of V.by){check(H.has(z),'live physical label');routeCheck(T,H.get(z),b-f,p|m,h-1);}
 }
 routeCheck(a.route,support,8,640,3);
 const t=summary(), byResource={}, orderBank=a.words(want.k);
 for(const W of list){
  const g=tape(W.t);
  check(g.ask('Y',first)===6&&g.ask('Y',second)===u,'genuine two-query entry');
  let R=a.route;
  while(R.q!==null){const z=g.ask('Y',R.q),C=R.by.find(([s])=>s===z);check(C,'visible Y delivery');R=C[1];}
  check(R.supporters.length===1&&R.supporters[0]===W.s,'actual identified support');
  const role=Array.from(want.A).filter(x=>W.s.includes(x)).concat(Array.from(W.s).filter(x=>!want.A.includes(x)));
  let T=a.known(g.b,g.mask),bucket=g.b+'/'+g.mask;
  while(T.Q){
   const [m,qq,c]=T.Q,lit=qq.map(i=>role[i]).join('').padEnd(T.w,want.pad);
   check(lit.length===T.w,'physical tail width');
   const obs=g.ask(m,lit,c);
   let z=obs;
   if(m==='R'){
     const reversed=obs.slice().reverse();check(!reversed.slice(qq.length-1).some(Boolean),'actual R suffix padding adds no length labels');
     z=a.Rdecode[qq.length].get(reversed.slice(0,qq.length-1).join(','));
   }else if(m==='G'){z=10*obs[0]+obs[1];}
   T=T.B.get(z);check(T,'physical order reply has a literal successor');
  }
  const f=T.g>=0?g.submit(Array.from(orderBank[T.g],x=>role[Number(x)]).join('')):zeroS(g);
  tally(t,f,W.w,g);
  const c=byResource[bucket]??=[0,0,0,0];c[0]++;c[1]+=f[1]*W.w;c[2]+=f[0]==='wrong';c[3]+=f[0]==='zero';
 }
 return {literal:t,route:a.route,count:a.count,byResource,scope};
}
function sourceR5(raw){
 const start=raw.indexOf('const seed=1;'),end=raw.indexOf('let p=0,ok=0,wrong=0;for(let t of W)',start);
 check(start>=0&&end>start,'old seed builder/scorer boundary');
 return new Function(raw.slice(start,end)+'return T; })(seed); return result;')();
}
function oldKey(m,o){
 if(m==='G')return Array.isArray(o)?10*o[0]+o[1]:o;
 if(m==='R'){let z=0;const s=o.slice().reverse();for(let i=0;i<s.length;i++)z+=s[i]*(16**i);return z;}
 return o;
}
function r5Work(raw,W,sha){
 const old=sourceR5(raw),serialization=JSON.stringify(old),treeSha=sha(serialization);
 check(treeSha==='c613fd451f5c3b681c59b7ebb59d4a726dfbde9e490119bdb98a0b5bd2de1099','true old seed tree join');
 const base=summary(),after=summary();
 for(const V of W){
  let g=tape(V.t),T=old;
  check(g.ask('Y',first)===5,'actual old r5 root');
  while(T.a){const res=g.ask(T.a,T.q,T.c);T=T.next[oldKey(T.a,res)];check(T,'old actual cell key');}
  const a=g.submit(T.guess);tally(base,a,V.w,g);
 }
 const counters={nodes:0,constant:0,charged:0,stop:0,shortMoney:0};let serial=0;
 const askSig=(T,V)=>oldKey(T.a,obs(V.t,T.a,T.q,T.c));
 function solve(old,S,b,p){
  counters.nodes++;
  while(old.a){
   const v=askSig(old,S[0]);
   if(S.some(E=>askSig(old,E)!==v))break;
   counters.constant++;old=old.next[v];check(old,'genuine whole-cone constant old branch');
  }
  let bestW=0,total=0,target=null;
  for(const z of S){total+=z.w;if(z.w>bestW){bestW=z.w;target=z.t;}}
  const immediate=(b+1)*bestW-total;
  let best={z:Math.max(immediate,0),guess:immediate>0?target:null,id:serial++};
  if(!old.a){counters.stop++;return best;}
  const M=1<<old.q.length,F=(M&p)?2:1;
  if(F>=b){counters.shortMoney++;return best;}
  const J=new Map;let value=0;const branches=new Map;
  for(const V of S){const r=askSig(old,V);if(!J.has(r))J.set(r,[]);J.get(r).push(V);}
  for(const [r,U] of J){const v=solve(old.next[r],U,b-F,p|M);branches.set(r,v);value+=v.z;}
  if(value>best.z){counters.charged++;best={a:old.a,q:old.q,c:old.c,branches,z:value,id:serial++};}
  return best;
 }
 const opt=solve(old,W,9,512),afterByLength={};
 for(const V of W){
  const g=tape(V.t);check(g.ask('Y',first)===5,'actual normalized r5 root');
  let T=opt;
  while(T.a){const z=oldKey(T.a,g.ask(T.a,T.q,T.c));T=T.branches.get(z);check(T,'new independent literal route');}
  const f=T.guess===null?zeroS(g):g.submit(T.guess);tally(after,f,V.w,g);
  const n=V.t.length;if(!afterByLength[n])afterByLength[n]=[0,0,0,0];const Z=afterByLength[n];
  Z[0]+=f[1]*V.w;Z[f[0]==='pos'?1:f[0]==='wrong'?2:3]++;
 }
 check(after.score===opt.z,'independently optimized normalization replay');
 check(base.score===882864&&after.score===888582,'r5 literal delta');
 return {base,after,afterByLength,counters,treeSha,jsonChars:serialization.length};
}
function run(r6,u2,r5,sha){
 const all=worlds(), A=scoreR6(r6,all.lists.u6,all.support.u6,6),B=scoreR6(u2,all.lists.u2,all.support.u2,2),C=r5Work(r5,all.lists.r5,sha);
 check(A.literal.worlds===60480&&A.literal.score===57120&&A.literal.weight===120960,'literal u6');
 check(B.literal.worlds===10800&&B.literal.score===90624&&B.literal.weight===64800,'literal u2');
 check(C.after.worlds===47040&&C.after.weight===403200,'literal r5');
 const r6Total=335426+(A.literal.score-38148)+(B.literal.score-77688);
 const modular=13218227+(r6Total-335426)+(C.after.score-C.base.score);
 check(modular===13255853,'modular same physical root and independent component substitutions');
 return {A,B,C,r6Total,modular,canonical:[15442046,21509899],gap:15442046-modular};
}

function main(){
 const fs=require('node:fs'), crypto=require('node:crypto');
 const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
 const stem='CLEAN-SINGLE-AXIS-TIMING-AND-PAID-FIBRE-REPAIR';
 const pins=[
  [stem+'-R6-SERIAL-EXACT.js','f9dd39abf88baa59286034ceb78ed4102a0d87aa7c26f5c5bd399b83c3c4cca9'],
  [stem+'-R6-U2-SERIAL-EXACT.js','0820e98b17ad49ad9265f32890cfb554f53e2f889ea26d288242a9fad5fd9ece'],
  [stem+'-R5-AXIS.js','9e5e7a0328ed276cc240a759f6c1dd726e52894b50b31c31e557f962ca767ccf']
 ];
 const src=pins.map(([file,expect],i)=>{const s=fs.readFileSync(process.argv[i+2]||file,'utf8');check(hash(s)===expect,'frozen source pin '+file);return s;});
 console.log(JSON.stringify(run(...src,hash)));
}
if(require.main===module)main();
