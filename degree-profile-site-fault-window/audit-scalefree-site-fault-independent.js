'use strict';
// Exact independent smoke test, no graph packages, limits or floating-point decisions.
const eq=(a,b,x)=>{if(a!==b)throw Error(x+': '+a+' != '+b); checks++;};
const degrees=[3,3,2,2,2,2], n=degrees.length, own=degrees.flatMap((d,i)=>Array(d).fill(i)), H=own.length;
let checks=0, pairCount=0, simpleCount=0;
const pi=[], graphs=new Map(), tests=[];
const pop=x=>x?1+pop(x&(x-1)):0;
const bit=(a,b)=>{if(a>b)[a,b]=[b,a];return 1<<(b*(b-1)/2+a);};
const df=x=>x<=0?1:x*df(x-2);
const inside=(m,i)=>(m>>i)&1;
const sum=m=>degrees.reduce((s,d,i)=>s+d*inside(m,i),0);
const states=[[3,12],[5,42],[6,9],[9,36],[17,14],[24,39],[7,24],[11,52],[14,33],
              [21,10],[19,44],[7,56],[13,50],[15,32],[1,20],[2,9],[4,26],[8,53],
              [16,10],[32,31]];
for(const [S,D] of states){ if(S&D)throw Error('patterns must be disjoint');tests.push([S,D,Array(8).fill(0)]); }
function match(mask){
 if(mask){
   const a=31-Math.clz32(mask&-mask);mask^=1<<a;
   for(let m=mask;m;m&=m-1){const b=31-Math.clz32(m&-m); pi.push([own[a],own[b]]);match(mask^(1<<b));pi.pop();}
   return;
 }
 pairCount++;
 let g=0, ok=true;
 for(const [i,j] of pi){ if(i===j || (g&bit(i,j))){ok=false;break;}g|=bit(i,j); }
 if(ok){simpleCount++;graphs.set(g,(graphs.get(g)||0)+1);}
 for(const [S,D,tab] of tests){
   let h=0, admissible=true;
   for(const [i,j] of pi){const a=inside(S,i),b=inside(S,j);if(a&&b)h++;else if(a&&!inside(D,j)||b&&!inside(D,i)){admissible=false;break;}}
   if(admissible)tab[h]++;
 }
}
match((1<<H)-1);
eq(pairCount,df(H-1),'all matchings');
const fak=k=>k<2?1:k*fak(k-1);
const mult=degrees.reduce((a,d)=>a*fak(d),1);
for(const v of graphs.values())eq(v,mult,'constant config multiplicity for each simple graph');
eq(simpleCount,graphs.size*mult,'uniform simple law');
const countColored=(a,c,t,h)=>a<0||c<0||h<0?0:a===0?(h===0?df(c+t-1):0):
   (a>=2?(a-1)*countColored(a-2,c,t,h-1):0)+(c>=1?c*countColored(a-1,c-1,t,h):0);
for(const [S,D,tab] of tests)for(let h=0;h<tab.length;h++)eq(tab[h],countColored(sum(S),sum(D),H-sum(S)-sum(D),h),'colored pairing recurrence');
function pNum(deleteR,keepR){return 2**deleteR*3**keepR*5**(n-deleteR-keepR);}
for(const g of graphs.keys()){
 const N=degrees.map((d,i)=>{let x=0;for(let j=0;j<n;j++)if(i!==j&&(g&bit(i,j)))x|=1<<j;return x;});
 const one=Array(n).fill(0), two=Array.from({length:n},()=>Array(n).fill(0));
 for(let D=0;D<1<<n;D++){
   const w=2**pop(D)*3**(n-pop(D));const iso=[];
   for(let i=0;i<n;i++)if(!inside(D,i) && (N[i]&D)===N[i]){one[i]+=w;iso.push(i);}
   for(const i of iso)for(const j of iso)if(i<j)two[i][j]+=w;
 }
 for(let i=0;i<n;i++){
   eq(one[i],pNum(degrees[i],1),'exact single-isolate weight');
   for(let j=i+1;j<n;j++)eq(two[i][j],inside(N[i],j)?0:pNum(pop(N[i]|N[j]),2),'actual close-pair weight');
 }
}
// Parity-conditional weighted power-law sum: finite law k=2...5, gamma=6, q=2/5.
// Scale the base degree weights by a common denominator and q^k by 5^5.
const opts=[2,3,4,5], W=opts.map(k=>(60n/BigInt(k))**6n), F=opts.map(k=>2n**BigInt(k)*5n**BigInt(5-k));
const plus=x=>x.reduce((a,b)=>a+b,0n), Z=plus(W), V=plus(W.map((w,i)=>opts[i]%2?-w:w));
const B=plus(W.map((w,i)=>w*F[i])), T=plus(W.map((w,i)=>opts[i]%2?-w*F[i]:w*F[i]));
for(let l=2;l<=6;l++){
 let norm=0n,total=0n;
 function rec(k,par,weight,val){if(k===l){if(par===0){norm+=weight;total+=weight*val;}return;}
   for(let i=0;i<opts.length;i++)rec(k+1,par^(opts[i]%2),weight*W[i],val+F[i]);}
 rec(0,0,1n,0n);
 eq(2n*norm,Z**BigInt(l)+V**BigInt(l),'even probability identity');
 eq(2n*total,BigInt(l)*(B*Z**BigInt(l-1)+T*V**BigInt(l-1)),'rare weight parity identity');
}
console.log({checks,pairCount,simpleCount,graphs:graphs.size,disjointSetCases:tests.length});
