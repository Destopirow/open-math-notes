// Exhaustive distinct-permutation completion fibres vs analytical criterion; no contest code.
function LIS(w){let d=[];for(let x of w){let j=d.findIndex(y=>y>=x);if(j<0)d.push(x);else d[j]=x;}return d.length;}
function critical(q,s){let c=new Set();for(let i=0;i<q.length;i++)if(LIS(q.slice(0,i)+q.slice(i+1))<s)c.add(i);return c;}
function theorem(q,l,n){let s=LIS(q),d=n-q.length;if(l<Math.max(1,s)||l>s+d)return false;if(l===1||l===n||!d)return true;if(l!==s+d)return false;let C=critical(q,s);for(let x=0;x<n;x++)if(!q.includes(String(x))){let ok=false;for(let g=0;g<=q.length;g++){if((!g||(C.has(g-1)&&+q[g-1]<x))&&(g===q.length||(C.has(g)&&x<+q[g]))){ok=true;break;}}if(!ok)return false;}return true;}
let rows=[],rawRows=[],F=[1,1,2,6,24,120,720,5040,40320,362880];
for(let n=2;n<=8;n++){let N=1<<n,all=[],bins=new Map();function gen(w,m){if(w.length===n){all.push(w);return;}for(let x=0;x<n;x++)if(!(m>>x&1))gen(w+x,m|1<<x);}gen('',0);
for(let w of all){let l=LIS(w);for(let m=0;m<N;m++){let q=[...w].filter(x=>m>>x&1).join(''),key=l+':'+q;bins.set(key,(bins.get(key)||0)+1);}}
let by={},checked=0,unique=0;
for(let [k,c] of bins){let [l,q]=k.split(':');l=+l;let t=theorem(q,l,n);if(t!==(c===1))throw Error(JSON.stringify({n,q,l,c,t}));checked++;if(t)unique++;}
let coreCount=0,good=0,zeroGood=0,two=0;
for(let w of all){let l=LIS(w),best=n,omit=[];for(let m=0;m<N;m++){let q=[...w].filter(x=>m>>x&1).join('');if(q.length<best&&bins.get(l+':'+q)===1)best=q.length;}
(by[l]??={})[best]=(by[l][best]||0)+1;if(l!==3)continue;coreCount++;
if(n===3){good++;zeroGood+=4;continue;}
for(let i=0;i<n;i++){let q=w.slice(0,i)+w.slice(i+1);if(bins.get(l+':'+q)===1)omit.push(i);}
if(omit.length){good++;if(omit.length===2)two++;for(let p=0;p<=n;p++)if(omit.some(i=>p!==i&&p!==i+1))zeroGood++;}
}
if(n>=4&&(good!==n*(n-2)-2||zeroGood!==good*(n-1)+2||two!==2))throw Error('formula');
rows.push({n,checked,unique,by,coreCount,good,zeroGood,two});
if(n>=3){let c=F[8]/F[n]/F[8-n];rawRows.push({n,total:coreCount*c*(F[9-n]+(n+1)*F[8-n]),proper:c*(good*F[9-n]+zeroGood*F[8-n])});}
}
console.log(JSON.stringify({rows,rawRows,total:rawRows.reduce((s,x)=>s+x.total,0),proper:rawRows.reduce((s,x)=>s+x.proper,0)}));
