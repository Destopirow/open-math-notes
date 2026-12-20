const F=[1,1,2,6,24,120,720,5040,40320,362880];const T=[];function gen(t,m){T.push(t);if(t.length<4)for(let d=5;d<=9;d++)if(!(m>>d&1))gen(t+d,m|1<<d);}gen("",0);
const Q=[];let a=Array(5).fill(0);function genY(i,w){if(i===5){if(w)Q.push(["Y",a.map((x,j)=>String(j+5).repeat(x)).join(""),0]);return;}for(let n=0;w+n<=9;n++){a[i]=n;genY(i+1,w+n);}}genY(0,0);
function genG(t){if(t.length>=2)for(let c=1;c<t.length;c++)Q.push(["G",t,c]);if(t.length<4)for(let d of "056789")genG(t+d);}genG("");
for(let x of "56789")for(let y of "56789")if(x!==y)Q.push(["L",x+y,0]);
function obs([m,q,c],t){if(m==="Y")return [...q].reduce((s,d)=>s+t.includes(d),0);if(m==="L"){let a=t.indexOf(q[0]),b=t.indexOf(q[1]);return a<0&&b<0?0:a<0||b<0||a>b?1:2;}let a=0,b=0;for(let i=0;i<q.length;i++)if(t[i]===q[i]){if(i<c)a++;else b++;}return 10*a+b;}
let O=Q.map(q=>T.map(t=>obs(q,t)));
function charge(i,p){let w=Q[i][1].length;for(let j=w;j<=9;j++)if(!(p>>j&1))return[j,1];return[w,2];}
function plan(U,b,p,deep){let best=[Math.max(0,b+1-U.length),-1,null,0];if(U.length<=1||b<=1||deep<=0)return best;
let C=[], Seen=new Map; for(let i=0;i<Q.length;i++){let [w,d]=charge(i,p);if(b<=d)continue;let B=new Map;for(let x of U){let z=O[i][x];if(!B.has(z))B.set(z,[]);B.get(z).push(x);}if(B.size<2)continue;
let key=[...B.values()].map(a=>a.join(',')).sort().join(';'),z=Seen.get(key);
if(z&&z.span<=Q[i][1].length)continue;let term=0,proxy=0;for(let H of B.values()){term+=Math.max(0,b-d+1-H.length);proxy+=Math.min(b-d,Math.max(0,b-d+1-Math.ceil(Math.log2(H.length))))*(H.length===1?1:Math.min(H.length,3));}
let A={term,proxy,i,w,d,B,span:Q[i][1].length};Seen.set(key,A);}
 C=[...Seen.values()].sort((a,b)=>(b.proxy-a.proxy)||(b.term-a.term)||a.span-b.span);
 for(let {term,i,w,d,B}of C.slice(0,deep===1?Infinity:3)){
 let V=[],v=0;for(let [z,A] of B){let x=deep===1?[Math.max(0,b-d+1-A.length),-1,null,0]:plan(A,b-d,p|1<<w,deep-1);V.push([z,x]);v+=x[0];}
 if(v>best[0])best=[v,i,new Map(V),w];}
 return best;}
let score=0, out=[], ALL=[];for(let k=0;k<=4;k++){let U=T.map((t,i)=>t.length===k?i:-1).filter(x=>x>=0),P=plan(U,8,(1<<7)|(1<<5),4);
ALL[k]=[U,P];out.push([k,P[0],P[1]>=0?Q[P[1]]:null]);score+=P[0]*F[9-k];}
console.log({worlds:T.length,Q:Q.length,score,out});
function actual([mode,q,c],t){
if(mode==="Y")return [...q].reduce((s,d)=>s+t.includes(d),0);
if(mode==="L"){let a=Array(q.length+1).fill(0);for(let d of t){let p=0;for(let i=1;i<=q.length;i++){let b=a[i];a[i]=d===q[i-1]?p+1:Math.max(a[i],a[i-1]);p=b;}}return a.at(-1);}
let a=0,b=0;for(let i=0;i<q.length;i++)if(t[i]===q[i]){if(i<c)a++;else b++;}return 10*a+b;}
let total=0,C=[0,0,0];for(let i=0;i<T.length;i++){let t=T[i],k=t.length;let [U,Z]=ALL[k], b=10,p=0;
function ask(q){let w=q[1].length;b-=1+(p>>w&1);p|=1<<w;return actual(q,t);}
if(ask(["L","0213041",0])!==0||ask(["Y","56789",0])!==k)throw Error('prefix');
while(Z[1]>=0){let q=Q[Z[1]],z=ask([q[0],q[1].padEnd(Z[3],"0"),q[2]]);
if(z!==obs(q,t))throw Error('padding');U=U.filter(x=>obs(q,T[x])===z);Z=Z[2].get(z);}
if(Z[0]===0){C[2]++;continue;}let good=U[0]===i;C[good?0:1]++;total+=(good?b:-1)*F[9-k];}
if(total!==score)throw Error('score');console.log({literalReplay:total,C});