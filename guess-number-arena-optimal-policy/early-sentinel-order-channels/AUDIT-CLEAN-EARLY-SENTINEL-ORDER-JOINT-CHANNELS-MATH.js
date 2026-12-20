'use strict';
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

function realSupports(r){
 const root='023456789', all=[];
 for(let m=0;m<1024;m++){
  const S=[...NAMES].filter((_,j)=>m>>j&1).join(''),k=S.length;
  if(k<=9&&!S.includes(String(k))&&literal('Y',root,0,S)===r)all.push({S,M:m,k});
 }
 return all;
}
function start(t,H){
 const e=engine(t,1),B=e.state,ans={e,ask:e.ask,s:e.submit,b:B, fee:[0,0], n:0};
 if(e.r!==H)throw Error('wrong literal root reply');
 return ans;
}
function ask0(X,m,q,c=0){
 const before=X.b.b, prior=X.b.mask, fee=1+Number(!!(prior&(1<<q.length)));
 const a=X.ask(m,q,c);if(X.b.b!==Math.max(0,before-fee)||X.b.mask!==(prior|(1<<q.length)))throw Error('paid width');
 X.fee[fee-1]++;X.n++;return a;
}
function zero0(X,t){
 while(X.b.b>0)ask0(X,'Y','0');
 const A=[];for(let d of NAMES)if(ask0(X,'Y',d)){
  let i=0;while(i<A.length&&ask0(X,'L',A[i]+d)===2)i++;
  A.splice(i,0,d);
 }
 const v=X.s(A.join(''));if(v.status!==2||v.balance!==0)throw Error('literal active S fallback differs');
 return v;
}
function ord0(X,t,U,St,T,Rcodec){
 while(T.Q){
  const [m,q,c]=T.Q, a=q.map(i=>U[i]).join('').padEnd(T.w,String(U.length));
  let v=ask0(X,m,a,c);if(m==='R'){
   if(v.slice(q.length-1).some(Boolean))throw Error('actual R padded windows have a hit');
   v=Rcodec[q.length].get(v.slice(0,q.length-1).join(','));
  }
  T=T.B.get(v);if(!T)throw Error('literal suffix missing true reply');
 }
 if(T.g<0)return zero0(X,t);
 const g=[...St.W[T.g]].map(i=>U[+i]).join('');
 if(X.b.b<=0)throw Error('signed nonfallback at zero');return X.s(g);
}
function ledger0(){
 return {whole:tally(),byU:{},fee:[0,0],queryCount:0,tailPaid:{},supportStates:0};
}
function save(Z,u,X,v,k){
 add(Z.whole,v,k);add(Z.byU[u]??=tally(),v,k);Z.fee[0]+=X.fee[0];Z.fee[1]+=X.fee[1];Z.queryCount+=X.n;
}

