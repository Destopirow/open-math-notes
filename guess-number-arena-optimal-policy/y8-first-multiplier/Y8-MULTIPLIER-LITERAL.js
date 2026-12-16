function verify(){
 const first='45677999',A='012345679';
 const tests=[['G','4444',2,[80640,40320,0,40320,0,0,0,0,0]],['Y','2338',0,[0,40320,40320,80640,0]],['L','0104',0,[0,40320,94080,26880,0]],['L','0405679',0,[0,336,27888,81984,43680,7056,336,0]]];
 function lcs(q,t){let a=Array(q.length+1).fill(0);for(let x of t){let p=0;for(let j=0;j<q.length;j++){let u=a[j+1];a[j+1]=x===q[j]?p+1:Math.max(a[j+1],a[j]);p=u}}return a[q.length]}
 for(let [mode,q,c,H] of tests){
 let h=Array(H.length).fill(0);
 function rec(t,S){
  if(t.length===8){
   if(![...first].every(x=>t.includes(x)))return;
   let j;
   if(mode==='L')j=lcs(q,t);
   if(mode==='Y')j=[...q].filter(x=>t.includes(x)).length;
   if(mode==='G'){let x=0,y=0;for(let i=0;i<q.length;i++)if(q[i]===t[i])i<c?x++:y++;j=(q.length-c+1)*x+y;}
   h[j]++;return;
  }
  for(let j=0;j<S.length;j++)rec(t+S[j],S.slice(0,j)+S.slice(j+1));
 }
 rec('',A);if(H.join()!==h.join())throw Error(JSON.stringify([q,h,H]));
 }
 return tests.length;
}
if(typeof require==='function'&&require.main===module)console.log(verify());
