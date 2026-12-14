"use strict";
const assert = require("node:assert/strict");
const mod=(a,m)=>(a%m+m)%m;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a;};
const inv=(a,m)=>{for(let v=1;v<m;v++)if(mod(a*v,m)===1)return v;throw Error("nonunit");};

let checks=0, shared=0;
for(const p of [11,17,29,53,97,197,389])for(let u=2;u<=Math.min(p-1,Math.floor(2*Math.sqrt(p)));u++){
 const invP=inv(p,u),invU=inv(u,p);
 for(let v=-u;v<=u;v++){
   if(gcd(v,u)!==1)continue;
   const invV=inv(v,u);
   const up=mod(p*invV,u),vp=(v*up-p)/u;
   assert.equal(Number.isInteger(vp),true);
   assert.equal(v*up-u*vp,p);
   for(const d of new Set([1,2,Math.floor(p/3),Math.floor(p/2),p-1])){
     const c=mod(-d*invP,u);
     for(let b=1;b<=Math.min(12,p-1);b++){
       const A=Math.round(b*d/p);
       if(gcd(A,b)!==1) continue;
       const e=b*d-A*p;
       const D=p*b*u;
       assert.equal(gcd(b*c+A,b*u),gcd(e,u));
       for(const g of [-2,1,3]) for(const sign of [-1,1]) {
         // sign=+1 and l=2 includes a nonzero shape Fourier mode;
         // sign=-1 and l=0 is the mesoscopic identity.
         const l=sign===1?2:0;
         const lhs=d*g*(v*v*invU+sign*v)*b*u + l*p*invV*p*b;
         const rhs=(g*(b*c+A)*v*v+sign*g*A*u*v+l*p*b*invV)*p
                    +g*e*(v*v+sign*u*v);
         assert.equal(mod(lhs-rhs,D),0);
         checks++;
         if(gcd(b,u)>1) shared++;
       }
     }
   }
 }
}
assert.ok(shared>0);
console.log("PASS: "+checks+" exact phase checks, including "+shared+" with shared moduli.");
