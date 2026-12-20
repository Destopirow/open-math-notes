"use strict";
// F_2^3. Direct integer convolution, no Walsh implementation or imported data.
const conv=(a,b)=>a.map((_,x)=>a.reduce((s,v,t)=>s+v*b[x^t],0));
const a=Array(8).fill(0),C={},N={};
function run(i,e){
 if(i===8){
  if(e!==1&&e!==3&&e!==5)return;
  const k=a.filter(Boolean).length,key=e+":"+k;
  N[key]=(N[key]||0)+1;
  const cub=conv(conv(a,a),a),v=a.map((z,j)=>(10*z-cub[j])/3);
  if(!v.every(Number.isInteger)||conv(a,v).some((z,j)=>z!==(j===0?3:0)))return;
  C[key]=(C[key]||0)+1;
  if(e===5&&k===5){
    const support=a.flatMap((x,j)=>x?[j]:[]),candidates=support.filter(x=>{
       const p=support.filter(y=>y!==x);
       return p.reduce((o,y)=>o^y,0)===0&&p.reduce((o,y)=>o*a[y],1)===-1&&v[x]===-a[x]&&p.every(y=>v[y]===a[y]);
    });
    if(candidates.length!==1)throw Error('unique lone point');
  }
  return;
 }
 for(let z=-2;z<=2;z++)if(e+z*z<=5){a[i]=z;run(i+1,e+z*z);}
}
run(0,0);
for(const [k,v] of Object.entries({"1:1":16,"3:3":448,"5:2":224,"5:5":896}))if(C[k]!==v)throw Error(k);
if(Object.keys(C).length!==4)throw Error('unexpected type');
console.log(JSON.stringify({scanned:N,accepted:C}));