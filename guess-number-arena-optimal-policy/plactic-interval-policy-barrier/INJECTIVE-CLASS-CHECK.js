// Pure finite fixed-support Knuth-class check.
function insert(w){let P=[];for(let x of w){let t=x;for(let i=0;;i++){if(!P[i]){P.push([t]);break}let j=P[i].findIndex(z=>z>t);if(j<0){P[i].push(t);break}[P[i][j],t]=[t,P[i][j]]}}return P}
function key(P){return P.map(r=>r.join('')).join('/')}
function lcs(a,b){let d=Array(b.length+1).fill(0);for(let x of a){let e=[0];for(let j=1;j<=b.length;j++)e[j]=x===b[j-1]?d[j-1]+1:Math.max(d[j],e[j-1]);d=e}return d[b.length]}
function test(s){let words=[],q=[];function rec(w,m){q.push(w);if(w.length===s)words.push(w);else for(let x=0;x<s;x++)if(!(m>>x&1))rec(w+x,m|1<<x)}rec('',0);let classes=words.map(w=>key(insert([...w]))),pass=0,fail=0;
for(let z of q){let D=new Map,ok=true;for(let i=0;i<words.length;i++){let l=lcs(words[i],z),p=classes[i];if(D.has(p)&&D.get(p)!==l){ok=false;break}D.set(p,l)}
 let want=z.length<2||([...z].every((x,i)=>i===0||+x===+z[i-1]+1)||[...z].every((x,i)=>i===0||+x===+z[i-1]-1));if(ok!==want)throw Error(s+' '+z+' '+ok);if(ok)pass++;else fail++}
return {s,targets:words.length,queries:q.length,pass,fail}}
let out=Array.from({length:7},(_,s)=>test(s));console.log(JSON.stringify(out,null,2))