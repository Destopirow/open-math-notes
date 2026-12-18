'use strict';
const AUTHOR=JSON.parse(require('node:fs').readFileSync(process.argv[2]));

function pop(m){let n=0;for(;m;m&=m-1)n++;return n}
function cube(n){
 let worlds=[0,1,2],labels=Array(1<<n).fill(0),sz=labels.map((_,x)=>pop(x));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)worlds.push((1<<i)|(1<<j));
 for(let q=1;q<labels.length;q++)for(let i=0;i<worlds.length;i++) if(q&worlds[i])labels[q]|=1<<i;
 const U=(1<<worlds.length)-1,S=7;
 function minimum(F,mode){let winner=Infinity;for(let p=1;p<labels.length;p++){if(!F.has(sz[p]))continue;let v=0;
 for(let r=0;r<2;r++){let pset=(r?labels[p]:U^labels[p]),K=pset&S,best=Infinity;
 if(!K)continue;if(pop(K)===1)best=pop(pset&~S);
 for(let q=1;q<labels.length;q++){if(!F.has(sz[q])||!mode&&sz[q]===sz[p])continue;let pos=pset&labels[q],neg=pset&~labels[q];
 if(pop(pos&S)>1||pop(neg&S)>1)continue;
 let errors=(pos&S?pop(pos&~S):0)+(neg&S?pop(neg&~S):0);best=Math.min(best,errors);}
 v+=best;}
 winner=Math.min(winner,v);
 }return winner;}
 return minimum;
}
const old=AUTHOR;
let by={},tests=0;for(let n=3;n<=7;n++){let f=cube(n),w=0;for(let m=0;m<1<<n;m++){let F=new Set(Array.from({length:n},(_,i)=>i+1).filter(d=>m>>(d-1)&1));for(let p=0;p<2;p++){let z=f(F,p),k=analytic(n,F,p);if(z!==k)throw Error('mismatch '+[n,m,p,z,k]);w++;}}by[n]=w;tests+=w;}
function analytic(n,F,repeated){
const b2=x=>Math.max(0,x*(x-1)/2);let z=Infinity;
for(let p of F)for(let q of F){if(!repeated&&q===p)continue;
let b=n-p,u=n-q;
if(p<n){
 if(q<n) z=Math.min(z,b2(b)+b2(u)-b2(Math.min(b,u-1)));
 z=Math.min(z,b2(n)-b2(u)+b2(Math.max(0,b+u-(n-1))));
}
if(p>=2&&[...F].some(a=>(repeated||a!==p)&&a<n))z=Math.min(z,b2(n)-b2(b)+b2(Math.max(0,b-q)));
}
return z;}
function literal(z){let pool=[z.witness.P,z.witness.Q0,z.witness.Q1],F=new Set(z.F);
if(pool.some(a=>a.length!==new Set(a).size||a.some(d=>d<0||d>=z.n)||!F.has(a.length))||(!z.repeat&&pool.slice(1).some(a=>a.length===pool[0].length)))throw Error("illegal physical pools");
let choose=(h)=>{let r=Number(pool[0].some(x=>h.includes(x)));let s=Number(pool[1+r].some(x=>h.includes(x)));return z.witness.T[r][s];};
[[],[0],[1]].forEach((w,i)=>{if(choose(w)!==i)throw Error('strict short');});
let wrong=[];for(let i=0;i<z.n;i++)for(let j=i+1;j<z.n;j++)if(choose([i,j])>=0)wrong.push([i,j]);
if(wrong.length!==z.best||JSON.stringify(wrong)!==JSON.stringify(z.witness.bad))throw Error('actual error');return [z.n,z.F,z.repeat,wrong.length];}
const out={tested:tests,by,witness:old.samples.map(literal),lowerCheck:[0,1].map(m=>analytic(50,new Set([42,44]),m)),range:true};for(let k=1;k<=50;k++){let n=2*k+4,q=[n-k,n-k-2],x=analytic(n,new Set(q),0),y=analytic(n,new Set(q),1);if(x!==(k+2)*(k+1)/2||y!==k*(k-1)/2+k-1||x-y!==k+2)throw Error('range');}

console.log(JSON.stringify(out,null,2));
