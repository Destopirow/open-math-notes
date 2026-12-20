'use strict';
const text=x=>console.log(JSON.stringify(x));
const words=['0126','18321482'], F=[1,1,2,6,24,120,720,5040,40320,362880],hist=words.map(w=>F.map(()=>Array(w.length+1).fill(0)));let n=0;
function gen(t,m){let k=t.length;if(!(m>>k&1)){n++;for(let j=0;j<words.length;j++){let q=words[j],A=Array.from({length:q.length+1},()=>Array(k+1).fill(0));for(let i=1;i<=q.length;i++)for(let y=1;y<=k;y++)A[i][y]=q[i-1]===t[y-1]?1+A[i-1][y-1]:Math.max(A[i-1][y],A[i][y-1]);hist[j][k][A[q.length][k]]++;}}if(k<9)for(let x=0;x<10;x++)if(!(m>>x&1))gen(t+x,m|1<<x);}
gen('',0);text({n,words,hist});