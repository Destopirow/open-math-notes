// Static pure combinatorics; no external/evaluator/contestant code.
const n=9;
function fac(n){let a=1;for(let i=2;i<=n;i++)a*=i;return a}
const parts=Array.from({length:n+1},()=>[]);
function gen(k,m,p){if(!k){parts[p.reduce((a,b)=>a+b,0)].push(p);return}for(let x=Math.min(k,m);x>=1;x--)gen(k-x,x,[...p,x])}for(let k=0;k<=n;k++)gen(k,k,[]);
function sz(a){return a.reduce((x,y)=>x+y,0)}
function dim(l){let h=1;for(let i=0;i<l.length;i++)for(let j=0;j<l[i];j++)h*=l[i]-j+l.slice(i+1).filter(x=>x>j).length;return fac(sz(l))/h}
function z(alpha){let m={};for(let x of alpha)m[x]=(m[x]||0)+1;return Object.entries(m).reduce((s,[x,y])=>s*Number(x)**y*fac(y),1)}
function strip(l,m){let C=[];for(let i=0;i<l.length;i++){if((m[i]||0)>l[i])return 0;for(let j=m[i]||0;j<l[i];j++)C.push([i,j])}if(m.length>l.length||!C.length)return 0;
 let S=new Set(C.map(([a,b])=>a+','+b));for(let [i,j] of C)if(S.has((i+1)+','+j)&&S.has(i+','+(j+1))&&S.has((i+1)+','+(j+1)))return 0;
 let stack=[C[0]],seen=new Set;while(stack.length){let[i,j]=stack.pop(),s=i+','+j;if(seen.has(s))continue;seen.add(s);for(let[a,b]of[[i+1,j],[i-1,j],[i,j+1],[i,j-1]])if(S.has(a+','+b))stack.push([a,b])}if(seen.size!==C.length)return 0;return (-1)**(new Set(C.map(a=>a[0])).size-1)}
