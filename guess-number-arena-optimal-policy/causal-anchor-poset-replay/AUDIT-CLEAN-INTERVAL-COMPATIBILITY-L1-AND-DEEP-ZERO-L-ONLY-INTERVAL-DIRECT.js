'use strict';
const text=x=>console.log(JSON.stringify(x));
const F=[1,1,2,6,24,120,720,5040,40320,362880], D=[..."0123456789"];
for(let [q,w]of [["0213041","011245566"],["0123405","123344567"]]){
 let H=F.map(()=>Array(w.length+1).fill(0));
 for(let b=0;b<1024;b++){let a=D.filter((_,i)=>b>>i&1),k=a.length;if(k>9||a.includes(''+k))continue;let Z=a.filter(d=>q.includes(d));if(!Z.length)continue;let ok=true;for(let i=0;i<Z.length;i++)for(let j=i+1;j<Z.length;j++){let x=Z[i],y=Z[j];if(q.indexOf(x)<q.lastIndexOf(y)&&q.indexOf(y)<q.lastIndexOf(x))ok=false;}if(ok)H[k][[...w].filter(d=>a.includes(d)).length]+=F[k]/F[Z.length];}text(H);
}
function lcs(q,t){let A=Array.from({length:q.length+1},()=>Array(t.length+1).fill(0));for(let i=1;i<=q.length;i++)for(let j=1;j<=t.length;j++)A[i][j]=q[i-1]===t[j-1]?A[i-1][j-1]+1:Math.max(A[i][j-1],A[i-1][j]);return A[q.length][t.length];}
function actual(t,q){if(q[0]==='L')return lcs(q.slice(1),t);if(q[0]==='G')return [...q.slice(1)].map((a,i)=>a===t[i]?(i<3?10:1):0).reduce((a,b)=>a+b,0);let r=[];q=q.slice(1);for(let n=q.length;n>=2;n--){let x=0;for(let j=0;j+n<=q.length;j++)x+=t.includes(q.slice(j,j+n));r.push(x);}return r.join(',');}
let Q=['L012345678','R12345679','G8888888'],base=Q.map(q=>actual('8',q));let ok=[...D].filter(e=>e!=='2'&&e!=='8').every(e=>JSON.stringify(Q.map(q=>actual('8'+e,q)))===JSON.stringify(base));text({ok,base});