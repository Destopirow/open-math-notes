'use strict';
const assert=require('node:assert/strict');
const mod=(a,b)=>((a%b)+b)%b;
const F2=x=>{const u=mod(x,8);return 2*x+(u<=4?u-2:6-u);};
const Fd2=(x,y)=>Math.abs(F2(x)-F2(y));
const cayley=(x,y)=>(Math.abs(x-y)+1)>>1;
const E=(d,x,y,z)=>d(x,y)<=Math.min(d(x,z),d(y,z));
const abs=(x,y)=>Math.abs(x-y);
assert.equal(Fd2(0,4),12); assert.equal(Fd2(4,8),4);
assert.equal(Fd2(0,4)-Fd2(4,8),8); // twice the noise witness gap=4
assert.equal(Fd2(0,4)-2*abs(0,4),4); // twice maximal error=2
for(let x=-60;x<=60;x++){
 assert.ok(Math.abs(F2(x)-2*x)<=2);
 assert.ok(F2(x+1)>F2(x));
}
let comparisons=0, rayChecks=0;
for(let a=-12;a<=12;a++)for(let b=-12;b<=12;b++)for(let c=-12;c<=12;c++){
 assert.ok(!E(abs,a,b,c)||E(cayley,a,b,c));
 comparisons++;
}
for(let a=-12;a<=12;a++)for(let b=a+1;b<=12;b++){
 const r=cayley(a,b), odd=(b-a)%2;
 // Parametrized monotone unit word-geodesic: first step shortened if needed.
 const p=k=>a+2*k-(k>=1?odd:0);
 assert.equal(p(r),b);
 for(let i=-3;i<=r+3;i++)for(let j=i;j<=r+3;j++){
  assert.equal(cayley(p(i),p(j)),j-i); rayChecks++;
 }
}
console.log({comparisons,rayChecks});