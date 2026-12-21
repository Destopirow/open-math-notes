
const I=n=>Array.from({length:n},(_,i)=>i),tab=(n,f)=>I(n).map(f),sum=a=>a.reduce((s,x)=>s+x,0),c=(a,b,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0);
const rank=(L)=>{let S=new Set([0]);for(let z of L)for(let y of [...S])S.add(y^z);return Math.log2(S.size)};
function* slots(n,k,p=[]){if(n===1){yield [...p,k];return;}for(let z=0;z<=k;z++)yield*slots(n-1,k-z,[...p,z]);}
let low3= [3,7,15].map(w=>{let S=[1,2,4,8,w],avoid=I(16).filter(t=>!S.includes(t)&&!S.some(x=>S.includes(t^x)));let R=avoid.map(t=>[t]);if(avoid.length===3)R.push(avoid);return [avoid,R.map(r=>tab(16,x=>(1+(x===0)+r.filter(t=>[0,...S].includes(x^t)).length)%2).reduce((a,b)=>a+b,0))]});
let A4=[...slots(8,11)].filter(A=>A[0]%2&&A.slice(1).every(x=>!(x%2))&&Math.max(...A)<=8&&rank(I(8).filter(x=>A[x]))===3);
let L8=[...slots(8,6)];
function checks(A,m,checkSame){
 let n=A.length, ix=I(n),res=[0,0,0];
 let cap=tab(n,i=>m+8*(i===0)-4*A[i]); if(cap.some(x=>x<0))return res;
 const LL=n===8?L8:slots(n,6);
 for(let L of LL){
  let U=tab(n,i=>(cap[i]-c(A,L,i))/2);if(U.some(x=>x<0||x%1||x>m))continue;
  res[0]++;
  if(ix.some(x=>{let v=c(L,U,x)+2*L[x]+16*U[x]+2*A[x]+8*(x===0)-2*m;return v<0||v%3}))continue;
  res[1]++;
  if(checkSame&&ix.some(x=>{let v=c(L,L,x)+c(U,U,x)+32*L[x]+4*U[x]+c(A,A,x)-4*m+32*(x===0);return v<0||v%6}))continue;
  res[2]++;
 }
 return res;
}
let a4stat=A4.map(A=>checks(A,16,false)).reduce((a,b)=>a.map((v,i)=>v+b[i]),[0,0,0]);
let a5stat=[[3,4,4,0],[1,4,6,0]].map(A=>checks(A,32,true));
const T = [0,1,2,4], vals=I(256).filter(w=>I(8).filter(i=>w>>i&1).length%2).map(w=>tab(8,x=>T.reduce((s,i)=>s^(w>>(i^x)&1),0)).reduce((s,z,i)=>s+(z<<i),0));
let tetra=[...new Set(vals)].sort((a,b)=>a-b).map(x=>x.toString(16));
let U4=[0,3].map(j=>I(4).map(t=>{let A=[3,4,4,0],L=hist(j,t);return tab(4,x=>(32+6*(x===0)+3*(x===j)-(x===0)-c(A,L.map((v,i)=>v+4*(i===0)),x))/2)}));
function hist(j,t){return tab(4,x=>2*(x===t)+(j===0?4*(x===0):3*(x===0)+(x===3)))}
let data={low3,A4:A4.length,cap4:A4.filter(A=>A.every((a,x)=>4*a<=16+8*(x===0))).length,a4stat,a5stat,tetra,U4};
if (a4stat.join()!=='420,0,0'||JSON.stringify(a5stat)!=='[[4,2,0],[4,1,0]]'||U4.some(Q=>Q.some(U=>U.every(x=>x>=0))))throw Error(JSON.stringify(data));
console.log(JSON.stringify(data));
