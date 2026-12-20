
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



const SC=new Map;
function rmask(t,q){let h=0;let a=real(t,'R',q);for(let i=0;i<a.length;i++)h|=a[i]<<(4*i);return h;}
function qm(q,z){return [...q].map(x=>z.indexOf(x)<0?'9':String(z.indexOf(x))).join('');}
function worlds(r){
  const A=[];
  for(let M=0;M<1024;M++){
   let k=D.filter(a=>M>>a&1).length;
   if(k-(M>>1&1)!==r||(M>>k&1))continue;
   const P=D.filter(a=>M>>a&1).join('');
   if(!stages.has(k))stages.set(k,stage(k));const {W}=stages.get(k);
   A.push({P,M,k,W,T:W.map(w=>[...w].map(i=>P[+i]).join(''))});
  }return A;
}
function cell(k,O,b,p){
 const {I}=O,key=[k,O.sig,b,p].join('/');if(SC.has(key))return SC.get(key);
 const z=stages.get(k).build(I,b,p,true);SC.set(key,z);return z;
}
function freeze(A,K,id){
 const O=new Map;for(let s of A){const u=new Map;for(let i=0;i<s.T.length;i++){let x=K(s.T[i]);if(!u.has(x))u.set(x,[]);u.get(x).push(i);}
  for(let [x,z] of u){if(!O.has(x))O.set(x,[]);O.get(x).push({...s,I:z,sig:id(s,x,z)});}
 }return O;
}
function calc(r,arm,q0,chan='skip',cut=2){
 let A=worlds(r),W0=1<<9, F0=q0.length, F1=1+(W0>>F0&1),B0=9-F1,mask0=W0|1<<F0;
 let QY=arm==='Y'&&r===7?q0:'1'.repeat(F0),Tall=[0,0,0],by=[0,0],C=[0,0],event={},s=0,n=0,Wt=0,questions=0,H;
 if(arm==='Y')H=freeze(A,t=>real(t,'Y',QY),(z,x,a)=>'all');
 else H=freeze(A,t=>arm==='L'?real(t,'L',q0):rmask(t,q0),(z,x,a)=>qm(q0,z.P)+':'+x);
 function full(t,b,p,K,S,e){
   // Everything depends on the actual root + physical prefix, and then actual Y labels only.
   let extra=0;
   while(S.length>1){let Q=ONEHOLE?mp(S,b,p,K.k):probe(S,b,p,K.k);if(!Q)break;
    b-=1+(p>>Q.m&1);p|=1<<Q.m;let a=real(t,'Y',Q.q);S=S.filter(x=>maskY(Q.q,x.M)===a);if(!S.length)throw Error('Y path');extra++;
   }
   let node=S.length===1?cell(K.k,S[0],b,p):null;
   if(node){
    if(S[0].M!==K.M)throw Error('false support');
    while(node.Q){
     let [m,q,c]=node.Q,w=node.w,str=q.map(j=>K.P[j]).join('').padEnd(w,String(K.k));
     b-=1+(p>>w&1);p|=1<<w;extra++;
     if(b<=0)throw Error('unexpected exhaustion');
     let a=m==='R'?real(t,m,str,c):real(t,m,str,c);
     if(m==='R'){
      if(a.slice(q.length-1).some(Boolean))throw Error('pad changed label');
      a=Rdecode[q.length].get(a.slice(0,q.length-1).join(','));
     }
     let before=node;node=node.B.get(a);if(!node)throw Error('unknown '+JSON.stringify({t,j:str,m,c,w,a,labels:[...before.B.keys()],B:b,P:p,r,K:K.P,k:K.k,S:S[0].sig,W:S[0].I.length}));
    }
   }
   if(!node||node.g<0){
    while(b>0){b=Math.max(0,b-1-(p>>1&1));p|=2;}
    let z=[];for(let d=0;d<10;d++)if(real(t,'Y',String(d))){
       let j=0;while(j<z.length&&real(t,'L',z[j]+d)===2)j++;z.splice(j,0,String(d));
    }
    if(z.join('')!==t)throw Error('zero submission');
    Tall[2]++;e[4]++;return [0,extra];
   }
   let g=S[0].T[node.g],ok=g===t;Tall[ok?0:1]++;e[ok?2:3]++;return [ok?b:-1,extra];
 }
 for(let [a,I] of H){
  if(arm==='L'&&new Set(I.map(K=>K.k)).size!==1)throw Error('must certify type');
  if(arm==='R'&&a!==0&&I.some(K=>K.k!==r+1))throw Error('positive reveals length');
  let byk=new Map;for(let K of I){if(!byk.has(K.k))byk.set(K.k,[]);byk.get(K.k).push(K);}
  let z=event[a]=[0,0,0,0,0,0,0];
  for(let [k,Sraw] of byk){let S=Sraw;
   let B=B0,P=mask0;
   const pay=byk.size>1;
   let w1=1;while(P>>w1&1)w1++;
   if(pay){if(arm==='Y')throw Error('unexpected mixed Y');B--;P|=1<<w1;}
   let h0=0,GQ=null,splitG=new Map;
   if(arm==='R'&&chan!=='skip'&&a){let cc=cut;let q;
    if(chan==='D'){
      let x=choose(k,r,a,true,k);q=x.physical;cc=x.c;
    }else q=chan==='G'?'1'.repeat(cut)+String(r).repeat(k-cut):String(r).repeat(k);
    GQ={q,cc,m:chan==='D'?'G':chan}; if(P>>q.length&1)throw Error('fresh');B--;P|=1<<q.length;
    for(let K of S){let B=new Map;for(let i of K.I){let z=real(K.T[i],GQ.m,q,cc);if(!B.has(z))B.set(z,[]);B.get(z).push(i);}for(let [z,J] of B){if(!splitG.has(z))splitG.set(z,[]);splitG.get(z).push({...K,I:J,sig:K.sig+';'+chan+';'+qm(q,K.P)+';'+cc+';'+z});}}
   }
   for(let K of S) for(let j of K.I){
    let t=K.T[j],w=F[9-k];if(pay&&real(t,'Y','1'.repeat(w1))!==w1*(k-r))throw Error('second Y');
    let [v,e]=full(t,B,P,K,GQ?splitG.get(real(t,GQ.m,GQ.q,GQ.cc)):S,z);s+=v*w;by[k-r]+=v*w;n++;Wt+=w;questions+=e+1+(pay?1:0)+Number(!!GQ);
    z[0]++;z[1]+=w;z[5]+=v*w;z[6]+=e+1+(pay?1:0);
   }
  }
 }
 if(Tall.reduce((a,b)=>a+b,0)!==n)throw Error('whole');
 return {r,arm,q0,chan,cut,n,Wt,s,by,Tall,event,questions,states:SC.size};
}

