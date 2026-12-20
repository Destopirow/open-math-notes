'use strict';
const text=x=>console.log(JSON.stringify(x));
const Ds=[...'0123456789'];const Q=["024","7037172","013456789"];const H=Q.map(q=>Array.from({length:10},()=>Array(q.length+1).fill(0)));let trials=0;
function sc(t,q){let r=new Uint8Array(t.length+1);for(let z of q){let p=0;for(let i=1;i<=t.length;i++){const x=r[i];r[i]=z===t[i-1]?p+1:Math.max(r[i-1],r[i]);p=x;}}return r[t.length];}
function walk(t,m){let k=t.length;if(!(m>>k&1)){trials++;for(let j=0;j<Q.length;j++)H[j][k][sc(t,Q[j])]++;}if(k<9)for(let i=0;i<10;i++)if(!(m>>i&1))walk(t+Ds[i],m|1<<i);}walk('',0);
function gs(t,q,c){let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i])i<c?a++:b++;return [a,b];}
text({trials,H,neg:[gs('014','02',1),gs('410','20',1)]});