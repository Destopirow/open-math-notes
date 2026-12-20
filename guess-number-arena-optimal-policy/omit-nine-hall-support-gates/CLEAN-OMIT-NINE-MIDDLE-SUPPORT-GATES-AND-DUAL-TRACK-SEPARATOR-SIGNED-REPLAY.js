
'use strict';
const ROOT='012345678';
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

const tables=new Map,policies=new Map;
const digits=Array.from({length:10},(_,i)=>i);
const masks=Array.from({length:1024},(_,S)=>({S,ns:digits.filter(d=>S>>d&1)})).filter(({S,ns})=>ns.length<=9&&!(S>>ns.length&1));
const qw=a=>[...a].map((c,i)=>String(i).repeat(Number(c))).join('');
const MANS=[[6,"0000113021",[null,"0000010000","0012000310","0012030001","0001010103","0012010030","0123000010","0012030000","0124000000",null]],[6,"0000112040",[null,"0000010000","0123000001","0000010000","0123000010","0013010002","0012001003","0012030000","0124000000",null]],[6,"0000114020",[null,"0000010000","0001000311","0013010002","0012000003","0000010000","0123000010","0012030000","0124000000",null]],[6,"0000113020",[null,"0000010000","0001000214","0012040001","0001012103","0123000011","0012030000","0124000001",null,null]],[7,"0000111112",[null,null,null,"0000012030","0123000000","0000012300","0123000000",null,null,null]],[7,"0001111002",[null,null,null,"0000123001","0120000031","0000123001","0120000301",null,null,null]]];
function val(t,m,q,c) {
 if(m==='Y'){let v=0;for(let x of q)v+=Number(t.includes(x));return v;}
 if(m==='G'){if(!(c>=1&&c<q.length))throw Error('cut');let z=0;for(let j=0;j<q.length;j++)if(q[j]===t[j])z+=j<c?10:1;return z;}
 if(m==='R'){let a=[];for(let l=2;l<=q.length;l++){let n=0;for(let j=0;j+l<=q.length;j++)if(t.includes(q.slice(j,j+l)))n++;a.push(n);}return a;}
 let h=Array(t.length+1).fill(0);for(let x of q){let p=0;for(let j=1;j<=t.length;j++){let v=h[j];h[j]=x===t[j-1]?p+1:Math.max(h[j],h[j-1]);p=v;}}return h[t.length];
}
function maskVal(S,q){let z=0;for(let x of q)z+=S>>Number(x)&1;return z;}
function sorted(a){return a.slice().sort((x,y)=>x-y);}
function test(Ir,aa,C,refine,baseline) {
 let D=masks.filter(({S,ns})=>ns.length-(S>>9&1)===Ir).map(v=>v.S);
 function go(Q,m,q,c){let r=maskVal(Q,q);return r;}
 let hist={},optCount=0,optMass=0,z=0,C0=[0,0,0],by={},events={};
 for(let S of D) {let ns=digits.filter(d=>S>>d&1),k=ns.length,abs=digits.find(d=>!(S>>d&1)),q1=qw(aa),r=maskVal(S,q1),q2=C[r]&&qw(C[r]),rr=q2?maskVal(S,q2):0;
 let X=D.filter(u=>maskVal(u,q1)===r&&(!q2||maskVal(u,q2)===rr));
 let A=[];
 let p=(1<<9)|(1<<q1.length)|(q2?1<<q2.length:0);
 let lens=X.map(U=>digits.filter(d=>U>>d&1).length),a=-1,side=0,costWidth=0;
 if(X.length===2){
   a=digits.find(d=>(X[0]>>d&1)!==(X[1]>>d&1));
   for(let w=Math.max(...lens);w<=9;w++)if(!(p>>w&1)){costWidth=w;break;}
   if(costWidth){side=Math.floor(Math.max(...lens)/2);optCount++;optMass+=F[k]*F[9-k];}
 }
 let PP=p;
 if(costWidth){A.push([refine?'G':'Y',String(a).repeat(costWidth),side]);PP|=1<<costWidth;}
 else while(X.length>1){
   let best=null;for(let d of digits)for(let w=1;w<=9;w++)if(!(PP>>w&1)){
     let X1=X.filter(u=>u>>d&1),X0=X.filter(u=>!(u>>d&1));if(!X0.length||!X1.length)continue;
     let v=Math.max(X0.length,X1.length)*100+(w>=k?30:0)+w;if(!best||v<best.v)best={v,w,d,X0,X1};
   }
   if(!best)throw Error('fresh support');
   A.push(['Y',String(best.d).repeat(best.w),0]);PP|=1<<best.w;X=S>>best.d&1?best.X1:best.X0;
 }
 let known=start(S);
 function start(S){return {known:digits.filter(d=>S>>d&1),K:0};}
 const role=sorted(ns);if(costWidth&&(S>>a&1)){role.splice(role.indexOf(a),1);role.unshift(a);}
 let b0=8-Number(!!q2)-A.length;
 if(!tables.has(k))tables.set(k,stage(k));
 const {W,build}=tables.get(k);
 const make=(rel)=>{
   let key=[k,b0,PP,rel,side].join('/');
   if(!policies.has(key)){
    let I=Array.from(W.keys()).filter(i=>rel===0||(W[i].indexOf('0')<side)===(rel===10));
    policies.set(key,build(I,b0,PP,false));
   }
   return policies.get(key);
 };
 const dset=new Set();
 for(let w of W){
  let t=[...w].map(i=>String(role[Number(i)])).join(''),b=10,paid=0,rc=[],correct=-1;
  function ask(m,q,c){b=Math.max(0,b-1-(paid>>q.length&1));paid|=1<<q.length;return val(t,m,q,c);}
  if(ask('Y',ROOT)!==Ir||ask('Y',q1)!==r)throw Error('parent');
  if(q2&&ask('Y',q2)!==rr)throw Error('second');
  let Z=D.filter(u=>maskVal(u,q1)===r&&(!q2||maskVal(u,q2)===rr));
  for(let [m,q,c] of A){let o=ask(m,q,c);rc.push(o);Z=Z.filter(u=>maskVal(u,q)=== (m==='G'?o!==0?q.length:0:o));}
  if(Z.length!==1||Z[0]!==S||b!==b0||paid!==PP)throw Error('support or fee '+JSON.stringify([X,Z,S,b,b0,paid,PP,A,rc]));
  let rel=costWidth&&refine?rc[0]:0,node=make(rel);
  while(node.Q){let [m,q,c]=node.Q,v=ask(m,q.map(x=>role[x]).join('').padEnd(node.w,String(abs)),c);
   if(m==='R'){let a=v.slice(0,q.length-1);if(v.slice(q.length-1).some(Boolean))throw Error('R padding');v=Rdecode[q.length].get(a.join(','));}
   node=node.B.get(v);if(!node)throw Error('actual reply');
  }
  if(node.g===-1){
   while(b)ask('Y','0');
   let E=[];for(let d of digits)if(ask('Y',String(d))){let j=0;while(j<E.length&&ask('L',E[j]+String(d))===2)j++;E.splice(j,0,String(d));}
   if(E.join('')!==t)throw Error('S zero');C0[2]++;
  } else {
   const guess=[...W[node.g]].map(i=>String(role[Number(i)])).join('');correct=Number(guess===t);z+=(correct?b:-1)*F[9-k];(by[k]??=[0,0,0])[correct?0:1]++;C0[correct?0:1]++;
   if(correct)(by[k][2]+=b*F[9-k]);if(costWidth)events[[r,rr,refine].join('/')]=(events[[r,rr,refine].join('/')]??0)+(correct?b:-1)*F[9-k];
  }
 }
 hist[b0]=(hist[b0]??0)+F[k]*F[9-k];
 }
 return {Ir,aa,refine,z,C0,by,hist,optCount,optMass,events};
}
for(let [Ir,a,C] of MANS)for(let refine of [false,true]){if(Ir===7&&refine)continue;console.log(JSON.stringify(test(Ir,a,C,refine)));}
