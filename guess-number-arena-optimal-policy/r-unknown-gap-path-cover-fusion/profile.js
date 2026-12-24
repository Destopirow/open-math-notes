const F=[1,1,2,6,24,120,720,5040,40320,362880],choose=(n,r)=>r>n||r<0?0:F[n]/F[r]/F[n-r];
function profile(q,T,u){let t=T.length,n=1<<t,edge=Array.from({length:t},()=>Array(t).fill(0));for(let i=0;i+1<q.length;i++){let a=T.indexOf(q[i]),b=T.indexOf(q[i+1]);if(a>=0&&b>=0&&a!==b)edge[a][b]|=1<<i;}
function add(M,k,v){M.set(k,(M.get(k)||0)+v);}let P=Array.from({length:n},()=>Array.from({length:t},()=>new Map())),all=Array.from({length:n},()=>new Map());
for(let i=0;i<t;i++)P[1<<i][i].set(0,1);
for(let m=1;m<n;m++)for(let i=0;i<t;i++)for(let [z,c]of P[m][i]){add(all[m],z,c);for(let j=0;j<t;j++)if(!(m>>j&1))add(P[m|1<<j][j],z|edge[i][j],c);}
let C=Array.from({length:n},()=>Array.from({length:t+1},()=>new Map()));C[0][0].set(0,1);for(let m=1;m<n;m++){let a=m&-m;for(let s=m;s;s=(s-1)&m)if(s&a)for(let r=1;r<=Math.min(t,u+1);r++)for(let[z,c]of all[s])for(let[y,d]of C[m^s][r-1])add(C[m][r],z|y,c*d);}
let out=new Map();if(!t)out.set(0,F[u]);else for(let r=1;r<=Math.min(t,u+1);r++)for(let[z,c]of C[n-1][r])add(out,z,c*F[r]*F[u]*choose(u+1,r));return out;}
function direct(q,T,u){let names=T+'ABCDEFGHI'.slice(0,u),M=new Map();function f(w,mask){if(w.length===names.length){let z=0;for(let i=0;i+1<q.length;i++)if(w.includes(q[i]+q[i+1]))z|=1<<i;M.set(z,(M.get(z)||0)+1);return;}for(let i=0;i<names.length;i++)if(!(mask>>i&1))f(w+names[i],mask|1<<i);}f('',0);return M;}
function equal(a,b){return a.size===b.size&&[...a].every(([z,c])=>b.get(z)===c);}
let seed=824,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32),checked=0,profiles=[];
for(let j=0;j<100;j++){let n=1+Math.floor(rand()*6),w=n+Math.floor(rand()*(10-n)),T='';for(let i=0;i<n;i++)if(rand()<.7)T+=i;let q='';for(let i=0;i<w;i++)q+=Math.floor(rand()*n);T=[...T].filter(x=>q.includes(x)).join('');let u=Math.floor(rand()*(Math.min(3,8-T.length)+1));let a=profile(q,T,u),b=direct(q,T,u);if(!equal(a,b))throw Error(JSON.stringify({q,T,u}));checked++;}
for(let u=0;u<=4;u++){let q='0106160',a=profile(q,'016',u),b=direct(q,'016',u);if(!equal(a,b))throw Error('euler');let h={};for(let[z,c]of a){let r=0,ls=[];for(let i=0;i+1<q.length;i++)if(z>>i&1)r++;else if(r){ls.push(r);r=0;}if(r)ls.push(r);let l=ls.sort((a,b)=>a-b).join(',');h[l]=(h[l]||0)+c;}profiles.push({u,h,total:[...a.values()].reduce((x,y)=>x+y,0)});}
console.log(JSON.stringify({checked,profiles}));