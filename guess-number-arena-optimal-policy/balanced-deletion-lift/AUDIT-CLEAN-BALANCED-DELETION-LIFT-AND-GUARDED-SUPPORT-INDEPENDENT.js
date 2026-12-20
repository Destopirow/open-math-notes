'use strict';
// Pure static order/feedback calculations. No score-tree optimization or data inputs.
const NAMES='0123456789', facts=[1];for(let i=1;i<=9;i++)facts.push(i*facts[i-1]);
function literal(m,q,c,t){
  if(!/^[0-9]{1,9}$/.test(q))throw Error('illegal physical literal '+q);
  if(m==='Y'){let y=0;for(let x of q)y+=Number(t.indexOf(x)!==-1);return y;}
  if(m==='G'){
   if(q.length===1)return t.startsWith(q)?(c===1?10:1):0;
   if(!Number.isInteger(c)||c<1||c>=q.length)throw Error('invalid G cut');
   let v=0;for(let j=0;j<q.length;j++)if(q[j]===t[j])v+=j<c?10:1;return v;
  }
  if(m==='L'){
   const a=[];for(let x of q){const i=t.indexOf(x);if(i>=0)a.push(i);}
   const x=Array(a.length).fill(1);let best=0;
   for(let i=0;i<a.length;i++){for(let j=0;j<i;j++)if(a[j]<a[i])x[i]=Math.max(x[i],x[j]+1);best=Math.max(best,x[i]);}
   return best;
  }
  if(m==='R'){
   let ans=[];
   for(let w=2;w<=q.length;w++){let x=0;for(let j=0;j+w<=q.length;j++)x+=+(t.indexOf(q.slice(j,j+w))>=0);ans.push(x);}
   return ans;
  }
  throw Error('bad physical mode');
}
function engine(t,omit=9){
 const state={b:10,mask:0};let active=false,steps=0;
 function ask(m,q,c=0){
  if(active||++steps>200)throw Error('bad termination/trajectory');
  const w=q.length, cost=state.mask&(1<<w)?2:1, z=literal(m,q,c,t);
  state.mask|=1<<w;state.b=Math.max(0,state.b-cost);
  return z;
 }
 function submit(q){
  if(active||typeof q!=='string'||!/^[0-9]*$/.test(q))throw Error('bad S');
  active=true;const yes=q===t;
  return {weight:facts[9-t.length],points:yes?state.b:-1,status:yes?(state.b>0?0:2):1,balance:state.b};
 }
 function zero(known){
  while(state.b>0)ask('Y','0');
  const ns=known===undefined?[...NAMES].filter(x=>ask('Y',x)===1):[...known],
        a=[];
  for(const d of ns){let i=0;while(i<a.length&&ask('L',a[i]+d)===2)i++;a.splice(i,0,d);}
  const x=submit(a.join(''));if(x.status!==2)throw Error('wrong or nonzero active zero fallback');
  return x;
 }
 const r=ask('Y',[...NAMES].filter(x=>Number(x)!==omit).join(''));
 if(state.b!==9||state.mask!==512)throw Error('wrong literal root debit');
 return {r,ask,submit,zero,state};
}
function perms(s,remaining,k,fn){
 if(s.length===k){fn(s);return;}
 for(let i=0;i<remaining.length;i++)perms(s+remaining[i],remaining.slice(0,i)+remaining.slice(i+1),k,fn);
}
function tally(){
 return {n:0,mass:0,value:0,counts:[0,0,0],by:{}};
}
function add(A,x,k){
 A.n++;A.mass+=x.weight;A.value+=x.points*x.weight;A.counts[x.status]++;
 const b=A.by[k]??=[0,0,0,0,0];b[0]+=x.points*x.weight;b[1]++;b[2+x.status]++;
}
function longOrder(plan,W,known,d,codec,e){
 let node=plan;
 while(node.Q){
  const [m,q,c]=node.Q,w=q.map(i=>known[i]).join('').padEnd(node.w,d);
  let y=e.ask(m,w,c);
  if(m==='R'){
   if(y.slice(q.length-1).some(Boolean))throw Error('real R paid suffix has nonzero extra coordinates');
   y=codec[q.length].get(y.slice(0,q.length-1).join(','));
  }
  node=node.B.get(y);if(!node)throw Error('no real ordered-child label');
 }
 return node.g===-1?e.zero(known):e.submit([...W[node.g]].map(i=>known[Number(i)]).join(''));
}


