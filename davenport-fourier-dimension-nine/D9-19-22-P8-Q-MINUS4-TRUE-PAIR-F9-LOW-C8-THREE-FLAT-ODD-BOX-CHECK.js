"use strict";let out=[];for(let w of [3,7,15]){
 const S=[1,2,4,8,w],bad=new Set(S.flatMap(a=>S.map(b=>a^b)).concat(S));
 const r=Array.from({length:16},(_,i)=>i).filter(i=>!bad.has(i)), scores=[];
 for(let m=1;m<(1<<r.length);m++){const R=r.filter((x,i)=>m>>i&1);if(R.length%2===0)continue;
 scores.push(Array.from({length:16},(_,x)=>(1+Number(!x)+R.reduce((a,t)=>a+Number([0,...S].includes(x^t)),0))%2).reduce((a,b)=>a+b));}
 out.push([r,scores]);}
if(JSON.stringify(out)!=="[[[13,14,15],[9,9,9,5]],[[11,13,14],[9,9,9,5]],[[],[]]]")throw Error(JSON.stringify(out));console.log(JSON.stringify(out));