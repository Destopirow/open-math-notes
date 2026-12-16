console.log((()=>{
function interleave(A,B,cap,multiplicity){
 let u=0,v=0,S=[];
 for(;cap>0&&(u<A.length||(multiplicity&&v<B.length));){
  let a=A[u],b=multiplicity?B[v]:null;
  let useA=!!a&&(!b||a[1]>=b[1]);
  if(useA)u++;else v++;
  const [width,slope]=useA?a:b;const c=Math.min(cap,useA?width:width*multiplicity);
  if(c){if(S.length&&S.at(-1)[1]===slope)S.at(-1)[0]+=c;else S.push([c,slope]);cap-=c;}
 }
 return S;
}
function suffixEnvelope(s,limit,copies){
 let x=[];
 for(let j=limit.length-1;j>=0;j--)x=interleave(x,s,limit[j],copies[j]);
 return x;
}

let seed=101;
function rng(n){seed=(1664525*seed+1013904223)>>>0;return seed%n;}
let cases=0,comparisons=0;
for(let z=0;z<240;z++){
 const B=1+rng(5), W=1+rng(4);
 const marg=Array.from({length:W},()=>1+rng(4)).sort((a,b)=>b-a);
 const labels=Array.from({length:B},()=>rng(4)).sort((a,b)=>a-b);
 const lim=[];for(let j=0,x=1+rng(15);j<4;j++){lim.push(x);x=rng(x+1);}
 const copies=lim.map((_,j)=>labels.filter(x=>x===j).length);
 const got=suffixEnvelope(marg.map(x=>[1,BigInt(x)]),lim,copies);
 const expand=[0];for(let [n,p] of got)for(let k=0;k<n;k++)expand.push(expand.at(-1)+Number(p));
 const record=lim.map(()=>0), exact=Array(lim[0]+1).fill(-1);
 const pref=[0];for(const g of marg)pref.push(pref.at(-1)+g);
 function enumerate(i,len,value){
   if(i===labels.length){exact[len]=Math.max(exact[len],value);return;}
   const l=labels[i];for(let take=0;take<=W;take++){if(lim.slice(0,l+1).some((cap,j)=>record[j]+take>cap))break;
      for(let j=0;j<=l;j++)record[j]+=take;
      enumerate(i+1,len+take,value+pref[take]);
      for(let j=0;j<=l;j++)record[j]-=take;
   }
 }
 enumerate(0,0,0);
 let run=0;for(let n=0;n<exact.length;n++){run=Math.max(run,exact[n]);if(run!==expand[Math.min(n,expand.length-1)])throw Error("bad "+z+":"+n);comparisons++;}
 cases++;
}
return {cases,comparisons};

})());
