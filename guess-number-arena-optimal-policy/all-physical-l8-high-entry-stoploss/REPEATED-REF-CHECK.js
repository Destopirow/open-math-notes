function lcs(a,b){let d=Array(b.length+1).fill(0);for(let x of a){let e=[0];for(let i=1;i<=b.length;i++)e[i]=x===b[i-1]?d[i-1]+1:Math.max(d[i],e[i-1]);d=e}return d[b.length]}
function lis(w,ref){let a=[];for(let x of w){let p=ref.indexOf(x),i=a.findIndex(y=>y>=p);if(i<0)a.push(p);else a[i]=p}return a.length}
function reps(q){let A=[...new Set(q)],out=[];function go(i,s){if(i===A.length){out.push(s.slice().sort((a,b)=>a-b).map(j=>q[j]).join(''));return}for(let j=0;j<q.length;j++)if(q[j]===A[i])go(i+1,[...s,j])}go(0,[]);return [...new Set(out)].sort()}
let rows=[];for(let [r,q]of [[2,'02140562'],[4,'12367819'],[5,'12347891']]){let A=reps(q),D=[...new Set(q)].filter(x=>q.indexOf(x)!==q.lastIndexOf(x)),count=0,high=0,groups=Array(A.length).fill(0);
for(let a of A)for(let b of A){let x=[...a].filter(z=>!D.includes(z)).join(''),y=[...b].filter(z=>!D.includes(z)).join('');if(x!==y)throw Error('representative core')}
for(let j=0;j<2;j++){let k=r+j;function go(w,M){if(w.length===r){function test(t){count++;let ell=lcs(t,q),V=A.map(z=>lcs(t,z)),m=Math.max(...V);if(m!==ell)throw Error('max reps');if(ell>=r-2){high++;let i=V.indexOf(m),ref=A[i]+[...'0123456789'].filter(z=>!A[i].includes(z)).join('');if(t.length-lis(t,ref)>3)throw Error('defect');groups[i]++}}
if(j)for(let p=0;p<=r;p++)test(w.slice(0,p)+'0'+w.slice(p));else test(w);return}for(let x=1;x<=9;x++)if(x!==k&&!(M>>x&1))go(w+x,M|1<<x)}go('',0)}
rows.push({r,q,reps:A,repeated:D,count,high,groups})}
let out=rows;console.log(JSON.stringify(out,null,2))