function choose(k,r,recv,directed,costWidth=k){
 if(!directed||![1,2].includes(recv))throw Error('directed only');
 const orient=recv===2?'10': '01'; // role 1 = sentinel, role 0 = digit r
 let o=null,leaf=[];
 const g=(i,q,c)=>{let z=0;for(let j=0;j<2;j++)if(q[i+j]===orient[j])z+=(i+j<c?10:1);return z;};
 function go(q){if(q.length<Math.min(k,costWidth)){for(let a of '012')go(q+a);return;}q=q.padEnd(costWidth,'2');
  for(let c=1;c<q.length;c++){let H=Array(22).fill(0);for(let i=0;i<k-1;i++)H[g(i,q,c)]++;
   let h=H.filter(x=>x>0),a=h.length,b=h.filter(x=>x===1).length;
   if(!o||a>o.a||a===o.a&&b>o.b)o={q,c,a,b,h};
  }
 }go('');
 const q=[...o.q].map(x=>(String(r)+'1'+k)[+x]).join('');
 return {...o,physical:q};
}
function newMissProbe(A,b,p,k){
 const U=A.reduce((m,x)=>m|x.M,0);
 let lens=A.map(x=>D.filter(d=>((x.M^U)>>d)&1));
 if(lens.some(a=>a.length!==1))throw Error('not one-hole');
 const a=A.map((x,j)=>({d:lens[j][0],w:x.I.length})).sort((a,b)=>a.d-b.d),n=a.length;
 const W=Array.from({length:1<<n},(_,u)=>a.reduce((z,x,j)=>z+((u>>j&1)?x.w:0),0));
 const cost=new Map, bank=new Map;
 function menu(S){
  if(bank.has(S))return bank.get(S);
  let R=[],I=a.map((_,j)=>j).filter(j=>S>>j&1);
  function go(i,P){
   if(i===I.length){
    if(P.length<2)return;
    const Z=P.map(z=>({...z})).sort((x,y)=>x.size===y.size?x.mask-y.mask:y.size-x.size);
    let g=Z.reduce((q,x,j)=>q+j*x.size,0);
    if(g<=9)R.push({Z,g});
    return;
   }
   for(let z of P){z.size++;z.mask|=1<<I[i];go(i+1,P);z.mask^=1<<I[i];z.size--;}
   P.push({size:1,mask:1<<I[i]});go(i+1,P);P.pop();
  }
  go(0,[]);bank.set(S,R);return R;
 }
 function solve(S,B,P){
  if(!(S&(S-1)))return [0,null,null];
  if(B<=1)return [Infinity,null,null];
  const K=S+'/'+B+'/'+P;if(cost.has(K))return cost.get(K);
  let best=[Infinity,null,null];
  // Every nontrivial node costs at least one coin; N is a valid pruning lower bound for child costs.
  for(let {Z,g} of menu(S))for(let m=g;m<=9;m++){
   let f=1+(P>>m&1),base=f*W[S];
   if(f>=B||base>=best[0])continue;
   let lb=base;for(let z of Z)if(z.size>1)lb+=W[z.mask];if(lb>=best[0])continue;
   let val=base;
   for(let z of Z){val+=solve(z.mask,B-f,P|1<<m)[0];if(val>=best[0])break;}
   if(val<best[0])best=[val,Z,m];
  }
  cost.set(K,best);return best;
 }
 let [v,Z,m]=solve((1<<n)-1,b,p);if(!Z)return null;
 let q=Z.map((z,j)=>a.map((x,i)=>z.mask>>i&1?String(x.d).repeat(j):'').join('')).join('');
 q=q.padEnd(m,String(k));
 return {m,q,v};
}
const MPC=new Map;
function mp(A,b,p,k){
 const key=[k,b,p,...A.map(x=>x.M+':'+x.I.length)].join('/');
 if(!MPC.has(key))MPC.set(key,newMissProbe(A,b,p,k));
 return MPC.get(key);
}

const ONEHOLE=process.argv.includes('--one-hole');

for(let [arm,q] of [['L','1701'],['Y','1110'],['L','170217021'],['Y','111111022']]){
 if(ONEHOLE && q.length!==4)continue;
 console.log(JSON.stringify(calc(7,arm,q)));
}