function countL(q,S){
 const h=Array(S.length+1).fill(0);
 perms('',S,S.length,t=>h[literal('L',q,0,t)]++);
 return h;
}
function words(alph,n,fn,separated=false,cover=false){
 function f(t,a){if(t.length===n){if(!cover||a===(1<<alph.length)-1)fn(t);return;}
  for(let i=0;i<alph.length;i++)if(!separated||alph[i]!==t.at(-1))f(t+alph[i],a|1<<i);
 }f('',0);
}
function lowestTag(){
 const out=[];
 for(const T of ['70','702']){
  const A='1'+T, row={T,width:0,count:0,example:null};
  const H=[...T].map(d=>A.replace(d,''));
  for(let w=A.length;w<=9;w++){
   words(A,w,q=>{
    if(H.every(s=>countL(q,s).at(-1)===facts[s.length])){
     row.count++;row.width=w;row.example??=q;
    }
   },false,true);
   if(row.count)break;
  }
  out.push(row);
 }
 if(out.map(x=>x.width).join()!=='4,9'||[...['70','702']].some((T,j)=>[...T].some(d=>countL(['1701','170217021'][j],('1'+T).replace(d,'')).at(-1)!==facts[T.length])))throw Error('leave-one-out minimum');
 return out;
}
function r8types(){
 const O=[];
 for(let a of [2,3]){
  const L='18023'.slice(0,a+2), short=L.slice(2);
  const W=[];perms('',L,L.length,t=>W.push(t));
  for(let w=2*a+2;w<=9;w++){
   const h={a,w,total:0,example:null,hist:{}};
   words(L,w,q=>{
    const H=countL(q,short);if(H.filter(Boolean).length<2)return;
    const tail=[0,0];
    for(let t of W){const l=literal('L',q,0,t);if(l<a+1)return;tail[l-a-1]++;}
    if(tail.some(n=>!n))return;
    h.total++;h.example??=q;const key=[H.join(),tail.join()].join('/');
    h.hist[key]=(h.hist[key]??0)+1;
   },true,true);
   O.push(h);
  }
 }
 if(O.map(x=>x.total).join()!=='0,4,372,1916,0,0'||countL('1801281','1802').join()!=='0,0,0,18,6'||countL('1801281','02').join()!=='0,1,1')throw Error('r8 L candidate shape');
 return O;
}
function R4(){
 const out=[];
 for(let r=5;r<=8;r++){
  const q='1'+r+'1'+r, expectA='1'+r,expectB=r+'1', H=[0,0,0],raw=[0,0,0];
  const W=realSupports(r);
  for(const {S,k} of W)perms('',S,k,t=>{
   const R=literal('R',q,0,t), expected=t.includes(expectA)?2:t.includes(expectB)?1:0;
   if(R.join()!==[expected,0,0].join()||(expected&&k!==r+1))throw Error('literal R4 not the true direction');
   H[expected]++;raw[expected]+=facts[9-k];
  });
  out.push({r,q,H,raw,p:raw[1]+raw[2]});
 }
 if(out.map(x=>x.p).join()!=='50400,60480,70560,80640')throw Error('R4 raw mass');
 const min=[];for(let w=1;w<=4;w++){
  let ct=0;words('15',w,q=>{
   const A=literal('R',q,0,'151'.slice(0,2)),B=literal('R',q,0,'51'),Z=literal('R',q,0,'02');
   if(A.some(Boolean)&&B.some(Boolean)&&A.join()!==B.join()&&!Z.some(Boolean))ct++;
  });
  min.push(ct);
 }
 if(min.slice(0,3).some(Boolean)||min[3]!==2)throw Error('two-name R minimality');
 return {out,min};
}
function pairTree(){
 const plans={6:[['122212',3],{}],7:[['11',1],{0:['111112',3]}],8:[['11',1],{0:['11112112',4]}],9:[['11111',1],{0:['1111111',6],1:['111121',2]}]};
 const rows=[];
 for(let k=6;k<=9;k++){
  const [Q,P]=plans[k],used=(1<<4)|(1<<9),seen=new Set();
  for(let start=0;start<k-1;start++){
   const t='0'.repeat(start)+'12'+'0'.repeat(k-start-2);
   const v=literal('G',Q[0],Q[1],t), x=P[v];
   if(used&(1<<Q[0].length)||x&&((used|(1<<Q[0].length))&(1<<x[0].length)))throw Error('directed G reuse or cut problem');
   const z=x?literal('G',x[0],x[1],t):null,s=[v,z].join(':');
   if(seen.has(s))throw Error('directed pair location collision');
   seen.add(s);rows.push([k,start,v,z]);
  }
 }
 const max=[];
 for(let k=6;k<=9;k++){
  let ct=0, b=0;
  const T=Array.from({length:k-1},(_,i)=>'9'.repeat(i)+'12'+'9'.repeat(k-i-2));
  // Query digit zero is the absent sentinel; the literal filler 9 is never queried.
  // Distinct candidate positions of a,b are the only varying hits.
  for(let w=2;w<=9;w++){
   let M=0;
   words('120',Math.min(w,k),q0=>{
    const q=q0.padEnd(w,'0');
    for(let c=1;c<w;c++){
     const a=new Set(T.map(t=>literal('G',q,c,t))).size;
     if(a>M)M=a;ct++;
    }
   });
   if(M>b)b=M;
  }
  max.push({k,b,ct});
 }
 if(max.some((x,i)=>i===0?x.b!==5:x.b>=x.k-1))throw Error('G role-only maxima');
 return {rows,max};
}

console.log(JSON.stringify({tags:lowestTag(),r8:r8types(),r4:R4(),pair:pairTree()}));
