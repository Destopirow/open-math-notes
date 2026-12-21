
const I=n=>Array.from({length:n},(_,i)=>i),cv=(a,b,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0);
function* comp(n,k){if(n<2){yield[k];return;}for(let z=0;z<=k;z++)for(let v of comp(n-1,k-z))yield[z,...v]}
let out=[];for(let h of [5,7]){
 let n=h===5?4:2,ix=I(n),m=128/n,count=[0,0,0,0,0];
 for(let d of comp(n,(11-h)/2)){let S=new Set([0]);for(let x of ix)if(d[x])for(let t of [...S])S.add(x^t);if(S.size<n)continue;count[0]++;
 let A=d.map((a,x)=>2*a+h*(x===0)),P=ix.map(x=>8*(x===0));
 for(let r of comp(n,2))for(let b of comp(n,(9-h)/2)){
 let cap=ix.map(x=>m+h*(x===0)+3*b[x]-d[x]-cv(A,r,x)-8*A[x]); if(cap.some(x=>x<0))continue;count[1]++;
 for(let U of comp(n,11)){
 let C=cap.map((v,x)=>v-2*U[x]);if(C.some(v=>v<0))continue;count[2]++;
 let T=r.map((v,x)=>2*v+(x===0));
 if(ix.some(x=>{let k=cv(P,U,x)+2*cv(P,C,x)+2*cv(U,T,x)+cv(T,C,x)+2*A[x]-2*m;return k<0||k%3}))continue;count[3]++;
 if(ix.some(x=>{let k=cv(P,P,x)+cv(U,U,x)+4*cv(P,T,x)+4*cv(U,C,x)+cv(T,T,x)+cv(C,C,x)+cv(A,A,x)-33*(x===0)-4*m;return k<0||k%6}))continue;count[4]++;
 }
 }}out.push(count);
}if(JSON.stringify(out)!=='[[10,0,0,0,0],[2,6,14,7,0]]')throw Error(JSON.stringify(out));console.log(JSON.stringify(out));
