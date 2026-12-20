"use strict";
const W=(p,q)=>(253-p*p-4*p*q-q*q)/12;
let ambient=[];
for(let p=-10;p<=10;p+=2)for(let q=-31;q<=31;q+=2)if(W(p,q)===35)ambient.push([p,q]);
const result=[];
for(let ex of [true,false])for(let C of [5,10]){
 let table=[];
 // Work in p_plus,p_minus Fourier variables and immutable c, solve for d from two ambient allowed lift weights.
 // Invert the squared inner relation through d+2 rather than scanning outer q.
 for(let a=-9;a<=9;a+=2)for(let c=-C;c<=C;c+=2){
  let z=46-a*a-4*a*c-c*c,h=Math.floor(Math.sqrt(z));
  if(!Number.isInteger(h)||h*h!==z)continue;
  for(let d of new Set([h-2,-h-2])){
   if(Math.abs(d)>31-C||((31-C-d)%2))continue;
   const w=[W(a+1,c+d),W(a-1,c-d)];
   if(w.some(x=>!Number.isInteger(x)||x<0||x>36||(ex&&[1,2,32,36].includes(x))))continue;
   table.push({a,c,d,w});
  }
 }
 if(table.length!==(ex?(C===5?10:16):(C===5?12:18)))throw Error("coverage");
 if(C===5&&table.some(t=>![-8,0,8].includes(t.d+2)))throw Error("Q5 residues");
 if(C===10&&table.some(t=>![2,10].includes(Math.abs(t.c))||(t.c===10&&(ex?t.a!==-5:t.a>-5))))throw Error("Q10 signs");
 result.push({C,ex,n:table.length,table});
}
console.log(JSON.stringify({ambient,result}));
