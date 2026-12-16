function verify(){
 const A='012345679',first='5677999',tests=['0105','00105'];
 function lcs(q,s){let a=Array(q.length+1).fill(0);for(let x of s){let p=0;for(let i=0;i<q.length;i++){let t=a[i+1];a[i+1]=x===q[i]?p+1:Math.max(a[i],a[i+1]);p=t}}return a[q.length]}
 return tests.map(q=>{let h=Array(q.length+1).fill(0);
 function walk(S,t){if(t.length===8){if([...first].every(x=>t.includes(x)))h[lcs(q,t)]++;return;}for(let i=0;i<S.length;i++)walk(S.slice(0,i)+S.slice(i+1),t+S[i]);}
 walk(A,'');if(h.join()!==(q.length===4?'0,40320,120960,40320,0':'0,40320,120960,40320,0,0'))throw Error(JSON.stringify(h));return {first,q,h};});
}
if(typeof require==='function'&&require.main===module)console.log(JSON.stringify(verify()));
