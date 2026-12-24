// Self-generated abstract k5 known-support LIS2 order backends, beam over exact true partitions.
// Each chosen tree genuinely executable, no optimality claim.
function lcs(a,b){let d=Array(b.length+1).fill(0);for(let x of a){let e=[0];for(let i=1;i<=b.length;i++)e[i]=x===b[i-1]?d[i-1]+1:Math.max(d[i],e[i-1]);d=e}return d[b.length]}
function lab(w,q){if(q.m==='L')return String(lcs(w,q.w));if(q.m==='G'){let a=0,b=0;for(let i=0;i<q.w.length;i++)if(w[i]===q.w[i]){if(i<q.c)a++;else b++}return a+','+b}let z=[],r=0;for(let i=0;i<q.w.length;i++)if(i+1<q.w.length&&w.includes(q.w.slice(i,i+2)))r++;else if(r){z.push(r);r=0}return z.sort((a,b)=>a-b).join(',')}
function pc(x){let c=0;while(x){x&=x-1n;c++}return c}
function lowbit(x){let i=0;while(!(x&1n)){x>>=1n;i++}return i}
function solve(sentinel){let W=[];function go(w,m){if(w.length===5){if(lcs(w,sentinel?'0123':'01234')===2)W.push(w);return}for(let i=0;i<5;i++)if(!(m>>i&1))go(w+i,m|1<<i)}go('',0);
let bank=new Map,offers=0;function offer(a){offers++;let D=new Map;for(let i=0;i<W.length;i++){let z=lab(W[i],a);D.set(z,(D.get(z)||0n)|1n<<BigInt(i))}if(D.size<2)return;let C=[...D.values()].sort((a,b)=>a<b?-1:1),K=C.join(','),old=bank.get(K);if(!old||a.w.length<old.w.length)bank.set(K,{...a,C})}
function ggen(w){if(w.length>=2)for(let c=1;c<w.length;c++)offer({m:'G',w,c});if(w.length<5)for(let i=0;i<=5;i++)ggen(w+i)}ggen('');
function lgen(w,m){if(w.length)offer({m:'L',w});for(let i=0;i<5;i++)if(!(m>>i&1))lgen(w+i,m|1<<i)}lgen('',0);
function rgen(w){if(w.length>=2)offer({m:'R',w});if(w.length<5)for(let i=0;i<5;i++)rgen(w+i)}rgen('');
let A=[...bank.values()],memo=new Map,dec=new Map, full=(1n<<BigInt(W.length))-1n;
function fee(a,p){for(let w=a.w.length;w<=9;w++)if(!(p>>w&1))return {w,c:1,p:p|1<<w};return {w:a.w.length,c:2,p}}
function stop(n,b){return Math.max(0,b+1-n)}
function opt(M,b,p,d){let key=M+';'+b+';'+p+';'+d;if(memo.has(key))return memo.get(key);let n=pc(M),best=stop(n,b),choice=null;
if(!d||b<=1||n<=1){memo.set(key,best);return best}
let cand=new Map;
for(let a of A){let f=fee(a,p),bb=b-f.c;if(bb<=0)continue;let C=a.C.map(x=>x&M).filter(Boolean);if(C.length<=1)continue;
let ck=C.slice().sort((a,b)=>a<b?-1:1).join(',')+';'+f.p+';'+bb;
let sizes=C.map(pc),s=sizes.reduce((v,x)=>v+stop(x,bb),0),upper=d===1?s:sizes.reduce((v,x)=>v+Math.max(stop(x,bb),(bb-1)*x),0),coll=sizes.reduce((v,x)=>v+x*x,0);
if(upper<=best)continue;
if(d===1){if(s>best){best=s;choice={a,f,C,bb}}continue}
let proxy=upper*10000+s*100-coll;let old=cand.get(ck);if(!old||proxy>old.proxy)cand.set(ck,{a,f,C,bb,upper,proxy})}
if(d>1){let top=[...cand.values()].sort((a,b)=>b.proxy-a.proxy).slice(0,8);for(let c of top){if(c.upper<=best)continue;let v=0;for(let x of c.C)v+=opt(x,c.bb,c.f.p,d-1);if(v>best){best=v;choice=c}}}
memo.set(key,best);if(choice)dec.set(key,choice);return best}
function build(M,b,p,d){let key=M+';'+b+';'+p+';'+d,c=dec.get(key);if(!c)return {g:stop(pc(M),b)>0?W[lowbit(M)]:null};
let q={m:c.a.m,w:c.a.w+'5'.repeat(c.f.w-c.a.w.length),c:c.a.c},map={};for(let x of c.C){let lab0=lab(W[lowbit(x)],q);map[lab0]=build(x,c.bb,c.f.p,d-1)}return {q,map}}
let paid0=(1<<9)|(1<<8)|(1<<7)|(1<<3)|(1<<4),res=[];
for(let extra of [0,1]){let p=paid0|(extra?1<<1:0),b=5-extra,d=3,v=opt(full,b,p,d),tree=build(full,b,p,d);
let actual=0,win=0,wrong=0,zero=0;for(let w of W){let t=tree,bb=b,pp=p;while(t.q){let c=pp>>t.q.w.length&1?2:1;pp|=1<<t.q.w.length;bb-=c;t=t.map[lab(w,t.q)]}
let z=t.g===null?0:t.g===w?bb:-1;actual+=z;if(z>0)win++;else if(z<0)wrong++;else zero++}if(v!==actual)throw Error('backend');res.push({extra,p,b,v,win,wrong,zero,tree})}
return {sentinel,W,offers,bank:A.length,states:memo.size,res}}
let out=[solve(false),solve(true)];console.log(JSON.stringify(out,null,2))