// Canonical inversion-cover compiler on native pure abstract targets; no external programs.
const n=9,H=2,YQ=['123456789','11234'],LQ=[{w:'12345678',E:[]},{w:'201345',E:[2]}],GQ={w:'0012345',cut:3},RQ='20134567';
function fac(k){let a=1;for(let i=2;i<=k;i++)a*=i;return a}
function pc(m){let c=0;while(m){m&=m-1;c++}return c}
function lis(w){let a=[];for(let x of w){let j=a.findIndex(y=>y>=x);if(j<0)a.push(x);else a[j]=x}return a.length}
function lcs(a,b){let d=Array(b.length+1).fill(0);for(let x of a){let e=[0];for(let j=1;j<=b.length;j++)e[j]=x===b[j-1]?d[j-1]+1:Math.max(d[j],e[j-1]);d=e}return d[b.length]}
function comb(A,k){if(!k)return [[]];if(A.length<k)return [];return [...comb(A.slice(1),k-1).map(x=>[A[0],...x]),...comb(A.slice(1),k)]}
function rLabel(mask){let r=0,l=[];for(let i=0;i<RQ.length;i++)if(i<RQ.length-1&&(mask>>i&1))r++;else if(r){l.push(r);r=0}return l.sort((a,b)=>a-b).join(',')}
function yadd(x){return YQ.map(w=>[...w].reduce((s,d)=>s+(+d===x),0))}
function literal(w){let y=YQ.map(q=>[...q].reduce((s,x)=>s+w.includes(x),0)),l=LQ.map(q=>lcs(w,q.w)),g=[0,0],r=0;for(let i=0;i<GQ.w.length;i++)if(w[i]===GQ.w[i])g[i<GQ.cut?0:1]++;for(let i=0;i<RQ.length-1;i++)if(w.includes(RQ.slice(i,i+2)))r|=1<<i;return [y[0],l[0],g.join(','),l[1],rLabel(r),y[1]]}
function canonical(D,dp,types){let h=D.length,best=null;
for(let F=0;F<1<<h;F++){let valid=true;for(let i=0;i<h;i++)for(let j=i+1;j<h;j++)if(dp[i]>dp[j]&&!(F>>i&1)&&!(F>>j&1))valid=false;if(!valid)continue;
let S=D.filter((_,i)=>F>>i&1);
for(let t=1;t<types.length;t++)if(t&~F){if(types[t]===null){valid=false;break}S.push(...types[t]);if(S.length>h){valid=false;break}}
if(!valid)continue;S.sort((a,b)=>a-b);if(!best||S.length<best.length||S.length===best.length&&S.join('')<best.join(''))best=S}
return best&&best.join('')===D.join('')}
function compile(k){let allowed=Array.from({length:10},(_,i)=>i).filter(i=>i!==k),hist=new Map,all=0,assign=0,steps=0,terminalStates=0,merges=0,maxStates=0;
for(let h=0;h<=Math.min(H,k);h++)for(let D of comb(allowed,h)){let core=allowed.filter(x=>!D.includes(x));
function positions(dp,used){if(dp.length<h){for(let i=0;i<k;i++)if(!(used>>i&1))positions([...dp,i],used|1<<i);return}assign++;
let fixed=Array(k).fill(-1);D.forEach((d,i)=>fixed[dp[i]]=d);let free=Array.from({length:k},(_,i)=>i).filter(i=>fixed[i]<0);
let U=LQ.map(q=>[...new Set([...D.filter(d=>q.w.includes(String(d))),...q.E])]),Lpos=U.map(a=>a.map(d=>D.includes(d)?dp[D.indexOf(d)]:-1)),LC=LQ.map(q=>D.filter(d=>q.w.includes(String(d))).length),LCt=U.map(a=>Array(1<<a.length).fill(0));
let yy=[0,0],gg=[0,0];for(let i=0;i<D.length;i++){let a=yadd(D[i]);yy[0]+=a[0];yy[1]+=a[1];if(GQ.w[dp[i]]===String(D[i]))gg[dp[i]<GQ.cut?0:1]++}
let special=new Set([...D,2]),reg=[],arcSeg=Array(RQ.length-1).fill(-1);for(let i=0;i<RQ.length-1;i++){if(special.has(+RQ[i])||special.has(+RQ[i+1]))continue;let prev=reg.at(-1);if(prev&&prev.hi===i-1)prev.hi=i;else reg.push({lo:i,hi:i});arcSeg[i]=reg.length-1}
let Rstart={sm:0,seg:reg.map(()=>({last:-1,len:0,pre:0,suf:0,full:0})),inside:Array(RQ.length).fill(0)};
function close(R,j){let Z=R.seg[j],Q=reg[j];if(!Z.len)return;let a=Z.last-Z.len+1;if(a===Q.lo&&Z.last===Q.hi)Z.full=1;else if(a===Q.lo)Z.pre=Z.len;else if(Z.last===Q.hi)Z.suf=Z.len;else R.inside[Z.len]++;Z.len=0}
function hit(R,i){let j=arcSeg[i];if(j<0){R.sm|=1<<i;return}let Z=R.seg[j];if(i<=Z.last)throw Error('regular stream out of order');if(Z.len&&i===Z.last+1)Z.len++;else {close(R,j);Z.len=1}Z.last=i}
function streamLabel(R){for(let j=0;j<reg.length;j++)close(R,j);let m=R.sm;for(let j=0;j<reg.length;j++){let Z=R.seg[j],Q=reg[j];if(Z.full){for(let i=Q.lo;i<=Q.hi;i++)m|=1<<i}else{for(let i=Q.lo;i<Q.lo+Z.pre;i++)m|=1<<i;for(let i=Q.hi-Z.suf+1;i<=Q.hi;i++)m|=1<<i}}
let a=rLabel(m).split(',').filter(Boolean).map(Number);for(let j=1;j<R.inside.length;j++)for(let i=0;i<R.inside[j];i++)a.push(j);return a.sort((x,y)=>x-y).join(',')}
let start={j:0,last:-1,y:yy,g:gg,r:Rstart,types:Array.from({length:1<<h},()=>[]),Lpos,LC,LCt};
function append(S,x){if(S.last>=0)for(let i=0;i<RQ.length-1;i++)if(+RQ[i]===S.last&&+RQ[i+1]===x)hit(S.r,i);S.last=x}
function pick(S,x){let Z=JSON.parse(JSON.stringify(S)),p=free[Z.j],prev=Z.j?free[Z.j-1]:-1;for(let i=prev+1;i<p;i++)append(Z,fixed[i]);append(Z,x);Z.j++;
let yy=yadd(x);Z.y[0]+=yy[0];Z.y[1]+=yy[1];if(GQ.w[p]===String(x))Z.g[p<GQ.cut?0:1]++;
let t=0;for(let i=0;i<h;i++)if((x<D[i])!==(p<dp[i]))t|=1<<i;if(t&&Z.types[t]!==null){Z.types[t].push(x);if(Z.types[t].length>h)Z.types[t]=null}
for(let j=0;j<LQ.length;j++){let q=LQ[j].w,qp=q.indexOf(String(x));if(qp<0)continue;Z.LC[j]++;
let ix=U[j].indexOf(x);if(ix>=0){Z.Lpos[j][ix]=p;continue}
let t=0;for(let i=0;i<U[j].length;i++){let u=U[j][i],didx=D.indexOf(u),targetBefore=didx>=0?p<dp[didx]:x<u,queryBefore=qp<q.indexOf(String(u));if(targetBefore!==queryBefore)t|=1<<i}Z.LCt[j][t]++}
return Z}
function lval(S,j){let Uj=U[j],P=S.Lpos[j],q=LQ[j].w,mask=0,min=Uj.length;
for(let i=0;i<Uj.length;i++)if(P[i]>=0)mask|=1<<i;
for(let F=0;F<1<<Uj.length;F++)if(!(F&~mask)){let ok=true;for(let a=0;a<Uj.length;a++)if(mask>>a&1)for(let b=a+1;b<Uj.length;b++)if(mask>>b&1&&(P[a]<P[b])!==(q.indexOf(String(Uj[a]))<q.indexOf(String(Uj[b])))&&!(F>>a&1)&&!(F>>b&1))ok=false;
if(!ok)continue;let c=pc(F);for(let t=1;t<S.LCt[j].length;t++)if(t&mask&~F)c+=S.LCt[j][t];min=Math.min(min,c)}
return S.LC[j]-min}
let M=new Map([[JSON.stringify(start),{S:start,v:1}]]);
for(let j=0;j<core.length;j++){let T=new Map;function put(S,v){let K=JSON.stringify(S),old=T.get(K);if(old){old.v+=v;merges++}else T.set(K,{S,v})}
for(let {S,v}of M.values()){if(S.j+core.length-j-1>=free.length)put(S,v);if(S.j<free.length)put(pick(S,core[j]),v)}M=T;steps+=M.size;maxStates=Math.max(maxStates,M.size)}
for(let {S,v}of M.values()){if(S.j!==free.length||!canonical(D,dp,S.types))continue;terminalStates++;all+=v;
let last=free.length?free.at(-1):-1;for(let i=last+1;i<k;i++)append(S,fixed[i]);let l0=lval(S,0),r=S.y[0];if(r<2||l0<r-1)continue;let L=[r,l0,S.g.join(','),lval(S,1),streamLabel(S.r),S.y[1]].join('|');hist.set(L,(hist.get(L)||0)+v*fac(n-k))}
}
positions([],0)}
return {hist,all,assign,steps,terminalStates,merges,maxStates}}
let rows=[],worlds=0,entrance=0,raw=0,stop=0,neutralStop=0,GLOBAL=new Map,NEUTRAL=new Map;
function put(M,L,w,k){let key=L.join('|'),e=M.get(key)||{M:0,W:0,words:0};e.M+=fac(n-k);e.W=Math.max(e.W,fac(n-k));e.words++;M.set(key,e)}
for(let k=0;k<=n;k++){let actual=new Map,all=0,ct=0;
function go(w,m){if(w.length===k){worlds++;if(k-lis(w)<=H)all++;let L=literal(w);if(L[0]>=2&&L[1]>=L[0]-1){if(k-lis(w)>2)throw Error('entrance');ct++;entrance++;raw+=fac(n-k);let p=L.join('|');actual.set(p,(actual.get(p)||0)+fac(n-k));put(GLOBAL,L,w,k);let N=L.slice();N[3]=lcs(w,'012345');put(NEUTRAL,N,w,k)}return}for(let d=0;d<=9;d++)if(d!==k&&!(m>>d&1))go(w+d,m|1<<d)}go('',0);
let A=compile(k);if(A.all!==all||A.hist.size!==actual.size||[...A.hist].some(([p,v])=>actual.get(p)!==v))throw Error('mismatch k'+k+' '+A.all+' '+all+' '+A.hist.size+' '+actual.size);
let {hist,...summary}=A;rows.push({k,directAll:all,ct,labels:actual.size,...summary})}
for(let e of GLOBAL.values())stop+=Math.max(0,4*e.W-e.M);for(let e of NEUTRAL.values())neutralStop+=Math.max(0,4*e.W-e.M);
let out={worlds,entrance,raw,rows,finalLabels:GLOBAL.size,neutralLabels:NEUTRAL.size,stop,neutralStop};console.log(JSON.stringify(out,null,2))