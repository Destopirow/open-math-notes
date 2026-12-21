'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
function perm(s,fn,p=''){if(!s.length){fn(p);return;}for(let i=0;i<s.length;i++)perm(s.slice(0,i)+s.slice(i+1),fn,p+s[i]);}
function choose(s,k,fn,p=''){if(!k){fn(p);return;}for(let i=0;i<=s.length-k;i++)choose(s.slice(i+1),k-1,fn,p+s[i]);}
const al='0123456789',root='023456789',Y1='1111225';
const F=n=>n<=1?1:n*F(n-1);
function obs(t,m,q,c=0){
 if(m==='Y'){let y=0;for(let i=0;i<q.length;i++)if(t.indexOf(q[i])>=0)y++;return y;}
 if(m==='G'){
   if(q.length===1){check(c===0,'real no-cut unary G');return Number(t.startsWith(q));}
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
function oldKey(m,o){
 if(m==='G')return Array.isArray(o)?10*o[0]+o[1]:o;
 if(m==='R'){let z=0;const s=o.slice().reverse();for(let i=0;i<s.length;i++)z+=s[i]*(16**i);return z;}
 return o;
}
function tap(t,b=10,p=0){
 let n=0,s=0,unary=0,zeroQ=0,width=Array(10).fill(0);
 function ask({m,q,c=0}){
   check(!s&&/^[0-9]{1,9}$/.test(q),'physical question before S');
   const F=1<<q.length,f=p&F?2:1;
   if(!b)zeroQ++;b=Math.max(0,b-f);p|=F;n++;width[q.length]++;
   if(m==='G'&&q.length===1){check(c===0,'legal unary');unary++;}
   return obs(t,m,q,c);
 }
 function finish(q){check(!s&&/^[0-9]*$/.test(q),'explicit legal S');
   s++;return q===t?(b>0?['pos',b]:['zero',0]):['wrong',-1];}
 return {ask,finish,get b(){return b;},get p(){return p;},get stats(){return {n,s,unary,width,zeroQ};}};
}
function zero(T){
 while(T.b)T.ask({m:'Y',q:'0'});
 const S=[];
 for(const a of al)if(T.ask({m:'Y',q:a})){
   let i=0;while(i<S.length&&T.ask({m:'L',q:S[i]+a})===2)i++;S.splice(i,0,a);
 }
 const f=T.finish(S.join(''));check(f[0]==='zero','active zero S');return f;
}
function stats(){return {score:0,pos:0,wrong:0,zero:0,worlds:0,weight:0,tapes:0,S:0,unary:0,width:Array(10).fill(0)};}
function add(A,r,W,T){const z=T.stats;check(z.s===1,'one literal S');A[r[0]]++;A.score+=r[1]*W;A.worlds++;A.weight+=W;A.tapes+=z.n;A.S+=z.s;A.unary+=z.unary;for(let i=0;i<=9;i++)A.width[i]+=z.width[i];}
function getOld(s){return new Function('console',s+'return T; } return simulation(seed,"split");')({log:()=>{}});}
function getNew(s){return new Function('console',s+'return {W,trees};')({log:()=>{}});}
function oldPlay(T,t,Z){
 while(Z.a){
  const x=T.ask({m:Z.a,q:Z.q,c:Z.c});
  Z=Z.next[oldKey(Z.a,x)];check(Z,'real legacy label existed');
 }
 return Z.guess==null?zero(T):T.finish(Z.guess);
}

const Y2='00006674';
function compiled(ctor,worlds,oldtype,role){
 const getWords=oldtype?worlds.map(y=>role(y.s)):worlds.map(y=>role(y.s));
 let n=0,unary=0,lifted=0;
 function step(T){
   const q0=oldtype?T.Q:T.O?.Q;
   if(!q0){
      if(oldtype)return {g:T.g<0?null:getWords[T.g]};
      if(!T.v)return {g:null};
      let w=0;while(!(T.S>>BigInt(w)&1n))w++;return {g:getWords[w]};
   }
   let {m,q,c}=q0,w=T.w;n++;
   if(m==='G'&&q.length===1){check(c===0,'real unary scalar');if(w>1){c=1;lifted++;}else unary++;}
   if(w>q.length){
      if(oldtype){check(T.pad!==undefined,'true constant padding element');q=role(q.padEnd(w,T.pad));}
      else q=role(q).padEnd(w,'4');
   }else q=role(q);
   const Q={m,q,c};check(q.length===w,'exact paid physical length');
   const children=oldtype?[...T.K.values()]:T.sub,R=new Map,S=new Set();
   for(const H of children){
    const I=oldtype?H.I:getWords.flatMap((_,i)=>H.S>>BigInt(i)&1n?[i]:[]);
    let v=null;
    for(const i of I){check(!S.has(i),'same full visible posterior children disjoint');S.add(i);const z=String(obs(getWords[i],m,q,c));
      if(v===null)v=z;else check(v===z,'literal true common feedback throughout child');}
    check(v!==null&&!R.has(v),'one distinct actual response per child');
    R.set(v,step(H));
   }
   const I=oldtype?T.I:getWords.flatMap((_,i)=>T.S>>BigInt(i)&1n?[i]:[]);
   check(I.length===S.size&&I.every(x=>S.has(x)),'same complete real child coverage');
   return {Q,R};
 }
 const tree=step(ctor),I=oldtype?ctor.I:getWords.flatMap((_,i)=>ctor.S>>BigInt(i)&1n?[i]:[]);
 return {tree,targets:new Set(I.map(i=>getWords[i])),n,unary,lifted};
}
function live(T,Z){
 while(Z.Q){const r=String(T.ask(Z.Q));Z=Z.R.get(r);check(Z,'real r3 mixed feedback label');}
 return Z.g===null?zero(T):T.finish(Z.g);
}
function audit(sc,lc,oc,sha,progress){
 const a=getNew(sc);
 progress('two requested r2 source policies constructed; other r2 typed cells not regenerated');
 const b=new Function('console',lc+' return K;')({log:()=>{}});
 progress('two previously tested r4 source policy witnesses reconstructed');
 const OLD=getOld(oc),oldSha=sha(JSON.stringify(OLD));
 progress('true earlier r3 old seed reconstructed');
 const W=[],S=new Map(),L=new Map();
 for(let k=0;k<=9;k++)choose(al.replace(String(k),''),k,s=>{
  if(obs(s,'Y',root)!==3)return;
  perm(s,t=>{
    const u=obs(t,'Y',Y1),v=obs(t,'Y',Y2),A={t,k,u,v,w:F(9-k),s};W.push(A);
    const M=k===3?S:L,key=k===3?String(u):u+'/'+v;
    if(!M.has(key))M.set(key,[]);
    M.get(key).push(A);
  });
 });
 check(W.length===1680&&W.reduce((s,x)=>s+x.w,0)===403200,'all actual r3 worlds');
 const short=new Map(),long=new Map();
 for(const [u,k,p] of [[1,4,'0543216789'],[2,4,'0243156789'],[3,5,'0243156789']]){
   const z=compiled(a.trees.get(k),a.W,true,q=>Array.from(q,x=>p[+x]).join(''));
   const I=S.get(String(u));check(I.length===(u===3?36:90)&&z.targets.size===I.length&&I.every(t=>z.targets.has(t.t)),'true r3 short transport full posterior bijection');
   short.set(String(u),{...z,old:stats(),nw:stats(),source:k,perm:p});
 }
 for(const [key,I] of L)if(I.length===72){
   const C=Array.from(al).filter(d=>I.every(t=>t.s.includes(d))).join('');
   const O=Array.from(al).filter(d=>!C.includes(d)&&I.some(t=>t.s.includes(d))).join('');
   check(O==='389'&&(C.length===2||C.length===3),'actual partial-support long cohorts');
   const B=C.length===3?b.Wk1:b.Wk2;
   const ren=Object.fromEntries([...Array.from(C,(d,i)=>[i,d]),...Array.from(O,(d,i)=>[i+3,d]),[6,'4']]);
   const z=compiled(B.t,B.T,false,q=>Array.from(q,x=>ren[x]??'4').join(''));
   check(z.targets.size===72&&I.every(t=>z.targets.has(t.t)),'true r3 long transport full posterior bijection');
   long.set(key,{...z,old:stats(),nw:stats(),C,O});
 }
 check(short.size===3&&long.size===15,'exact old prefix replacement cells');
 const oldTotal=stats(), newTotal=stats(), binsOld=Array.from({length:8},()=>stats()),binsNew=Array.from({length:8},()=>stats());
 for(const t of W){
   const I=tap(t.t),J=tap(t.t);
   for(const T of [I,J]){
      check(T.ask({m:'Y',q:root})===3,'true root');
      check(T.ask({m:'Y',q:Y1})===t.u&&T.b===8&&T.p===640,'true first typed state');
   }
   let old=OLD.next[t.u],entry=null;
   if(t.u<4){check(t.k===3,'actual short type is visible from u');entry=short.get(String(t.u));}
   else{
     check(t.k===4&&old.a==='Y'&&old.q===Y2,'actual long visible prefix');
     for(const T of [I,J])check(T.ask({m:'Y',q:Y2})===t.v&&T.b===7&&T.p===896,'true long paid state');
     old=old.next[t.v];entry=long.get(t.u+'/'+t.v);
   }
   const f=oldPlay(I,t.t,old),g=entry?live(J,entry.tree):oldPlay(J,t.t,old);
   if(entry){check(entry.targets.has(t.t),'same visible posterior');
      add(entry.old,f,t.w,I);add(entry.nw,g,t.w,J);}
   add(oldTotal,f,t.w,I);add(newTotal,g,t.w,J);add(binsOld[t.u],f,t.w,I);add(binsNew[t.u],g,t.w,J);
 }
 function scores(M){return [...M].map(([label,{old,nw,source,perm,C,O,n,unary,lifted}])=>({label,old,nw,source,perm,C,O,n,unary,lifted}));}
 const A=scores(short),B=scores(long);
 const sum=(shares,k)=>shares.reduce((a,x)=>a+x[k].score,0),gain1=sum(A,'nw')-sum(A,'old'),gain2=sum(B,'nw')-sum(B,'old');
 check(A.reduce((n,x)=>n+x.nw.worlds,0)===216&&B.reduce((n,x)=>n+x.nw.worlds,0)===1080,'visible short / long nonoverlap');
 check(A.every(x=>x.nw.score>x.old.score)&&B.every(x=>x.nw.score>x.old.score),'all 18 real cells actually improve');
 check(gain1===19440&&gain2===15720&&oldTotal.score===1873560&&newTotal.score===1908720,'literal full actual r3 plus validated disjoint grafts');
 const modular=13374197+gain1+gain2;
 check(modular===13409357,'same verified root and modular baseline arithmetic');
 return {oldSha,oldTotal,newTotal,binsOld:binsOld.map(s=>s.score),binsNew:binsNew.map(s=>s.score),A,B,gain1,gain2,modular,canonical:[15442046,21509899],gap:15442046-modular};
}

const shortClean="\n'use strict';\nconst W=[];\nfunction rec(s,M){if(2<=s.length&&!(M>>s.length&1)&&s.length-(M>>1&1)===2)W.push({s,M,w:s.length===2?7:1});\n if(s.length===3)return;\n for(let d=0;d<10;d++)if(!(M>>d&1))rec(s+d,M|1<<d);\n}\nrec('',0);\nif(W.length!==224||W.reduce((z,x)=>z+x.w,0)!==560)throw Error('real root');\nconst score=(m,q,c,t)=>{\n if(m==='Y')return [...q].reduce((z,x)=>z+(t.M>>+x&1),0);\n if(m==='G'){if(q.length===1)return +t.s.startsWith(q);let z=0;for(let i=0;i<Math.min(q.length,t.s.length);i++)if(q[i]===t.s[i])z+=i<c?10:1;return z;}\n if(m==='R'){\n  let z=0;for(let i=0;i+1<q.length;i++){if(t.s.includes(q.slice(i,i+2)))z++;if(i+3<=q.length&&t.s.includes(q.slice(i,i+3)))z+=16;}return z;\n }\n let D=Array(t.s.length+1).fill(0);\n for(let d of q){let z=0;for(let i=1;i<D.length;i++){let p=D[i];D[i]=t.s[i-1]===d?z+1:Math.max(D[i-1],D[i]);z=p;}}\n return D.at(-1);\n};\nconst E='0123456789',A=[],K=new Set,O=new Map;\nfunction add(m,q,c=0){\n let k=[m,q,c].join('/');if(K.has(k))return;K.add(k);\n let P=new Map,X=new Uint8Array(W.length), H=[];\n for(let i=0;i<W.length;i++){const r=score(m,q,c,W[i]);if(!P.has(r)){P.set(r,P.size);H.push([]);}const j=P.get(r);X[i]=j;H[j].push(i);}\n if(P.size<2)return;\n let upward=m==='L'||m==='R'||m==='G'&&q.length>=3, id=H.slice().sort((a,b)=>a[0]-b[0]).map(I=>I.join('.')).join('/')+'/'+q.length+'/'+(+upward);\n if(O.has(id))return;O.set(id,1);\n A.push({m,q,c,X,arity:P.size,w:q.length,upward});\n}\nfunction genG(q,d){if(!d){if(q.length===1)add('G',q,0);else for(let c=1;c<q.length;c++)add('G',q,c);\n if(q.length===3)add('G',q+'0',3);return;}\n for(let x of E)genG(q+x,d-1);}\nfor(let n=1;n<=3;n++)genG('',n);\nfunction genL(q,d){if(!d){if(q.length>1){add('L',q);add('R',q);}return;}\n for(let x of E)genL(q+x,d-1);}\nfor(let n=2;n<=4;n++)genL('',n);\nfor(let a of E)for(let b of E)if(a!==b)for(let c of E)if(a!==c&&b!==c){\n add('L',a+b+c+a+b);add('R',a+b+c+a+b);add('L',a+b+a+c+b+c);add('R',a+b+a+c+b+c);\n}\nfor(let s=1;s<1023;s++)add('Y',[...E].filter(d=>s>>+d&1).join(''));\nfor(let a of E)for(let b of E)if(a!==b){\n for(let [x,y] of [[1,2],[1,3],[2,3],[4,2],[4,1]])add('Y',a.repeat(x)+b.repeat(y));\n for(let c of E)if(a!==c&&b!==c)for(let [x,y,z]of[[1,2,3],[1,2,4],[1,1,2],[1,1,3],[1,2,2],[1,2,6]])add('Y',a.repeat(x)+b.repeat(y)+c.repeat(z));\n}\nconsole.log(JSON.stringify({A:A.length,generated:K.size}));\nconst W0=[...W.keys()],M=new Map();\nconst log=Array.from({length:561},(_,i)=>i?i*Math.log2(i):0);\nfunction search(I,b,p,d,mode='',force=''){\n let wt=I.reduce((s,i)=>s+W[i].w,0);\n let g=I.reduce((a,i)=>W[i].w>W[a].w?i:a,I[0]);\n let v=Math.max(0,(b+1)*W[g].w-wt),base={v,g:v?g:-1,I};\n if(I.length===1||b<=1)return base;\n let key=[I.join('.'),b,p,d,mode,force].join('/');if(M.has(key))return M.get(key);\n let common=I.reduce((s,i)=>s&W[i].M,1023),union=I.reduce((s,i)=>s|W[i].M,0);\n let filler=[...E].find(x=>(union>>+x&1)===(common>>+x&1));\n const menu=[], U=new Uint16Array(32),C=new Uint8Array(32),J=new Uint8Array(32);\n for(let Q of A){\n  if(mode&&Q.m!==mode)continue;if(force&&Q.q!==force)continue;\n  const {w,a,arity,X}=Q,canPad=Q.upward||Q.m==='Y'&&filler!==undefined;\n  const ww=[w];if(canPad)for(let i=w+1;i<=9;i++)if(!(p>>i&1)){ww.push(i);break;}\n  if(Q.m==='G'&&w===1){/* All physical width-two and -three lifts are independently in A. */}\n  U.fill(0);C.fill(0);J.fill(0);for(let i of I){let u=X[i];C[u]++;U[u]+=W[i].w;J[u]=Math.max(J[u],W[i].w);}\n  let live=0;for(let j=0;j<arity;j++)if(C[j])live++;if(live<2)continue;\n  for(let w of ww){\n    const f=1+(p>>w&1),bb=b-f;if(bb<=0)continue;\n    let cap=0,h=0,ins=0,st=0;\n    for(let i=0;i<arity;i++)if(C[i]){\n     let z=Math.max(0,(bb+1)*J[i]-U[i]);\n     cap+=C[i]===1?U[i]*bb:Math.max(z,U[i]*Math.max(0,bb-1));\n     if(C[i]===1)ins+=U[i];\n     h+=U[i]*Math.log2(C[i]);st+=z;\n    }\n    if(cap<=base.v)continue;\n    if(live===I.length&&f===1){base={v:bb*wt,Q,w,I,K:new Map(I.map(i=>[X[i],{v:bb*W[i].w,g:i,I:[i]}])),pad:Q.m==='Y'?filler:Q.q.at(-1)};M.set(key,base);return base;}\n    menu.push({Q,bb,w,cap,rank:0.6*cap-0.8*h+0.2*st+0.05*ins});\n  }\n }\n menu.sort((a,b)=>b.rank-a.rank);\n const used=new Set;let ct=0,limit=d===0?22:d===1?5:d===2?2:1;\n for(let {Q,w,bb,cap} of menu){\n  if(cap<=base.v)continue;\n  let H=new Map;\n  for(let i of I){let r=Q.X[i];if(!H.has(r))H.set(r,[]);H.get(r).push(i);}\n  const id=[w,...[...H.values()].sort((a,b)=>a[0]-b[0]).map(x=>x.join('.'))].join('/');\n  if(used.has(id))continue;used.add(id);if(ct++>=limit)break;\n  let val=0,B=new Map;for(let [z,J] of H){let U=search(J,bb,p|1<<w,d+1);val+=U.v;B.set(z,U);}\n  if(val>base.v)base={v:val,Q,w,I,K:B,pad:Q.m==='Y'?filler:Q.q.at(-1)};\n }\n M.set(key,base);return base;\n}\n\nconst tabs=new Map;\nfor(let i of W0){let s=score('Y','1111445',0,W[i]);if(!tabs.has(s))tabs.set(s,[]);tabs.get(s).push(i);}\nconst trees=new Map;\nfor(let [u,I] of tabs)if(u===4||u===5)trees.set(u,search(I,8,640,0));\n";
const longClean="\n'use strict';\nconst K=(function(){\n\nconst W=[];\nconst D='0123456';\nfunction go(s,M){if(s.length===4){W.push({s,M});return;}for(let d=0;d<6;d++)if(!(M>>d&1))go(s+d,M|1<<d);}\ngo('',0);\nconst sorted=(a,b)=>a-b;\nfunction actions(W0,known,generic){\n const O=new Map,R=[];\n let k=4;\n const response=(m,q,c,H)=>{\n if(m==='L'){let d=new Uint8Array(5);for(let x of q){let z=0;for(let i=1;i<=4;i++){let p=d[i];d[i]=H.s[i-1]===x?z+1:Math.max(d[i],d[i-1]);z=p;}}return d[4];}\n if(m==='R'){let z=0;for(let i=0;i<q.length;i++)for(let j=i+2;j<=q.length&&j-i<=4;j++){if(!H.s.includes(q.slice(i,j)))break;z+=1<<(4*(j-i-2));}return z;}\n if(m==='G'){if(q.length===1)return +H.s.startsWith(q);let h=0;for(let i=0;i<Math.min(q.length,k);i++)if(H.s[i]===q[i])h+=i<c?1:5;return h;}\n return [...q].reduce((z,d)=>z+(H.M>>+d&1),0)\n };\n function add(m,q,c){\n let A=new Map;\n for(let i=0;i<W0.length;i++){\n    let r=response(m,q,c,W0[i]);\n    if(!A.has(r))A.set(r,[]);\n    A.get(r).push(i);\n }\n if(A.size<2)return;\n const key=[...A.values()].sort((a,b)=>a[0]-b[0]).map(B=>B.join('.')).join('/');\n if(!O.has(key)||O.get(key).w>q.length)O.set(key,{m,q,c,w:q.length,A:[...A.values()]});\n }\n for(let d of D)add('G',d,0);\n function G(s,l){if(!l){for(let c=1;c<s.length;c++)add('G',s,c);return;}for(let d of D)G(s+d,l-1);}\n for(let n=2;n<=4;n++)G('',n);\n // Relevant fifth-position G only places all active slots in the left part,\n // which has exactly the same partition as swapping the single visible coordinate.\n for(let j=0;j<7**4;j++){\n  let v=j,q='';for(let i=0;i<4;i++){q+=(v%7);v=Math.floor(v/7);}\n  add('G',q+'6',4);\n }\n function Y(s,lo,w){\n  if(w>0)add('Y',s,0);\n  if(w===9)return;\n  for(let d=lo;d<generic.length;d++)Y(s+generic[d],d,w+1);\n }\n Y('',0,0);\n const U=known+generic;\n function ord(q,l){if(q.length>=2){add('L',q,0);add('R',q,0);}if(q.length===l)return;for(let d of U)if(!q.includes(d)||q.length<3)ord(q+d,l);}\n ord('',6);\n return [...O.values()];\n}\n\nconst pc=n=>n.toString(2).replaceAll('0','').length;\nfunction screen(common,generic){\n let P=[...common].reduce((s,d)=>s|1<<+d,0),B=[...generic].reduce((s,d)=>s|1<<+d,0),T=W.filter(t=>(t.M&P)===P&&!(t.M&~(P|B))),A=actions(T,common,generic);\n let Cs=A.map(Q=>({...Q,bb:Q.A.map(I=>I.reduce((s,i)=>s|1n<<BigInt(i),0n))}));\n let id=new Map(T.map((t,i)=>[t.s,i]));\n let widths=Array.from({length:1024},(_,p)=>Array.from({length:10},(_,a)=>{for(let w=a;w<=9;w++)if(!(p>>w&1))return w;return a;}));\n const cache=new Map,memo=new Map;\n let nc=0,np=0;\n function cand(S){\n  if(cache.has(S))return cache.get(S);\n  let H=new Map;\n  for(let Q of Cs){\n   let A=Q.bb.map(m=>m&S).filter(Boolean);if(A.length<2)continue;\n   A.sort((a,b)=>a>b?1:-1);\n   let k=A.join('/');\n   if(!H.has(k)||H.get(k).Q.w>Q.w)H.set(k,{Q,A,N:A.map(pc)});\n  }\n  let V=[...H.values()];cache.set(S,V);return V;\n }\n function solve(S,b,p,d){\n  const n=pc(S),v=Math.max(0,b+1-n);let out={v,S};\n  if(n<=1||b<=1)return out;\n  let key=[S,b,p,d].join('/');if(memo.has(key))return memo.get(key);\n  let V=[];\n  for(let O of cand(S)){\n   let w=widths[p][O.Q.w],f=1+(p>>w&1),bb=b-f;\n   if(bb<=0)continue;\n   if(f===1&&O.A.length===n){out={v:n*bb,O,w,S,sub:O.A.map(S=>({v:bb,S}))};memo.set(key,out);return out;}\n   let U=O.N.reduce((s,n)=>s+(n===1?bb:n*(bb-1)),0);\n   if(U<=out.v)continue;\n   let h=O.N.reduce((s,n)=>s+n*Math.log2(n),0),g=O.N.reduce((s,n)=>s+Math.max(0,bb+1-n),0);\n   V.push({...O,w,bb,U,P:U-0.8*h+0.35*g});\n  }\n  V.sort((a,b)=>b.P-a.P);\n  for(let O of V.slice(0,d===0?18:d===1?4:1)){\n   let sub=O.A.map(S=>solve(S,O.bb,p|1<<O.w,d+1)),v=sub.reduce((s,q)=>s+q.v,0);np++;\n   if(v>out.v)out={v,O,w:O.w,sub,S};\n  }\n  memo.set(key,out);return out;\n }\n let t=solve((1n<<BigInt(T.length))-1n,7,896,0);\n return {common,generic,T,t,n:T.length,actions:Cs.length,v:t.v,root:t.O?[t.O.Q.m,t.O.Q.q,t.O.Q.c,t.O.w]:null,menus:cache.size,states:memo.size,probed:np};\n console.log(JSON.stringify({common,generic,n:T.length,actions:Cs.length,v:t.v,root:t.O?[t.O.Q.m,t.O.Q.q,t.O.Q.c,t.O.w]:null,menus:cache.size,states:memo.size,probed:np}));\n}\n\nconst Wk1=screen('012','345'), Wk2=screen('01','345');\nconsole.log(JSON.stringify([Wk1,Wk2].map(({T,t,...m})=>m)));\nreturn {Wk1,Wk2};\n\n})();";
const oldClean="const seed=1;\nfunction simulation(seed,scheme){\n'use strict';\nconst alph='0123456789',W=[];\nfor(let k of [3,4]){function go(q,M){if(q.length===k){if(k-(M>>1&1)===3)W.push({q,M,k,w:k===3?720:120});return;}for(let z=0;z<10;z++)if(z!==k&&!(M>>z&1))go(q+z,M|1<<z);}go('',0);}\nif(W.length!==1680)throw Error('posterior');\nlet rng0=seed;const rand=n=>{rng0^=rng0<<13;rng0^=rng0>>>17;rng0^=rng0<<5;return (rng0>>>0)%n},pick=a=>a[rand(a.length)];\nfunction rep(a,n){return a.repeat(n)}\nfunction H(Q,t){const {a,q,c}=Q,m=q.length,k=t.k;if(a==='Y'){let v=0;for(let x of q)v+=t.M>>+x&1;return v;}\n if(a==='G'){let u=0,v=0;for(let i=0;i<Math.min(k,m);i++)if(q[i]===t.q[i]){if(i<c)u++;else v++;}return u*10+v;}\n if(a==='R'){let z=0;for(let l=2;l<=Math.min(m,k);l++)for(let j=0;j+l<=m;j++)if(t.q.includes(q.slice(j,j+l)))z+=1<<(4*(l-2));return z;}\n let D=[0,0,0,0,0,0];for(let x of q){let p=0;for(let i=1;i<=k;i++){let b=D[i];D[i]=x===t.q[i-1]?p+1:Math.max(D[i-1],D[i]);p=b;}}return D[k];\n}\nfunction split(S,Q){const B=new Map();for(let t of S){let z=H(Q,t),a=B.get(z);if(a)a.push(t);else B.set(z,[t]);}return B;}\nconst value=(n,b)=>n===1?b:b<=1?b+1-n:Math.max(b+1-n,n*(b-0.68*Math.log(n)-0.25));\nlet nodes=0;\nfunction solve(S,b,M,d){\n nodes++;const w=S[0].w;let best={p:(b+1-S.length)*w,guess:S[0].q};if(S.length===1||b<=0)return best;\n let k=S[0].k,bank=[],used=new Set();\n const add=(a,q,c=0)=>{let key=a+q+':'+c,m=q.length;if(!used.has(key)&&m>=1&&m<=9&&1+(M>>m&1)<=b){used.add(key);bank.push({a,q,c});}};\n function branch(Q){let A=split(S,Q),nb=b-1-(M>>Q.q.length&1),NM=M|1<<Q.q.length,Z={},score=0;for(let [z,B] of A){let T=solve(B,nb,NM,d+1);score+=T.p;Z[z]=T;}return {p:score,...Q,next:Z};}\n\n if(d===0){\n   if(scheme==='paired')return branch({a:'G',q:'1122',c:2});\n   return branch({a:'Y',q:'1111225',c:0});\n }\n if(d===1){\n   if(scheme==='paired')return branch({a:'G',q:'22111',c:2});\n   if(S.some(x=>x.k!==k))throw Error('type');\n   if(scheme==='split')return branch({a:'Y',q:'0000667'+k,c:0});\n   let pairs=[];\n   for(let x of alph)for(let y of alph)if(x!==y)for(let c=1;c<k;c++)pairs.push({a:'G',q:rep(x,c)+rep(y,8-c),c});\n   let z=branch({a:'Y',q:'0000667'+k,c:0});\n   const old=z.p;\n   let h=pairs.map(Q=>[...split(S,Q).values()].reduce((s,X)=>s+X.length*Math.log(X.length),0)).sort((a,b)=>a-b);\n   for(let Q of pairs.map((Q)=>({Q,loss:[...split(S,Q).values()].reduce((s,X)=>s+X.length*Math.log(X.length),0)})).sort((a,b)=>a.loss-b.loss).slice(0,8).map(x=>x.Q)){\n      let Z=branch(Q);if(Z.p>z.p)z=Z;\n   }\n   console.log(JSON.stringify({scaffold:true,n:S.length,old,new:z.p,k,q:[z.a,z.q,z.c]}));return z;\n }\n if(S.some(x=>x.k!==k||x.w!==w))throw Error('mixed after data');\n const mask0=S.reduce((t,x)=>t&x.M,1023),mask1=S.reduce((t,x)=>t|x.M,0);\n const extra=[...alph].filter(x=>(mask0^mask1)>>+x&1);const common=[...alph].filter(x=>mask0>>+x&1);\n const maxm=9;const allow=Array.from({length:maxm},(_,i)=>i+1).filter(m=>1+(M>>m&1)<=b);\n function pad(a,q,c=0){for(let m of allow)if(m>=q.length){if(a==='G'&&m>q.length&&q.length<k)continue;let tail=rep(String(k),m-q.length);add(a,q+tail,c);}}\n function g(q){if(q.length>1) for(let c=1;c<q.length;c++)pad('G',q,c);}\n if(extra.length){let y=extra.map((x,i)=>rep(x,i)).join('');if(y)pad('Y',y);}\n const tries=S.length<6?6:S.length<28?10:S.length<120?16:30;\n for(let i=0;i<tries;i++){\n let t=pick(S),v=pick(S),q=t.q;\n for(let l=k;l>=Math.max(1,k-2);l--)g(q.slice(0,l));\n let G=q.split('').map((x,j)=>rand(4)?x:(v.q[j]||x)).join('');g(G);\n pad('L',q);pad('L',q.split('').reverse().join(''));pad('R',q);\n const z=[...new Set(q+v.q)].join('');\n if(z.length<=9){pad('L',z);pad('L',z.split('').reverse().join(''));}\n const m=pick(allow);if(m===undefined)continue;let R='',L='',Y='';for(let j=0;j<m;j++){R+=pick(q+v.q);L+=j<q.length&&rand(2)?q[j]:pick(q+v.q);Y+=extra.length?pick(extra):pick(q);}\n add('R',R);add('L',L);if(extra.length)add('Y',Y);\n }\n let plans=[];\n for(let Q of bank){let B=split(S,Q);if(B.size<2)continue;let nb=b-1-(M>>Q.q.length&1),p=0;for(let q of B.values())p+=value(q.length,nb);plans.push({p,Q});}\n plans.sort((a,b)=>b.p-a.p);\n for(let {Q} of plans.slice(0,S.length<=2||b<=2?1:d===2?3:1)){let a=branch(Q);if(a.p>best.p)best=a;}\n return best;\n}\nconst T=solve(W,9,1<<9,0);\n\n";
if(require.main===module){
 const h=x=>require('node:crypto').createHash('sha256').update(x).digest('hex');
 check(h(shortClean)==='f5c40f4113222a5014d742268244fbd0e09af42fcc8edc22be38decc0ef44992'&&h(longClean)==='eedbc32545b55c63eeff055795f656a1d7cb2bb2373386fd7072277784553f6f'&&h(oldClean)==='a837d456fffbc44718d96d08de4cf8c9c663c5cbc79558e0dbbfa1c118d59caf','exact source constructor extracts');
 console.log(JSON.stringify(audit(shortClean,longClean,oldClean,h,x=>console.error(x))));
}
