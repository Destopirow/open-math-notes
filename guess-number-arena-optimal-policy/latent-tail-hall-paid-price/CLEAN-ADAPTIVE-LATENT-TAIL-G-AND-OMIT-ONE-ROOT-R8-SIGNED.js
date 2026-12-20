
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

const roleBy={8:'02345679',9:'102345678'},cache={};
function run(k){const {W,build}=stage(k),A=roleBy[k],miss=k===9?'9':'8',I=Array.from(W.keys());
 function physical(t,m,q,c){if(m==='Y')return [...q].reduce((z,d)=>z+t.includes(d),0);
 if(m==='G'){if(!(c>=1&&c<q.length))throw Error('cut');let z=0;for(let i=0;i<q.length;i++)if(q[i]===t[i])z+=i<c?10:1;return z;}
 if(m==='R'){let z=[];for(let l=2;l<=q.length;l++){let n=0;for(let j=0;j+l<=q.length;j++)if(t.includes(q.slice(j,j+l)))n++;z.push(n);}return z;}
 let D=Array.from({length:q.length+1},()=>Array(t.length+1).fill(0));
 for(let j=1;j<=q.length;j++)for(let i=1;i<=t.length;i++)D[j][i]=q[j-1]===t[i-1]?1+D[j-1][i-1]:Math.max(D[j-1][i],D[j][i-1]);return D[q.length][t.length];}
 for(let scheme of ['plainY','shortG','aperture']){
  let raw=0,C=[0,0,0],R={},tree={},expected=0;
  let C0={};for(let i of I){let t=[...W[i]].map(j=>A[+j]).join(''),r=0;
    if(scheme==='shortG')r=physical(t,'G','99999999',4);
    if(scheme==='aperture')r=physical(t,'G','11111111',4);
    (C0[r]??=[]).push(i);
  }
  for(let [r,J] of Object.entries(C0)){let b0=8,p0=512;
   if(scheme==='plainY')p0|=2;else p0|=256;
   if(scheme==='aperture'&&r==='0'){p0|=2;b0--}
   let T=build(J,b0,p0,false);tree[r]=T;expected+=T.v;R[r]=[J.length,b0,p0,T.v];}
  for(let w of W){let t=[...w].map(j=>A[+j]).join(''),b=10,p=0;
   function ask(m,q,c){b=Math.max(0,b-1-(p>>q.length&1));p|=1<<q.length;return physical(t,m,q,c);}
   if(ask('Y',ROOT)!==8)throw Error('true root');
   let r=0;
   if(scheme==='plainY'){if(ask('Y','1')!==Number(k===9))throw Error('length');}
   if(scheme==='shortG'){r=ask('G','99999999',4);if(Number(r!==0)!==Number(k===8))throw Error('length');}
   if(scheme==='aperture'){r=ask('G','11111111',4);if(r&&k!==9)throw Error('gate');if(!r&&ask('Y','1')!==Number(k===9))throw Error('late type');if(!r&&k===9&&t[8]!=='1')throw Error('real last');}
   let T=tree[r];if(!T||R[r][1]!==b||R[r][2]!==p)throw Error('fee entry');
   while(T.Q){let [m,q,c]=T.Q,z=ask(m,q.map(x=>A[x]).join('').padEnd(T.w,miss),c);
    if(m==='R'){if(z.slice(q.length-1).some(Boolean))throw Error('R padding');z=Rdecode[q.length].get(z.slice(0,q.length-1).join(','));}
    T=T.B.get(z);if(!T)throw Error('actual reply');
   }
   if(T.g<0){while(b)ask('Y','0');let A=[];for(let d=0;d<10;d++)if(ask('Y',String(d))){let j=0;while(j<A.length&&ask('L',A[j]+String(d))===2)j++;A.splice(j,0,String(d));}if(A.join('')!==t)throw Error('active S zero');C[2]++;}
   else{let g=[...W[T.g]].map(x=>A[+x]).join('');raw+=g===t?b:-1;C[g===t?0:1]++;}
  }
  if(raw!==expected||C.reduce((a,b)=>a+b,0)!==F[k])throw Error('signed replay');
  console.log(JSON.stringify({k,scheme,raw,C,R}));
 }
}
for(let k of [8,9])run(k);
