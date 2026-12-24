function perm(n){let ps=[];function gen(w,m){if(w.length===n){ps.push(w);return;}for(let i=0;i<n;i++)if(!(m>>i&1))gen(w+i,m|1<<i);}gen('',0);return ps;}
function L(w,q){let d=Array(q.length+1).fill(0);for(let x of w){let p=0;for(let j=1;j<=q.length;j++){let v=d[j];d[j]=x===q[j-1]?p+1:Math.max(d[j-1],v);p=v;}}return d.at(-1);}
let universal=[];
for(let n=3;n<=5;n++){let ps=perm(n),res=[];for(let w=n;w<=9;w++){let cnt=0,good=[];function gen(q,m){if(q.length===w){if(m!==n)return;cnt++;if(ps.every(p=>L(p,q)>=n-1))good.push(q);return;}for(let x=0;x<=Math.min(m,n-1);x++)if(q.at(-1)!==String(x))gen(q+x,Math.max(m,x+1));}gen('',0);res.push({w,cnt,good});if(good.length)break;}universal.push({n,res});}
let A='012544',q='0120510',F=[1,1,2,6,24,120,720,5040,40320,362880],by={},N=0;
for(let k=0;k<=9;k++){function rec(w,m){if(w.length===k){N++;let y=[...A].filter(x=>m>>x&1).length;if(y===4){let l=L(w,q),d=m>>4&1;if((l<=2)!==!!d||l===0)throw Error('fusion');by[l]??=[0,0];by[l][0]++;by[l][1]+=F[9-k];}return;}for(let x=0;x<10;x++)if(x!==k&&!(m>>x&1))rec(w+x,m|1<<x);}rec('',0);}
console.log(JSON.stringify({universal,N,A,q,by,total:Object.values(by).reduce((s,x)=>s+x[1],0)}));