const ALL='0123456789', A='017', D='234569', DECK='012345679';
const R=[...D], legal=t=>{const s=[...t].filter(x=>A.includes(x)).join('');return s==='170'||s==='701';};
const sans=(t,x)=>t.replace(x,''), del=(t,j)=>t.slice(0,j)+t.slice(j+1);
const maj=(t)=>[...t].reduce((z,x,i)=>z+(i&&t[i-1]>x?i:0),0);
const dig=(r)=>Array.from({length:10},(_,i)=>Number(i));
const cards=n=>Array.from({length:n},(_,i)=>i);
const sums=x=>x.reduce((s,n)=>s+n,0);
const packet=(M,k)=>{if(!M.has(k))M.set(k,0);M.set(k,M.get(k)+1);};
function insertion(){
 const counts=[];
 for(let n=2;n<=7;n++){
  let ok=0;for(let x of ALL.slice(0,n))perms('',sans(ALL.slice(0,n),x),n-1,t=>{
   const u=new Set(cards(n).map(j=>maj(t.slice(0,j)+x+t.slice(j))%n));
   if(u.size!==n)throw Error('arbitrary inserted symbol increments');
   ok++;
  });counts.push([n,ok]);
 }
 return counts;
}
function Lcore(u,q){
 // Longest chains of matching occurrence pairs, not a row/column recurrence.
 const prev=[];let top=0, common=0;
 for(let j=0;j<q.length;j++){
  const d=q[j], i=u.indexOf(d);if(i<0)continue;
  let k=0, mask=0;
  for(let z of prev)if(z.i<i){
   if(z.k>k){k=z.k;mask=z.mask;}else if(z.k===k)mask&=z.mask;
  }
  k++;mask|=1<<Number(d);
  prev.push({i,k,mask});
  if(k>top){top=k;common=mask;}else if(k===top)common&=mask;
 }
 return [top,common];
}
function compiled(u,m,q,c=0){
 if(!/^[0-9]{1,9}$/.test(q)||m==='G'&&q.length>1&&(c<1||c>=q.length))throw Error('illegal physical query');
 if(m==='Y'){const g=literal('Y',q,0,u);return R.map(d=>g-[...q].filter(x=>x===d).length);}
 if(m==='L'){const [z,C]=Lcore(u,q);return R.map(d=>z-(C>>Number(d)&1));}
 if(m==='G'){
  const v=[literal(m,q,c,u.slice(1))];
  for(let i=0;i<u.length-1;i++){
   const tt=Number(q[i]===u[i])-Number(q[i]===u[i+1]);
   v.push(v[i]+tt*(q.length===1?1:i<c?10:1));
  }
  return R.map(d=>v[u.indexOf(d)]);
 }
 if(m!=='R')throw Error('wrong mode');
 const O=R.map(()=>cards(q.length-1).map(()=>0));
 for(let ell=2;ell<=q.length;ell++)for(let j=0;j+ell<=q.length;j++){
  const k=[...q.slice(j,j+ell)].map(d=>u.indexOf(d));
  if(k[0]<0||k.slice(1).some((v,i)=>v<=k[i]))continue;
  const span=k.at(-1)-k[0]+1;
  if(span>ell+1)continue;
  for(let [i,d] of R.entries()){
   const h=u.indexOf(d);
   if(span===ell?(h<k[0]||h>k.at(-1)):(h>k[0]&&h<k.at(-1)&&!k.includes(h)))O[i][ell-2]++;
  }
 }
 return O;
}
function physicalWorlds(){
 const S=[];
 for(let b=0;b<1024;b++){
  const Q=[...ALL].filter((_,i)=>b>>i&1).join(''),k=Q.length;
  if(k>9||Q.includes(String(k))||literal('Y','023456789',0,Q)!==7)continue;
  S.push({Q,k});
 }
 const out=R.map(()=>new Set()), x={short:0,long:0,anchor:0};
 for(let a of S)perms('',a.Q,a.k,t=>{
  const lex=literal('L','1701',0,t)===3, structural=t.length===8&&legal(t)&&[...A].every(v=>t.includes(v));
  if(lex!==structural)throw Error('fixture cannot be described entirely by actual anchor law');
  if(t.length===7)x.short++;else x.long++;
  if(lex){const d=R.findIndex(v=>!t.includes(v));if(d<0||R.filter(v=>!t.includes(v)).length!==1)throw Error('not one hole');out[d].add(t);x.anchor++;}
 });
 return {out,x};
}
function checked(b,m,q,c,t){
 const [p,M]=b,f=1+Number(!!(M&(1<<q.length)));
 return {reply:literal(m,q,c,t),b:p-f,p:M|(1<<q.length)};
}
function fixture(){
 const {out:worlds,x}=physicalWorlds(), decks=[], zones=Array(9).fill(0);
 perms('',DECK,9,u=>{if(legal(u)){const m=maj(u)%9;zones[m]++;if(m===0)decks.push(u);}});
 if(zones.some(x=>x!==13440))throw Error('deck class sizes');
 const seen=R.map(()=>new Set()), joint=new Map(), part={};
 const examples=[['R','2332172',0],['R','017019',0],['R','017017018',0],['G','2',0],['G','783940756',8],['L','151515153',0],['Y','999889991',0]];
 for(const u of decks){
  const first=compiled(u,'L','72'), second={1:compiled(u,'G','222222',2),2:compiled(u,'Y','455669')}, third=compiled(u,'R','2332172');
  const C=examples.map(z=>compiled(u,...z));
  for(let i=0;i<R.length;i++){
   const d=R[i],t=sans(u,d);
   if(!worlds[i].has(t)||seen[i].has(t))throw Error('not exact one-hole fibre');seen[i].add(t);
   let v=checked([10,0],'Y','023456789',0,t);
   if(v.reply!==7||v.b!==9||v.p!==512)throw Error('real root history');
   v=checked([v.b,v.p],'L','1701',0,t);
   if(v.reply!==3||v.b!==8||v.p!==528)throw Error('real lane');
   v=checked([v.b,v.p],'L','72',0,t);const a=v.reply;
   if(![1,2].includes(a)||a!==first[i]||v.b!==7)throw Error('real L split');
   v=a===1?checked([v.b,v.p],'G','222222',2,t):checked([v.b,v.p],'Y','455669',0,t);const b=v.reply;
   if(b!==second[a][i]||v.b!==6)throw Error('real shared G/Y split');
   v=checked([v.b,v.p],'R','2332172',0,t);
   if(v.reply.join()!==third[i].join()||v.b!==5||v.p!==724)throw Error('real R split');
   packet(joint,[d,a,b,v.reply.slice().reverse().join(',')].join(':'));part[a]=(part[a]??0)+1;
   for(let j=0;j<examples.length;j++){
    const p=literal(...examples[j],t), z=C[j][i];if(JSON.stringify(p)!==JSON.stringify(z))throw Error('physical readout mismatch on boundary fixture');
   }
  }
 }
 if(seen.some((v,i)=>v.size!==13440||v.size!==worlds[i].size)||joint.size!==71||x.anchor!==80640)throw Error('wrong actual counts');
 return {hist:Object.fromEntries([...joint].sort()),parts:part,counts:x,residues:zones,targets:seen.map(s=>s.size),extraCommonReadouts:examples.length,signatures:joint.size,maskFinal:724,balanceFinal:5};
}
function conditional(){
 const A='012', t=[...A].map(d=>sans(A,d)+'4');
 const cell=t.map(()=>[]), h=t.map(()=>[0,0,0]);const costs=new Set;
 for(const [i,s] of t.entries())perms('',s,3,u=>{
  let b=[10,0];for(let [m,q,e] of [['Y','012345678',3],['Y','9',0],['Y','012',2],['Y','4',1]]){
   const r=checked(b,m,q,0,u);if(r.reply!==e)throw Error('conditional prior not literal');b=[r.b,r.p];
  }
  const v=checked(b,'G','012',1,u);
  if(v.reply===0){const z=checked([v.b,v.p],'L','1040',0,u);h[i][z.reply-1]++;cell[i].push(u);costs.add([b[0],v.b,z.b].join());}
 });
 const bayes=sums(cards(3).map(i=>Math.max(...h.map(x=>x[i]))));
 if(bayes!==7||cell.some(x=>x.length!==3)||h.map(x=>x.join()).join(';')!=='2,1,0;0,3,0;0,1,2'||costs.size!==1)throw Error('bad conditional counterexample');
 return {cell,h,correct:bayes,total:9,costs:[...costs]};
}

