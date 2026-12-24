const W=input.W,F=[1,1,2,6,24,120,720,5040,40320,362880],B='01456',pc=x=>{let z=0;for(;x;x&=x-1)z++;return z;};
function lab(w,q){if(q.m==='Y')return [...q.w].filter(x=>w.includes(x)).length;if(q.m==='G'){let a=0;for(let i=0;i<q.w.length;i++)if(w[i]===q.w[i])a+=i<q.c?16:1;return a;}if(q.m==='L'){let d=Array(q.w.length+1).fill(0);for(let x of w){let p=0;for(let j=1;j<=q.w.length;j++){let v=d[j];d[j]=x===q.w[j-1]?p+1:Math.max(d[j-1],v);p=v;}}return d.at(-1);}let r=0,ls=[];for(let i=0;i+1<q.w.length;i++)if(w.includes(q.w[i]+q.w[i+1]))r++;else if(r){ls.push(r);r=0;}if(r)ls.push(r);return ls.sort((a,b)=>a-b).join(',');}
const fee=(p,w)=>p>>w&1?2:1;
function perm(s){return !s.length?['']:[...s].flatMap((x,i)=>perm(s.slice(0,i)+s.slice(i+1)).map(w=>x+w));}
let engines={};
function order(k){
 if(engines[k])return engines[k];let names='012'.slice(0,k),PW=perm(names),n=PW.length,A=[],seen=new Set(),dummy=String(k);
 function offer(q){let g=new Map();PW.forEach((w,i)=>{let l=lab(w,q);g.set(l,(g.get(l)||0)|1<<i);});if(g.size<2)return;let C=[...g.values()].sort((a,b)=>a-b),key=q.w.length+':'+C.join(',');if(seen.has(key))return;seen.add(key);A.push({q,C});}
 function gg(s,len){if(s.length===len){for(let w=len;w<=9;w++){if(Math.min(w,k)!==len)continue;let t=s+dummy.repeat(w-len);for(let c=1;c<=Math.max(1,w-1);c++)offer({m:'G',w:t,c});}return;}for(let x of names+dummy)gg(s+x,len);}
 for(let i=1;i<=k;i++)gg('',i);
 function gen(s){if(s.length){for(let w=s.length;w<=9;w++){offer({m:'L',w:s[0].repeat(w-s.length)+s,c:0});if(s.length>=2)offer({m:'R',w:s+s.at(-1).repeat(w-s.length),c:0});}}if(s.length<5)for(let x of names)gen(s+x);}
 gen('');
 let memo=new Map(),dec=new Map();
 function solve(M,b,p){let key=M+':'+b+':'+p;if(memo.has(key))return memo.get(key);let size=pc(M),best=Math.max(0,b+1-size),choice=null;if(size===1||b<=1){memo.set(key,best);return best;}for(let a of A){let c=fee(p,a.q.w.length),b1=b-c;if(b1<=0)continue;let C=a.C.map(x=>x&M).filter(Boolean);if(C.length<2)continue;let p1=p|1<<a.q.w.length,v=0;for(let x of C)v+=solve(x,b1,p1);if(v>best){best=v;choice=a;}if(best===size*(b-1))break;}memo.set(key,best);if(choice)dec.set(key,choice);return best;}
 function build(M,b,p){let key=M+':'+b+':'+p,a=dec.get(key);if(!a){if(b+1-pc(M)>0)return {g:PW.find((_,i)=>M>>i&1)};return null;}let q=a.q,C=new Map(),ch={};PW.forEach((w,i)=>{if(M>>i&1){let l=lab(w,q);C.set(l,(C.get(l)||0)|1<<i);}});let b1=b-fee(p,q.w.length),p1=p|1<<q.w.length;for(let [l,m]of C){let t=build(m,b1,p1);if(t)ch[l]=t;}return {q,ch};}
 return engines[k]={PW,A,solve,build,meta:()=>({k,bank:A.length,states:memo.size})};
}
let Y=[];function ygen(q,i,left){if(i===B.length){if(!q.length)return;Y.push(q);return;}for(let r=0;r<=left;r++)ygen(q+B[i].repeat(r),i+1,left-r);}ygen('',0,9);
function yLab(S,q){let n=0;for(let x of q)if(S>>x&1)n++;return n;}
function supportTree(G,b,p){if(G.length===1)return {S:G[0],b,p};let best=null;
 for(let s of Y){let w=s.length,c=2;for(let j=w;j<=9;j++)if(!(p>>j&1)){w=j;c=1;break;}if(b-c<=0)continue;let q=s+'2'.repeat(w-s.length),g=new Map();for(let S of G){let l=yLab(S,q);if(!g.has(l))g.set(l,[]);g.get(l).push(S);}if(g.size<2)continue;let z=[...g.values()].map(x=>x.length),pr=g.size/c+1e-3*(G.length-Math.max(...z))-.00001*w;if(!best||pr>best.pr)best={q,g,pr,c};}
 if(!best)return null;let ch={};for(let[l,g]of best.g){let t=supportTree(g,b-best.c,p|1<<best.q.length);if(t)ch[l]=t;}return {q:{m:'Y',w:best.q,c:0},ch};
}
function attach(T,V){if(!T||!V.length)return null;if(T.S!==undefined){let names=Array.from({length:10},(_,i)=>String(i)).filter(i=>T.S>>i&1),k=names.length,E=order(k),M=0;for(let x of V){let w=[...x.w].map(z=>names.indexOf(z)).join('');M|=1<<E.PW.indexOf(w);}E.solve(M,T.b,T.p);let t=E.build(M,T.b,T.p);function ren(t){if(!t)return null;let map=x=>+x===k?'2':names[+x];if(t.g!==undefined)return {g:[...t.g].map(map).join('')};let ch={};for(let[l,x]of Object.entries(t.ch))ch[l]=ren(x);return {q:{...t.q,w:[...t.q.w].map(map).join('')},ch};}return ren(t);}
 let C=new Map(),ch={};for(let x of V){let l=lab(x.w,T.q);if(!C.has(l))C.set(l,[]);C.get(l).push(x);}for(let[l,g]of C){let t=attach(T.ch[l],g);if(t)ch[l]=t;}return {q:T.q,ch};
}
function tree(mixed){let q={m:mixed?'L':'Y',w:mixed?'01456014':'33333333',c:0},ch={},paid=(1<<4)|(1<<7)|(1<<8),sst={};for(let type of [1,3]){let V=W.filter(x=>(x.l===1?1:3)===type),G=[...new Set(V.map(x=>x.m))];sst[type]=supportTree(G,7,paid);}
 for(let l of mixed?[1,2,3]:[0,8]){let V=W.filter(x=>mixed?x.l===l:(x.l===1?8:0)===l),type=(mixed?l===1:l===8)?1:3,t=attach(sst[type],V);if(t)ch[l]={q:{m:'Y',w:'2789',c:0},ch:{0:t}};}
 return {q:{m:'Y',w:'0145633',c:0},ch:{3:{q,ch}}};
}
function replay(T,V){let score=0,win=0,wrong=0,zero=0,by={};for(let x of V){let t=T,b=10,p=0;while(t&&t.q){let q=t.q;b-=fee(p,q.w.length);p|=1<<q.w.length;t=t.ch[lab(x.w,q)]||null;}let z=!t?0:t.g===x.w?b:-1;score+=z*x.raw;if(z>0)win++;else if(z<0)wrong++;else zero++;let d=by[x.l]??={score:0,win:0,wrong:0,zero:0};d.score+=z*x.raw;if(z>0)d.win++;else if(z<0)d.wrong++;else d.zero++;}return{score,win,wrong,zero,by};}
let baseline=tree(false),mixed=tree(true),a=replay(baseline,W),b=replay(mixed,W);console.log(JSON.stringify({a,b,engines:Object.values(engines).map(e=>e.meta()),baseline,mixed}));
