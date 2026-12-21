
function pop(m){let z=0;for(;m;m&=m-1)z++;return z;}
function boxCut(groups){
 const p=1<<groups.length, ms=new Int32Array(p), words=new Uint32Array(p),best=Array(32).fill(-1);
 best[0]=0;
 let tot=0;for(const [n] of groups)tot+=n;
 for(let j=1;j<p;j++){
  const i=31-Math.clz32(j&-j),k=j&(j-1),[n,m]=groups[i];
  ms[j]=ms[k]+n;words[j]=words[k]|m;const ell=pop(words[j]);
  if(ms[j]>best[ell])best[ell]=ms[j];
 }
 const join=words[p-1],s=pop(join),B=best.map((n,l)=>[l,n]).filter(([,n])=>n>=0);
 return {join,s,tot,bud:x=>Math.min(...B.map(([ell,n])=>tot-n+x*ell)),B};
}
function intervalBudget(groups,x){
 const L=Math.max(0,...groups.map(g=>g[2]));
 const f=Array(L+1).fill(x);let out=0;
 for(const [mass,l,u] of groups.slice().sort((a,b)=>a[2]-b[2])){
  let n=mass;for(let j=l;j<=u&&n;j++){let v=Math.min(f[j],n);f[j]-=v;n-=v;out+=v;}
 }
 return out;
}
function lcs(P,t){
 let D=Array(t.length+1).fill(0);
 for(const d of P){let p=0;for(let i=1;i<=t.length;i++){let b=D[i];D[i]=d===t[i-1]?p+1:Math.max(D[i-1],D[i]);p=b;}}
 return D[t.length];}
function Linterval(p,t,s){
 const e=Array(p.length+1).fill(t.length+1);e[0]=0;
 for(const x of p){const i=t.indexOf(x)+1;if(!i)continue;
  for(let j=e.length-1;j>=1;j--)if(e[j-1]<i&&i<e[j])e[j]=i;}
 let low=0,high=0;
 for(let j=0;j<e.length&&e[j]<=t.length;j++){low=j;high=Math.max(high,j+Math.min(s,t.length-e[j]));}
 return [low,high];
}
function Gprefix(p,t,c){let i=0,j=0;for(let h=0;h<p.length;h++)if(t[h]===p[h])h<c?i++:j++;return [i,j];}
function add(m,z,n=1){m.set(z,(m.get(z)??0)+n);}
const v=[2,0,0,1,1,0,0,0,4,0], k=5,A=[];
function gen(t,S,score){if(t.length===k){if(score===1)A.push(t);return;}for(let i=0;i<10;i++)if(i!==k&&!(S>>i&1)&&score+v[i]<=1)gen(t+i,S|1<<i,score+v[i]);}
gen('',0,0);
const prefix='337',a=5,c=2,x=200,g=new Map(),l=new Map();
for(const t of A){add(g,Gprefix(prefix,t,c).join(','));add(l,Linterval(prefix,t,a-prefix.length).join(','));}
const box=Array.from(g,([q,n])=>{let [i,j]=q.split(',').map(Number),m=0;
 for(let z=j;z<=j+2;z++)m|=1<<(i*(a-c+1)+z);return [n,m];});
const L=Array.from(l,([q,n])=>[n,...q.split(',').map(Number)]),Lg=boxCut(L.map(([n,i,j])=>[n,((1<<(j-i+1))-1)<<i]));
const Gg=boxCut(box),Lcap=intervalBudget(L,x);
if(Lcap!==Lg.bud(x))throw Error('greedy interval/cut mismatch');
let gPhys=0,lPhys=0,gWord='',lWord='';
const attained=A.map(()=>new Set());
for(let s=0;s<100;s++){
 const q=prefix+String(s).padStart(2,'0'),h1=new Map(),h2=new Map();let tindex=0;
 for(const t of A){add(h1,Gprefix(q,t,c).join(','));const z=lcs(q,t);add(h2,z);attained[tindex++].add(z);}
 const a1=[...h1.values()].reduce((s,n)=>s+Math.min(n,x),0),a2=[...h2.values()].reduce((s,n)=>s+Math.min(n,x),0);
 if(a1>gPhys){gPhys=a1;gWord=q;}
 if(a2>lPhys){lPhys=a2;lWord=q;}
}
for(let i=0;i<A.length;i++){const [l,u]=Linterval(prefix,A[i],a-prefix.length);for(let z=l;z<=u;z++)if(!attained[i].has(z))throw Error('missing physical L outcome');
 if(attained[i].size!==u-l+1)throw Error('forbidden physical L outcome');}
const out={n:A.length,k,root:v,r:1,prefix,a,c,x,g:[...g],l:[...l],gOracle:Gg.bud(x),lOracle:Lcap,gArity:Gg.s,lArity:Lg.s,gPhys,gWord,lPhys,lWord};
console.log(JSON.stringify(out));
