'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
const al='0123456789',root='023456789',Y2='00007786',Y1='1111223';
function choose(s,k,f,p=''){if(!k){f(p);return;}for(let i=0;i<=s.length-k;i++)choose(s.slice(i+1),k-1,f,p+s[i]);}
function perm(s,f,p=''){if(!s.length){f(p);return;}for(let i=0;i<s.length;i++)perm(s.slice(0,i)+s.slice(i+1),f,p+s[i]);}
function o(t,m,q,c=0){
 if(m==='Y')return Array.from(q,x=>Number(t.includes(x))).reduce((a,b)=>a+b,0);
 if(m==='G'){
   if(q.length===1){check(c===0,'real no-cut unary G');return Number(t.startsWith(q));}
   check(c>0&&c<q.length,'real cut');let a=0,b=0;
   for(let j=0;j<q.length;j++)if(t[j]===q[j]){if(j<c)a++;else b++;}return [a,b];
 }
 if(m==='L'){
  const pos=Array.from(q,x=>t.indexOf(x)), L=[];let best=0;
  for(let i=0;i<pos.length;i++){
    let n=0;if(pos[i]>=0){n=1;for(let j=0;j<i;j++)if(pos[j]>=0&&pos[j]<pos[i])n=Math.max(n,L[j]+1);}
    L.push(n);best=Math.max(best,n);
  }
  return best;
 }
 check(m==='R','known action');
 const z=[];
 for(let n=q.length;n>=2;n--){
   let k=0;for(let j=0;j+n<=q.length;j++)if(t.includes(q.slice(j,j+n)))k++;
   z.push(k);
 }
 return z;
}
function tap(t){
 let b=10,p=0,n=0,S=0,recovery=false,N=0,unary=0;
 return {
 ask(m,q,c=0){check(!S&&/^[0-9]{1,9}$/.test(q),'true legal inquiry before S');
   let msk=1<<q.length,f=p&msk?2:1;b=Math.max(0,b-f);p|=msk;n++;
   if(m==='G'&&q.length===1)unary++;if(recovery)N++;
   return o(t,m,q,c);},
 enterRecovery(){recovery=true;},
 finish(q){check(!S&&/^[0-9]*$/.test(q),'explicit actual S');S++;return q===t?(b?['pos',b]:['zero',0]):['wrong',-1];},
 get b(){return b;},get p(){return p;},get trace(){return {n,S,N,unary};}
 };
}
function zero(T){
 T.enterRecovery();while(T.b)T.ask('Y','0');
 let s=[];
 for(const a of al)if(T.ask('Y',a)){
   let i=0;while(i<s.length&&T.ask('L',s[i]+a)===2)i++;s.splice(i,0,a);
 }
 const f=T.finish(s.join(''));check(f[0]==='zero','active correct S at zero');return f;
}
function stats(){return {score:0,pos:0,wrong:0,zero:0,worlds:0,weight:0,tapes:0,nonRecoveryQueries:0,recoveryQueries:0,S:0,unary:0};}
function add(A,r,T,weight=6){const z=T.trace;check(z.S===1,'one actual S');A[r[0]]++;A.score+=r[1]*weight;A.worlds++;A.weight+=weight;A.tapes+=z.n;A.nonRecoveryQueries+=z.n-z.N;A.recoveryQueries+=z.N;A.S+=z.S;A.unary+=z.unary;}
const sorted=x=>x.slice().sort().join(';');

