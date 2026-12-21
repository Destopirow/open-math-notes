'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
const al='0123456789',root='023456789',Y2='0231166';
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
function add(A,r,T){const z=T.trace;check(z.S===1,'one actual S');A[r[0]]++;A.score+=r[1]*6;A.worlds++;A.weight+=6;A.tapes+=z.n;A.nonRecoveryQueries+=z.n-z.N;A.recoveryQueries+=z.N;A.S+=z.S;A.unary+=z.unary;}
const sorted=x=>x.slice().sort().join(';');
function audit(stageSource,kitSource,original){
 const {K,Rdecode}=new Function(stageSource+' return {K:stage(6),Rdecode};')();
 const Kit=new Function('console',kitSource+'; return Kit;')({log:()=>{}});
 const worlds=[], supports=[];
 for(let k=0;k<=9;k++)choose(al.replace(String(k),''),k,s=>{
  if(o(s,'Y',root)!==6||o(s,'Y',Y2)!==2)return;
  check(k===6,'actual u2 known length derived from true prefix');supports.push(s);perm(s,t=>worlds.push({s,t}));
 });
 check(worlds.length===10800&&supports.length===15,'exact actual u2 total');
 function validate(V,S,b,p,h){
  check(sorted(V.supporters)===sorted(S)&&V.b===b&&V.p===p,'frozen actual public whole support menu');
  if(V.q===null){check(S.length===1,'physical support identified');return;}
  check(h>0&&V.q.length>=1&&V.q.length<=9,'bounded existing prefix route');
  const C=new Map;for(const s of S){const z=o(s,'Y',V.q);if(!C.has(z))C.set(z,[]);C.get(z).push(s);}
  check(C.size===V.by.length,'physical shared real partition');
  const m=1<<V.q.length,f=m&p?2:1;
  for(const [z,U] of V.by){check(C.has(z),'real live label');validate(U,C.get(z),b-f,p|m,h-1);}
 }
 check(original.q==='23333899','fixed previously independently certified actual first followup');
 validate(original,supports,8,640,3);
 const M=new Map, per=[];
 for(const [u,V] of original.by){
  const A=V.supporters,C=Array.from(al).filter(d=>A.every(s=>s.includes(d))).join('');
  const O=Array.from(al).filter(d=>!C.includes(d)&&A.some(s=>s.includes(d))).join('');
  if(A.length!==3||C.length!==4||O.length!==3)continue;
  const role=Object.fromEntries([...Array.from(C,(d,i)=>[i,d]),...Array.from(O,(d,i)=>[4+i,d]),[9,'6']]),lift=q=>Array.from(q,x=>role[x]).join('');
  const Q=Kit.W.map(t=>lift(t.t)),any=new Set(worlds.filter(t=>A.includes(t.s)).map(t=>t.t));
  check(Q.length===2160&&any.size===2160&&new Set(Q).size===2160&&Q.every(t=>any.has(t)),'actual full transported cohort without latent support assignment');
  function form(P){
    if(!P.Q)return {g:P.g<0?null:Q[P.g]};
    const m=P.Q.m,q=lift(P.Q.lit),c=P.Q.c,X=new Map,vis=new Set();
    for(const N of P.T.values()){
       let key=null;
       for(const i of N.I){check(!vis.has(i),'same full actual branch disjoint');vis.add(i);
        const j=String(o(Q[i],m,q,c));if(key===null)key=j;else check(key===j,'actual common reply class');}
       check(key!==null&&!X.has(key),'distinct true reply');X.set(key,form(N));
    }
    check(vis.size===P.I.length&&P.I.every(i=>vis.has(i)),'real complete scope');
    return {m,q,c,X};
  }
  const row={u,C,O,old:stats(),nw:stats()};per.push(row);M.set(u,{T:form(Kit.P),row});
 }
 check(M.size===2,'two actual disjoint 2160 cells');
 const old=stats(),nw=stats(),cache=new Map;
 function oldSolve(T,U){
   let H=U;
   while(H.q!==null){const u=T.ask('Y',H.q);const link=H.by.find(([v])=>v===u);check(link,'frozen actual Y support branch');H=link[1];}
   check(H.supporters.length===1,'true terminal support known');
   const s=H.supporters[0],A=Array.from('023').filter(x=>s.includes(x)),order=A.concat(Array.from(s).filter(x=>!'023'.includes(x)));
   const key=T.b+'/'+(T.p&~2);if(!cache.has(key))cache.set(key,K.build(Array.from(K.W.keys()),T.b,T.p&~2,false));
   let W=cache.get(key);
   while(W.Q){
      const [m,q,c]=W.Q,full=q.map(x=>order[x]).join('').padEnd(W.w,'6'),r=T.ask(m,full,c);
      let z=r;
      if(m==='R'){
        const v=r.slice().reverse();check(!v.slice(q.length-1).some(Boolean),'true R pad adds no extra lengths');
        z=Rdecode[q.length].get(v.slice(0,q.length-1).join(','));
      }else if(m==='G'){z=10*r[0]+r[1];}
      W=W.B.get(z);check(W,'real known-support fixed tail branch');
   }
   return W.g<0?zero(T):T.finish(Array.from(K.W[W.g],t=>order[+t]).join(''));
 }
 for(const V of worlds){
   const a=tap(V.t),b=tap(V.t);let u;
   for(const T of [a,b]){
     check(T.ask('Y',root)===6&&T.ask('Y',Y2)===2,'actual root and u2 entrance');
     u=T.ask('Y',original.q);check(T.b===7&&T.p===896,'actual transplanted width8 cost');
   }
   const H=original.by.find(([x])=>u===x)?.[1];check(H&&H.supporters.includes(V.s),'same true actual visible label');
   const f=oldSolve(a,H);add(old,f,a);
   let g;
   const C=M.get(u);
   if(C){
      let T=C.T;while(T.X){const r=String(b.ask(T.m,T.q,T.c));T=T.X.get(r);check(T,'actual new true label checked');}
      g=T.g===null?zero(b):b.finish(T.g);add(C.row.old,f,a);add(C.row.nw,g,b);
   }else g=oldSolve(b,H);
   add(nw,g,b);
 }
 const from=per.reduce((s,x)=>s+x.old.score,0),to=per.reduce((s,x)=>s+x.nw.score,0);
 check(per.every(x=>x.old.score===16614&&x.nw.score===18870&&x.nw.worlds===2160),'both exact disjoint real transferred cell gains');
 check(old.score===90624&&nw.score===95136,'whole actual u2 true replay');
 const gain=nw.score-old.score,r6=367334+gain,modular=13447559+gain;
 check(gain===4512&&r6===371846&&modular===13452071,'same root disjoint modular composition');
 return {old,nw,per,from,to,gain,r6,modular,canonical:[15442046,21509899],gap:15442046-modular,knownTailKernels:cache.size};
}

