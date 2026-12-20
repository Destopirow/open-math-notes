
const F=[1,1,2,6,24,120,720,5040,40320,362880];let a=Array(10).fill(0);
for(let m=0;m<1024;m++){let k=m.toString(2).replaceAll("0","").length;if(k===10||m>>k&1||m&3)continue;a[k]+=F[k]*F[9-k];}
console.log(a,a.reduce((s,n)=>s+n,0));
