const F=[1,1,2,6,24,120,720,5040,40320,362880],W=[];let N=0;
function LIS(w){let d=[];for(let x of w)if(x!=='0'){let j=0;while(j<d.length&&d[j]<x)j++;d[j]=x;}return d.length;}
function Y(w,q){return [...q].filter(x=>w.includes(x)).length;}
function G(w,q,c){let a=0,b=0;for(let j=0;j<q.length;j++)if(w[j]===q[j]){if(j<c)a++;else b++;}return a+','+b;}
function gen(w,k,m){if(w.length===k){N++;if(LIS(w)!==2||Y(w,'12345678')!==1)return;W.push({w,k,m,raw:F[9-k],slot:w.indexOf('0')});return;}for(let x=0;x<=9;x++)if(x!==k&&!(m>>x&1))gen(w+x,k,m|1<<x);}for(let k=0;k<=9;k++)gen('',k,0);
let g={};for(let t of W){let l=G(t.w,'090',1),p=t.slot;if(!g[l])g[l]={slot:p,k:t.k,n:0,raw:0};if(g[l].slot!==p||g[l].k!==t.k)throw Error('not exact');g[l].n++;g[l].raw+=t.raw;}
let checks=[];for(let r=2;r<=9;r++)for(let s=1;s<r;s++){let core=Array.from({length:r},(_,i)=>String(i+1)),q='0'.repeat(r-s)+core.slice(r-s).join('')+'0',n=0,labels=new Map();for(let p=-1;p<=r;p++){let w=core.slice();if(p>=0)w.splice(p,0,'0');let l=G(w.join(''),q,r-s),classKey=p<0?'absent':p<r-s?'prefix':String(p);if(labels.has(l)&&labels.get(l)!==classKey)throw Error('suffix code');labels.set(l,classKey);n++;}if(labels.size!==s+3)throw Error('count');checks.push({r,s,classes:labels.size,n});}
console.log(JSON.stringify({N,W,g,checks,prefix:[['L','123456789',2],['Y','12345678',1]],b:8,paid:768}));
