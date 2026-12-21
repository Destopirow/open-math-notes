
const I=n=>Array.from({length:n},(_,i)=>i),tab=(n,f)=>I(n).map(f),cv=(a,b,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0),Sum=a=>a.reduce((s,v)=>s+v,0);
function* parts(n,k,p=[]){if(n===1){yield [...p,k];return}for(let i=0;i<=k;i++)yield*parts(n-1,k-i,[...p,i]);}
function single(A,m){let n=A.length,st=[0,0],outOfInterest=[];for(let a of parts(n,2)){
 let L=a.map((v,x)=>2*v+3*(x===0)),V=tab(n,x=>m/2+3*(x===0)-cv(A,a.map((v,y)=>v+3*(y===0)),x));
 if(V.some(x=>x<0))continue;st[0]++;
 let T=tab(n,x=>cv(L,V,x)+6*L[x]+12*V[x]+18*(x===0)+2*A[x]-2*m);outOfInterest.push([a,T]);if(T.every(x=>x>=0&&x%3===0))st[1]++;
 }return [st,outOfInterest];}
let s4=[[3,4,4,0],[1,4,6,0]].map(A=>single(A,32));
let s5=[1,3,5].map(a=>single([a,11-a],64));
let D=[3,2,0,0,0,0,0,0],A=[1,2,4,0,4,0,0,0],st=[0,0,0,0],Lall=[...parts(8,7)];
for(let C of parts(8,3))for(let B of parts(8,3)){
if(B.some((v,x)=>v<Math.abs(D[x]-C[x])))continue;st[0]++;
let cap=tab(8,x=>16+3*B[x]-3*A[x]-C[x]);if(cap.some(x=>x<0))continue;st[1]++;
for(let L of Lall){let U=tab(8,x=>(cap[x]-cv(A,L,x))/2);if(U.some(x=>x<0||x%1))continue;st[2]++;
if(U.every((v,x)=>{let r=cv(L,U,x)+2*cv(L,C,x)+12*v+6*C[x]+2*A[x]-32;return r>=0&&r%3===0}))st[3]++;
}}
let out={s4,s5,st};if(JSON.stringify(st)!=='[24,24,38,0]'||s4.some(x=>x[0][1])||s5.reduce((s,x)=>s+x[0][1],0)!==1)throw Error(JSON.stringify(out));console.log(JSON.stringify(out));
