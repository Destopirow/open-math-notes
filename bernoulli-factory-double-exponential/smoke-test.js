"use strict";
const {pdFactory}=require("./pd-factory.js");
function rng(seed){return()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/2**32;};}
const scenarios=[[0,1,1,0],[0,2,1,.25],[0,27182818,10000000,.875],[1,1,1,1],[1,5,2,.4],[2,27,10,0],[2,27,10,.5],[3,27,10,.3]];
for(const [i,[m,kN,kD,p]] of scenarios.entries()){
  const a=rng(0xe3f945b7+i*813),b=rng(0x637f9881+i*471),n=14400;
  let heads=0,tosses=0;
  for(let t=0;t<n;t++)heads+=pdFactory(BigInt(m),BigInt(kN),BigInt(kD),()=>a()<.5?1:0,()=>{tosses++;return b()<p?1:0;});
  const expected=Math.exp(-Math.exp(m+p)+(kN/kD)*(m+p));
  const sd=Math.sqrt(expected*(1-expected)/n);
  if(Math.abs(heads/n-expected)>Math.max(.001,5.5*sd))throw Error("Smoke threshold failed: "+[m,kN,kD,p].join(","));
  console.log(JSON.stringify({m,kN,kD,p,heads,n,expected,meanInputTosses:tosses/n}));
}
let threw=false;try{pdFactory(0n,3n,1n,()=>0,()=>0);}catch(e){threw=e instanceof RangeError;}
if(!threw)throw Error("Invalid k was accepted");
