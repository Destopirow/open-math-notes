const P='6543128',Qs=['4365218','5364218'],C='128',names='1234568';
function rank(w,S,weighted=false){let a=[...w].filter(x=>S.includes(x)),d=[];for(let i=0;i<a.length;i++)d[i]=(weighted&&!C.includes(a[i])?.5:1)+Math.max(0,...d.filter((_,j)=>j<i&&a[j]<a[i]));return Math.max(0,...d);}
let best=0,wins=[];for(let mask=0;mask<128;mask++){let S=[...names].filter((_,i)=>mask>>i&1).join('');if(![...C].every(x=>S.includes(x))||Qs.some(q=>rank(q,S)>2))continue;if(S.length>best){best=S.length;wins=[];}if(S.length===best)wins.push(S);}
let r={P,Qs,C,roots:[P,...Qs].map(w=>rank(w,names)),best,wins,frac:5,fracCap:Qs.map(q=>rank(q,names,true))};
if(best!==4||r.roots.some(x=>x!==3)||r.fracCap.some(x=>x>2))throw Error('native big gap');
console.log(JSON.stringify(r));
