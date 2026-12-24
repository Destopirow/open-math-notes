const assert=(a,msg)=>{if(!a)throw Error(msg)};
const F=[1];for(let i=1;i<=9;i++)F[i]=F[i-1]*i;
const lcs=(x,y)=>{let d=new Uint8Array(y.length+1);for(let a of x){let pre=0;for(let j=1;j<=y.length;j++){let old=d[j];d[j]=a===y[j-1]?pre+1:Math.max(d[j],d[j-1]);pre=old}}return d[y.length]};
const G=(q,t,c)=>{let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i]){if(i<c)a++;else b++}return [a,b].join(",")};
const Y=(q,t)=>q.reduce((n,a)=>n+Number(t.includes(a)),0);
const rows=[];const hist=Array(10).fill(0),pHist=Array(10).fill(0),counts=Array(10).fill(0),r1={};let total=0,newScore=0,oldScore=0;
function replay(t){const k=t.length,w=F[9-k];total++;const l=lcs([1,2,3,4,5,6,7,8,9],t);hist[l]+=w;if(l!==2)return;const p=Y([1,2,3,4,5,6,7,8],t);pHist[p]+=w;counts[p]++;if(p===2)rows.push({t:t.join(''),w,k})}

for(let k=0;k<=9;k++){function visit(t,mask){if(t.length===k){replay(t);return}for(let i=0;i<10;i++)if(i!==k&&!(mask>>i&1))visit([...t,i],mask|1<<i)}visit([],0)}
;console.log(JSON.stringify({total,pHist,counts,rows:rows.length}));
const validate=(x,m)=>{if(!x)throw Error(m)};
function literal(t,q){const {m,w,c}=q;validate(/^[0-9]{1,9}$/.test(w),"width");validate(['Y','G','L','R'].includes(m),"mode");if(m==='Y')return [...w].filter(x=>t.includes(x)).length;if(m==='G'){validate(w.length===1?c===1:c>=1&&c<w.length,"cut");let left=0,right=0;for(let i=0;i<w.length;i++)if(w[i]===t[i]){if(i<c)left++;else right++}return 16*left+right}if(m==='L'){const d=new Uint8Array(t.length+1);for(const x of w){let p=0;for(let j=1;j<=t.length;j++){const z=d[j];d[j]=x===t[j-1]?p+1:Math.max(d[j],d[j-1]);p=z}}return d[t.length]}let T=[];for(let j=1;j<w.length;j++){let n=0;for(let i=0;i+j<w.length;i++)if(t.includes(w.slice(i,i+j+1)))n++;T[j]=n}let runs=[];for(let j=1;j<w.length;j++){let n=T[j]-2*(T[j+1]??0)+(T[j+2]??0);validate(n>=0,"negative R runs");while(n--)runs.push(j)}return runs.reduce((n,j)=>10*n+j,0)}
function replay(tree,rows){let v=0,win=0,wrong=0,zero=0,fees=0,byK={},missing=0,seen=new Set;for(const {t,w,k} of rows){let u=tree,b=8,paid=new Set([9,8]);while(u.q){seen.add(u);const q=u.q;b=Math.max(0,b-(paid.has(q.w.length)?2:1));paid.add(q.w.length);u=u.ch[literal(t,q)];if(!u){missing++;break}}if(!u)throw Error("missing edge");validate(typeof u.g==='string'&&/^[0-9]{0,9}$/.test(u.g)&&new Set(u.g).size===u.g.length&&!u.g.includes(String(u.g.length)),"invalid guess");const s=u.g===t?b:-1;v+=s*w;fees+=(8-b)*w;if(s>0)win++;else if(s===0)zero++;else wrong++;byK[k]??={n:0,v:0};byK[k].n++;byK[k].v+=s*w}return {v,win,wrong,zero,fees,byK,missing,visitedQueries:seen.size}}
const fs=require('fs'),path=require('path');for(const name of ['baseline-tree.json','mixed-tree.json'])console.log(JSON.stringify(replay(JSON.parse(fs.readFileSync(path.join(__dirname,name),'utf8')),rows)));
