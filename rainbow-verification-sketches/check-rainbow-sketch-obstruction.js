
"use strict";
function ok(x,msg="assert"){if(!x)throw Error(msg);}
function eachVec(p,n,callback){
 const a=Array(n).fill(0);
 function go(i){if(i===n){callback(a);return;}
 for(let j=0;j<p;j++){a[i]=j;go(i+1);}}
 go(0);
}
function eachPerm(n,callback) {
 const a=Array(n).fill(0);
 function go(i,u){if(i===n){callback(a);return;}
 for(let j=0;j<n;j++)if(!(u&(1<<j))){a[i]=j;go(i+1,u|(1<<j));}}
 go(0,0);
}
function group(mod){
 const n=mod.reduce((a,b)=>a*b,1);
 function add(x,y){let s=0,h=1;for(const m of mod){s+=h*((x+y)%m);x=Math.floor(x/m);y=Math.floor(y/m);h*=m;}return s;}
 function sca(c,x){let s=0;for(let i=0;i<c;i++)s=add(s,x);return s;}
 return {n,add,sca};
}
function histTests(mod) {
 const {n,add,sca}=group(mod), meta=[];
 for(const p of [2,3,5].filter(p=>p**n<=400000)){
  const found=new Set();
  eachPerm(n,q=>{const h=Array(n).fill(0);q.forEach((v,i)=>{const a=add(i,v);h[a]=(h[a]+1)%p;});found.add(h.join(""));});
  const pG=new Set([...Array(n).keys()].map(g=>sca(p,g)));
  let expected=0;
  eachVec(p,n,h=>{
   const w=h.reduce((a,b)=>a+b,0);let s=0;
   for(let g=0;g<n;g++)s=add(s,sca(h[g],g));
   const can=w<=n&&(n-w)%p===0&&(w===n?s===0:pG.has(s));
   ok(found.has(h.join(""))===can,"Hall residue disagreement");
   expected+=can;
  });
  meta.push([p,expected]);
 }
 return {mod,meta};
}
function kappa(x,k){
 if(k===3)return ((x<<1)^((x&4)?0b1011:0));
 if(k===4){let z=0;for(let shift=0;shift<4;shift+=2)z|=[0,2,3,1][(x>>shift)&3]<<shift;return z;}
 let ans=kappa(x&7,3),j=3;
 while(j<k){if(k-j===3){ans|=kappa((x>>j)&7,3)<<j;j+=3;}
 else{ans|=[0,2,3,1][(x>>j)&3]<<j;j+=2;}}
 return ans;
}
function pairings(k){
 if(k===4)return [[0,1],[2,4],[3,5],[6,7],[8,9],[10,12],[11,14],[13,15]];
 const p=[];for(let j=0;j<1<<k;j+=8)for(const [a,b] of [[0,6],[1,4],[2,3],[5,7]])p.push([j+a,j+b]);
 return p;
}
function rank(rows){
 const b=[];
 for(let x of rows){for(const y of b)if((x^y)<x)x^=y;if(x)b.push(x);}
 return b.length;
}
function cubeCheck(k,exhaustive){
 const n=1<<k,p=pairings(k),full=(1n<<BigInt(n))-1n;
 const h=Array(n),mu=Array(n);
 for(let i=0;i<n;i++)h[i^kappa(i,k)]=i; // h = (I+K)^(-1) = I+M.
 for(let i=0;i<n;i++)mu[i]=i^h[i];
 ok(new Set(h).size===n&&new Set(mu).size===n);
 ok(new Set(p.flat()).size===n);
 const row=p.map(([x,y])=>{const u=kappa(x^y,k);return (1n<<BigInt(x))|(1n<<BigInt(y))|(1n<<BigInt(x^u))|(1n<<BigInt(y^u));});
 ok(rank(row)===n/2);
 if(exhaustive)for(let mask=0;mask<1<<(n/2);mask++){
  const pi=mu.slice();
  let s=full;
  for(let j=0;j<p.length;j++)if(mask&(1<<j)){const [x,y]=p[j];[pi[x],pi[y]]=[pi[y],pi[x]];s^=row[j];}
  const out=pi.map((y,x)=>x^y), counts=Array(n).fill(0);out.forEach(z=>counts[h.indexOf(z)]^=1);
  const c=counts.reduce((st,b,i)=>st|(BigInt(b)<<BigInt(i)),0n);
  ok(s===c&&(new Set(out).size===n)===(mask===0));
 }
 return {k,rank:rank(row),masks: k<=4?row.map(x=>x.toString(16)):undefined};
}
function streamTest(n){
 const m=n/2,X=[...Array(m).keys()],Y=[...Array(n).keys()].slice(m),families=Array.from({length:1<<n},()=>new Map());
 eachPerm(n,q=>{
  if(new Set(q.map((v,i)=>i^v)).size!==n)return;
  const B=X.reduce((s,i)=>s|1<<q[i],0), C=X.reduce((s,i)=>s|1<<(i^q[i]),0);
  families[B].set(C,q.slice());
 });
 const f=families.reduce((x,y)=>x.size>=y.size?x:y);
 for(const [a,p] of f)for(const [b,q] of f){
  const u=[...p.slice(0,m),...q.slice(m)];
  ok(new Set(u).size===n);
  ok((new Set(u.map((v,i)=>i^v)).size===n)===(a===b));
 }
 return {n,lexPrefixColorSets:f.size,crossTests:f.size**2};
}
const result={
 histogram:[[3],[5],[6],[2,2],[2,4],[2,2,2]].map(histTests),
 cube:[3,4,5,6,7,8,9,10].map(k=>cubeCheck(k,k<=4)),
 streaming:streamTest(8)
};
console.log(JSON.stringify(result));