function* perm(a,n=a.length,p=[]){if(!n){yield p;return}for(let i=0;i<a.length;i++)yield*perm([...a.slice(0,i),...a.slice(i+1)],n-1,[...p,a[i]])}
function sublang(q,n=9){let S=new Set([""]);for(const c of q){const add=[];for(const s of S)if(s.length<n&&!s.includes(c))add.push(s+c);for(const s of add)S.add(s)}return S}
function contains(q,u){let j=0;for(let a of q)if(a===u[j])j++;return j===u.length}
function gram(q,m){let M=new Map();for(let i=0;i+m<=q.length;i++){let s=q.slice(i,i+m);if(new Set(s).size===m)M.set(s,(M.get(s)||0)+1)}return M}
function sameMap(a,b){return a.size===b.size&&[...a].every(([k,v])=>b.get(k)===v)}
function sameSet(a,b){return a.size===b.size&&[...a].every(x=>b.has(x))}
function* comps(n,k,p=[]){if(k===1){yield [...p,n];return}for(let i=0;i<=n;i++)yield*comps(n-i,k-1,[...p,i])}
function allComparators(q){let edges=gram(q,2),S=[...new Set(q)],nonloops=[...q].filter((a,i)=>i===0||a!==q[i-1]).length;let trails=0,dwells=0,out=[];
function visit(t){if(t.length===nonloops){if([...edges.values()].some(Boolean))return;trails++;for(const ds of comps(q.length-t.length,t.length)){dwells++;let w=t.map((a,i)=>a.repeat(ds[i]+1)).join("");if(sameMap(gram(q,3),gram(w,3))&&sameMap(gram(q,4),gram(w,4)))out.push(w);}return;}
for(const a of S){let p=t[t.length-1]+a,n=edges.get(p)||0;if(n){edges.set(p,n-1);visit([...t,a]);edges.set(p,n)}}}
for(const a of S)visit([a]);return {out,trails,dwells}}
function pair(u){let a=[...u],s="";for(let i=1;i<a.length;i++)s+=a[i]+a[i-1];return [s[0]+s,s.slice(0,2)+s[0]+s.slice(2)]}
const [q,p]=pair("56789");if(q!=="665768798"||p!=="656768798")throw Error("bad pair");
for(let m=2;m<=5;m++){let u="012345".slice(0,m),[q,p]=pair(u),a=sublang(q),b=sublang(p);if([...a].some(x=>!b.has(x))||[...b].filter(x=>!a.has(x)).join()!==u)throw Error("not sole "+u)}
const skeleton=q.slice(1),bank=new Set([skeleton]);for(let i=0;i<=skeleton.length;i++)for(let a of "056789"){let w=skeleton.slice(0,i)+a+skeleton.slice(i);if(!contains(w,"56789"))bank.add(w)}
let trails=0,dwells=0,eq234=0,lowEq=0;
for(let q of bank){let r=allComparators(q),S=sublang(q,4);trails+=r.trails;dwells+=r.dwells;eq234+=r.out.length;for(let p of r.out)if(sameSet(S,sublang(p,4))){lowEq++;if(contains(p,"56789"))throw Error("counterexample "+q+" "+p)}}
if(bank.size!==42)throw Error("not 42");
function L(q,t){let dp=new Uint8Array(t.length+1);for(const c of q){let v=0;for(let i=1;i<=t.length;i++){let old=dp[i];dp[i]=c===t[i-1]?v+1:Math.max(dp[i],dp[i-1]);v=old;}}return dp[t.length]}
const alphabet=[..."0123456789"];let n=0;for(let k=0;k<=9;k++){const a=alphabet.filter(x=>+x!==k);for(let t of perm(a,k)){n++;if(L(q,t)!==L(p,t))throw Error("hidden disagreement "+t)}}
if(n!==986410)throw Error("target count "+n);
let witnesses=[];for(let k=5;k<=9;k++){let u="0"+[..."56789"].filter(x=>+x!==k).join(""),[a,b]=pair(u),v=sublang(a),w=sublang(b);if([...v].some(x=>!w.has(x))||[...w].filter(x=>!v.has(x)).join()!==u)throw Error("not sole layer");let fillers=alphabet.filter(x=>!u.includes(x)&&+x!==k).slice(0,k-5),t=[...u,...fillers];if(L(a,t)!==4||L(b,t)!==5)throw Error("bad omitted layer witness");witnesses.push({k,a,b,t:t.join(""),L:[4,5]})}
let o={bank:bank.size,trails,dwells,eq234,lowEq,fullTargetChecks:n,witnesses};if(typeof text==="function")text(o);else console.log(JSON.stringify(o));
