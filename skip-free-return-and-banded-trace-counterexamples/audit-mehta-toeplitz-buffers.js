'use strict';
// Exact independent replay of the proportional and fixed-buffer fixtures.
function ok(c,m){if(!c)throw Error(m);}
const B=BigInt, G=1000000000n;
function range(n){return Array.from({length:n},(_,i)=>i);}
function closedSum(a,b,m){
 const H=Math.max(a,b),L=Math.min(a,b);
 return B(a+b+1)*B(m-H)-B(L)*B(L+1);
}
let literal=0;
for(let a=1;a<=10;a++)for(let b=a;b<=10;b++){
 const S=a+b+2,m=S+3;let sum=0n;
 for(let i=0;i<S;i++)for(let j=0;j<S;j++)if(i!==j&&(a!==b||i<j)){
  let x=0,lo=0,hi=0;
  for(let w=0;w<S;w++){x+=w===i?a:w===j?b:-1;lo=Math.min(lo,x);hi=Math.max(hi,x);}
  ok(x===0,'return');sum+=B(m-hi+lo);literal++;
 }
 ok(sum===B(S)*closedSum(a,b,m)/(a===b?2n:1n),'boundary count');
}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function plus([a,b],[c,d]){
 const g=gcd(b,d),v=b/g;let n=a*(d/g)+c*v, den=v*d,h=gcd(n,den);
 return [n/h,den/h];
}
function pows(a,N){const r=[1n];for(let i=1;i<=N;i++)r.push(a*r.at(-1));return r;}
function check(N,mode){
 const m=mode==='P'?Math.floor((101*N+99)/100):N+7;
 const step=mode==='P'?5:11;
 const D=mode==='P'?range(N+1).filter(d=>4*N<=10*d&&10*d<=6*N&&(((2*d-N)%10+10)%10)===(N%2?5:0)):
 range(N%2?22:21).map(j=>(N+step*(2*j-(N%2?21:20)))/2);
 ok(D.every(Number.isInteger)&&D.length>0&&3*D[0]>N&&D.at(-1)<N-1&&D[0]>1,'type support');
 const z=B(N),u=z-2n,M=B(m),w=Array(N+1).fill(0n);w[0]=M*z**4n;
 for(const d of D)w[d]+=B(d*(m-d+1))*2n*z*z;
 for(let i=0;i<D.length;i++)for(let j=i;j<D.length;j++){
  const s=D[i]+D[j];if(s<=N)w[s]+=B(s)*closedSum(D[i]-1,D[j]-1,m)*(i===j?2n:4n);
 }
 const MP=pows(M,N);
 let pre=[],baseDen=[],worst=0;
 for(let n=1;n<=N;n++){
  let term=0n,C=1n;
  for(let s=0;s<=n;s++){
   term+=w[s]*C*MP[s];
   if(s<n)C=C*B(n-s)/B(s+1);
  }
  pre[n]=term;baseDen[n]=z**4n*MP[n];
  if(n===1)ok(term===baseDen[n],'hold calibration');
  if(2<=n&&n<=N-2){ok(term<baseDen[n],'an earlier trace');if(!worst||term*baseDen[worst]>pre[worst]*baseDen[n])worst=n;}
 }
 const LB=B((N-1)*(m-N+2));
 const remain=baseDen[N-1]-pre[N-1],v=[remain,baseDen[N-1]*LB];
 ok(remain>0n,'top positivity');
 ok(pre[N-1]*v[1]+LB*v[0]*baseDen[N-1]===baseDen[N-1]*v[1],'penultimate trace equality');
 let sym=plus([u,z],[1n,M]);
 for(const d of D)sym=plus(sym,[2n*z**B(d-1),z*z*u**B(d-1)]);
 sym=plus(sym,[v[0]*z**B(N-2),v[1]*u**B(N-2)]);
 ok(sym[0]<sym[1],'full symbol is below 1');
 const trace=[pre[N]+B(N)*remain,baseDen[N]];
 ok(trace[0]>trace[1],'next trace >1');
 return {N,m,middleTypes:D.length,worstBeforeCalibration:worst,
  massDeficitPpb:String((sym[1]-sym[0])*G/sym[1]),nextTraceExcessPpb:String((trace[0]-trace[1])*G/trace[1])};
}
const defaults=['P:1000','P:1001','F:700','F:701'];
const args=typeof process==='undefined'?[]:process.argv.slice(2);
const fixtures=(args.length?args:defaults).map(x=>{if(!defaults.includes(x))throw Error('choose only a listed fixture: '+defaults.join(', '));const [mode,n]=x.split(':');return check(Number(n),mode);});
console.log(JSON.stringify({literal,fixtures}));

