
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
 function replay(node,t){
  let b=10,p=0;
  function obs0(m,q,c,base){
   let len=q.length;b=Math.max(0,b-1-(p>>len&1));p|=1<<len;
   if(m==='Y')return [...q].reduce((r,d)=>r+t.includes(d),0);
   if(m==='G'){if(len>1&&(c<1||c>=len))throw Error('cut');let z=0;for(let j=0;j<len;j++)if(q[j]===t[j])z+=j<c?10:1;return z;}
   if(m==='L'){let u=Array(t.length+1).fill(0);for(let q0 of q){let o=0;for(let j=1;j<=t.length;j++){let v=u[j];u[j]=q0===t[j-1]?o+1:Math.max(u[j],u[j-1]);o=v;}}return u.at(-1);}
   let h=[];for(let l=len;l>=2;l--){let n=0;for(let j=0;j+l<=len;j++)if(t.includes(q.slice(j,j+l)))n++;h.push(n);}
   if(!base)return h;
   if(h.slice(0,len-base).some(Boolean))throw Error('padding');
   let v=Rdecode[base].get(h.slice(len-base).reverse().join(','));if(v===undefined)throw Error('decoded profile');return v;
  }
  if(obs0('Y',ROOT)!==k)throw Error('actual parent');
  while(node.Q){let [m,q,c]=node.Q,w=q.join('').padEnd(node.w,'9'),r=obs0(m,w,c,q.length);node=node.B.get(r);if(!node)throw Error('reply');}
  if(node.g===-1){
   // A conservative actual locked-support zero fallback: burn to zero, then insertion sort by paid L.
   while(b)obs0('Y','0');
   let E=[];for(let j=0;j<k;j++){let d=String(j),i=0;while(i<E.length&&obs0('L',E[i]+d)===2)i++;E.splice(i,0,d);}
   if(E.join('')!==t)throw Error('active zero terminal');return [0,2,0,0];
  }
  const ok=W[node.g]===t;return [ok?b:-1,ok?0:1,ok&&b>=5?1:0,ok&&b>=3?1:0];
 }
 const I=Array.from(W.keys());
 let result=[];
 for(let route of [false,true]){
  nodes=0;questions=0;let plan=build(I,9,512,route),z=0,C=[0,0,0],D=[0,0];
  for(let t of W){let [v,c,a,b]=replay(plan,t);z+=v;C[c]++;D[0]+=a;D[1]+=b;}
  if(z!==plan.v)throw Error('independent forward '+z+' '+plan.v);
  let u={k,route,z,C,D,nodes,questions,A:A.length,first:plan.Q&&[plan.Q[0],plan.Q[1].join(''),plan.Q[2],plan.w]};console.log(JSON.stringify(u));result.push(u);
 }
 return result;
}
const requested=typeof process==='undefined'? [8,9]:process.argv.slice(2).map(Number);
for(let k of requested.length?requested:[8,9])stage(k);
