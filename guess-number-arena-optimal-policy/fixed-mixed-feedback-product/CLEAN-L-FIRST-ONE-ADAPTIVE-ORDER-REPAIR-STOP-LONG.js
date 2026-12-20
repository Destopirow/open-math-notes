
function spec(k){
let T=[];function go(w,p){if(w.length===k){let a=[];for(let i=0;i<k;i++)a[w[i]]=1<<i;T.push(a);return;}for(let d=0;d<k;d++)if(!(p>>d&1))go([...w,d],p|1<<d);}go([],0);
let pop=Array.from({length:1<<k},(_,i)=>i.toString(2).replaceAll("0","").length);
let ar=[18,20,21,24,29][k-5],B=Array.from({length:ar+1},(_,n)=>Math.max(9,8*n));let best=[0,null],N=0;function qgo(q,r){
 if(q.length){let H=new Uint16Array(k+1);for(let p of T){let x=0;for(let d of q){let z=x|p[d];x=z&~(z-((x<<1)|1));}H[pop[x]]++;}
 let v=0;for(let n of H)if(n)v+=B[Math.min(n,ar)];if(v>best[0])best=[v,q,Array.from(H)];N++;}
 if(q.length<9)for(let d=0;d<Math.min(k,r+1);d++)if(q.at(-1)!==d)qgo([...q,d],Math.max(r,d+1));}
qgo([],0);return {k,N,best,coarse:k*B.at(-1)};}
console.log(spec(5),spec(6));