let cm=new Map;function chi(l,r){let key=l.join(',')+'|'+r.join(',');if(cm.has(key))return cm.get(key);let v;if(!r.length)v=l.length?0:1;else {v=0;for(let m of parts[sz(l)-r[0]]||[]){let s=strip(l,m);if(s)v+=s*chi(m,r.slice(1))}}cm.set(key,v);return v}
let LM=new Map;function lr(m,n,l){let key=m.join(',')+'|'+n.join(',')+'|'+l.join(',');if(LM.has(key))return LM.get(key);let a=sz(m),b=sz(n),v=0;for(let x of parts[a])for(let y of parts[b])v+=chi(m,x)*chi(n,y)*chi(l,[...x,...y].sort((a,b)=>b-a))*(fac(a)/z(x))*(fac(b)/z(y));v/=fac(a)*fac(b);if(v<0||v!==Math.round(v))throw Error('LR integer');LM.set(key,v);return v}
function insert(w){let P=[];for(let v of w){let i=0;while(1){if(i===P.length){P.push([v]);break}let j=P[i].findIndex(x=>x>v);if(j<0){P[i].push(v);break}[P[i][j],v]=[v,P[i][j]];i++}}return P}
function key(P){return P.map(r=>r.join('')).join('/')}
function shape(P){return P.map(r=>r.length)}
function tableaux(k){let out=[];function go(P,t){if(t===k){out.push(P);return}for(let i=0;i<=P.length;i++){if(i&&P[i-1].length<=(P[i]?.length||0))continue;let Q=P.map(r=>[...r]);if(i===P.length)Q.push([t]);else Q[i].push(t);go(Q,t+1)}}go([],0);return out}
let tabs=Array.from({length:n+1},(_,i)=>tableaux(i)),lrChecks=0,skewRows=0;
for(let k=0;k<=n;k++)for(let a=0;a<=k;a++){
 let T=new Map;for(let P of tabs[k]){let A=P.map(r=>r.filter(x=>x<a)).filter(r=>r.length),B=insert(P.slice().reverse().flatMap(r=>r.filter(x=>x>=a).map(x=>x-a))),K=key(A)+'|'+key(B)+'|'+shape(P).join(',');T.set(K,(T.get(K)||0)+1);skewRows++}
 for(let A of tabs[a])for(let B of tabs[k-a])for(let l of parts[k]){let K=key(A)+'|'+key(B)+'|'+l.join(',');if((T.get(K)||0)!==lr(shape(A),shape(B),l))throw Error('LR rectification '+K);lrChecks++}
}
// Physical measurement list in chronological order:
// L01234, L56789, L210, L9876, L43210, Y113578. Width fees 1,2,1,1,2,1 -> b2.
const qs=['01234','56789','210','9876','43210'],Y='113578';
let obs=new Map([['0,4',[[0,1],[4,-1]]],['5,9',[[1,1]]],['0,2',[[2,-1]]],['6,9',[[3,-1]]]]),pw=Array.from({length:6},(_,i)=>10**i);
let custom=new Map([['0,9',4],['0,4',2],['5,9',5]]);
function solve(lo,hi,k){let M=new Map;let put=(l,j,w)=>{let K=l.join(',')+';'+j;let e=M.get(K);if(e)e.w+=w;else M.set(K,{l,j,w})};
 if(lo===hi){put([],0,1);if(lo!==k&&k>0)put([1],[...Y].filter(x=>+x===lo).length*pw[5],1)}
 else{let m=custom.get(lo+','+hi)??Math.floor((lo+hi)/2),A=solve(lo,m,k),B=solve(m+1,hi,k);
 for(let a of A.values())for(let b of B.values()){let s=sz(a.l)+sz(b.l);if(s>k)continue;for(let l of parts[s]){let c=lr(a.l,b.l,l);if(c)put(l,a.j+b.j,a.w*b.w*c)}}}
 let L=obs.get(lo+','+hi);if(L){let C=new Map;for(let e of M.values()){let j=e.j;for(let [i,dir]of L)j+=(dir===1?(e.l[0]||0):e.l.length)*pw[i];C.set(e.l.join(',')+';'+j,{...e,j})}M=C}return M
}
function lcs(a,b){let d=Array(b.length+1).fill(0);for(let x of a){let e=[0];for(let j=1;j<=b.length;j++)e[j]=x===b[j-1]?d[j-1]+1:Math.max(d[j],e[j-1]);d=e}return d[b.length]}
let rows=[],whole=0,worlds=0;
for(let k=0;k<=n;k++){let D=new Map,classes=new Map;let words=0;
function go(w,m){if(w.length===k){words++;worlds++;let j=qs.reduce((s,q,i)=>s+lcs(w,q)*pw[i],0)+[...Y].reduce((s,x)=>s+(m>>+x&1),0)*pw[5];D.set(j,(D.get(j)||0)+fac(n-k));let P=insert([...w].map(Number)),K=key(P),e=classes.get(K);if(e){if(e.j!==j)throw Error('nonneutral');e.c++}else classes.set(K,{j,c:1,f:dim(shape(P))});return}for(let x=0;x<=n;x++)if(x!==k&&!(m>>x&1))go(w+x,m|1<<x)}go('',0);
let A=new Map;for(let e of solve(0,9,k).values())if(sz(e.l)===k)A.set(e.j,(A.get(e.j)||0)+e.w*dim(e.l)*fac(n-k));
if(A.size!==D.size||[...A].some(([j,w])=>D.get(j)!==w))throw Error('DP mismatch '+k+' '+A.size+' '+D.size);
let cap=0;for(let e of classes.values()){if(e.c!==e.f)throw Error('class dimension');cap+=fac(n-k)*Math.max(0,11-e.c)}
whole+=cap;rows.push({k,words,classes:classes.size,labels:D.size,raw:[...D.values()].reduce((a,b)=>a+b,0),cap})}
let out={lrChecks,skewRows,worlds,whole,rows,lrTable:LM.size,chars:cm.size};console.log(JSON.stringify(out,null,2))