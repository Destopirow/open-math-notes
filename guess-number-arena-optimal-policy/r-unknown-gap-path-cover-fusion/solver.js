// Full native odd fusion root: real support-first topology, order beam (not optimum), same-width L refinement.
const F=[1,1,2,6,24,120,720,5040,40320,362880],B='016',C='234789',paid0=(1<<5)|(1<<6)|(1<<7);
function lab(w,q){if(q.m==='Y')return [...q.w].filter(x=>w.includes(x)).length;if(q.m==='G'){let a=0;for(let i=0;i<q.w.length;i++)if(w[i]===q.w[i])a+=i<q.c?16:1;return a;}if(q.m==='L'){let d=Array(q.w.length+1).fill(0);for(let x of w){let p=0;for(let j=1;j<=q.w.length;j++){let v=d[j];d[j]=x===q.w[j-1]?p+1:Math.max(d[j-1],v);p=v;}}return d.at(-1);}let r=0,ls=[];for(let i=0;i+1<q.w.length;i++)if(w.includes(q.w[i]+q.w[i+1]))r++;else if(r){ls.push(r);r=0;}if(r)ls.push(r);return ls.sort((a,b)=>a-b).join(',');}
const fee=(p,w)=>p>>w&1?2:1;
function physical(q,b,p,abs){let w=q.w.length;for(let z=w;z<=9;z++)if(!(p>>z&1)){let extra=z-w,s=q.w;if(extra){if(q.m==='L')s=s[0].repeat(extra)+s;else if(q.m==='R')s=s+s.at(-1).repeat(extra);else if(abs!==undefined)s=s+abs.repeat(extra);else continue;}return {q:{...q,w:s},b:b-1,p:p|1<<z};}return b>2?{q,b:b-2,p}:null;}
function part(V,q){let g=new Map();for(let x of V){let l=lab(x.w,q);if(!g.has(l))g.set(l,[]);g.get(l).push(x);}return g;}
function stop(V,b){if(!V.length||b<=0)return {v:0,t:null};let W=V.reduce((a,x)=>x.raw>a.raw?x:a,V[0]),m=V.reduce((s,x)=>s+x.raw,0),v=(b+1)*W.raw-m;return v>0?{v,t:{g:W.w}}:{v:0,t:null};}
function replay(t,V,b,p){let v=0;for(let x of V){let u=t,B=b,P=p;while(u&&u.q){B-=fee(P,u.q.w.length);P|=1<<u.q.w.length;u=u.ch[lab(x.w,u.q)]||null;}v+=(!u?0:u.g===x.w?B:-1)*x.raw;}return v;}
let stats={nodes:0,questions:0};
function solve(V,b,p){stats.nodes++;let best=stop(V,b);if(V.length<=1||b<=1)return best;let k=V[0].k,names=[...V[0].w].sort().join(''),abs=[...'0123456789'].find(x=>!names.includes(x)),raw=V[0].raw;
 let Q=[],seen=new Set();function add(m,w,c=0){if(w.length<1||w.length>9)return;let z=physical({m,w,c},b,p,abs);if(!z||z.b<=0)return;let key=m+':'+z.q.w+':'+z.q.c;if(!seen.has(key)){seen.add(key);Q.push(z);}}
 let sample=[...new Set(Array.from({length:Math.min(V.length,10)},(_,i)=>V[Math.floor(i*(V.length-1)/Math.max(1,Math.min(V.length,10)-1))].w))];
 for(let w of sample){add('L',w);add('L',[...w].reverse().join(''));add('R',w);for(let c=1;c<k;c++)add('G',w,c);for(let i=0;i<k;i++)for(let j=i+2;j<=Math.min(k,i+3);j++){add('L',w.slice(i,j));add('R',w.slice(i,j));}}
 for(let a of names){for(let i=1;i<=k;i++)for(let c=1;c<=Math.max(1,i-1);c++)add('G',a.repeat(i),c);for(let z of names)if(z!==a){add('L',a+z);add('R',a+z);for(let c=1;c<k;c++)add('G',a.repeat(c)+z.repeat(k-c),c);}}
 if(k<=3){function gen(w,m){if(w.length<=k&&w.length){add('L',w);add('R',w);for(let c=1;c<=Math.max(1,w.length-1);c++)add('G',w,c);}if(w.length<k)for(let x of names)if(!(m>>x&1))gen(w+x,m|1<<x);}gen('',0);}
 let top=[],parts=new Set();for(let a of Q){stats.questions++;let g=part(V,a.q);if(g.size<2)continue;let key=[...g.values()].map(x=>x.map(t=>t.w).join(',')).sort().join('|')+';'+a.b+';'+a.p;if(parts.has(key))continue;parts.add(key);
 let now=0,pr=0;for(let x of g.values()){now+=stop(x,a.b).v;pr+=Math.max(stop(x,a.b).v,raw*x.length*Math.max(0,a.b-Math.log(x.length)/Math.log(3.8)-.18));}if(now>best.v){let ch={};for(let[l,x]of g){let t=stop(x,a.b).t;if(t)ch[l]=t;}best={v:now,t:{q:a.q,ch}};}
 if(a.b>1){top.push({...a,g,pr:pr+.001*now});top.sort((a,b)=>b.pr-a.pr);if(top.length>(V.length<=8?2:1))top.pop();}
 }
 for(let a of top){let v=0,ch={};for(let[l,x]of a.g){let r=solve(x,a.b,a.p);v+=r.v;if(r.t)ch[l]=r.t;}if(v>best.v)best={v,t:{q:a.q,ch}};}
 return best;
}
function supportTree(G,b,p){if(G.length===1)return {S:G[0],b,p};let live=0,and=1023;for(let m of G){live|=m;and&=m;}let names=[...'0123456789'].filter(x=>(live^and)>>x&1),abs=[...'0123456789'].find(x=>!(live>>x&1)),best=null,seen=new Set();
 function offer(s){let a=physical({m:'Y',w:s,c:0},b,p,abs);if(!a||a.b<=0||seen.has(a.q.w))return;seen.add(a.q.w);let g=new Map();for(let S of G){let l=[...a.q.w].filter(x=>S>>x&1).length;if(!g.has(l))g.set(l,[]);g.get(l).push(S);}if(g.size<2)return;let score=g.size/(b-a.b)+.001*(G.length-Math.max(...[...g.values()].map(x=>x.length)))-.00001*a.q.w.length;if(!best||score>best.score)best={...a,g,score};}
 for(let x of names)offer(x);for(let x of names)for(let y of names)if(x!==y)offer(x+y.repeat(2));for(let x of names)for(let y of names)for(let z of names)if(x!==y&&x!==z&&y!==z)offer(x+y.repeat(2)+z.repeat(4));for(let m=1;m<1<<names.length;m++){let q=names.filter((_,i)=>m>>i&1).join('');if(q.length<=9)offer(q);}
 if(!best)return null;let ch={};for(let[l,g]of best.g){let t=supportTree(g,best.b,best.p);if(t)ch[l]=t;}return {q:best.q,ch};
}
function attach(T,V,old=null){if(!T||!V.length)return null;if(T.S!==undefined){let r=solve(V,T.b,T.p);if(old&&replay(old,V,T.b,T.p)>r.v)return old;return r.t;}let g=part(V,T.q),ch={};for(let[l,x]of g){let t=attach(T.ch[l],x,old?.ch?.[l]);if(t)ch[l]=t;}return {q:T.q,ch};}