const candidateClean="\nconst Kit=(function(){\n\n'use strict';\nconst F='0123456789',ghost='9',k=6;\nfunction profile(common,opt,seed=1,tune=1){\n const E=common+opt, cm=[...common].reduce((z,x)=>z|1<<+x,0),W=[];\n function gen(s,M){if(s.length===k){if((M&cm)===cm){\n  let P=new Int8Array(10).fill(-1);for(let i=0;i<k;i++)P[+s[i]]=i;\n  W.push({t:s,M,P});}return;}\n  for(let d of E)if(!(M>>+d&1))gen(s+d,M|1<<+d);\n }\n gen('',0);\n const obs=(p,m,q,c)=>{\n  if(m==='G'){if(q.length===1)return +(p.P[q[0]]===0);let r=0;\n   for(let j=0;j<Math.min(k,q.length);j++)if(p.P[q[j]]===j)r+=j<c?10:1;return r;\n  }if(m==='Y'){let r=0;for(let x of q)r+=p.M>>x&1;return r;}\n  if(m==='L'){let s=0;for(let x of q){let i=p.P[x],z=s|(i<0?0:1<<i);s=z&~(z-((s<<1)|1));}return POP[s];}\n  let r=0,z=0;\n  for(let j=1;j<q.length;j++){\n   let x=p.P[q[j-1]],y=p.P[q[j]];\n   if(x>=0&&y===x+1){z++;for(let j=0;j<z;j++)r+=1<<(4*j);}\n   else z=0;\n  }\n  return r;\n };\n const POP=Array.from({length:64},(_,i)=>i.toString(2).replaceAll('0','').length);\n const M=new Map();let visited=0,probed=0,designer=0;\n const build=(I,b,p,d)=>{\n  visited++;\n  let n=I.length,G=Math.max(0,b+1-n),best={v:G,g:G?I[0]:-1,I};\n  if(n<=1||b<=1)return best;\n  // Sampling is deterministic only as a pure function of the actual posterior.\n  let R=(seed+32*d+I[0]+n*100003)>>>0;\n  function rand(n){R^=R<<13;R^=R>>>17;R^=R<<5;return (R>>>0)%n;}\n  const options=[], used=new Set;\n  function add(m,q,c=0){\n   if(q.length<1||q.length>9||m==='R'&&q.length===1||m==='G'&&q.length>1&&(c<1||c>=q.length))return;\n   const code=[m,q,c].join('/');\n   if(used.has(code))return;used.add(code);\n   let w=q.length;while(w<=9&&(p>>w&1))w++;if(w>9)w=q.length;\n   let bb=b-1-(p>>w&1);if(bb<=0)return;\n   if(m==='G'&&q.length===1&&w>1)c=1;\n   let lit=q.padEnd(w,ghost),x=[...lit].map(Number),H=new Map;\n   for(let id of I){let r=obs(W[id],m,x,c);H.set(r,(H.get(r)??0)+1);}\n   if(H.size<2)return;\n   let U=0,est=0;\n   for(let s of H.values()){\n    const s0=Math.max(0,bb+1-s);\n    U+=s===1?bb:Math.max(s0,s*Math.max(0,bb-1));\n    let val=s0;\n    for(let i=0;i<bb;i++){\n     // A heuristic capacity spectrum, not certified.\n     const max=i===0?1:i===1?5:i===2?21:i===3?92:i===4?375:i===5?1700:10000;\n     val+=s===1&&i===0?0:Math.min(s,0.8*max);\n    }\n    est+=Math.min(s*bb,s===1?bb:val);\n   }\n   if(U<=best.v)return;\n   let loss=0;for(let s of H.values())loss+=s*Math.log2(s);\n   let v=est-0.09*loss+0.12*H.size;\n   const P={m,q,c,lit,w,bb,x,U,v};options.push(P);return P;\n  }\n  let commonBits=1023,allBits=0;\n  for(let i of I){commonBits&=W[i].M;allBits|=W[i].M;}\n  let A=[...E].filter(d=>allBits>>+d&1),C=A.filter(d=>commonBits>>+d&1),U=A.filter(d=>!(commonBits>>+d&1));\n  for(let x of U){add('Y',x);for(let y of U)if(x!==y)add('Y',x+y+y);}\n  for(let x of A){add('G',x);if(n<100)for(let y of A)if(x!==y){add('L',x+y);add('R',x+y);}}\n  const tries=n>80?11:n>20?7:n>5?5:3;\n  for(let i=0;i<tries;i++){\n   let t=W[I[rand(n)]].t,u=W[I[rand(n)]].t;\n   add('G',t,3);add('G',t.slice(0,5),2);add('G',t.slice(0,4),2);\n   add('G',t.slice(0,3),1);\n   if(i%2===0)add('G',t.slice(0,2),1);\n   add('L',t);add('L',t.split('').reverse().join(''));add('R',t);\n   if(i%2===0){add('L',t.slice(0,5));add('R',t.slice(0,5));}\n   if(i%3===0){let s=[...t].map((x,j)=>rand(2)?u[j]:x).join('');add('G',s,3);add('L',[...new Set(t+u)].join(''));}\n  }\n  if(tune&&n>=7){\n   // Track cross-support positional and adjacent-pair evidence on the live posterior.\n   let N=Array.from({length:k},()=>new Int32Array(10)),E=Array.from({length:10},()=>new Int32Array(10));\n   for(let i of I){let t=W[i].t;for(let j=0;j<k;j++){N[j][+t[j]]++;if(j)E[+t[j-1]][+t[j]]++;}}\n   const S=N.map(row=>A.slice().sort((x,y)=>row[+y]-row[+x]||+x-+y));\n   add('G',S.map(a=>a[0]).join(''),3);add('G',S.map(a=>a[Math.min(1,a.length-1)]).join(''),3);\n   for(let a of A.slice(0,n>100?A.length:3)){\n    let q=a;\n    for(let i=1;i<Math.min(6,A.length);i++){\n     let x=A.filter(s=>!q.includes(s)).sort((x,y)=>E[+q.at(-1)][+y]-E[+q.at(-1)][+x]||+x-+y)[0];q+=x;\n    }\n    add('R',q);add('L',q);\n   }\n\n   if(tune===1){\n    let Q=options.filter(p=>p.m==='G'&&p.q.length>=3).sort((a,b)=>b.v-a.v)[0];\n    if(Q)for(let j=0;j<Q.q.length;j++){\n     let init=Q;\n     for(let x of S[j].slice(0,3)){\n      const P=add('G',init.q.slice(0,j)+x+init.q.slice(j+1),init.c);\n      if(P&&P.v>Q.v){Q=P;designer++;}\n     }\n    }\n   }else{\n    // Store exact live positions, not expected slot marginals.\n    const C=Array.from({length:k},()=>Array.from({length:10},()=>[]));\n    for(let i=0;i<n;i++)for(let j=0;j<k;j++)C[j][W[I[i]].t.charCodeAt(j)-48].push(i);\n    const seeds=options.filter(Q=>Q.m==='G'&&Q.q.length>=3).sort((a,b)=>b.v-a.v).slice(0,n>110?4:n>30?2:1);\n    for(let Q of seeds){\n     let q=[...Q.q].map(Number),c=Q.c,bb=Q.bb,H=new Int32Array(64),r=new Int8Array(n),V=new Float64Array(n+1);\n     for(let i=0;i<n;i++){let z=obs(W[I[i]],'G',q,c);r[i]=z;H[z]++;}\n     V[0]=0;V[1]=bb+.12;\n     for(let z=2;z<=n;z++){\n      let v=Math.max(0,bb+1-z);\n      for(let d=0;d<bb;d++)v+=Math.min(z,.8*[1,5,21,92,375,1700,10000][d]);\n      V[z]=Math.min(z*bb,v)-.09*z*Math.log2(z)+.12;\n     }\n     function evals(){let v=0;for(let x of H)v+=V[x];return v;}\n     function edit(I,a){\n       for(let i of I){H[r[i]]--;r[i]+=a;H[r[i]]++;}\n     }\n     function setslot(j,to){let old=q[j],a=j<c?10:1;if(old===to)return;\n      edit(C[j][old],-a);edit(C[j][to],a);q[j]=to;}\n     function setcut(t){\n      for(let j=Math.min(c,t);j<Math.max(c,t);j++)edit(C[j][q[j]],t>c?9:-9);\n      c=t;\n     }\n     let value=evals(),before=value;\n     const test=A.map(Number).concat([+ghost]);\n     for(let h=0;h<(n>30?2:1);h++){\n      const v0=value;\n      for(let j=0;j<q.length;j++){\n       let old=q[j],x=old;\n       for(let y of test)if(y!==old){setslot(j,y);let z=evals();if(z>value+1e-8){value=z;x=y;}setslot(j,old);}\n       setslot(j,x);\n      }\n      let old=c,x=c;\n      for(let t=1;t<q.length;t++)if(t!==old){setcut(t);let z=evals();if(z>value+1e-8){value=z;x=t;}setcut(old);}\n      setcut(x);\n      if(value<=v0+1e-8)break;\n     }\n     if(value>before+1e-8){designer++;add('G',q.join(''),c);}\n    }\n   }\n\n  }\n  options.sort((a,b)=>b.v-a.v);\n  let histories=new Set(),h=0;\n  for(let Q of options){\n   if(Q.U<=best.v)continue;\n   let H=new Map;\n   for(let id of I){let z=obs(W[id],Q.m,Q.x,Q.c);if(!H.has(z))H.set(z,[]);H.get(z).push(id);}\n   let key=Q.w+'/'+[...H.values()].sort((a,b)=>a[0]-b[0]).map(I=>I.join('.')).join('/');\n   if(histories.has(key))continue;histories.add(key);\n   if(h++>=(d===0?4:d===1?2:1))break;\n   let v=0,T=new Map;probed++;\n   for(let [r,J] of H){\n    let u=build(J,Q.bb,p|1<<Q.w,d+1);v+=u.v;T.set(r,u);\n   }\n   if(v>best.v)best={v,Q,T,I};\n  }\n  return best;\n };\n const P=build([...W.keys()],7,896,0);\n console.log(JSON.stringify({common,opt,k,n:W.length,v:P.v,first:P.Q&&[P.Q.m,P.Q.lit,P.Q.c],visited,probed,designer,tune,seed}));\n return {P,W,obs};\n}\n\nreturn [profile('0123','456',1,2),profile('01234','567',1,2)];\n})();";
const oldClean="const seed=1;\nconst result=(function(seed){\n'use strict';\nconst alph='0123456789',W=[];\nfor(let k of [5,6]){function go(q,M){if(q.length===k){if(k-(M>>1&1)===5)W.push({q,M,k,w:k===5?24:6});return;}for(let z=0;z<10;z++)if(z!==k&&!(M>>z&1))go(q+z,M|1<<z);}go('',0);}\nif(W.length!==47040)throw Error('posterior');\nlet rng0=seed;const rand=n=>{rng0^=rng0<<13;rng0^=rng0>>>17;rng0^=rng0<<5;return (rng0>>>0)%n},pick=a=>a[rand(a.length)];\nfunction rep(a,n){return a.repeat(n)}\nfunction H(Q,t){const {a,q,c}=Q,m=q.length,k=t.k;if(a==='Y'){let v=0;for(let x of q)v+=t.M>>+x&1;return v;}\n if(a==='G'){let u=0,v=0;for(let i=0;i<Math.min(k,m);i++)if(q[i]===t.q[i]){if(i<c)u++;else v++;}return u*10+v;}\n if(a==='R'){let z=0;for(let l=2;l<=Math.min(m,k);l++)for(let j=0;j+l<=m;j++)if(t.q.includes(q.slice(j,j+l)))z+=1<<(4*(l-2));return z;}\n let D=[0,0,0,0,0,0,0];for(let x of q){let p=0;for(let i=1;i<=k;i++){let b=D[i];D[i]=x===t.q[i-1]?p+1:Math.max(D[i-1],D[i]);p=b;}}return D[k];\n}\nfunction split(S,Q){const B=new Map();for(let t of S){let z=H(Q,t),a=B.get(z);if(a)a.push(t);else B.set(z,[t]);}return B;}\nconst value=(n,b)=>n===1?b:b<=1?b+1-n:Math.max(b+1-n,n*(b-0.68*Math.log(n)-0.25));\nlet nodes=0;\nfunction solve(S,b,M,d){\n nodes++;const w=S[0].w;let best={p:(b+1-S.length)*w,guess:S[0].q};if(S.length===1||b<=0)return best;\n let k=S[0].k,bank=[],used=new Set();\n const add=(a,q,c=0)=>{let key=a+q+':'+c,m=q.length;if(!used.has(key)&&m>=1&&m<=9&&1+(M>>m&1)<=b){used.add(key);bank.push({a,q,c});}};\n function branch(Q){let A=split(S,Q),nb=b-1-(M>>Q.q.length&1),NM=M|1<<Q.q.length,Z={},score=0;for(let [z,B] of A){let T=solve(B,nb,NM,d+1);score+=T.p;Z[z]=T;}return {p:score,...Q,next:Z};}\n if(d===0)return branch({a:'Y',q:'1111223',c:0});\n if(d===1){\n if(S.some(x=>x.k!==k))throw Error('membership type leak');return branch({a:'Y',q:'0000778'+k,c:0});}\n if(S.some(x=>x.k!==k||x.w!==w))throw Error('mixed after data');\n const mask0=S.reduce((t,x)=>t&x.M,1023),mask1=S.reduce((t,x)=>t|x.M,0);\n const extra=[...alph].filter(x=>(mask0^mask1)>>+x&1);const common=[...alph].filter(x=>mask0>>+x&1);\n const maxm=9;const allow=Array.from({length:maxm},(_,i)=>i+1).filter(m=>1+(M>>m&1)<=b);\n function pad(a,q,c=0){for(let m of allow)if(m>=q.length){if(a==='G'&&m>q.length&&q.length<k)continue;let tail=rep(String(k),m-q.length);add(a,q+tail,c);}}\n function g(q){if(q.length===1)add('G',q,1);else for(let c=1;c<q.length;c++)pad('G',q,c);}\n if(extra.length){let y=extra.map((x,i)=>rep(x,i)).join('');if(y)pad('Y',y);}\n const tries=S.length<6?5:S.length<28?8:S.length<120?11:20;\n for(let i=0;i<tries;i++){\n let t=pick(S),v=pick(S),q=t.q;\n for(let l=k;l>=Math.max(1,k-2);l--)g(q.slice(0,l));\n let G=q.split('').map((x,j)=>rand(4)?x:(v.q[j]||x)).join('');g(G);\n pad('L',q);pad('L',q.split('').reverse().join(''));pad('R',q);\n const z=[...new Set(q+v.q)].join('');\n if(z.length<=9){pad('L',z);pad('L',z.split('').reverse().join(''));}\n const m=pick(allow);if(m===undefined)continue;let R='',L='',Y='';for(let j=0;j<m;j++){R+=pick(q+v.q);L+=j<q.length&&rand(2)?q[j]:pick(q+v.q);Y+=extra.length?pick(extra):pick(q);}\n add('R',R);add('L',L);if(extra.length)add('Y',Y);\n }\n let plans=[];\n for(let Q of bank){let B=split(S,Q);if(B.size<2)continue;let nb=b-1-(M>>Q.q.length&1),p=0;for(let q of B.values())p+=value(q.length,nb);plans.push({p,Q});}\n plans.sort((a,b)=>b.p-a.p);\n for(let {Q} of plans.slice(0,S.length<=2||b<=2?1:d===2?2:1)){let a=branch(Q);if(a.p>best.p)best=a;}\n return best;\n}\nconst T=solve(W,9,1<<9,0);\n";
function audit(candidate,oldSource,sha,progress){
 const models=new Function('console',candidate+';return Kit;')({log:()=>{}});
 progress('two candidate native constructor witnesses restored');
 const seed=new Function(oldSource+'return T; })(seed);return result;')();
 const oldSha=sha(JSON.stringify(seed));
 check(oldSha==='c613fd451f5c3b681c59b7ebb59d4a726dfbde9e490119bdb98a0b5bd2de1099','same physical seed tree');
 progress('old clean seed exact pin');
 const W=[],H=new Map();
 const key=(m,v)=>{
  if(m==='G')return Array.isArray(v)?10*v[0]+v[1]:v;
  if(m==='R')return v.slice().reverse().reduce((s,x,i)=>s+x*16**i,0);
  return v;
 };
 for(const k of [5,6])choose(al.replace(String(k),''),k,s=>{
  if(o(s,'Y',root)!==5)return;
  perm(s,t=>{
    const u=o(t,'Y',Y1),v=o(t,'Y',k===6?Y2:'00007785'),V={t,k,u,v,w:k===5?24:6,s};W.push(V);
    if(k===6){const z=u+'/'+v;if(!H.has(z))H.set(z,[]);H.get(z).push(V);}
  });
 });
 W.sort((a,b)=>a.k-b.k||(a.t<b.t?-1:a.t>b.t?1:0));
 check(W.length===47040&&W.reduce((n,x)=>n+x.w,0)===403200,'all actual r5 ordered targets');
 const counters={nodes:0,constant:0,charged:0,stop:0,shortMoney:0};
 function solve(O,S,b,p){
  counters.nodes++;
  while(O.a){
   const u=key(O.a,o(S[0].t,O.a,O.q,O.c));if(S.some(x=>key(O.a,o(x.t,O.a,O.q,O.c))!==u))break;
   counters.constant++;O=O.next[u];check(O,'literal constant predecessor');
  }
  let m=0,total=0,z=null;
  for(const x of S){total+=x.w;if(x.w>m){m=x.w;z=x.t;}}
  const immediate=(b+1)*m-total;
  let best={z:Math.max(immediate,0),guess:immediate>0?z:null};
  if(!O.a){counters.stop++;return best;}
  const M=1<<O.q.length,F=(M&p)?2:1;
  if(F>=b){counters.shortMoney++;return best;}
  const H=new Map;
  for(const x of S){const r=key(O.a,o(x.t,O.a,O.q,O.c));if(!H.has(r))H.set(r,[]);H.get(r).push(x);}
  let v=0;const D=new Map;
  for(const [r,J] of H){const x=solve(O.next[r],J,b-F,p|M);D.set(r,x);v+=x.z;}
  if(v>best.z){counters.charged++;best={a:O.a,q:O.q,c:O.c,branches:D,z:v};}
  return best;
 }
 const opt=solve(seed,W,9,512);
 check(opt.z===888582&&opt.a==='Y'&&opt.q===Y1,'same independent normalization and visible first code');
 function normalized(T,Z){
  while(Z.a){const r=key(Z.a,T.ask(Z.a,Z.q,Z.c));Z=Z.branches.get(r);check(Z,'real normalized old label');}
  return Z.guess===null?zero(T):T.finish(Z.guess);
 }
 const M=new Map(),rows=[];
 for(const [z,J] of H)if(J.length===2160){
   const [u,v]=z.split('/').map(Number),O=opt.branches.get(u);
   check(O.a==='Y'&&O.q===Y2&&O.branches.has(v),'same two actual clean prior codes');
   const C=Array.from(al).filter(x=>J.every(t=>t.s.includes(x))).join('');
   const U=Array.from(al).filter(x=>!C.includes(x)&&J.some(t=>t.s.includes(x))).join('');
   check(U==='459'&&(C.length===4||C.length===5),'true public role type');
   const native=models[C.length-4],role=Object.fromEntries([...Array.from(C,(x,i)=>[i,x]),...Array.from(U,(x,i)=>[C.length+i,x]),['9','6']]);
   const lift=q=>Array.from(q,x=>role[x]).join('');
   const ws=native.W.map(x=>lift(x.t)),actual=new Set(J.map(x=>x.t));
   check(ws.length===2160&&new Set(ws).size===2160&&ws.every(x=>actual.has(x)),'exact complete actual conditioned cell');
   let nodes=0,unary=0;
   function decode(P){
    if(!P.Q)return {s:P.g<0?null:ws[P.g]};
    const {m,c}=P.Q,q=lift(P.Q.lit),R=new Map,S=new Set();
    check(q.length===P.Q.w,'actual literal width');
    nodes++;if(m==='G'&&q.length===1){check(c===0,'real unary marker');unary++;}
    for(const Q of P.T.values()){
     let a=null;
     for(const i of Q.I){check(!S.has(i),'same full actual posterior nonoverlap');S.add(i);const b=String(o(ws[i],m,q,c));if(a===null)a=b;else check(a===b,'same literal label for whole child');}
     check(a!==null&&!R.has(a),'distinct observed replies');R.set(a,decode(Q));
    }
    check(S.size===P.I.length&&P.I.every(i=>S.has(i)),'exact complete physical coverage');
    return {m,q,c,R};
   }
   const T=decode(native.P),row={z,C,nodes,unary,old:stats(),nw:stats()};
   rows.push(row);M.set(z,{T,row});
 }
 check(M.size===15&&rows.filter(x=>x.C.length===4).length===10&&rows.filter(x=>x.C.length===5).length===5,'actual disjoint 15 cells');
 function live(T,Z){
  while(Z.R){const a=String(T.ask(Z.m,Z.q,Z.c));Z=Z.R.get(a);check(Z,'real changed path physical label');}
  return Z.s===null?zero(T):T.finish(Z.s);
 }
 const before=stats(),after=stats();
 for(const x of W){
    const a=tap(x.t),b=tap(x.t);
    check(a.ask('Y',root)===5&&b.ask('Y',root)===5,'same actual first root');
    const f=normalized(a,opt);add(before,f,a,x.w);
    const u=b.ask('Y',Y1),O=opt.branches.get(u);check(O&&u===x.u,'actual first continuation');
    let g;
    if(u>=4){
      check(O.a==='Y'&&O.q===Y2,'actual retained long code');
      const v=b.ask('Y',Y2),K=M.get(u+'/'+v);
      check(v===x.v&&b.b===7&&b.p===896&&O.branches.has(v),'exact actual paid common entry');
      if(K){g=live(b,K.T);add(K.row.old,f,a,x.w);add(K.row.nw,g,b,x.w);}
      else g=normalized(b,O.branches.get(v));
    }else g=normalized(b,O);
    add(after,g,b,x.w);
 }
 check(rows.every(r=>r.nw.worlds===2160&&r.nw.weight===12960&&r.nw.score===6*(r.C.length===4?3145:3280)&&r.nw.score>r.old.score),'all fifteen true visible cells improve');
 const oldCells=rows.reduce((n,x)=>n+x.old.score,0),newCells=rows.reduce((n,x)=>n+x.nw.score,0);
 check(oldCells===248898&&newCells===287100&&before.score===888582&&after.score===926784,'full actual signed score');
 check(after.pos===36849&&after.wrong===2998&&after.zero===7193&&after.nonRecoveryQueries===354494&&after.recoveryQueries===161848,'literal S and true question counts');
 const gain=after.score-before.score,modular=13409357+gain;
 return {oldSha,counters,rows,oldCells,newCells,before,after,changedTargets:32400,changedMass:194400,gain,modular,canonical:[15442046,21509899],gap:15442046-modular};
}
if(require.main===module){
 const h=x=>require('node:crypto').createHash('sha256').update(x).digest('hex');
 check(h(candidateClean)==='462ac580f6b4fab2370a8b5858529b639816b5c0b3ef37a8db4a76e66fa4d584'&&h(oldClean)==='e26678b7e5f6a1fefb2e566d9203cb3861c7e3a813c72359b91c9c8ea204e6c8','exact hash of embedded clean extract');
 console.log(JSON.stringify(audit(candidateClean,oldClean,h,x=>console.error(x))));
}
