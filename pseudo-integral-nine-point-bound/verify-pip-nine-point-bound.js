"use strict";
// Exact small-table part of the ten-point exclusion. Entries are small enough
// that each arithmetic operation is an exact integer Number operation.
const mod=(a,b)=>(a%b+b)%b;
const gcd=(a,b)=>b===0?Math.abs(a):gcd(b,a%b);
function inv(a,m){
 for(let k=1;k<m;k++) if(mod(k*a,m)===1)return k;
 throw Error("not invertible");
}
function check(c,m){if(!c)throw Error(m);}
const resultantValues=new Set(), oddDivisors=new Set(), degenerate=[], rows=[];
let pairCount=0,unitTestCount=0;
for(let i=0;i<=2;i++)for(let j=0;j<=2;j++)for(const e of [-1,1])for(const u of [-1,1]){
 pairCount++;
 const a=i-1-e,b=-i,c=j+3+u,d=3*j+2*u;
 const f=d-b,g=c-a,R=f*f-a*g*f+b*g*g;
 if(!R){degenerate.push([i,j,e,u]);continue;}
 resultantValues.add(Math.abs(R));
 for(let h=5;h<=Math.abs(R);h+=2)if(R%h===0){
  oddDivisors.add(h);
  for(let t=1;2*(t+2)<h;t++){
   if([t,t+1,t+2].some(x=>gcd(x,h)!==1))continue;
   unitTestCount++;
   if(mod(t*t+a*t+b,h)!==0||mod(t*t+c*t+d,h)!==0)continue;
   // Check congruences redundantly in the original inverse coordinates.
   const A=e*(t+i),B=-t,C=-(t+2),D=u*(t+j);
   check(mod(inv(A,h)-inv(B,h),h)===1&&mod(inv(C,h)-inv(D,h),h)===1,"inverse formula");
   const remaining=[t,t,t+1,t+1,t+2,t+2];
   for(const x of [A,B,C,D]){
    const at=remaining.indexOf(Math.abs(x));
    if(at<0){remaining.length=0;break;}
    remaining.splice(at,1);
   }
   if(remaining.length!==2)continue;
   const invs=remaining.map(x=>inv(x,h)),diffs=new Set();
   for(const a of [-1,1])for(const b of [-1,1])diffs.add(mod(a*invs[0]+b*invs[1],h));
   const sorted=[...diffs].sort((a,b)=>a-b);
   check(!diffs.has(h-2),"found candidate");
   rows.push([h,t,i,j,e,u,remaining,sorted]);
  }
 }
}
rows.sort((a,b)=>a[0]-b[0]);
const sort=s=>[...s].sort((a,b)=>a-b);
check(String(sort(resultantValues))==="1,4,8,9,11,12,16,25,28,36,64,95,192","resultants");
check(String(sort(oddDivisors))==="5,7,9,11,19,25,95","odd divisors");
check(JSON.stringify(degenerate)==="[[2,0,-1,-1]]","degenerate equations");
check(JSON.stringify(rows)==="[[11,2,0,1,1,-1,[3,4],[1,4,7,10]],[19,2,0,1,1,1,[3,4],[1,8,11,18]]]","small table");
console.log(JSON.stringify({quadraticPairs:pairCount,degenerate:degenerate.length,unitTestCount,rows}));
