function* perm(a,n=a.length,p=[]){if(!n){yield p;return}for(let i=0;i<a.length;i++)yield*perm([...a.slice(0,i),...a.slice(i+1)],n-1,[...p,a[i]])}
const w=[0,1,2,3,4,5],tuples=[...perm(w,4)].map(x=>x.join("")),map=new Map(tuples.map((x,i)=>[x,i])),parent=tuples.map((_,i)=>i);
function root(i){return parent[i]===i?i:(parent[i]=root(parent[i]))}
function union(i,j){i=root(i);j=root(j);if(i!==j)parent[i]=j;}
const permutations=[...perm(w)];
for(const t of permutations){const u=t.concat(t);for(let i=0;i<6;i++)union(map.get(u.slice(i,i+4).join("")),map.get(u.slice(i+3,i+7).join("")))}
const comps=[...new Set(parent.map((_,i)=>root(i)))];let ci=new Map(comps.map((i,j)=>[i,j]));
const rows=new Map();for(const t of permutations){let r=Array(comps.length).fill(0n);for(let i=0;i<3;i++)r[ci.get(root(map.get(t.slice(i,i+4).join(""))))]++;rows.set(r.join(","),r);}
function gcd(a,b){while(b){let r=a%b;a=b;b=r;}return a<0n?-a:a}
const M=[...rows.values()].map(x=>x.slice());let rank=0;
for(let c=0;c<comps.length&&rank<M.length;c++){
let j=rank;while(j<M.length&&!M[j][c])j++;if(j===M.length)continue;[M[j],M[rank]]=[M[rank],M[j]];
for(let i=rank+1;i<M.length;i++){if(!M[i][c])continue;let a=M[rank][c],b=M[i][c];for(let k=c;k<comps.length;k++)M[i][k]=a*M[i][k]-b*M[rank][k];let d=0n;for(let k=c+1;k<comps.length;k++)d=gcd(d,M[i][k]);if(d>1n)for(let k=c+1;k<comps.length;k++)M[i][k]/=d;}rank++;}
if(comps.length!==90||rank!==76)throw Error("full exact rank");
function* choose(a,m,p=[],s=0){if(!m){yield p;return}for(let i=s;i<=a.length-m;i++)yield*choose(a,m-1,[...p,a[i]],i+1)}
function gram(q,n){const m=new Map();for(let i=0;i+n<=q.length;i++){let u=q.slice(i,i+n);if(new Set(u).size===n){let s=u.join("");m.set(s,(m.get(s)||0)+1)}}return m}
function label(q,t){let z=new Set(t.slice(1).map((a,i)=>t[i]+""+a)),r=[],l=0;for(let i=0;i+1<q.length;i++){if(z.has(q[i]+""+q[i+1]))l++;else if(l){r.push(l);l=0}}if(l)r.push(l);return r.sort((a,b)=>a-b).join(",")}
let witnesses=[];const ks=[4,5,6,7,8,9],alphabet=[0,1,2,3,4,5,6,7,8,9];
for(let B of choose(ks,4)){let [x,y,a,b]=B,q=[x,y,a,x,y,b,x,y],p=[x,y,b,x,y,a,x,y];for(let i=2;i<=4;i++){let G=gram(q,i),H=gram(p,i);for(let key of new Set([...G.keys(),...H.keys()]))if(G.get(key)!==H.get(key)&&!(i===4&&B.every(d=>key.includes(String(d)))))throw Error("wrong difference");}let witness;outer:for(let k of ks.filter(k=>!B.includes(k))){for(let t of perm(alphabet.filter(i=>i!==k),k)){if(label(q,t)!==label(p,t)){witness={k,t};break outer}}}if(!witness)throw Error("missing witness");witnesses.push({B,q,p,witness})}
function gcdNum(a,b){while(b)[a,b]=[b,a%b];return a}
for(const B of choose(ks,5))for(let m=2;m<=4;m++){let seed=B.find(k=>{let ell=k-m+1;return ell===1||k%ell!==0});if(!seed)throw Error("no seed");for(const C of choose(alphabet,m))if(!B.some(k=>!C.includes(k)))throw Error("no legal extension")}
if(typeof text==="function")text({components:comps.length,distinctRows:rows.size,rank,nullity:comps.length-rank,witnesses});else console.log(JSON.stringify({components:comps.length,distinctRows:rows.size,rank,nullity:comps.length-rank,witnesses}));
