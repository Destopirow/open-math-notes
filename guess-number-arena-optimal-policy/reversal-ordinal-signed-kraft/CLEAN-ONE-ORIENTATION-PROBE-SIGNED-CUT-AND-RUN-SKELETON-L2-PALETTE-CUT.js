const ARITY=[[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1]],[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1]],[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,1,1,1,1]],[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,2,1,1,1],[1,1,2,3,1,1],[1,1,2,3,1,1],[1,1,2,2,1,1]],[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,2,1,1,1],[1,1,2,5,1,1],[1,1,2,4,7,1],[1,1,2,3,5,1]],[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,2,1,1,1],[1,1,2,6,1,1],[1,1,2,4,7,1],[1,1,2,3,5,7]],[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,2,1,1,1],[1,1,2,6,1,1],[1,1,2,4,7,1],[1,1,2,3,5,7]],[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,2,1,1,1],[1,1,2,6,1,1],[1,1,2,4,7,1],[1,1,2,3,5,7]],[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,2,1,1,1],[1,1,2,6,1,1],[1,1,2,4,7,1],[1,1,1,3,5,7]],[[1,1,1,1,1,1],[1,1,1,1,1,1],[1,1,2,1,1,1],[1,1,2,6,1,1],[1,1,1,4,7,1],[1,1,1,1,5,7]]];

function shortSolve(n,e,b,M){
 const key=[n,e,b,M].join(':');if(memo.has(key))return memo.get(key);
 if(b<=0||n+e<=1)return b>0?(e?9:n)*b:0;
 const mass=n+9*e;
 let high=Math.max(0,(b+1)*(e?9:1)-mass);
 for(let z=0;z<=n;z++){
  function go(a,left,last,minWidth){if(!left){
   if(a.length+Number(z+e>0)<2)return;
   for(let m=Math.max(1,minWidth);m<=9;m++){
    const c=1+(M>>m&1),B=b-c,MM=M|1<<m;
    if(B<0)continue;
    let v=shortSolve(z,e,B,MM);for(const j of a)v+=shortSolve(j,0,B,MM);high=Math.max(high,v);
   }return;}
   for(let j=1;j<=Math.min(last,left);j++)if(minWidth+j*(a.length+1)<=9)go([...a,j],left-j,j,minWidth+j*(a.length+1));}
  go([],n-z,n-z,0);
 }
 memo.set(key,high);return high;
}
const memo=new Map();

const A=ARITY,D=[0,0,2,3,7,7,7,7,7,7],f=k=>k<2?1:k*f(k-1);
const pop=x=>{let z=0;for(;x;x&=x-1)z++;return z;};
const T=Array.from({length:1024},(_,i)=>i).filter(i=>pop(i)<=5);
function F(k,N,S,B=8,A=1) {
 const d=D[k],p=Math.min(N+S,Math.max(A*d**(B-1),Math.min(S,A*d**B)));
 if(!p)return 0;let h=0,u=A;while(u<p){u*=d;h++;}
 return (B-h)*p+(h?Math.floor((u-p)/(d-1)):0)+Math.min(p,S);
}
const W=Array.from({length:1024},(_,S)=>{const k=pop(S);return {S,k,w:k<=9?f(9-k):0}}).filter(x=>x.k>=2&&x.k<=9&&!(x.S>>x.k&1));
const C=new Map();
for(let k=2;k<10;k++)for(let mode=0;mode<3;mode++)for(let n=0;n<=5;n++)for(let h=0;h<=5;h++)for(let s of [0,1]){
 const arity=mode===0?1:mode===1? h<=2?1:h<=4?2:3:A[k][n][h],
 N=s?0:f(k)/2,S=s?f(k)/2:0;
 C.set([k,mode,n,h,s].join(':'),F(k,N,S,7,arity)*f(9-k));
}
const all=Array(2160).fill(0);for(let k=2;k<10;k++)for(let m=0;m<3;m++)for(let n=0;n<=5;n++)for(let h=0;h<=5;h++)for(let s=0;s<2;s++)all[k*216+m*72+n*12+h*2+s]=C.get([k,m,n,h,s].join(':'));const cf=(k,m,n,h,s)=>all[k*216+m*72+n*12+h*2+s];
let best={};
for(let a=0;a<10;a++)for(let b=a+1;b<10;b++){
 const mask=(1<<a)|(1<<b),hitMask=mask&~2,missMask=1023&~(mask|2),H=pop(hitMask),J=9-H;
 let other=0; const groups=[[],[]];
 for(const p of W){const h=pop(p.S&mask);
 if(h===2){other+=F(p.k,0,f(p.k)/2)*p.w;groups[1].push({...p,s:1});}
 else groups[h].push({...p,s:0});}
 for(let m=2;m<=9;m++){
 const M=1<<m, candidates=[];
 for(let branch=0;branch<2;branch++){
  const B=groups[branch],N=branch?H:J,e=1-branch,S0=branch?hitMask:missMask;
  const u=[{raw:shortSolve(N,e,9,M)*40320+B.reduce((u,p)=>u+cf(p.k,0,0,0,p.s),0),a:'Y'},
  {raw:(e?81:9)*40320,a:'S'}];
  for(let mode of [1,2]){
   let max=-1,W=-1;
   for(const t of T){const n=pop(t);
    const hits=mode===1?pop(t&S0):0;
    let w=(shortSolve(N-hits,e,8,M)+shortSolve(hits,0,8,M))*40320;
    for(const p of B)w+=cf(p.k,mode,n,pop(t&p.S),p.s);
    if(w>max){max=w;W=t;}
   }u.push({raw:max,a:mode===1?'L':'R',palette:W});}
  u.sort((a,b)=>b.raw-a.raw);candidates.push(u[0]);
 }
 const raw=other+candidates.reduce((x,y)=>x+y.raw,0);
 if(raw>(best[m]?.raw??0))best[m]={raw,a,b,other,candidates};
 }}
console.log(JSON.stringify(best));