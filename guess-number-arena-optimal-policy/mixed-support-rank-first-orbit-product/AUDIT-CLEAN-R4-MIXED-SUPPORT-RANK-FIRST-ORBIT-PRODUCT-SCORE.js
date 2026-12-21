'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
function perm(s,fn,p=''){if(!s.length){fn(p);return;}for(let i=0;i<s.length;i++)perm(s.slice(0,i)+s.slice(i+1),fn,p+s[i]);}
function choose(s,k,fn,p=''){if(!k){fn(p);return;}for(let i=0;i<=s.length-k;i++)choose(s.slice(i+1),k-1,fn,p+s[i]);}
const al='0123456789',root='023456789',Y1='1111223',Y2='00006674';
const F=n=>n<=1?1:n*F(n-1);
function obs(t,m,q,c=0){
 if(m==='Y'){let y=0;for(let i=0;i<q.length;i++)if(t.indexOf(q[i])>=0)y++;return y;}
 if(m==='G'){
   if(q.length===1){check(c===0||c===1,'G1 marker');return Number(t.startsWith(q));}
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
function tape(t,b,p){
 let n=0,s=0,zeroQ=0;
 function ask({m,q,c=0}){
   check(!s&&/^[0-9]{1,9}$/.test(q),'physical question before S');
   const F=1<<q.length,f=p&F?2:1;
   if(!b)zeroQ++;b=Math.max(0,b-f);p|=F;n++;return obs(t,m,q,c);
 }
 function finish(q){check(!s&&/^[0-9]*$/.test(q),'explicit legal S');
   s++;return q===t?(b>0?['pos',b]:['zero',0]):['wrong',-1];}
 return {ask,finish,get b(){return b;},get p(){return p;},get stats(){return {n,s,zeroQ};}};
}
function zero(T){
 while(T.b)T.ask({m:'Y',q:'0'});
 const S=[];
 for(const a of al)if(T.ask({m:'Y',q:a})){
   let i=0;while(i<S.length&&T.ask({m:'L',q:S[i]+a})===2)i++;S.splice(i,0,a);
 }
 const f=T.finish(S.join(''));check(f[0]==='zero','active zero S');return f;
}
function stats(){return {score:0,pos:0,wrong:0,zero:0,worlds:0,weight:0,tapes:0,S:0};}
function add(A,r,W,T){check(T.stats.s===1,'one literal S');A[r[0]]++;A.score+=r[1]*W;A.worlds++;A.weight+=W;A.tapes+=T.stats.n;A.S+=T.stats.s;}
function seedOnly(src){return new Function(src+'return T; })(seed); return result;')();}
function oldPlay(T,t,Z){
 while(Z.a){
  const x=T.ask({m:Z.a,q:Z.q,c:Z.c});
  Z=Z.next[oldKey(Z.a,x)];check(Z,'real legacy label existed');
 }
 return Z.guess==null?zero(T):T.finish(Z.guess);
}
function getAuthor(src){
 const end=src.indexOf('})();'); check(end>0&&src.slice(0,end).includes('return {Wk1,Wk2};'),'use only two clean policy constructors');
 // No author replay/score is invoked.
 return new Function("console",src.slice(0,end+5)+'; return K;')({log:()=>{}});
}
function suffixCompiler(model,C,J){
 const role=Object.fromEntries([...Array.from(C,(x,i)=>[i,x]),...Array.from('589',(x,i)=>[i+3,x]),['2',C.length===2?'4':C[2]],['6','4']]);
 const lift=t=>Array.from(t,x=>role[x]).join('');
 const words=model.T.map(t=>lift(t.s)), cell=new Set(J.map(t=>t.t));
 check(words.length===72&&new Set(words).size===72&&words.every(t=>cell.has(t)),'exact common real cohort, no hidden support input');
 let unary=0,liftedUnary=0,nodes=0,leafCount=0;
 function decode(node){
  if(!node.O){leafCount++;if(!node.v)return {guess:null};let i=0;while(!(node.S>>BigInt(i)&1n))i++;return {guess:words[i]};}
  nodes++;const {m,q,c}=node.O.Q;
  let C=c;if(m==='G'&&q.length===1){check(c===0,'author uses actual unary G no-cut');if(node.w>1){C=1;liftedUnary++;}else unary++;}
  const Q={m,q:lift(q).padEnd(node.w,'4'),c:C};check(Q.q.length===node.w,'physical width exactly witnessed');
  const R=new Map;let cover=0;
  for(const S of node.sub){
   let u=null;
   for(let i=0;i<72;i++)if(S.S>>BigInt(i)&1n){
    const b=1n<<BigInt(i);check(!(BigInt(cover)&b)||false,'disjoint real children');cover=BigInt(cover)|b;
    const r=String(obs(words[i],Q.m,Q.q,Q.c));
    if(u===null)u=r;else check(u===r,'literal-response equality across full actual child');
   }
   check(u!==null&&!R.has(u),'different real child response labels');R.set(u,decode(S));
  }
  check(BigInt(cover)===node.S,'full visible coverage');
  return {Q,R};
 }
 const T=decode(model.t);
 return {T,unary,liftedUnary,nodes,leafCount};
}
function livePlay(T,Z,counters){
 let Q=Z;
 while(Q.Q){
  const a=Q.Q;if(a.m==='G'&&a.q.length===1)counters.unary++;
  const r=String(T.ask(a));Q=Q.R.get(r);check(Q,'true physically observed branch exists');
 }
 return Q.guess===null?zero(T):T.finish(Q.guess);
}
function audit(newSrc,oldSrc,sha,progress){
 const K=getAuthor(newSrc);
 progress('two replayable strategy witnesses recovered');
 const old=seedOnly(oldSrc),treeHash=sha(JSON.stringify(old));
 check(treeHash==='8296001c8607cbbaf98352e4b9c52379f2c5f35cf945005eda668865e249d56b','exact old seed pin');
 progress('old seed exact pin');
 const W=[],H=new Map;
 for(let k=0;k<=9;k++)choose(al.replace(String(k),''),k,s=>{
  if(obs(s,'Y',root)!==4)return;
  perm(s,t=>{
    const a=obs(t,'Y',Y1),b=obs(t,'Y',Y2),J={t,k,s,w:F(9-k),a,b};W.push(J);
    if(k===4){const x=a+'/'+b;if(!H.has(x))H.set(x,[]);H.get(x).push(J);}
  });
 });
 check(W.length===10080&&W.reduce((n,x)=>n+x.w,0)===403200,'all actual r4 ordered worlds');
 const D=new Map(),outputs=[];
 for(const [h,J] of H)if(J.length===72){
   const C=Array.from(al).filter(s=>J.every(t=>t.s.includes(s))).join('');
   const O=Array.from(al).filter(s=>!C.includes(s)&&J.some(t=>t.s.includes(s))).join('');
   check(O==='589'&&(C.length===2||C.length===3),'actual partial support visible roles');
   const model=C.length===3?K.Wk1:K.Wk2,P=suffixCompiler(model,C,J);
   const statsOld=stats(),statsNew=stats(),counters={unary:0};
   for(const V of J){
     const a=tape(V.t,10,0),b=tape(V.t,10,0);
     for(const T of [a,b]){
       check(T.ask({m:'Y',q:root})===4,'true root prefix');
       check(T.ask({m:'Y',q:Y1})===V.a&&T.ask({m:'Y',q:Y2})===V.b,'same literal paid entry');
       check(T.b===7&&T.p===896,'true balance/mask');
     }
     check(old.a==='Y'&&old.q===Y1&&old.next[V.a].a==='Y'&&old.next[V.a].q===Y2,'old handle is same actual prefix');
     const state=old.next[V.a].next[V.b];check(state,'actual old continuation');
     add(statsOld,oldPlay(a,V.t,state),V.w,a);
     add(statsNew,livePlay(b,P.T,counters),V.w,b);
   }
   check(statsNew.score===120*(C.length===3?302:312)&&statsNew.pos===72&&statsNew.wrong===0&&statsNew.zero===0&&statsNew.score>statsOld.score,'complete per-cell exact score/no misses');
   D.set(h,P);
   outputs.push({h,C,statsOld,statsNew,nodes:P.nodes,unary:P.unary,liftedUnary:P.liftedUnary,unaryActions:counters.unary});
 }
 const before=stats(),after=stats(),runtime={unary:0};
 for(const V of W){
    const a=tape(V.t,10,0),b=tape(V.t,10,0);
    check(a.ask({m:'Y',q:root})===4&&b.ask({m:'Y',q:root})===4,'whole r4 root');
    add(before,oldPlay(a,V.t,old),V.w,a);
    let g;
    // The branch controller reads the first result before deciding what second
    // literal query is sent; on long worlds their entire old tree is retained.
    const u=b.ask({m:old.a,q:old.q,c:old.c}),node=old.next[oldKey(old.a,u)];
    if(u>=4)g=oldPlay(b,V.t,node);
    else{
      check(node.a==='Y'&&node.q===Y2,'actual short literal second');
      const v=b.ask({m:node.a,q:node.q,c:node.c}),P=D.get(u+'/'+v);
      if(P)g=livePlay(b,P.T,runtime);else g=oldPlay(b,V.t,node.next[v]);
    }
    add(after,g,V.w,b);
 }
 const oldsum=outputs.reduce((s,x)=>s+x.statsOld.score,0), newSum=outputs.reduce((s,x)=>s+x.statsNew.score,0);
 check(D.size===20&&outputs.reduce((s,x)=>s+x.statsNew.worlds,0)===1440&&outputs.reduce((s,x)=>s+x.statsNew.weight,0)===172800,'exact changed coverage');
 check(oldsum===722160&&newSum===736800&&before.score===1521504&&after.score===1536144,'complete independent comparison');
 check(after.pos===9741&&after.wrong===339&&after.zero===0,'exact original complete r4 outcome counters');
 const gain=after.score-1525800,modular=13255853+gain;
 check(gain===10344&&modular===13266197,'same fixed real root modular arithmetic');
 return {oldsum,newSum,before,after,runtime,outputs,treeHash,gain,modular,canonical:[15442046,21509899],gap:15442046-modular};
}

const authorPolicyConstructors="\nconst K=(function(){\n\nconst W=[];\nconst D='0123456';\nfunction go(s,M){if(s.length===4){W.push({s,M});return;}for(let d=0;d<6;d++)if(!(M>>d&1))go(s+d,M|1<<d);}\ngo('',0);\nconst sorted=(a,b)=>a-b;\nfunction actions(W0,known,generic){\n const O=new Map,R=[];\n let k=4;\n const response=(m,q,c,H)=>{\n if(m==='L'){let d=new Uint8Array(5);for(let x of q){let z=0;for(let i=1;i<=4;i++){let p=d[i];d[i]=H.s[i-1]===x?z+1:Math.max(d[i],d[i-1]);z=p;}}return d[4];}\n if(m==='R'){let z=0;for(let i=0;i<q.length;i++)for(let j=i+2;j<=q.length&&j-i<=4;j++){if(!H.s.includes(q.slice(i,j)))break;z+=1<<(4*(j-i-2));}return z;}\n if(m==='G'){if(q.length===1)return +H.s.startsWith(q);let h=0;for(let i=0;i<Math.min(q.length,k);i++)if(H.s[i]===q[i])h+=i<c?1:5;return h;}\n return [...q].reduce((z,d)=>z+(H.M>>+d&1),0)\n };\n function add(m,q,c){\n let A=new Map;\n for(let i=0;i<W0.length;i++){\n    let r=response(m,q,c,W0[i]);\n    if(!A.has(r))A.set(r,[]);\n    A.get(r).push(i);\n }\n if(A.size<2)return;\n const key=[...A.values()].sort((a,b)=>a[0]-b[0]).map(B=>B.join('.')).join('/');\n if(!O.has(key)||O.get(key).w>q.length)O.set(key,{m,q,c,w:q.length,A:[...A.values()]});\n }\n for(let d of D)add('G',d,0);\n function G(s,l){if(!l){for(let c=1;c<s.length;c++)add('G',s,c);return;}for(let d of D)G(s+d,l-1);}\n for(let n=2;n<=4;n++)G('',n);\n // Relevant fifth-position G only places all active slots in the left part,\n // which has exactly the same partition as swapping the single visible coordinate.\n for(let j=0;j<7**4;j++){\n  let v=j,q='';for(let i=0;i<4;i++){q+=(v%7);v=Math.floor(v/7);}\n  add('G',q+'6',4);\n }\n function Y(s,lo,w){\n  if(w>0)add('Y',s,0);\n  if(w===9)return;\n  for(let d=lo;d<generic.length;d++)Y(s+generic[d],d,w+1);\n }\n Y('',0,0);\n const U=known+generic;\n function ord(q,l){if(q.length>=2){add('L',q,0);add('R',q,0);}if(q.length===l)return;for(let d of U)if(!q.includes(d)||q.length<3)ord(q+d,l);}\n ord('',6);\n return [...O.values()];\n}\n\nconst pc=n=>n.toString(2).replaceAll('0','').length;\nfunction screen(common,generic){\n let P=[...common].reduce((s,d)=>s|1<<+d,0),B=[...generic].reduce((s,d)=>s|1<<+d,0),T=W.filter(t=>(t.M&P)===P&&!(t.M&~(P|B))),A=actions(T,common,generic);\n let Cs=A.map(Q=>({...Q,bb:Q.A.map(I=>I.reduce((s,i)=>s|1n<<BigInt(i),0n))}));\n let id=new Map(T.map((t,i)=>[t.s,i]));\n let widths=Array.from({length:1024},(_,p)=>Array.from({length:10},(_,a)=>{for(let w=a;w<=9;w++)if(!(p>>w&1))return w;return a;}));\n const cache=new Map,memo=new Map;\n let nc=0,np=0;\n function cand(S){\n  if(cache.has(S))return cache.get(S);\n  let H=new Map;\n  for(let Q of Cs){\n   let A=Q.bb.map(m=>m&S).filter(Boolean);if(A.length<2)continue;\n   A.sort((a,b)=>a>b?1:-1);\n   let k=A.join('/');\n   if(!H.has(k)||H.get(k).Q.w>Q.w)H.set(k,{Q,A,N:A.map(pc)});\n  }\n  let V=[...H.values()];cache.set(S,V);return V;\n }\n function solve(S,b,p,d){\n  const n=pc(S),v=Math.max(0,b+1-n);let out={v,S};\n  if(n<=1||b<=1)return out;\n  let key=[S,b,p,d].join('/');if(memo.has(key))return memo.get(key);\n  let V=[];\n  for(let O of cand(S)){\n   let w=widths[p][O.Q.w],f=1+(p>>w&1),bb=b-f;\n   if(bb<=0)continue;\n   if(f===1&&O.A.length===n){out={v:n*bb,O,w,S,sub:O.A.map(S=>({v:bb,S}))};memo.set(key,out);return out;}\n   let U=O.N.reduce((s,n)=>s+(n===1?bb:n*(bb-1)),0);\n   if(U<=out.v)continue;\n   let h=O.N.reduce((s,n)=>s+n*Math.log2(n),0),g=O.N.reduce((s,n)=>s+Math.max(0,bb+1-n),0);\n   V.push({...O,w,bb,U,P:U-0.8*h+0.35*g});\n  }\n  V.sort((a,b)=>b.P-a.P);\n  for(let O of V.slice(0,d===0?18:d===1?4:1)){\n   let sub=O.A.map(S=>solve(S,O.bb,p|1<<O.w,d+1)),v=sub.reduce((s,q)=>s+q.v,0);np++;\n   if(v>out.v)out={v,O,w:O.w,sub,S};\n  }\n  memo.set(key,out);return out;\n }\n let t=solve((1n<<BigInt(T.length))-1n,7,896,0);\n return {common,generic,T,t,n:T.length,actions:Cs.length,v:t.v,root:t.O?[t.O.Q.m,t.O.Q.q,t.O.Q.c,t.O.w]:null,menus:cache.size,states:memo.size,probed:np};\n console.log(JSON.stringify({common,generic,n:T.length,actions:Cs.length,v:t.v,root:t.O?[t.O.Q.m,t.O.Q.q,t.O.Q.c,t.O.w]:null,menus:cache.size,states:memo.size,probed:np}));\n}\n\nconst Wk1=screen('012','345'), Wk2=screen('01','345');\nconsole.log(JSON.stringify([Wk1,Wk2].map(({T,t,...m})=>m)));\nreturn {Wk1,Wk2};\n\n})();";
const oldSeedConstructor="const seed=1;\nconst result=(function(seed){\n'use strict';\nconst alph='0123456789',W=[];\nfor(let k of [4,5]){function go(q,M){if(q.length===k){if(k-(M>>1&1)===4)W.push({q,M,k,w:k===4?120:24});return;}for(let z=0;z<10;z++)if(z!==k&&!(M>>z&1))go(q+z,M|1<<z);}go('',0);}\nif(W.length!==10080)throw Error('posterior');\nlet rng0=seed;const rand=n=>{rng0^=rng0<<13;rng0^=rng0>>>17;rng0^=rng0<<5;return (rng0>>>0)%n},pick=a=>a[rand(a.length)];\nfunction rep(a,n){return a.repeat(n)}\nfunction H(Q,t){const {a,q,c}=Q,m=q.length,k=t.k;if(a==='Y'){let v=0;for(let x of q)v+=t.M>>+x&1;return v;}\n if(a==='G'){let u=0,v=0;for(let i=0;i<Math.min(k,m);i++)if(q[i]===t.q[i]){if(i<c)u++;else v++;}return u*10+v;}\n if(a==='R'){let z=0;for(let l=2;l<=Math.min(m,k);l++)for(let j=0;j+l<=m;j++)if(t.q.includes(q.slice(j,j+l)))z+=1<<(4*(l-2));return z;}\n let D=[0,0,0,0,0,0];for(let x of q){let p=0;for(let i=1;i<=k;i++){let b=D[i];D[i]=x===t.q[i-1]?p+1:Math.max(D[i-1],D[i]);p=b;}}return D[k];\n}\nfunction split(S,Q){const B=new Map();for(let t of S){let z=H(Q,t),a=B.get(z);if(a)a.push(t);else B.set(z,[t]);}return B;}\nconst value=(n,b)=>n===1?b:b<=1?b+1-n:Math.max(b+1-n,n*(b-0.68*Math.log(n)-0.25));\nlet nodes=0;\nfunction solve(S,b,M,d){\n nodes++;const w=S[0].w;let best={p:(b+1-S.length)*w,guess:S[0].q};if(S.length===1||b<=0)return best;\n let k=S[0].k,bank=[],used=new Set();\n const add=(a,q,c=0)=>{let key=a+q+':'+c,m=q.length;if(!used.has(key)&&m>=1&&m<=9&&1+(M>>m&1)<=b){used.add(key);bank.push({a,q,c});}};\n function branch(Q){let A=split(S,Q),nb=b-1-(M>>Q.q.length&1),NM=M|1<<Q.q.length,Z={},score=0;for(let [z,B] of A){let T=solve(B,nb,NM,d+1);score+=T.p;Z[z]=T;}return {p:score,...Q,next:Z};}\n if(d===0)return branch({a:'Y',q:'1111223',c:0});\n if(d===1){\n if(S.some(x=>x.k!==k))throw Error('membership type leak');return branch({a:'Y',q:'0000667'+k,c:0});}\n if(S.some(x=>x.k!==k||x.w!==w))throw Error('mixed after data');\n const mask0=S.reduce((t,x)=>t&x.M,1023),mask1=S.reduce((t,x)=>t|x.M,0);\n const extra=[...alph].filter(x=>(mask0^mask1)>>+x&1);const common=[...alph].filter(x=>mask0>>+x&1);\n const maxm=9;const allow=Array.from({length:maxm},(_,i)=>i+1).filter(m=>1+(M>>m&1)<=b);\n function pad(a,q,c=0){for(let m of allow)if(m>=q.length){if(a==='G'&&m>q.length&&q.length<k)continue;let tail=rep(String(k),m-q.length);add(a,q+tail,c);}}\n function g(q){if(q.length===1)add('G',q,1);else for(let c=1;c<q.length;c++)pad('G',q,c);}\n if(extra.length){let y=extra.map((x,i)=>rep(x,i)).join('');if(y)pad('Y',y);}\n const tries=S.length<6?6:S.length<28?10:S.length<120?16:30;\n for(let i=0;i<tries;i++){\n let t=pick(S),v=pick(S),q=t.q;\n for(let l=k;l>=Math.max(1,k-2);l--)g(q.slice(0,l));\n let G=q.split('').map((x,j)=>rand(4)?x:(v.q[j]||x)).join('');g(G);\n pad('L',q);pad('L',q.split('').reverse().join(''));pad('R',q);\n const z=[...new Set(q+v.q)].join('');\n if(z.length<=9){pad('L',z);pad('L',z.split('').reverse().join(''));}\n const m=pick(allow);if(m===undefined)continue;let R='',L='',Y='';for(let j=0;j<m;j++){R+=pick(q+v.q);L+=j<q.length&&rand(2)?q[j]:pick(q+v.q);Y+=extra.length?pick(extra):pick(q);}\n add('R',R);add('L',L);if(extra.length)add('Y',Y);\n }\n let plans=[];\n for(let Q of bank){let B=split(S,Q);if(B.size<2)continue;let nb=b-1-(M>>Q.q.length&1),p=0;for(let q of B.values())p+=value(q.length,nb);plans.push({p,Q});}\n plans.sort((a,b)=>b.p-a.p);\n for(let {Q} of plans.slice(0,S.length<=2||b<=2?1:d===2?3:1)){let a=branch(Q);if(a.p>best.p)best=a;}\n return best;\n}\nconst T=solve(W,9,1<<9,0);\n";
if(require.main===module){
 const h=x=>require('node:crypto').createHash('sha256').update(x).digest('hex');
 check(h(authorPolicyConstructors)==='eee854fa5c4819014d178ec43e62bd3deb7bc413ab6995ddd4f79c339df1b305'&&h(oldSeedConstructor)==='dc2ffe8d8f2266002965c77c278e069b4a29db802f53ebe494261609954333a1','exact embedded source subsets');
 console.log(JSON.stringify(audit(authorPolicyConstructors,oldSeedConstructor,h,x=>console.error(x))));
}
