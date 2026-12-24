const F=[1,1,2,6,24,120,720,5040,40320,362880],names='12345679';
function L(w,q){let d=Array(q.length+1).fill(0);for(let x of w){let p=0;for(let j=1;j<=q.length;j++){let old=d[j];d[j]=x===q[j-1]?p+1:Math.max(d[j-1],d[j]);p=old;}}return d.at(-1);}
function R(w,q){let runs=[],n=0;for(let j=1;j<q.length;j++)if(w.includes(q[j-1]+q[j]))n++;else if(n){runs.push(n);n=0;}if(n)runs.push(n);return runs.sort((a,b)=>a-b).join(',');}
let W=[],N=0,counts=Array(5).fill(0),raw=Array(5).fill(0);
for(let k=0;k<=9;k++){function rec(w,m){if(w.length===k){N++;if(L(w,'123456789')!==3)return;counts[0]++;raw[0]+=F[9-k];if([...names].some(x=>!(m>>x&1)))return;counts[1]++;raw[1]+=F[9-k];for(let i=1;i<=3;i++){if(w.indexOf(String(i))<5)return;counts[i+1]++;raw[i+1]+=F[9-k];}W.push(w);return;}for(let x=0;x<=9;x++)if(x!==k&&!(m>>x&1))rec(w+x,m|1<<x);}rec('',0);}
let monotone=[];
for(let rev of [false,true]){let best=0,win=[],tested=0;for(let m=1;m<255;m++){let q=[...names].filter((_,i)=>m>>i&1).join('');if(rev)q=[...q].reverse().join('');let g={};for(let w of W){let l=L(w,q);g[l]??=[];g[l].push(w);}let singleton=Object.entries(g).filter(([l,x])=>x.length===1),n=singleton.length;tested++;if(n>best){best=n;win=[];}if(n===best)win.push({q,singleton});}monotone.push({rev,best,win,tested});}
let q='9765412',bins={};for(let w of W){let l=R(w,q);bins[l]??=[];bins[l].push(w);}
let singleton=Object.entries(bins).filter(([l,x])=>x.length===1);
if(W.length!==408||monotone.some(x=>x.best!==1)||singleton.length!==2||bins['6'][0]!=='97654123')throw Error('fixture');
let P='97654123',Q=[];
let high='45679';for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++){let edge=high[a]+high[b]+high[c],rest=[...high].filter(x=>!edge.includes(x));let w=rest.filter(x=>x>high[b]).reverse().join('')+edge+rest.filter(x=>x<high[b]).reverse().join('')+'321';if(!W.includes(w))throw Error('rival');let inc=[];for(let m=0;m<32;m++)if([...high].filter((_,i)=>m>>i&1).length===3){let s=[...high].filter((_,i)=>m>>i&1).join('');if(L(w,s)===3)inc.push(s);}if(inc.length!==1||inc[0]!==edge)throw Error('unique');Q.push({edge,w});}
console.log(JSON.stringify({N,counts,raw,P,Q,monotone,R:{q,bins:Object.fromEntries(Object.entries(bins).map(([l,x])=>[l,x.length])),singleton}}));
