'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
function bits(n){let z=0;for(;n;n&=n-1)z++;return z;}
function perm(s,fn,p=''){if(!s.length){fn(p);return;}for(let i=0;i<s.length;i++)perm(s.slice(0,i)+s.slice(i+1),fn,p+s[i]);}
const W=[];perm('0123',x=>W.push(x));const ALL=(1<<24)-1, ids=new Map(W.map((w,i)=>[w,i]));
function trueObs(t,m,q,c=0){
 if(m==='Y'){let S=0;for(const x of q)S+=Number(t.includes(x));return S;}
 if(m==='G'){
   if(q.length===1){check(c===0||c===1,'G1 marker');return Number(t.startsWith(q));}
   check(c>0&&c<q.length,'real G cut');
   let u=0,v=0;for(let i=0;i<Math.min(t.length,q.length);i++)if(t[i]===q[i]){if(i<c)u++;else v++;}
   return [u,v];
 }
 if(m==='R'){
   const v=[];for(let j=q.length;j>=2;j--){let n=0;for(let i=0;i+j<=q.length;i++)n+=Number(t.includes(q.slice(i,i+j)));v.push(n);}return v;
 }
 check(m==='L','mode');
 const v=Array(t.length+1).fill(0);
 for(const x of q){let p=0;for(let i=1;i<=t.length;i++){const hold=v[i];v[i]=x===t[i-1]?p+1:Math.max(v[i],v[i-1]);p=hold;}}
 return v[t.length];
}
function keyObs(o){return Array.isArray(o)?o.join(','):String(o);}
function oldReply(m,o){
 if(m==='G')return Array.isArray(o)?10*o[0]+o[1]:o;
 if(m==='R'){let z=0;for(let i=0;i<o.length;i++)z+=o[o.length-1-i]*16**i;return z;}
 return o;
}
const tailFeatures=new Map;
for(const t of W)for(let k=2;k<=4;k++)for(let i=0;i+k<=4;i++)tailFeatures.set(t.slice(i,i+k),null);
for(const [q] of tailFeatures)tailFeatures.set(q,W.flatMap((t,i)=>t.includes(q)?[i]:[]));
const powers=[0,0,1,16,256];
const pmap=W.map(name=>W.map(t=>1<<ids.get(Array.from(t,x=>name[+x]).join(''))));
const O=new Map, levels={};
let mapped=0,probes=0,rwords=0,lwords=0;
function partitionKey(A){return A.slice().sort((a,b)=>a-b).join(',');}
function actualGroups(m,q,c){
 let A=new Map;
 for(let i=0;i<24;i++){
   const k=keyObs(trueObs(W[i],m,q,c));
   A.set(k,(A.get(k)||0)|1<<i);
 }
 return [...A.values()];
}
function bankAdd(A,m,q,c,unary=false){
 if(A.length<=1)return;
 const key=partitionKey(A);
 const R=O.get(key)||{v:A.slice().sort((a,b)=>a-b),min:null,nonUnary:null};
 const s={m,q,c,w:q.length};
 if(!R.min||s.w<R.min.w)R.min=s;
 if(!unary&&(!R.nonUnary||s.w<R.nonUnary.w))R.nonUnary=s;
 O.set(key,R);
}
function qAll(k,base,emit,p=''){if(p.length===k){emit(p);return;}for(const x of base)qAll(k,base,emit,p+x);}
for(let w=1;w<=5;w++){
 qAll(Math.min(w,4),'01234',p=>{
  const q=p.padEnd(w,'4');
  if(w===1){bankAdd(actualGroups('G',q,0),'G',q,0,true);return;}
  for(let c=1;c<w;c++)bankAdd(actualGroups('G',q,c),'G',q,c);
 });
}
levels.G=O.size;
const reps=[new Map,new Map];
function canonicalAdd(A,m,q){
 if(A.length<=1)return;
 const M=reps[m==='L'?0:1],k=partitionKey(A);
 if((M.get(k)||Infinity)<=q.length)return;M.set(k,q.length);
 const by=A.map(B=>{let u=[];for(let t=B;t;t&=t-1)u.push(31-Math.clz32(t&-t));return u;});
 for(let i=0;i<24;i++){
   const V=by.map(B=>B.reduce((s,j)=>s|pmap[i][j],0));
   const r=Array.from(q,x=>x==='4'?'4':W[i][+x]).join('');
   bankAdd(V,m,r,0);mapped++;
 }
}
function march(q,n,m,visit){
 if(q.length>=2)visit(q);
 if(q.length===9)return;
 for(let i=0;i<=Math.min(3,n);i++)march(q+i,Math.max(n,i+1),m,visit);
 if(m==='R'&&!q.endsWith('4'))march(q+'4',n,m,visit);
}
march('',0,'L',q=>{lwords++;canonicalAdd(actualGroups('L',q,0),'L',q);});
levels.GL=O.size;
march('',0,'R',q=>{
 rwords++;let r=new Uint16Array(24);
 for(let k=2;k<=4;k++)for(let i=0;i+k<=q.length;i++){
  const L=tailFeatures.get(q.slice(i,i+k));if(L)for(const l of L)r[l]+=powers[k];
 }
 let A=new Map;for(let i=0;i<24;i++)A.set(r[i],(A.get(r[i])||0)|1<<i);
 canonicalAdd([...A.values()],'R',q);
});
levels.GLR=O.size;
check(levels.G===1828&&levels.GL===7150&&levels.GLR===90314,'physical query family counts including real unary G');
const histogram={},oldWidth={},delta=[];
for(const [k,o] of O){
 const w=o.min.w,v=o.nonUnary.w;histogram[w]=(histogram[w]||0)+1;oldWidth[v]=(oldWidth[v]||0)+1;
 if(w!==v)delta.push([o.min,o.nonUnary]);
}
check(delta.length===4&&delta.every(([q,r])=>q.w===1&&r.w===2),'four corrected min physical width thresholds only');
// Independently validate literal padding and partition against a stride sample in each family.
function lift(Q,w){
 if(Q.m==='G'&&Q.w===1&&w>1)return {m:'G',q:Q.q.padEnd(w,'4'),c:1};
 return {m:Q.m,q:Q.q.padEnd(w,'4'),c:Q.c};
}
let lifts=0;
for(const o of O.values()){
 if(((probes++)%221)!==0&&o.min.w!==1)continue;
 for(let w=o.min.w;w<=9;w++){
   const {m,q,c}=lift(o.min,w);check(partitionKey(actualGroups(m,q,c))===partitionKey(o.v),'actual upward-width semantic cell checked');lifts++;
 }
}
function lowbit(S){return 31-Math.clz32(S&-S);}
function widths(w,p,all){
 const ws=[];for(let z=w;z<=9;z++)if(!(p&1<<z)){ws.push(z);if(!all)return ws;}
 if(!ws.length||all){for(let z=w;z<=9;z++)if(p&1<<z){ws.push(z);break;}}
 return ws;
}
function makeSolver(unary,all=false){
 const C=[...O.values()].map(({v,min,nonUnary})=>({v,q:unary?min:nonUnary})).sort((a,b)=>a.q.w-b.q.w);
 const tables=new Map,states=new Map;let cutoffs=0,shortcut=0;
 function menu(S){
  if(tables.has(S))return tables.get(S);
  const K=new Map;
  for(const a of C){
   let B=[];for(const j of a.v){const t=j&S;if(t)B.push(t);}
   if(B.length<2)continue;
   const k=partitionKey(B);if(!K.has(k))K.set(k,{q:a.q,B,ones:B.filter(v=>!(v&(v-1))).length});
  }
  const X=[...K.values()];tables.set(S,X);return X;
 }
 function solve(S,b,p){
  const n=bits(S),s=Math.max(0,b+1-n);
  let best={z:s,g:s>0?lowbit(S):-1};
  if(n<=1||b<=1)return best;
  const k=S+'/'+b+'/'+p;if(states.has(k))return states.get(k);
  // A fresh injective action attains the unconditional post-query upper bound.
  for(const q of C){
   const w=widths(q.q.w,p,false)[0];if(p&1<<w)break;
   const B=q.v.map(t=>t&S).filter(Boolean);
   if(B.length===n){
    shortcut++;best={z:n*(b-1),q:q.q,w,C:B.map(t=>[t,{z:b-1,g:lowbit(t)}])};states.set(k,best);return best;
   }
  }
  const queue=[];
  for(const q of menu(S))for(const w of widths(q.q.w,p,all)){
    const c=p&1<<w?2:1,bb=b-c;if(bb<=0)continue;
    const H=n*(bb-1)+q.ones;if(H>best.z)queue.push({q,w,H,bb});
  }
  queue.sort((a,b)=>b.H-a.H||a.w-b.w);
  for(const {q,w,H,bb} of queue){
   if(H<=best.z){cutoffs++;break;}
   let score=0,V=[];
   for(const B of q.B){const z=solve(B,bb,p|1<<w);score+=z.z;V.push([B,z]);}
   if(score>best.z)best={z:score,q:q.q,w,C:V};
  }
  states.set(k,best);return best;
 }
 return {solve,stats:()=>({states:states.size,menus:tables.size,cutoffs,shortcut})};
}
function tape(t,b,p){
 let n=0,s=0,zeroQ=0;
 function ask({m,q,c=0}){check(!s&&/^[0-9]{1,9}$/.test(q),'physical question before S');
    const F=1<<q.length,f=p&F?2:1;if(!b)zeroQ++;b=Math.max(0,b-f);p|=F;n++;return trueObs(t,m,q,c);}
 function finish(q){check(!s&&/^[0-9]*$/.test(q),'explicit legal S');s++;
   return q===t?(b>0?['pos',b]:['zero',0]):['wrong',-1];}
 return {ask,finish,get b(){return b;},get p(){return p;},get stats(){return {n,s,zeroQ};}};
}
function zero(T){
 while(T.b)T.ask({m:'Y',q:'0'});
 const S=[];
 for(const a of '0123456789')if(T.ask({m:'Y',q:a})){
   let i=0;while(i<S.length&&T.ask({m:'L',q:S[i]+a})===2)i++;S.splice(i,0,a);
 }
 const f=T.finish(S.join(''));check(f[0]==='zero','active zero S');return f;
}
function F(k){let n=1;for(let i=1;i<=k;i++)n*=i;return n;}
function supports(s,n,doIt,a=''){
 if(!n){doIt(a);return;}
 for(let i=0;i<=s.length-n;i++)supports(s.slice(i+1),n-1,doIt,a+s[i]);
}
const base='023456789',ALLT=[];
for(let k=0;k<=9;k++)supports('0123456789'.replace(String(k),''),k,s=>{
 if(trueObs(s,'Y',base)!==4)return;
 perm(s,t=>ALLT.push({t,s,k,w:F(9-k)}));
});
ALLT.sort((a,b)=>a.k-b.k||(a.t<b.t?-1:a.t>b.t?1:0));
check(ALLT.length===10080&&ALLT.reduce((r,x)=>r+x.w,0)===403200,'all actual r4 legal targets, no oracle');
function summary(){return {score:0,pos:0,wrong:0,zero:0,worlds:0,weight:0,tapes:0,S:0};}
function add(A,r,W,T){check(T.stats.s===1,'one literal S');A[r[0]]++;A.score+=r[1]*W;A.worlds++;A.weight+=W;A.tapes+=T.stats.n;A.S+=T.stats.s;}
function projected(q,d,z){
 return {m:q.m,c:q.c,q:Array.from(q.q,x=>x==='4'?z:d[+x]).join('')};
}
function suffix(T,d,V,R){
 const z=Array.from('0123456789').find(x=>!d.includes(x));
 if(!V.q)return V.g<0?zero(T):T.finish(Array.from(W[V.g],x=>d[+x]).join(''));
 const Q=projected(lift(V.q,V.w),d,z),key=keyObs(T.ask(Q)),next=[];
 for(const [B,YY] of V.C){
    const t=Array.from(W[lowbit(B)],x=>d[+x]).join('');
    const o=keyObs(trueObs(t,Q.m,Q.q,Q.c));
    if(o===key)next.push(YY);
 }
 check(next.length===1,'dispatch suffix only on actual public reply');
 return suffix(T,d,next[0],R);
}
function seedOnly(src){return new Function(src+'return T; })(seed); return result;')();}
function oldPlay(T,t,Z){
 while(Z.a){
  const x=T.ask({m:Z.a,q:Z.q,c:Z.c});
  Z=Z.next[oldReply(Z.a,x)];check(Z,'real legacy label existed');
 }
 return Z.guess==null?zero(T):T.finish(Z.guess);
}
function audit(seed,sha){
 const kernel=makeSolver(true),S=kernel.solve(ALL,7,896);
 let native=summary();
 for(const t of W){const T=tape(t,7,896);const r=suffix(T,'0123',S);add(native,r,1,T);}
 const native2=kernel.solve((1<<ids.get('0123'))|(1<<ids.get('1023')),2,1020);
 const forbidden2=makeSolver(false).solve((1<<ids.get('0123'))|(1<<ids.get('1023')),2,1020);
 console.log(JSON.stringify({checkpoint:'native',native,first:lift(S.q,S.w),stats:kernel.stats(),counterexample:[native2.z,forbidden2.z]}));
 check(native.score===S.z&&native2.z===2&&forbidden2.z===1,'real unary width effect');
 const OLD=seedOnly(seed),treeLen=JSON.stringify(OLD).length, treeHash=sha(JSON.stringify(OLD));
 const data=new Map(),rows=[];
 function scan(T,I,b,p,path=[]){
  if(I.length>1&&I.every(a=>a.k===4&&a.s===I[0].s)){
     const d=I[0].s;
     const S=I.reduce((s,{t})=>s|1<<ids.get(Array.from(t,x=>d.indexOf(x)).join('')),0);
     const N=kernel.solve(S,b,p),R={d,S,b,p,N};
     let before=summary(),after=summary();
     for(const a of I){
       data.set(a.t,{start:T,...R,path});
       const A=tape(a.t,b,p),B=tape(a.t,b,p);
       add(before,oldPlay(A,a.t,T),a.w,A);add(after,suffix(B,d,N),a.w,B);
     }
     check(after.score===120*N.z,'world-by-world new known-support Bellman replay');
     rows.push({...R,N:undefined,value:N.z,n:I.length,before,after,path});
     return;
  }
  if(!T.a)return;
  const B=new Map,f=p&1<<T.q.length?2:1;
  for(const w of I){const r=oldReply(T.a,trueObs(w.t,T.a,T.q,T.c));if(!B.has(r))B.set(r,[]);B.get(r).push(w);}
  for(const [r,J] of B){
   check(T.next[r],'existing real branch');
   scan(T.next[r],J,Math.max(0,b-f),p|1<<T.q.length,[...path,[T.a,T.q,T.c,r]]);
  }
 }
 scan(OLD,ALLT,9,512);
 const wholeOld=summary(),wholeNew=summary();
 for(const w of ALLT){
  const a=tape(w.t,10,0),b=tape(w.t,10,0);
  check(a.ask({m:'Y',q:base})===4&&b.ask({m:'Y',q:base})===4,'same genuine root');
  add(wholeOld,oldPlay(a,w.t,OLD),w.w,a);
  let f;const R=data.get(w.t);
  if(!R)f=oldPlay(b,w.t,OLD);
  else{
   let Z=OLD;
   for(const [m,q,c,label] of R.path){
      check(Z.a===m&&Z.q===q&&Z.c===c,'preserved exact old pre-entry sequence');
      const x=oldReply(m,b.ask({m,q,c}));check(x===label,'whole replacement triggers only on real path');Z=Z.next[x];
   }
   check(Z===R.start&&b.b===R.b&&b.p===R.p,'conditioned exact real state');
   f=suffix(b,R.d,R.N);
  }
  add(wholeNew,f,w.w,b);
 }
 const mesh=rows.reduce((r,a)=>{r[a.n]=(r[a.n]||0)+1;return r;},{});
 check(rows.length===57&&data.size===334&&mesh[2]===47&&mesh[24]===10,'actual first known-four support scan');
 check(wholeOld.score===1521504,'frozen actual legacy whole-r4 score');
 return {native,first:lift(S.q,S.w),v:S.z,levels,histogram,oldWidth,delta,lifts,mapped,rwords,lwords,unaryExample:[native2.z,forbidden2.z],treeLen,treeHash,rows,mesh,wholeOld,wholeNew,stats:kernel.stats()};
}

