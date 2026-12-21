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

const W=[];
choose(al.replace('6',''),6,s=>{if(o(s,'Y',root)===5&&o(s,'Y',Y1)===6&&o(s,'Y',Y2)===6)perm(s,t=>W.push(t));});
W.sort();check(W.length===2160,'same actual cell');
const actions=[['Y','459',0],['L','012749',0],['R','012749',0],['G','459012',3],['L','79120',0],['R','14720',0],...Array.from(al,x=>['G',x,0])];
const keys=(m,v)=>m==='G'&&Array.isArray(v)?10*v[0]+v[1]:m==='R'?v.slice().reverse().reduce((s,x,i)=>s+x*16**i,0):v;
const bank=actions.map(([m,q,c])=>{
 const rank=new Map;
 return W.map(t=>{const r=keys(m,o(t,m,q,c));if(!rank.has(r))rank.set(r,rank.size);return rank.get(r);});
});
const prices=actions.map(([_,q])=>1+Number(Boolean(960&(1<<q.length))));
function bump(H,k,d){const a=(H.get(k)||0)+d;if(a)H.set(k,a);else H.delete(k);}
function build(r){
 const H=new Map,J=actions.map(()=>new Map);
 for(let i=0;i<r.length;i++){bump(H,r[i],1);for(let j=0;j<J.length;j++)bump(J[j],r[i]*128+bank[j][i],1);}
 return {H,J};
}
function backup({H,J}){
 const V=J.map((m,i)=>{
  const M=new Map;for(const [k,n] of m)bump(M,Math.floor(k/128),Math.max(0,7-prices[i]-n));return M;
 });
 let a=0;for(const [r,n] of H)a+=Math.max(0,7-n,...V.map(x=>x.get(r)||0));
 return a;
}
const slot=Array.from({length:6},()=>Array.from({length:10},()=>[])),windows=new Map;
for(let i=0;i<W.length;i++){
 for(let j=0;j<6;j++)slot[j][+W[i][j]].push(i);
 for(let n=2;n<=6;n++)for(let j=0;j+n<=6;j++){
  const q=W[i].slice(j,j+n);if(!windows.has(q))windows.set(q,[]);windows.get(q).push(i);
 }
}
function pref(a,t){const D=Array(t.length+1).fill(0);
 for(const x of a){let g=0;for(let i=1;i<=t.length;i++){const old=D[i];D[i]=x===t[i-1]?g+1:Math.max(D[i-1],D[i]);g=old;}}
 return D;
}
const reverse=x=>Array.from(x).reverse().join('');
function lcsEdit(t,q,j,x){
 const F=pref(q.slice(0,j),t),B=pref(reverse(q.slice(j+1)),reverse(t)).reverse();
 let z=0;
 for(let i=0;i<=t.length;i++){z=Math.max(z,F[i]+B[i]);if(i<t.length&&t[i]===x)z=Math.max(z,1+F[i]+B[i+1]);}
 return z;
}
function replay(m,q,c){
 let H=new Map;for(const t of W){
  const u=keys(m,o(t,m,q,c));if(!H.has(u))H.set(u,[]);H.get(u).push(t);
 }
 let plans=new Map;
 for(const [u,S] of H){
  let P={v:Math.max(0,7-S.length),g:S.length<=6?S[0]:null};
  for(let i=0;i<actions.length;i++){
   const [m,q,c]=actions[i],J=new Map,K=new Map;let v=0;
   for(const t of S){const g=keys(m,o(t,m,q,c));if(!J.has(g))J.set(g,[]);J.get(g).push(t);}
   for(const [g,A] of J){const r=Math.max(0,7-prices[i]-A.length);v+=r;K.set(g,r?A[0]:null);}
   if(v>P.v)P={v,Q:actions[i],K};
  }
  plans.set(u,P);
 }
 const N=stats();
 for(const t of W){
  const T=tap(t);check(T.ask('Y',root)===5&&T.ask('Y',Y1)===6&&T.ask('Y',Y2)===6&&T.b===7&&T.p===896,'actual literal paid entry');
  const r=keys(m,T.ask(m,q,c)),P=plans.get(r);check(T.b===6&&T.p===960,'actual matched physical width');
  let s=P.g;
  if(P.Q){const [m,q,c]=P.Q;s=P.K.get(keys(m,T.ask(m,q,c)));}
  check(s!==undefined,'true terminal stop key');
  const g=s===null?zero(T):T.finish(s);add(N,g,T,1);
 }
 return N;
}
function stage(m,q,c){
 const init=W.map(t=>keys(m,o(t,m,q,c))),B=build(init),base=backup(B);
 let best={m,q,c,v:base},tested=0,loads=0,moved=0,fullJoint=0;
 function probe(z,k,j){
  const delta=new Map,touch=new Set,list=(x,d)=>{for(const i of x){bump(delta,i,d);touch.add(i);}};
  if(m==='G'){
   if(j>=0){const d=j<c?10:1;list(slot[j][+q[j]],-d);list(slot[j][+z[j]],d);}
   else for(let s=Math.min(c,k);s<Math.max(c,k);s++)list(slot[s][+q[s]],k>c?9:-9);
  }else if(m==='R'){
   for(let n=2;n<=6;n++)for(let s=0;s+n<=6;s++)if(j>=s&&j<s+n){const d=16**(n-2);list(windows.get(q.slice(s,s+n))||[],-d);list(windows.get(z.slice(s,s+n))||[],d);}
  }else for(let i=0;i<W.length;i++){const d=lcsEdit(W[i],q,j,z[j])-init[i];if(d)list([i],d);}
  const v=init.slice(),E={H:new Map(B.H),J:B.J.map(x=>new Map(x))};
  for(const [i,d] of delta){
   const b=v[i],a=b+d;v[i]=a;bump(E.H,b,-1);bump(E.H,a,1);
   for(let s=0;s<actions.length;s++){bump(E.J[s],b*128+bank[s][i],-1);bump(E.J[s],a*128+bank[s][i],1);}
  }
  const real=W.map(t=>keys(m,o(t,m,z,k)));check(v.every((x,i)=>x===real[i]),'exact individual physical feedback');
  const D=build(real),eq=(a,b)=>a.size===b.size&&Array.from(a).every(([i,x])=>x===b.get(i));
  check(eq(E.H,D.H)&&E.J.every((m,j)=>eq(m,D.J[j]))&&backup(E)===backup(D),'true all sixteen joint banks');
  fullJoint+=E.J.length;
  const score=backup(E);if(score>best.v)best={m,q:z,c:k,v:score};
  tested++;loads+=touch.size;moved+=delta.size;
 }
 for(let j=0;j<q.length;j++)for(const x of al)if(x!==q[j])probe(q.slice(0,j)+x+q.slice(j+1),c,j);
 if(m==='G')for(let k=1;k<q.length;k++)if(k!==c)probe(q,k,-1);
 const first=replay(m,q,c),last=replay(m,best.q,best.c);
 check(first.score===base&&last.score===best.v,'full tape backed costs and explicit S');
 return {original:{m,q,c},base,best,tested,fullJoint,loads,moved,reference:first,edited:last};
}
const G=stage('G','012107',3),R=stage('R','012749',0),L=stage('L','012749',0);
check(G.base===111&&G.best.q==='912107'&&G.best.v===172&&G.tested===58&&G.loads===32256,'G exact short horizon');
check(R.base===84&&R.best.q==='012745'&&R.best.v===108&&R.tested===54&&R.loads===35256,'R exact short horizon');
check(L.base===47&&L.best.q==='512749'&&L.best.v===67&&L.tested===54,'L exact short horizon');
let repeated=0;
for(const t of ['000000','010101','120220','012349'])for(let j=0;j<6;j++)for(const x of '012349'){
 const q='012749',a=q.slice(0,j)+x+q.slice(j+1);
 check(lcsEdit(t,q,j,x)===pref(a,t)[t.length],'repeated-target L formula finite regression');
 repeated++;
}
console.log(JSON.stringify({targets:W.length,b:7,mask:896,second:actions.length,G,R,L,repeated}));
