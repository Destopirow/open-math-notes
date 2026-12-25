const J=require('./results.json'),wt=t=>[362880,40320,5040,720,120,24,6,2,1,1][t.length];
function run(C,q){let D=new Map;for(let t of C){let k=[];for(let l=2;l<=9;l++){let a=0;for(let i=0;i+l<=9;i++)a+=t.includes(q.slice(i,i+l));k.push(a)}k=k.join(',');if(!D.has(k))D.set(k,[]);D.get(k).push(wt(t));}return [...D.values()]}
function score(B){return B.reduce((a,w)=>a+Math.max(0,2*Math.max(...w)-w.reduce((x,y)=>x+y,0)),0)}
function emit(i,k,o,r){let C=k.split(','),W=C.map(wt),l=Math.min(...W),h=Math.max(...W);if(score(run(C,o.word))!==o.opt)throw Error('native witness '+i);let A;
 if(r){A=r.best.map(x=>x===null?-10000:x);for(let j=0;j<A.length;j++){if(A[j]===-10000){if(r.act[j])throw Error('null');continue}let B=run(C,r.act[j]),s=B.filter(w=>w.length===1&&w[0]===l).length,K=B.filter(w=>w.filter(x=>x===h).length===1).map(w=>w.length-1).sort((a,b)=>a-b);if(K.length<j||s-K.slice(0,j).reduce((a,b)=>a+b,0)!==A[j])throw Error('ray witness '+i+' '+j)}if(Math.max(...A.map((x,j)=>l*x+h*j))!==o.opt)throw Error('ray native '+i);}
 else {if(l!==h||o.opt%l)throw Error('unit');A=[o.opt/l]}
 console.log(i,C.length,A.length, ...A, ...C.map((t,j)=>(h!==l&&W[j]===h?'H':'L')+t));
}
J.cases.forEach(([k,o,r],i)=>emit(i,k,o,r));J.projections.forEach(([k,p,o],i)=>emit(1000+i,k,o,null));