const oldPolicyConstructor="const seed=1;\nconst result=(function(seed){\n'use strict';\nconst alph='0123456789',W=[];\nfor(let k of [4,5]){function go(q,M){if(q.length===k){if(k-(M>>1&1)===4)W.push({q,M,k,w:k===4?120:24});return;}for(let z=0;z<10;z++)if(z!==k&&!(M>>z&1))go(q+z,M|1<<z);}go('',0);}\nif(W.length!==10080)throw Error('posterior');\nlet rng0=seed;const rand=n=>{rng0^=rng0<<13;rng0^=rng0>>>17;rng0^=rng0<<5;return (rng0>>>0)%n},pick=a=>a[rand(a.length)];\nfunction rep(a,n){return a.repeat(n)}\nfunction H(Q,t){const {a,q,c}=Q,m=q.length,k=t.k;if(a==='Y'){let v=0;for(let x of q)v+=t.M>>+x&1;return v;}\n if(a==='G'){let u=0,v=0;for(let i=0;i<Math.min(k,m);i++)if(q[i]===t.q[i]){if(i<c)u++;else v++;}return u*10+v;}\n if(a==='R'){let z=0;for(let l=2;l<=Math.min(m,k);l++)for(let j=0;j+l<=m;j++)if(t.q.includes(q.slice(j,j+l)))z+=1<<(4*(l-2));return z;}\n let D=[0,0,0,0,0,0];for(let x of q){let p=0;for(let i=1;i<=k;i++){let b=D[i];D[i]=x===t.q[i-1]?p+1:Math.max(D[i-1],D[i]);p=b;}}return D[k];\n}\nfunction split(S,Q){const B=new Map();for(let t of S){let z=H(Q,t),a=B.get(z);if(a)a.push(t);else B.set(z,[t]);}return B;}\nconst value=(n,b)=>n===1?b:b<=1?b+1-n:Math.max(b+1-n,n*(b-0.68*Math.log(n)-0.25));\nlet nodes=0;\nfunction solve(S,b,M,d){\n nodes++;const w=S[0].w;let best={p:(b+1-S.length)*w,guess:S[0].q};if(S.length===1||b<=0)return best;\n let k=S[0].k,bank=[],used=new Set();\n const add=(a,q,c=0)=>{let key=a+q+':'+c,m=q.length;if(!used.has(key)&&m>=1&&m<=9&&1+(M>>m&1)<=b){used.add(key);bank.push({a,q,c});}};\n function branch(Q){let A=split(S,Q),nb=b-1-(M>>Q.q.length&1),NM=M|1<<Q.q.length,Z={},score=0;for(let [z,B] of A){let T=solve(B,nb,NM,d+1);score+=T.p;Z[z]=T;}return {p:score,...Q,next:Z};}\n if(d===0)return branch({a:'Y',q:'1111223',c:0});\n if(d===1){\n if(S.some(x=>x.k!==k))throw Error('membership type leak');return branch({a:'Y',q:'0000667'+k,c:0});}\n if(S.some(x=>x.k!==k||x.w!==w))throw Error('mixed after data');\n const mask0=S.reduce((t,x)=>t&x.M,1023),mask1=S.reduce((t,x)=>t|x.M,0);\n const extra=[...alph].filter(x=>(mask0^mask1)>>+x&1);const common=[...alph].filter(x=>mask0>>+x&1);\n const maxm=9;const allow=Array.from({length:maxm},(_,i)=>i+1).filter(m=>1+(M>>m&1)<=b);\n function pad(a,q,c=0){for(let m of allow)if(m>=q.length){if(a==='G'&&m>q.length&&q.length<k)continue;let tail=rep(String(k),m-q.length);add(a,q+tail,c);}}\n function g(q){if(q.length===1)add('G',q,1);else for(let c=1;c<q.length;c++)pad('G',q,c);}\n if(extra.length){let y=extra.map((x,i)=>rep(x,i)).join('');if(y)pad('Y',y);}\n const tries=S.length<6?6:S.length<28?10:S.length<120?16:30;\n for(let i=0;i<tries;i++){\n let t=pick(S),v=pick(S),q=t.q;\n for(let l=k;l>=Math.max(1,k-2);l--)g(q.slice(0,l));\n let G=q.split('').map((x,j)=>rand(4)?x:(v.q[j]||x)).join('');g(G);\n pad('L',q);pad('L',q.split('').reverse().join(''));pad('R',q);\n const z=[...new Set(q+v.q)].join('');\n if(z.length<=9){pad('L',z);pad('L',z.split('').reverse().join(''));}\n const m=pick(allow);if(m===undefined)continue;let R='',L='',Y='';for(let j=0;j<m;j++){R+=pick(q+v.q);L+=j<q.length&&rand(2)?q[j]:pick(q+v.q);Y+=extra.length?pick(extra):pick(q);}\n add('R',R);add('L',L);if(extra.length)add('Y',Y);\n }\n let plans=[];\n for(let Q of bank){let B=split(S,Q);if(B.size<2)continue;let nb=b-1-(M>>Q.q.length&1),p=0;for(let q of B.values())p+=value(q.length,nb);plans.push({p,Q});}\n plans.sort((a,b)=>b.p-a.p);\n for(let {Q} of plans.slice(0,S.length<=2||b<=2?1:d===2?3:1)){let a=branch(Q);if(a.p>best.p)best=a;}\n return best;\n}\nconst T=solve(W,9,1<<9,0);\n";
if(require.main===module){
 const crypto=require('node:crypto'),hash=s=>crypto.createHash('sha256').update(s).digest('hex');
 check(hash(oldPolicyConstructor)==='dc2ffe8d8f2266002965c77c278e069b4a29db802f53ebe494261609954333a1','exact embedded constructor extracted from the older clean author source');
 console.log(JSON.stringify(audit(oldPolicyConstructor,hash)));
}