function comb(S,r,f){
 const A=[];
 function go(j){if(A.length===r){f(A.slice());return;}for(let i=j;i<=S.length-(r-A.length);i++){A.push(S[i]);go(i+1);A.pop();}}
 go(0);
}
function anchorCap(){
 const K=8, WIDTH=90, P=[], T=[];
 perms('','01234',5,t=>T.push(t));
 comb(cards(K),3,H=>P.push({H,F:cards(K).filter(x=>!H.includes(x))}));
 const cache=new Map();
 function get(m,left){
  const key=m*6+left;if(cache.has(key))return cache.get(key);
  const a=cards(5).map((_,i)=>m>>(3*i)&7),H=new Uint8Array(WIDTH);
  for(let t of T){
   let z=0;for(let i=0;i<5;i++)if(+t[i]===a[i])z+=i<left?10:1;H[z]++;
  }
  const act=[...H.entries()].filter(x=>x[1]);
  if(sums(act.map(x=>x[1]))!==120)throw Error('wrong residual permutations');
  cache.set(key,act);return act;
 }
 function obs(q,c){
  const L=Array.from({length:6},()=>new Uint16Array(WIDTH));
  for(let {H,F} of P){
   let a=0,b=0,left=F.filter(x=>x<c).length;
   for(let j=0;j<3;j++){
    const p=H[j], w=p<c?10:1;
    if(q[p]===[6,7,8][j])a+=w;
    if(q[p]===[7,8,6][j])b+=w;
   }
   for(let d=0;d<6;d++){
    const vals=new Int8Array(6).fill(-1);let n=0,key=0;
    for(let i=0;i<F.length;i++){
     const x=q[F[i]];let v=7;
     if(x!==undefined&&x<6&&x!==d){if(vals[x]<0)vals[x]=n++;v=vals[x];}
     key|=v<<(3*i);
    }
    const group=get(key,left),h=L[d];
    for(let [x,z] of group){h[x+a]+=z;h[x+b]+=z;}
   }
  }
  if(L.some(h=>sums([...h])!==13440))throw Error('wrong all G numerator mass');
  let right=0;for(let i=0;i<WIDTH;i++)right+=Math.max(L[0][i],L[1][i],L[2][i],L[3][i],L[4][i],L[5][i]);
  return {right,L};
 }
 const R=[];
 for(let m of [7,8]){
  const o={m,words:0,cuts:0,best:0,arg:null,ties:0};
  function scan(q){
   o.words++;for(let c=1;c<q.length;c++){
    const {right,L}=obs(q,c);o.cuts++;
    if(right>o.best){o.best=right;o.arg={q:q.slice(),c,h:L.map(h=>Object.fromEntries([...h.entries()].filter(([x,n])=>n)))};o.ties=0;}
    if(right===o.best)o.ties++;
   }
  }
  // With no repeated generic, place the 1 or 2 non-generic slots first.
  // Optional-name order is canonical by first occurrence.
  comb(cards(m),m-6,B=>{
   for(let x=6;x<10;x++)for(let y=6;y<10;y++){
    if(B.length===1&&y!==6||x===9&&(B.length===1||y===9))continue;
    let j=0;scan(cards(m).map(i=>i===B[0]?x:i===B[1]?y:j++));
   }
  });
  // A repeated generic and a true anchor at width eight: choose the two
  // occurrences amongst the seven optional rows, then insert the anchor.
  if(m===8){
   comb(cards(7),2,B=>{
    let j=0,d=-1;
    const z=cards(7).map(i=>i===B[1]?d:i===B[0]?(d=j++):j++);
    for(let i=0;i<8;i++)for(let a=6;a<9;a++)scan(z.slice(0,i).concat(a,z.slice(i)));
   });
  }
  R.push(o);
 }
 if(R.map(x=>[x.cuts,x.best].join()).join(';')!=='126,15190;6468,16834')throw Error('all G boundary mismatch '+JSON.stringify(R));
 for(const o of R){
  const {q,c,h}=o.arg, word=q.map(x=>('2345691708')[x]).join('');
  o.arg.physical=word;
  for(let [i,d] of R0().entries()){
   const H={};perms('',sans(DECK,d),8,t=>{if(legal(t)){const z=literal('G',word,c,t);H[z]=(H[z]??0)+1;}});
   if(JSON.stringify(H)!==JSON.stringify(h[i]))throw Error('boundary winning exact per-hole literal replay');
  }
 }
 return {R,profileCache:cache.size};
}
function R0(){return [...D];}
function oneQueryChecks(){
 const Y=[];
 for(let width=1;width<=9;width++){
  let b=0,u=null;
  function go(p,lo,r,V){
   if(p===6){const n=new Set(V).size;if(n>b){b=n;u=V.slice();}return;}
   for(let x=lo;x<=r;x++)go(p+1,x,r-x,V.concat(x));
  }
  go(0,0,width,[]);Y.push({width,b,u});
 }
 if(Y.map(x=>x.b).join()!=='2,2,3,3,3,4,4,4,4')throw Error('Y class budgets');
 const reps=[];
 for(let k of [{q:'344555',m:'Y',c:0},{q:'2',m:'L',c:0},{q:'22222222',m:'G',c:4}]){
  const T=R.map(()=>new Map()), u=new Set();
  for(let [i,d] of R.entries())perms('',sans(DECK,d),8,t=>{if(legal(t)){
   const r=literal(k.m,k.q,k.c,t);packet(T[i],r);u.add(r);
  }});
  let z=0;for(let o of u)z+=Math.max(...T.map(h=>h.get(o)??0));
  reps.push({...k,n:z,labels:[...u].sort((a,b)=>a-b)});
 }
 if(reps.map(x=>x.n).join()!=='53760,26880,26880')throw Error('literal attaining class score');
 const rp=[];
 for(let e=1;e<=8;e++){
  let max=0;for(let t=0;t<1<<(e-1);t++){
   const L=[];let a=0;
   for(let j=1;j<=e;j++)if(j===e||(t>>(j-1)&1)){L.push([a,j]);a=j;}
   const T=cards(e+1).map(()=>cards(e).map(()=>0));
   for(let [a,z] of L)for(let i=a;i<z;i++)for(let j=i+1;j<=z;j++)for(let y=i;y<=j;y++)T[y][j-i-1]++;
   const n=new Set(T.map(x=>x.join())).size;max=Math.max(n,max);
   if(n>e)throw Error('pure R true path deletion lemma');
  }
  rp.push({e,max,runPartitions:1<<(e-1)});
 }
 return {Y,attainment:reps,runLemma:rp};
}

console.log(JSON.stringify({insertion:insertion(),fixture:fixture(),counter:conditional(),G:anchorCap(),rest:oneQueryChecks()}));
