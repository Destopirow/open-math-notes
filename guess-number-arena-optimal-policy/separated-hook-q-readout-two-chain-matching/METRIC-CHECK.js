// Two-chain LCS greedy matching identity and exact fixed-support joint receipt DP.
function lcs(a,b){let d=Array(b.length+1).fill(0);for(let x of a){let e=[0];for(let j=1;j<=b.length;j++)e[j]=x===b[j-1]?d[j-1]+1:Math.max(d[j],e[j-1]);d=e}return d[b.length]}
function greedy(w,q,lo){let C=[...w].filter(x=>q.includes(x)),A=C.filter(x=>+x<lo).sort(),B=C.filter(x=>+x>=lo).sort().reverse(),p=0,m=0;
for(let x of A){let a=B.filter(y=>w.indexOf(y)<w.indexOf(x)).length,b=B.filter(y=>q.indexOf(y)<q.indexOf(x)).length,l=Math.min(a,b)+1,r=Math.max(a,b),j=Math.max(l,p+1);if(j<=r){p=j;m++}}return C.length-m}
function all(lo,hi){let out=[];function go(w,i,j){out.push(w);for(let a=i;a<lo;a++)go(w+a,a+1,j);for(let t=j;t<hi;t++)go(w+(lo+hi-1-t),i,t+1)}go('',0,0);return out}
let tiny=[];for(let p=1;p<=3;p++)for(let q=1;q<=3;q++){let A=all(p,q);for(let w of A)for(let z of A)if(lcs(w,z)!==greedy(w,z,p))throw Error('greedy');tiny.push({p,q,words:A.length,pairs:A.length**2})}
let qs=['0981237654','908123764','0891732645','0192837465'].map(q=>[...q].filter((x,i,a)=>a.indexOf(x)===i).join('')); // replace with valid real length<=9 shuffle queries
qs=['098123765','908172635','098176235','019287364','012987654'];
for(let q of qs){let A=[...q].filter(x=>+x<4),B=[...q].filter(x=>+x>=4);if(A.join('')!==A.slice().sort().join('')||B.join('')!==B.slice().sort().reverse().join(''))throw Error('invalid q '+q)}
function dp(A,B,Q){let J=Q.map(w=>{let H=B.filter(x=>w.includes(x));return {w,H,total:[...A,...B].filter(x=>w.includes(x)).length}}),M=new Map([['0;'+Q.map(()=>0).join(',')+';'+Q.map(()=>0).join(','),{j:0,p:Q.map(()=>0),m:Q.map(()=>0),v:1}]]);
for(let i=0;i<A.length;i++){let Z=new Map;for(let e of M.values())for(let j=e.j;j<=B.length;j++){if(i===A.length-1&&j!==B.length)continue;let p=e.p.slice(),m=e.m.slice();for(let t=0;t<Q.length;t++)if(J[t].w.includes(A[i])){let x=B.slice(0,j).filter(z=>J[t].H.includes(z)).length,y=J[t].H.filter(z=>J[t].w.indexOf(z)<J[t].w.indexOf(A[i])).length,l=Math.min(x,y)+1,r=Math.max(x,y),z=Math.max(p[t]+1,l);if(z<=r){p[t]=z;m[t]++}}
let key=j+';'+p.join(',')+';'+m.join(','),old=Z.get(key);if(old)old.v+=e.v;else Z.set(key,{j,p,m,v:e.v})}M=Z}
let out=new Map;for(let e of M.values()){let lab=e.m.map((m,t)=>J[t].total-m).join(',');out.set(lab,(out.get(lab)||0)+e.v)}return out}
let worlds={};for(let k=1;k<=9;k++){function go(w,m){if(w.length===k){if(!(m&1)||+w.at(-1)>3)return;let A=[...w].filter(x=>+x<=3),B=[...w].filter(x=>+x>=4);if(A.join('')!==A.slice().sort().join('')||B.join('')!==B.slice().sort().reverse().join(''))return;(worlds[[k,A.length,B.length].join(',')]??=[]).push(w);return}for(let d=0;d<10;d++)if(d!==k&&!(m>>d&1))go(w+d,m|1<<d)}go('',0)}let supportCount=0,labels=0,total=0,checks=0;
for(let [key,W] of Object.entries(worlds)){let D=new Map;for(let w of W){let s=[...w].sort().join('');if(!D.has(s))D.set(s,[]);D.get(s).push(w)}
for(let [s,T]of D){let A=[...s].filter(x=>+x<4),B=[...s].filter(x=>+x>=4).reverse(),H=new Map;for(let w of T){let L=qs.map(q=>{let x=lcs(w,q);if(x!==greedy(w,q,4))throw Error('native match');checks++;return x}).join(',');H.set(L,(H.get(L)||0)+1)}let M=dp(A,B,qs);if(M.size!==H.size||[...M].some(([j,v])=>H.get(j)!==v))throw Error('DP mismatch');supportCount++;labels+=M.size;total+=T.length}
}
let out={tiny,qs,supportCount,labels,total,checks};console.log(JSON.stringify(out,null,2))