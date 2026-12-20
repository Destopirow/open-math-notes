
function minQ(Q){
const R=Array.from({length:32},(_,i)=>i).filter(x=>!Q.includes(x));
let hist={},best=99,ex,eligible=0,withDirection=0;
const base=Array(32).fill(0); Q.forEach((v,i)=>{for(let j=0;j<i;j++)base[v^Q[j]]++;});
for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)for(let k=j+1;k<R.length;k++)for(let l=k+1;l<R.length;l++){
let a=[R[i],R[j],R[k],R[l]], w=base.slice();
a.forEach((v,i)=>{for(let j=0;j<i;j++)w[v^a[j]]++;for(let q of Q)w[v^q]+=2;});
let K=w.reduce((s,v)=>s+Math.max(0,Math.ceil((v-2)/3)),0);
hist[K]=(hist[K]??0)+1;
if(K<=12){eligible++;const D=new Set(Q.flatMap(q=>[...Q,...a].map(y=>q^y)));if(Array.from({length:31},(_,i)=>i+1).some(d=>!D.has(d)))withDirection++;}
if(K<best){best=K;ex=a;}
}
return {best,ex,hist,eligible,withDirection};
}

function rank6(){
 const pc=x=>{let s=0;while(x){s++;x&=x-1;}return s};
 const Q=[1,2,4,8,16,32,64];
 const orig=new Int8Array(128);Q.forEach((v,i)=>{for(let j=0;j<i;j++)orig[v^Q[j]]++;});
 const C=x=>x<=2?0:Math.floor(x/3);
 let counts={}, out={};
 for(let a of [7,31]){
 let L=Array.from({length:128},(_,i)=>i).filter(x=>x!==a&&(pc(x)&1)&&pc(x)>=pc(a)), X=[], cost=0, W=orig.slice(), depth=Array(7).fill(0), best=100;
 const add=(t,v)=>{cost+=C(W[t]+v)-C(W[t]);W[t]+=v;};
 const extend=x=>{for(let y of Q)add(x^y,2);for(let y of X)add(x^y,1);X.push(x);};
 const undo=()=>{let x=X.pop();for(let y of Q)add(x^y,-2);for(let y of X)add(x^y,-1);};
 function dfs(i){
  if(cost>12)return;
  depth[X.length]++;
  if(X.length===6){best=Math.min(best,cost);out[a]??=[];out[a].push({P:X.slice(),cost});return;}
  for(let j=i;j<=L.length-(6-X.length);j++){extend(L[j]);dfs(j+1);undo();}
 }
 extend(a);dfs(0);counts[a]={depth,best};
 }
 return {counts,out};
}

function rank6Gate(){
 const {out}=rank6(), Q=[1,2,4,8,16,32,64], O={};
 for(let [a,L] of Object.entries(out)){
  let n=0,supported=0,best=99,ex, phase=0;
  for(let u of L){
   const {P}=u,W=Array(128).fill(0),DS=new Set();
   Q.forEach((v,i)=>{for(let j=0;j<i;j++){W[v^Q[j]]++;DS.add(v^Q[j]);}for(let p of P){W[v^p]+=2;DS.add(v^p);}});
   P.forEach((v,i)=>{for(let j=0;j<i;j++)W[v^P[j]]++;});
   const R=Array.from({length:127},(_,i)=>i+1).filter(x=>!DS.has(x)&&(x.toString(2).split("1").length%2));
   let ok=false;
   for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){let a=R[i],b=R[j];if(DS.has(a^b))continue;
    for(let k=j+1;k<R.length;k++){let c=R[k];if(DS.has(a^c)||DS.has(b^c))continue;
     n++;let w=W.slice();for(let x of [a,b,c,a^b,a^c,b^c])w[x]++;
     let cost=w.reduce((x,v)=>x+Math.max(0,Math.ceil((v-2)/3)),0);
     best=Math.min(cost,best);
     if(cost<=12){phase++;ok=true;ex??={P,S:[0,a,b,c],cost};}
    }
   }
   if(ok)supported++;
  }
  O[a]={n,supported,best,ex,phase};
 }
 return O;
}
const Q5=[[0,1,2,3,4,8,16],[0,1,2,4,8,15,16]].map(minQ), Q6=rank6Gate();
if(String(Q5.map(x=>[x.best,x.eligible,x.withDirection]))!=="11,12,0,14,0,0"||
   String([Q6[7].n,Q6[7].supported,Q6[7].best,Q6[31].n,Q6[31].supported,Q6[31].best])!=="3456,0,13,120,0,13")
 throw Error(JSON.stringify({Q5,Q6}));
console.log(JSON.stringify({Q5,Q6},null,2));