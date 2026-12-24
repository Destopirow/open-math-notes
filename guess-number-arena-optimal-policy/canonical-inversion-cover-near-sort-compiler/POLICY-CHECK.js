// Real fixed-route optimal active S, same-cost replacement comparison.
// Every branch preserves actual visible joint labels and uses raw prior.
function fac(k){let a=1;for(let i=2;i<=k;i++)a*=i;return a}
function lcs(a,b){let d=Array(b.length+1).fill(0);for(let x of a){let e=[0];for(let j=1;j<=b.length;j++)e[j]=x===b[j-1]?d[j-1]+1:Math.max(d[j],e[j-1]);d=e}return d[b.length]}
function label(w,q){if(q.m==='Y')return String([...q.w].reduce((a,x)=>a+w.includes(x),0));if(q.m==='L')return String(lcs(w,q.w));if(q.m==='G'){let l=0,r=0;for(let i=0;i<q.w.length;i++)if(w[i]===q.w[i]){if(i<q.c)l++;else r++}return l+','+r}
let c=0,z=[];for(let i=0;i<q.w.length;i++)if(i+1<q.w.length&&w.includes(q.w.slice(i,i+2)))c++;else if(c){z.push(c);c=0}return z.sort((a,b)=>a-b).join(',')}
let T=new Map,total=0;for(let k=0;k<=9;k++){function go(w,m){if(w.length===k){total++;let r=k-(m&1?1:0),l=lcs(w,'12345678');if(r>=2&&l>=r-1){let key=r+','+l;if(!T.has(key))T.set(key,[]);T.get(key).push({w,wt:fac(9-k)})}return}for(let d=0;d<=9;d++)if(d!==k&&!(m>>d&1))go(w+d,m|1<<d)}go('',0)}
function solve(Q){let results=[],all=0,win=0,wrong=0,zero=0,earnedWin=0,paidQueries=0,rows=[];
function node(W,i,b=8,mask=(1<<9)|(1<<8)){let M=W.reduce((a,z)=>a+z.wt,0),best=W.reduce((x,y)=>x.wt>=y.wt?x:y),s=Math.max(0,(b+1)*best.wt-M),g=s>0?best.w:null;
if(i===Q.length)return {v:s,g,b};
let q=Q[i],c=mask>>q.w.length&1?2:1,bb=Math.max(0,b-c),next=mask|1<<q.w.length,D=new Map;for(let z of W){let key=label(z.w,q);if(!D.has(key))D.set(key,[]);D.get(key).push(z)}
let v=0,map={};for(let [k,A]of D){let child=node(A,i+1,bb,next);map[k]=child;v+=child.v}return s>=v?{v:s,g,b}:{v,q,map,b}}
for(let [hist,W]of T){let tree=node(W,0),actual=0,ws=0,wr=0,zr=0;for(let a of W){let t=tree,b=8,mask=(1<<9)|(1<<8);while(t.q){let c=mask>>t.q.w.length&1?2:1;mask|=1<<t.q.w.length;b-=c;paidQueries++;t=t.map[label(a.w,t.q)]}
let s=t.g===null?0:t.g===a.w?b:-1;actual+=s*a.wt;if(s>0){ws++;earnedWin+=a.wt}else if(s<0)wr++;else zr++}if(actual!==tree.v)throw Error('replay');all+=actual;win+=ws;wrong+=wr;zero+=zr;rows.push({hist,words:W.length,raw:W.reduce((s,a)=>s+a.wt,0),v:actual,win:ws,wrong:wr,zero:zr})}
return {all,win,wrong,zero,earnedWin,paidQueries,rows}}
let G={m:'G',w:'0012345',c:3},R={m:'R',w:'0120'},Y={m:'Y',w:'11234'},L={m:'L',w:'201345'},N={m:'L',w:'012345'};
let a=solve([G,L,R,Y]),b=solve([G,N,R,Y]),a2=solve([L,G,R,Y]),b2=solve([N,G,R,Y]);let R2={m:'R',w:'20134567'},a3=solve([G,L,R2,Y]),b3=solve([G,N,R2,Y]),a4=solve([L,G,R2,Y]),b4=solve([N,G,R2,Y]);let out={total,entrance:[...T.values()].reduce((s,a)=>s+a.length,0),a,b,a2,b2,a3,b3,a4,b4};console.log(JSON.stringify(out,null,2))