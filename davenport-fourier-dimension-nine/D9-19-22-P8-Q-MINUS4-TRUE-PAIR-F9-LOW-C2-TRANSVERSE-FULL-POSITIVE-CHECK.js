"use strict";
// Start from actual quotient occupancy and positive exterior capacities.
const axes=[1,2,4,8,16];
const array=(profile)=>{let a=Array(32).fill(0);for(const [x,n] of profile)a[x]=n;return a;};
const canon=array([[0,1],...axes.map(x=>[x,2])]);
const families={};
function counter(name){return families[name]??=( {rows:0,capOK:0,prefix:[0,0,0,0],complete:0,capFour:0} );}
function test(name,A,Z,B){
 const h=counter(name);h.rows++;
 const Bcnt=Array(32).fill(0);B.forEach(x=>Bcnt[x]++);
 const H=A.flatMap((v,x)=>v%2?[x]:[]);
 let y=Array(32).fill(0);y[0]=1;
 for(const x of H)for(const z of B.concat(Z))y[x^z]^=1;
 const Y=y.flatMap((v,x)=>v?[x]:[]);
 if(Y.length!==1&&Y.length!==3)throw Error(JSON.stringify({name,Y}));
 // A*P0>= a(t) A(x+t). Four coefficient and cap<=7 excludes any a(t)>=2.
 if(A.includes(4)){if(Math.max(...Bcnt)!==1)throw Error("cap-four hypothesis");h.capFour++;return;}
 if(A.filter(x=>x>=2).length<=B.length)throw Error("triple test needs more doubled sites than defect units");
 const c=A.map((a,x)=>4+3*Bcnt[x]-a-Number(Z.includes(x))-Y.reduce((s,z)=>s+A[x^z],0));
 if(c.some(x=>x<0))return;h.capOK++;
 const labels=[];for(let r=0;r<32;r++)if(!Y.includes(r)&&!A.some((a,x)=>2*a>c[x^r]))labels.push(r);
 function visit(start,chosen,t){
  if(chosen===(9-Y.length)/2){h.complete++;return}
  for(let p=start;p<labels.length;p++){const r=labels[p],u=t.map((a,x)=>a-2*A[x^r]);
   if(u.some(x=>x<0))continue;h.prefix[chosen]++;visit(p+1,chosen+1,u);}
 }
 visit(0,0,c);
}
for(let y=0;y<32;y++)for(let l=y;l<32;l++)test("h1-union1",canon,[0],[0,y,l]);
for(let y=1;y<32;y++)for(let l=0;l<32;l++)test("h1-union2",canon,[y],[0,y,l]);
for(let y=1;y<32;y++)for(let l=y+1;l<32;l++)test("h1-union3",canon,[0,y,l],[0,y,l]);
const h3=[
 [[0,3],[1,1],[2,1],[4,2],[8,2],[16,2]],
 [[0,1],[1,1],[2,1],[4,2],[8,2],[16,4]],
];
for(let n=2;n<=5;n++){const w=(1<<n)-1;
 for(let b=0;b<=1;b++)for(let i=0;i<=n;i++){let j=2-b-i;if(j<0||j>5-n)continue;
 const odd=new Set([...axes.slice(0,i),...axes.slice(n,n+j),...(b?[w]:[])]);
 h3.push([[0,1],...axes.concat(w).map(x=>[x,odd.has(x)?1:2])]);}}
for(const p of h3){const A=array(p),H=p.filter(([,v])=>v%2).map(([x])=>x);
 for(const Z of [...H.map(x=>[x]),H])test("h3",A,Z,H);}
if(h3.length!==18||Object.values(families).some(x=>x.complete))throw Error(JSON.stringify({h3,families}));
console.log(JSON.stringify({h3:h3.length,families}));