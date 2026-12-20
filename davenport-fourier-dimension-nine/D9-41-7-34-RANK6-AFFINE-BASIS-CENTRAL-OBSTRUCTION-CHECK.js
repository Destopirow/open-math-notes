// Self-contained finite combinatorics. Author replay, not independent review.
const P=[0,1,2,4,8,16,32];
const L=P.flatMap((x,i)=>P.slice(0,i).map(y=>x^y));
const A=Array.from({length:64},(_,i)=>i).filter(i=>!P.includes(i));
const small=x=>x.toString(2).replaceAll("0","").length<=3;
let seen=0, winners=0;
function test(Q){
  seen++;
  const qq=new Uint8Array(64),pq=new Uint8Array(64);
  for(let i=0;i<6;i++){
    for(let j=0;j<i;j++)qq[Q[i]^Q[j]]++;
    for(const p of P)pq[Q[i]^p]++;
  }
  if(L.every(t=>(qq[t]+2*pq[t])%3===1))winners++;
}
function go(Q,start,high){
  if(Q.length===6){test(Q);return;}
  for(let j=start;j<=A.length-(6-Q.length);j++){
    const h=high+!small(A[j]);
    if(h<=2)go([...Q,A[j]],j+1,h);
  }
}
go([],0,0);
console.log({seen,winners});
if(winners)throw Error("unexpected physical survivor");