let W=[],N=0;for(let k=0;k<=9;k++){function gen(w,m){if(w.length===k){N++;if(lab(w,{m:'Y',w:'01655'})!==3||lab(w,{m:'Y',w:C})!==input.p)return;let l=lab(w,{m:'L',w:'0000160'}),r=lab(w,{m:'R',w:'0106160'}),t=Number(w.includes('5'));if((r==='')!==!!t||(l===1)!==!!t)throw Error('coarsen');W.push({w,m,k,raw:F[9-k],l,r,t});return;}for(let x=0;x<10;x++)if(x!==k&&!(m>>x&1))gen(w+x,m|1<<x);}gen('',0);}
let trees=[{},{},{}],rows=[];for(let t of [0,1]){let V=W.filter(x=>x.t===t);if(!V.length)continue;let G=[...new Set(V.map(x=>x.m))],T=supportTree(G,7,paid0),y=attach(T,V),v=replay(y,V,7,paid0);trees[0][t?7:0]=y;let values=[v],detail=[];for(let [i,key]of [[1,'l'],[2,'r']]){let vv=0;for(let l of [...new Set(V.map(x=>x[key]))]){let A=V.filter(x=>x[key]===l),u=attach(T,A,y);trees[i][l]=u;let x=replay(u,A,7,paid0);vv+=x;detail.push({key,l,n:A.length,score:x});}values.push(vv);}rows.push({t,n:V.length,raw:V.reduce((s,x)=>s+x.raw,0),supports:G.length,values,detail});}
console.log(JSON.stringify({p:input.p,N,rows,stats,trees}));