const stageSource="\n'use strict';\nconst ROOT='023456789';\nconst F=[1];for(let j=1;j<=9;j++)F.push(F[j-1]*j);\nconst pop=Array.from({length:512},(_,j)=>j.toString(2).replaceAll('0','').length);\nconst RMAP=[[],[]],Rdecode=[[],[]];\nfor(let a=2;a<=9;a++){\n let M=new Map, tab=[];\n for(let b=0;b<1<<(a-1);b++){\n  let h=Array(a-1).fill(0);\n  for(let i=0;i<a-1;i++){let z=0;for(let j=i;j<a-1&&(b>>j&1);j++)h[z++]++;}\n  let s=h.join(',');if(!M.has(s))M.set(s,M.size);tab.push(M.get(s));\n }RMAP[a]=tab;Rdecode[a]=M;\n}\nfunction stage(k){\n const W=[],P=new Uint8Array(F[k]*k);\n function gen(t,m){if(t.length===k){let i=W.length;W.push(t);for(let j=0;j<k;j++)P[i*k+Number(t[j])]=j;return;}\n for(let j=0;j<k;j++)if(!(m>>j&1))gen(t+j,m|1<<j);}\n gen('',0);\n const obs=(i,M,q,c)=>{\n  let A=i*k;\n  if(M==='G'){let l=0,r=0;for(let j=0;j<q.length;j++)if(P[A+q[j]]===j)j<c?l++:r++;return 10*l+r;}\n  if(M==='L'){let s=0;for(let x of q){let z=s|1<<P[A+x];s=z&~(z-((s<<1)|1));}return pop[s];}\n  let b=0;for(let j=0;j<q.length-1;j++)if(P[A+q[j+1]]===P[A+q[j]]+1)b|=1<<j;\n  return RMAP[q.length][b];\n };\n const enc=t=>[...t].map(Number),A=[],keys=new Set();\n function add(m,q,c){let z=[m,q,c].join(':');if(keys.has(z))return;keys.add(z);A.push([m,enc(q),c]);}\n const s=[...Array(k).keys()].join('');\n for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){add('L',''+i+j,0);if((j-i)%2===1)add('G',String(i).repeat(k>>1)+String(j).repeat(k-(k>>1)),k>>1);}\n for(let j=0;j<k;j++)for(let a of [s,s.split('').reverse().join('')]){\n   let t=a.slice(j)+a.slice(0,j);\n   if(j%2===0){add('L',t.slice(0,k-1),0);add('L',t.slice(0,k-3),0);add('R',t.slice(0,k-1),0);}\n   add('G',t.slice(0,k-1),k>>1);\n }\n const tab=A.map(([m,q,c])=>Uint8Array.from({length:W.length},(_,i)=>obs(i,m,q,c)));\n const log=Array.from({length:W.length+1},(_,x)=>x?x*Math.log(x):0),bq=[0,5,10,30,110,400,1500,6500,25000,100000];\n function predict(n,b){if(n===0||!b)return 0;let z=0;\n for(let d=0;d<b;d++)z+=Math.min(n,bq[d+1]);\n let r=Math.max(0,b+1-n);return Math.max(r,z*(n>1?0.86:1));\n }\n let nodes=0,questions=0;\n function build(I,b,p,routing){\n  let n=I.length,stop=Math.max(0,b+1-n);nodes++;\n  if(n<=1||b<=1)return {v:stop,g:stop?I[0]:-1};\n  let plans=A.slice(), local=new Set();\n  function addL(m,q,c){let z=[m,q,c].join(':');if(local.has(z)||keys.has(z))return;local.add(z);plans.push([m,enc(q),c]);}\n  for(let v=0;v<Math.min(n,n<50?6:3);v++){\n   let t=W[I[Math.floor((n-1)*v/Math.max(1,Math.min(n-1,n<50?5:2)))]];let u=t.slice(v)+t.slice(0,v);\n   addL('G',t.slice(0,k-1),k>>1);addL('G',t.slice(0,k-2),1);\n   addL('L',u.slice(0,k-1),0);addL('L',u.slice(0,k-3),0);\n   addL('R',u.slice(0,k-1),0);if(n<200)addL('R',u.slice(0,5),0);\n  }\n  if(n<1000){\n   let C=Array.from({length:k},()=>new Uint32Array(k));for(let i of I)for(let x=0;x<k;x++)C[P[i*k+x]][x]++;\n   for(let delta=0;delta<2;delta++){\n    let q=C.map(row=>[...row.keys()].sort((a,b)=>row[b]-row[a]||a-b)[delta]).join('');\n    addL('G',q.slice(0,k-1),k>>1);addL('G',q,k>>1);addL('G',q.slice(0,k-2),1);\n   }\n  }\n  let best=-Infinity,Q=null,w0=0,bb0=0,Qid=0;\n  for(let j=0;j<plans.length;j++){\n   let [m,q,c]=plans[j],w=q.length;while(w<=9&&(p>>w&1))w++;if(w>9)w=q.length;\n   let b1=b-1-(p>>w&1);if(b1<=0)continue;\n   let h=new Uint32Array(128),f=tab[j];\n   for(let i of I)h[f?f[i]:obs(i,m,q,c)]++;\n   let live=0,v=0,t=0;\n   for(let h0 of h)if(h0){live++;v+=log[h0];t+=predict(h0,b1);}\n   if(live<2)continue;\n   let value=(log[n]-v)/(n*(b-b1));\n   if(routing){let d=0;for(let h0 of h)if(h0)d+=Math.max(0,b1+1-h0);value=(t+0.6*d)/n +0.075*value;}\n   else if(n<60){let d=0;for(let h0 of h)if(h0)d+=Math.max(0,b1+1-h0);value+=0.25*d/n;}\n   if(value>best){best=value;Q=plans[j];w0=w;bb0=b1;Qid=j;}\n  }\n  if(Q===null)return {v:stop,g:stop?I[0]:-1};\n  let H=new Map, f=tab[Qid];\n  for(let i of I){let o=f?f[i]:obs(i,Q[0],Q[1],Q[2]);if(!H.has(o))H.set(o,[]);H.get(o).push(i);}\n  let z=0,B=new Map;questions++;\n  for(let [r,J] of H){let x=build(J,bb0,p|1<<w0,routing);z+=x.v;B.set(r,x);}\n  return z>stop?{v:z,Q,w:w0,B}:{v:stop,g:stop?I[0]:-1};\n }\n\n return {W,build};\n}\n\n";
const kitSource="\nconst Kit=(function(){\n\n'use strict';\nconst F='0123456789',ghost='9',k=6;\nfunction profile(common,opt,seed=1,tune=1){\n const E=common+opt, cm=[...common].reduce((z,x)=>z|1<<+x,0),W=[];\n function gen(s,M){if(s.length===k){if((M&cm)===cm){\n  let P=new Int8Array(10).fill(-1);for(let i=0;i<k;i++)P[+s[i]]=i;\n  W.push({t:s,M,P});}return;}\n  for(let d of E)if(!(M>>+d&1))gen(s+d,M|1<<+d);\n }\n gen('',0);\n const obs=(p,m,q,c)=>{\n  if(m==='G'){if(q.length===1)return +(p.P[q[0]]===0);let r=0;\n   for(let j=0;j<Math.min(k,q.length);j++)if(p.P[q[j]]===j)r+=j<c?10:1;return r;\n  }if(m==='Y'){let r=0;for(let x of q)r+=p.M>>x&1;return r;}\n  if(m==='L'){let s=0;for(let x of q){let i=p.P[x],z=s|(i<0?0:1<<i);s=z&~(z-((s<<1)|1));}return POP[s];}\n  let r=0,z=0;\n  for(let j=1;j<q.length;j++){\n   let x=p.P[q[j-1]],y=p.P[q[j]];\n   if(x>=0&&y===x+1){z++;for(let j=0;j<z;j++)r+=1<<(4*j);}\n   else z=0;\n  }\n  return r;\n };\n const POP=Array.from({length:64},(_,i)=>i.toString(2).replaceAll('0','').length);\n const M=new Map();let visited=0,probed=0,designer=0;\n const build=(I,b,p,d)=>{\n  visited++;\n  let n=I.length,G=Math.max(0,b+1-n),best={v:G,g:G?I[0]:-1,I};\n  if(n<=1||b<=1)return best;\n  // Sampling is deterministic only as a pure function of the actual posterior.\n  let R=(seed+32*d+I[0]+n*100003)>>>0;\n  function rand(n){R^=R<<13;R^=R>>>17;R^=R<<5;return (R>>>0)%n;}\n  const options=[], used=new Set;\n  function add(m,q,c=0){\n   if(q.length<1||q.length>9||m==='R'&&q.length===1||m==='G'&&q.length>1&&(c<1||c>=q.length))return;\n   const code=[m,q,c].join('/');\n   if(used.has(code))return;used.add(code);\n   let w=q.length;while(w<=9&&(p>>w&1))w++;if(w>9)w=q.length;\n   let bb=b-1-(p>>w&1);if(bb<=0)return;\n   if(m==='G'&&q.length===1&&w>1)c=1;\n   let lit=q.padEnd(w,ghost),x=[...lit].map(Number),H=new Map;\n   for(let id of I){let r=obs(W[id],m,x,c);H.set(r,(H.get(r)??0)+1);}\n   if(H.size<2)return;\n   let U=0,est=0;\n   for(let s of H.values()){\n    const s0=Math.max(0,bb+1-s);\n    U+=s===1?bb:Math.max(s0,s*Math.max(0,bb-1));\n    let val=s0;\n    for(let i=0;i<bb;i++){\n     // A heuristic capacity spectrum, not certified.\n     const max=i===0?1:i===1?5:i===2?21:i===3?92:i===4?375:i===5?1700:10000;\n     val+=s===1&&i===0?0:Math.min(s,0.8*max);\n    }\n    est+=Math.min(s*bb,s===1?bb:val);\n   }\n   if(U<=best.v)return;\n   let loss=0;for(let s of H.values())loss+=s*Math.log2(s);\n   let v=est-0.09*loss+0.12*H.size;\n   const P={m,q,c,lit,w,bb,x,U,v};options.push(P);return P;\n  }\n  let commonBits=1023,allBits=0;\n  for(let i of I){commonBits&=W[i].M;allBits|=W[i].M;}\n  let A=[...E].filter(d=>allBits>>+d&1),C=A.filter(d=>commonBits>>+d&1),U=A.filter(d=>!(commonBits>>+d&1));\n  for(let x of U){add('Y',x);for(let y of U)if(x!==y)add('Y',x+y+y);}\n  for(let x of A){add('G',x);if(n<100)for(let y of A)if(x!==y){add('L',x+y);add('R',x+y);}}\n  const tries=n>80?11:n>20?7:n>5?5:3;\n  for(let i=0;i<tries;i++){\n   let t=W[I[rand(n)]].t,u=W[I[rand(n)]].t;\n   add('G',t,3);add('G',t.slice(0,5),2);add('G',t.slice(0,4),2);\n   add('G',t.slice(0,3),1);\n   if(i%2===0)add('G',t.slice(0,2),1);\n   add('L',t);add('L',t.split('').reverse().join(''));add('R',t);\n   if(i%2===0){add('L',t.slice(0,5));add('R',t.slice(0,5));}\n   if(i%3===0){let s=[...t].map((x,j)=>rand(2)?u[j]:x).join('');add('G',s,3);add('L',[...new Set(t+u)].join(''));}\n  }\n  if(tune&&n>=7){\n   // Track cross-support positional and adjacent-pair evidence on the live posterior.\n   let N=Array.from({length:k},()=>new Int32Array(10)),E=Array.from({length:10},()=>new Int32Array(10));\n   for(let i of I){let t=W[i].t;for(let j=0;j<k;j++){N[j][+t[j]]++;if(j)E[+t[j-1]][+t[j]]++;}}\n   const S=N.map(row=>A.slice().sort((x,y)=>row[+y]-row[+x]||+x-+y));\n   add('G',S.map(a=>a[0]).join(''),3);add('G',S.map(a=>a[Math.min(1,a.length-1)]).join(''),3);\n   for(let a of A.slice(0,n>100?A.length:3)){\n    let q=a;\n    for(let i=1;i<Math.min(6,A.length);i++){\n     let x=A.filter(s=>!q.includes(s)).sort((x,y)=>E[+q.at(-1)][+y]-E[+q.at(-1)][+x]||+x-+y)[0];q+=x;\n    }\n    add('R',q);add('L',q);\n   }\n\n   if(tune===1){\n    let Q=options.filter(p=>p.m==='G'&&p.q.length>=3).sort((a,b)=>b.v-a.v)[0];\n    if(Q)for(let j=0;j<Q.q.length;j++){\n     let init=Q;\n     for(let x of S[j].slice(0,3)){\n      const P=add('G',init.q.slice(0,j)+x+init.q.slice(j+1),init.c);\n      if(P&&P.v>Q.v){Q=P;designer++;}\n     }\n    }\n   }else{\n    // Store exact live positions, not expected slot marginals.\n    const C=Array.from({length:k},()=>Array.from({length:10},()=>[]));\n    for(let i=0;i<n;i++)for(let j=0;j<k;j++)C[j][W[I[i]].t.charCodeAt(j)-48].push(i);\n    const seeds=options.filter(Q=>Q.m==='G'&&Q.q.length>=3).sort((a,b)=>b.v-a.v).slice(0,n>110?4:n>30?2:1);\n    for(let Q of seeds){\n     let q=[...Q.q].map(Number),c=Q.c,bb=Q.bb,H=new Int32Array(64),r=new Int8Array(n),V=new Float64Array(n+1);\n     for(let i=0;i<n;i++){let z=obs(W[I[i]],'G',q,c);r[i]=z;H[z]++;}\n     V[0]=0;V[1]=bb+.12;\n     for(let z=2;z<=n;z++){\n      let v=Math.max(0,bb+1-z);\n      for(let d=0;d<bb;d++)v+=Math.min(z,.8*[1,5,21,92,375,1700,10000][d]);\n      V[z]=Math.min(z*bb,v)-.09*z*Math.log2(z)+.12;\n     }\n     function evals(){let v=0;for(let x of H)v+=V[x];return v;}\n     function edit(I,a){\n       for(let i of I){H[r[i]]--;r[i]+=a;H[r[i]]++;}\n     }\n     function setslot(j,to){let old=q[j],a=j<c?10:1;if(old===to)return;\n      edit(C[j][old],-a);edit(C[j][to],a);q[j]=to;}\n     function setcut(t){\n      for(let j=Math.min(c,t);j<Math.max(c,t);j++)edit(C[j][q[j]],t>c?9:-9);\n      c=t;\n     }\n     let value=evals(),before=value;\n     const test=A.map(Number).concat([+ghost]);\n     for(let h=0;h<(n>30?2:1);h++){\n      const v0=value;\n      for(let j=0;j<q.length;j++){\n       let old=q[j],x=old;\n       for(let y of test)if(y!==old){setslot(j,y);let z=evals();if(z>value+1e-8){value=z;x=y;}setslot(j,old);}\n       setslot(j,x);\n      }\n      let old=c,x=c;\n      for(let t=1;t<q.length;t++)if(t!==old){setcut(t);let z=evals();if(z>value+1e-8){value=z;x=t;}setcut(old);}\n      setcut(x);\n      if(value<=v0+1e-8)break;\n     }\n     if(value>before+1e-8){designer++;add('G',q.join(''),c);}\n    }\n   }\n\n  }\n  options.sort((a,b)=>b.v-a.v);\n  let histories=new Set(),h=0;\n  for(let Q of options){\n   if(Q.U<=best.v)continue;\n   let H=new Map;\n   for(let id of I){let z=obs(W[id],Q.m,Q.x,Q.c);if(!H.has(z))H.set(z,[]);H.get(z).push(id);}\n   let key=Q.w+'/'+[...H.values()].sort((a,b)=>a[0]-b[0]).map(I=>I.join('.')).join('/');\n   if(histories.has(key))continue;histories.add(key);\n   if(h++>=(d===0?4:d===1?2:1))break;\n   let v=0,T=new Map;probed++;\n   for(let [r,J] of H){\n    let u=build(J,Q.bb,p|1<<Q.w,d+1);v+=u.v;T.set(r,u);\n   }\n   if(v>best.v)best={v,Q,T,I};\n  }\n  return best;\n };\n const P=build([...W.keys()],7,896,0);\n console.log(JSON.stringify({common,opt,k,n:W.length,v:P.v,first:P.Q&&[P.Q.m,P.Q.lit,P.Q.c],visited,probed,designer,tune,seed}));\n return {P,W,obs};\n}\n\nreturn profile('0123','456',1,2);\n})();";
const frozenOriginal={"q":"23333899","supporters":["235789","234789","234589","234579","234578","035789","034789","034589","034579","034578","025789","024789","024589","024579","024578"],"b":8,"p":640,"by":[[8,{"q":"577","supporters":["235789","234789","234589"],"b":7,"p":896,"by":[[3,{"q":null,"supporters":["235789"],"b":6,"p":904}],[2,{"q":null,"supporters":["234789"],"b":6,"p":904}],[1,{"q":null,"supporters":["234589"],"b":6,"p":904}]]}],[7,{"q":"27","supporters":["234579","035789","034789","034589"],"b":7,"p":896,"by":[[2,{"q":null,"supporters":["234579"],"b":6,"p":900}],[1,{"q":"5","supporters":["035789","034789"],"b":6,"p":900,"by":[[1,{"q":null,"supporters":["035789"],"b":5,"p":902}],[0,{"q":null,"supporters":["034789"],"b":5,"p":902}]]}],[0,{"q":null,"supporters":["034589"],"b":6,"p":900}]]}],[6,{"q":"9","supporters":["234578","034579"],"b":7,"p":896,"by":[[0,{"q":null,"supporters":["234578"],"b":6,"p":898}],[1,{"q":null,"supporters":["034579"],"b":6,"p":898}]]}],[5,{"q":null,"supporters":["034578"],"b":7,"p":896}],[4,{"q":"577","supporters":["025789","024789","024589"],"b":7,"p":896,"by":[[3,{"q":null,"supporters":["025789"],"b":6,"p":904}],[2,{"q":null,"supporters":["024789"],"b":6,"p":904}],[1,{"q":null,"supporters":["024589"],"b":6,"p":904}]]}],[3,{"q":null,"supporters":["024579"],"b":7,"p":896}],[2,{"q":null,"supporters":["024578"],"b":7,"p":896}]]};
if(require.main===module){
 const h=x=>require('node:crypto').createHash('sha256').update(x).digest('hex');
 check(h(stageSource)==='91d35fa90fc52702331e8592fb1b8fb2c5302eba6c9b34a2e2aaefb475ccddbb'&&h(kitSource)==='7c6f660d4428c2274a3bf452700227915d8e9994a1bf47a16f9a0cc466f9d080'&&h(JSON.stringify(frozenOriginal))==='c5e05ea58a15592fd6c032a1316848d7051f26e0936a31292d804c566ed4e551','exact pinned constructor sources and prior public support-tree fixture');
 console.log(JSON.stringify(audit(stageSource,kitSource,frozenOriginal)));
}
