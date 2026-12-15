// Run with Node.js. Exact rational LDL and Walsh replay.
console.log(JSON.stringify((() => {
 let cases=0,coordinates=0;
 const pow=(a,j)=>a**BigInt(j), pc=(k)=>{let r=0;while(k){k&=k-1;r++;}return r;};
 function check(ok){if(!ok)throw Error('exact check failed');}
 for(let k=1;k<=5;k++) for(let trial=0;trial<5;trial++){
  const n=2*k,N=1<<n, pop=Array.from({length:N},(_,i)=>pc(i));
  for(let component=0;component<2;component++){
   const h=Array.from({length:N},(_,i)=>pop[i]<k?0n:BigInt(((i*73+trial*17+component*19)^(i>>(1+component)))%19-9));
   const V=h.slice();
   for(let p=1;p<N;p*=2)for(let start=0;start<N;start+=2*p)for(let i=0;i<p;i++){
    const a=V[start+i],b=V[start+p+i];V[start+i]=a+b;V[start+p+i]=a-b;
   }
   let energy=0n,ldl=0n,middle=0n,flip=0n,parity=0n;
   for(let T=0;T<N;T++){
    const j=pop[T],v=V[T];
    energy+=pow(3n,2*j)*v*v;
    parity+=(j%2?-1n:1n)*v*v;
    flip+=h[T]*h[N-1-T];
    if(j===k) middle+=h[T]*h[T];
    let W=0n;
    for(let S=T;;S=(S-1)&T){const i=pop[S];W+=h[S]*pow(-4n,j-i)*pow(5n,i);if(!S)break;}
    if(j<k) check(W===0n);
    if(j===k) check(W===h[T]*pow(5n,k));
    ldl+=W*W*pow(3n,2*(n-j));
   }
   check(energy*pow(5n,n)===ldl*BigInt(N));
   check(parity===flip*BigInt(N));
   check(energy>=middle*BigInt(N)*pow(3n,n) && middle>=flip);
   cases++; coordinates+=N;
  }
 }
 return {cases,coordinates,t:"1/3, exact arithmetic",orient:"lower-triangular"};
})()));
