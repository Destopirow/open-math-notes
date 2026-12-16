function verify(){
 let tests=[['33123',2,[19800,8760,1560,120,7440,2400,240,0,0,0,0,0]],['123',0,[0,6720,26880,6720]]];
 function lcs(q,t){let a=Array(q.length+1).fill(0);for(let x of t){let p=0;for(let j=0;j<q.length;j++){let y=a[j+1];a[j+1]=x===q[j]?p+1:Math.max(a[j+1],a[j]);p=y;}}return a.at(-1);}
 for(let [q,c,H]of tests){let h=Array(H.length).fill(0);
  function rec(S,t){if(!S.length){let j;if(!c)j=lcs(q,t);else{let x=0,y=0;for(let i=0;i<q.length;i++)if(q[i]===t[i])i<c?x++:y++;j=(q.length-c+1)*x+y;}h[j]++;return;}
   for(let i=0;i<S.length;i++)rec(S.slice(0,i)+S.slice(i+1),t+S[i]);}
  rec('12345679','');if(h.join()!==H.join())throw Error(JSON.stringify([q,h,H]));
 }
 return tests.length;
}
if(typeof require==='function'&&require.main===module)console.log(verify());
