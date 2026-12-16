'use strict';
const fact=[1];for(let k=1;k<=10;k++)fact[k]=k*fact[k-1];
function choose(n,k){return k<0||k>n?0:fact[n]/fact[k]/fact[n-k]}
function pc(n){n-=n>>>1&0x55555555;n=(n&0x33333333)+(n>>>2&0x33333333);return ((n+(n>>>4)&0x0f0f0f0f)*0x01010101)>>>24}
function canonical(s){let M=new Map(),q='';for(let x of s){if(!M.has(x))M.set(x,M.size);q+=M.get(x);}return q}
function patterns(m,visit){
 function go(q,r){if(q.length===m){visit(q,r);return;}for(let a=0;a<=r;a++)go(q+a,Math.max(r,a+1));}
 go('',0);
}
function histCompiler(){
 const cache=new Map;let leaf=0,subsets=0;
 function hist(q){
  if(cache.has(q))return cache.get(q);
  const n=q.length,p=Array(9).fill(0);
  let r=0;for(let j=0;j<n;j++){let v=+q[j];p[v]|=1<<j;r=Math.max(r,v+1)}
  let H=Array.from({length:10},()=>new Int32Array(n+1)),T=Array.from({length:r+1},()=>new Int32Array(n+1));
  for(let B=0;B<1<<r;B++){
   let h=T[pc(B)];subsets++;
   function walk(s,R){
    if(!s){h[pc(R)]++;leaf++;return}
    for(let v=s;v;v&=v-1){
     let x=v&-v,j=31-Math.clz32(x),u=R|p[j];walk(s^x,u&~(u-((R<<1)|1)));
    }
   } walk(B,0);
  }
  for(let k=0;k<=9;k++){
   for(let s=0;s<=Math.min(r,k);s++){
    let fac=choose(9-r,k-s)*fact[k]/fact[s];
    for(let j=0;j<=n;j++)H[k][j]+=fac*T[s][j];
   }
   if(H[k].reduce((a,b)=>a+b,0)!==fact[9]/fact[9-k])throw Error('mass '+q+':'+k);
  }
  cache.set(q,H);return H;
 }
 return {hist,stats:()=>({cache:cache.size,leaf,subsets})};
}
function allL(widths,curve,price){
 const {hist,stats}=histCompiler(), out=[];
 const scale=1000000n;
 for(let m of widths){
  const pr=price[m],cost=pr.reduce((a,b)=>a+b,0),base=BigInt(cost)*scale;
  let num=0,best=-1n,bNoIdentity=-1n,globalFree=Array(10).fill(0n),wit=null,classes=[], freeWitness=null;
  const sc=new Map;
  function val(q){
   if(sc.has(q))return sc.get(q);
   let a=hist(q).map((row,k)=>row.reduce((z,n,r)=>z+(n?curve(k,m,pr[r],n):0n),0n));
   sc.set(q,a);return a
  }
  patterns(m,(q,r)=>{
   num++;let shapes=[q];
   for(let d=0;d<r;d++)shapes.push(canonical(q.replaceAll(String(d),'')));
   let R=shapes.map(val);
   let independent=0n;
   for(let k=0;k<10;k++){let z=R.reduce((z,u)=>u[k]>z?u[k]:z,0n);independent+=z;globalFree[k]=z>globalFree[k]?z:globalFree[k];}
   if(independent>bNoIdentity){bNoIdentity=independent;freeWitness=q;}
   let N=1<<r,f=Array(N).fill(-1n);f[0]=0n;let history=[];
   for(let k=0;k<10;k++){
    let cur=Array(N).fill(-1n),rec=Array(N).fill(null);
    function offer(B,x,j,prev){if(x>cur[B]){cur[B]=x;rec[B]=[prev,j];}}
    for(let s=0;s<N;s++)if(f[s]>=0n){
     offer(s,f[s]+R[0][k],0,s);
     for(let j=0;j<r;j++)if(!(s>>j&1))offer(s|1<<j,f[s]+R[j+1][k],j+1,s);
    }
    history.push(rec);f=cur;
   }
   let s=N-1,v=f[s];if(v<0n)throw Error('no injection');
   if(v>best){
    best=v;let t=[],us=Array(r).fill(-1);
    for(let k=9;k>=0;k--){let [p,j]=history[k][s];t.unshift(j);if(j)us[j-1]=k;s=p;}
    if(s||us.some(j=>j<0))throw Error('injection');
    const word=[...q].map(j=>us[+j]).join('');
    wit={q,word,assign:t,profile:t.map((j,k)=>[...hist(shapes[j])[k]]),rawBeforeFloor:String(v+base)};
   }
   classes.push([q,r,Number((v+base)/scale),Number((independent+base)/scale)]);
  });
  out.push({m,num,best:Number((best+base)/scale),independent:Number((bNoIdentity+base)/scale),independentPattern:Number((globalFree.reduce((a,b)=>a+b,base))/scale),wit,freeWitness,classes});
 }
 return {out,stats:stats()};
}
