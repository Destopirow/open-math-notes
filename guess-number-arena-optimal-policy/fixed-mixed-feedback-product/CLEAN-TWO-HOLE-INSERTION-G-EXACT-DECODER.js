let checked=0;
function g(word,cut,target){let left=0,right=0; for(let i=0;i<word.length;i++) if(word[i]===target[i]) i<cut?left++:right++; return [left,right];}
for(let k=4;k<=9;k++){
  const B=Array.from({length:k-2},(_,i)=>i), x=k-2,y=k-1,e=k;
  for(let p=0;p<k;p++)for(let q=p+1;q<k;q++)for(let swap=0;swap<2;swap++){
    let j=0;const T=Array.from({length:k},(_,i)=>i===p?(swap?y:x):i===q?(swap?x:y):B[j++]);
    for(let i=k-2;i<=9;i++)for(let w=k;w<=9;w++){
      let m=Array.from({length:i},(_,a)=>a<B.length?B[a]:e), [a,b]=g(m,1,T), pp=a+b;
      let v=Array.from({length:w},(_,a)=>a===pp?x:a>pp&&a-2>=0&&a-2<B.length?B[a-2]:e);
      if(!(pp+1>0&&pp+1<w))throw Error("illegal cut");
      let [first,suffix]=g(v,pp+1,T),qq=k-1-suffix, idx=0;
      const decoded=Array.from({length:k},(_,a)=>a===pp?(first?x:y):a===qq?(first?y:x):B[idx++]);
      if(decoded.some((d,a)=>d!==T[a])||pp!==p||qq!==q)throw Error("decoder failure");
      checked++;
    }
  }
}
if(checked!==3290)throw Error("unexpected coverage");
console.log({checked});
