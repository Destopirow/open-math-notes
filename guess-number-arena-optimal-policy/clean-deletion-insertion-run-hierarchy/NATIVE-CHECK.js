// Self-authored mathematical literal native fixture, no external program.
const F=n=>n<=1?1:n*F(n-1);
function R(w,q){let e=new Set(w.slice(0,-1).map((x,i)=>x*10+w[i+1])),a=[],r=0;for(let i=0;i+1<q.length;i++)if(e.has(q[i]*10+q[i+1]))r++;else if(r){a.push(r);r=0;}if(r)a.push(r);return a.sort((x,y)=>x-y).join(',');}
function G(w,q,c){let a=0,b=0;for(let i=0;i<q.length;i++)if(w[i]===q[i]){if(i<c)a++;else b++;}return a+','+b;}
function Y(w,q){return q.filter(x=>w.includes(x)).length;}
function L(w,q){let a=Array(q.length+1).fill(0);for(let x of w){let p=0;for(let j=1;j<=q.length;j++){let old=a[j];a[j]=x===q[j-1]?p+1:Math.max(a[j-1],old);p=old;}}return a.at(-1);}
const fee=(mask,w)=>mask>>w&1?2:1;
const pad=(q,w,d)=>q.concat(Array(w-q.length).fill(d));
function partitions(items){let out=[],blocks=[];function dfs(j){if(j===items.length){if(blocks.length>1)out.push(blocks.map(a=>a.slice()).sort((a,b)=>b.length-a.length||a[0]-b[0]));return;}for(let s of blocks){s.push(items[j]);dfs(j+1);s.pop();}blocks.push([items[j]]);dfs(j+1);blocks.pop();}dfs(0);return out;}
function injectiveG(ws,n,dummy){if(ws.length<=1)return null;let choices=Array.from({length:n},(_,j)=>[...new Set(ws.map(w=>w[j])),dummy]),best=null,q=[];function dfs(j){if(best)return;if(j===n){for(let c=1;c<n;c++)if(new Set(ws.map(w=>G(w,q,c))).size===ws.length){best={q:q.slice(),c};break;}return;}for(let v of choices[j]){q.push(v);dfs(j+1);q.pop();if(best)return;}}dfs(0);return best;}
function solve(n,ref,worlds,initialRGroups){let memo=new Map(),parts=new Map(),gc=new Map(initialRGroups.map(ws=>[ws.map(w=>w.id).join(','),injectiveG(ws.map(w=>w.w),n,n)]));
function rec(ws,b,mask){let key=ws.map(w=>w.id).join(',')+'|'+b+'|'+mask;if(memo.has(key))return memo.get(key);let best={score:Math.max(0,b+1-ws.length),action:b+1>ws.length?{mode:'S',w:ws[0].w}:{mode:'Z'}};if(b<=1||ws.length===1){memo.set(key,best);return best;}let ds=[...new Set(ws.map(w=>w.d))].sort((a,b)=>a-b);
let g=gc.get(ws.map(w=>w.id).join(','));
if(ds.length===1)g={q:[0,...ref.filter(v=>v!==ds[0])],c:1};
if(g){for(let w=n;w<=9;w++){let B=b-fee(mask,w),s=ws.length*Math.max(0,B);if(s>best.score){let q=pad(g.q,w,n),children={};for(let t of ws){let l=G(t.w,q,g.c);if(children[l])throw Error('not inj');children[l]={mode:'S',w:t.w};}best={score:s,action:{mode:'G',q,c:g.c,children}};}}}
let pkey=ds.join(',');if(!parts.has(pkey))parts.set(pkey,partitions(ds));for(let blocks of parts.get(pkey)){let q=[];for(let i=1;i<blocks.length;i++)for(let d of blocks[i])for(let j=0;j<i;j++)q.push(d);if(q.length>9)continue;let groups=blocks.map(a=>ws.filter(t=>a.includes(t.d)));for(let w=Math.max(1,q.length);w<=9;w++){let B=b-fee(mask,w);if(B<=0)continue;let score=0,children={},Q=pad(q,w,n);for(let g of groups){let s=rec(g,B,mask|1<<w);score+=s.score;children[Y(g[0].w,Q)]=s.action;}if(score>best.score)best={score,action:{mode:'Y',q:Q,children}};}}
memo.set(key,best);return best;}
return {rec,gc,memo};}
let results=[],fixtures=[];
for(let n=5;n<=8;n++){let ref=Array.from({length:n},(_,i)=>i+1).map(x=>x===n?n+1:x),outside=Array.from({length:9},(_,i)=>i+1).filter(x=>!ref.includes(x)),q0=Array(outside.length+1).fill(0).concat(outside),q1=ref,q2=pad(ref,n+1===q0.length?n+2:n+1,n),mask=1<<q0.length|1<<n|1<<q2.length,b=10-fee(0,q0.length)-fee(1<<q0.length,q1.length)-fee((1<<q0.length)|(1<<q1.length),q2.length);let worlds=[];for(let d of ref)for(let p=0;p<n;p++){let w=ref.filter(x=>x!==d);w.splice(p,0,0);worlds.push({id:worlds.length,w,d});}let groups=new Map();for(let t of worlds){let l=R(t.w,ref);if(!groups.has(l))groups.set(l,[]);groups.get(l).push(t);}
let s=solve(n,ref,worlds,[...groups.values()]),base=s.rec(worlds,b,mask),best=null;
for(let width=n;width<=9;width++){let q=pad(ref,width,n),B=b-fee(mask,width),children={},score=0;for(let [l,ws]of groups){let r=s.rec(ws,B,mask|1<<width);score+=r.score;children[l]=r.action;}if(!best||score>best.score)best={score,action:{mode:'R',q,children}};}
fixtures.push({n,q0,q1,q2,b,mask,base:base.action,rfirst:best.action});
results.push({n,groups:[...groups].map(([l,ws])=>[l,ws.length,!!s.gc.get(ws.map(w=>w.id).join(','))]),base:base.score,rfirst:best.score,rawBase:base.score*F(9-n),rawR:best.score*F(9-n),memo:s.memo.size});}
function play(w,action,b,mask){if(action.mode==='Z')return 0;if(action.mode==='S')return w.join(',')===action.w.join(',')?b:-1;let q=action.q,l=action.mode==='G'?G(w,q,action.c):action.mode==='Y'?Y(w,q):R(w,q);return play(w,action.children[l],Math.max(0,b-fee(mask,q.length)),mask|1<<q.length);}
let total=0,checks=fixtures.map(()=>({count:0,base:0,rfirst:0,wrongBase:0,wrongR:0}));function visit(w,k){total++;for(let i=0;i<fixtures.length;i++){let f=fixtures[i];if(Y(w,f.q0)!==(f.q0.length+1)/2||Y(w,f.q1)!==f.n-1||L(w,f.q2)!==f.n-1)continue;let t=checks[i];t.count++;let a=play(w,f.base,f.b,f.mask),c=play(w,f.rfirst,f.b,f.mask);t.base+=a*F(9-k);t.rfirst+=c*F(9-k);if(a<0)t.wrongBase++;if(c<0)t.wrongR++;}}
function gen(w,k,m){if(w.length===k){visit(w,k);return;}for(let x=0;x<=9;x++)if(x!==k&&!(m>>x&1))gen(w.concat(x),k,m|1<<x);}for(let k=0;k<=9;k++)gen([],k,0);
for(let i=0;i<results.length;i++)if(checks[i].count!==results[i].n**2||checks[i].base!==results[i].rawBase||checks[i].rfirst!==results[i].rawR)throw Error(JSON.stringify({i,result:results[i],check:checks[i]}));
console.log(JSON.stringify({total,results,checks,fixtures}));
