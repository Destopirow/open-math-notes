const B=[0,1,2,4,8],U=Array.from({length:16},(_,i)=>i).filter(x=>!B.includes(x));
let count=0,survivors=0;
for(let i=0;i<11;i++)for(let j=i+1;j<11;j++){
  const P=[...B,U[i],U[j]], A=Array.from({length:16},(_,i)=>i).filter(x=>!P.includes(x)), D=new Uint8Array(16);
  P.forEach((v,i)=>P.slice(0,i).forEach(w=>D[v^w]++));
  for(let a=0;a<9;a++)for(let b=a+1;b<9;b++)for(let d=1;d<16;d++){
    count++;
    if(Array.from(D).every((p,t)=>!p||(p+ +(t===(A[a]^A[b]))+ +(t===d)+2*(+P.includes(A[a]^t)+ +P.includes(A[b]^t)))%3===2))survivors++;
  }
}
console.log({count,survivors});if(count!==29700||survivors)throw Error("unexpected");

for(let t=2;t<=5;t++){
 let P=[0,1,2,4,8,16,(1<<t)-1],D=new Uint8Array(32),A=Array.from({length:32},(_,i)=>i).filter(x=>!P.includes(x)),s=0,n=0;
 for(let i=0;i<7;i++)for(let j=0;j<i;j++)D[P[i]^P[j]]++;
 function go(Q,a){if(Q.length===4){n++;let H=D.slice();
  for(let x of Q)for(let y of P)H[x^y]+=2;
  for(let i=0;i<4;i++)for(let j=0;j<i;j++)H[Q[i]^Q[j]]++;
  if(D.every((v,i)=>!v||H[i]%3===2))s++;return;
 }for(let i=a;i<=25-(4-Q.length);i++)go([...Q,A[i]],i+1);}
 go([],0); console.log({t,n,s});if(n!==12650||s)throw Error("unexpected V5");
}