
const Q=["0112222","35566664","788999944"],F=[1,1,2,6,24,120,720,5040,40320,362880],D="0123456789";let H=new Map;
const ds=m=>[...D].filter(d=>m>>d&1).join("");
for(let m=0;m<1024;m++){let k=m.toString(2).replaceAll("0","").length;if(k===10||m>>k&1)continue;let r=Q.map(q=>[...q].reduce((z,d)=>z+(m>>d&1),0)).join(",");if(!H.has(r))H.set(r,[]);H.get(r).push(m);}
function fb([mode,q,c],t){if(mode==="G"){let a=0,b=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])i<c?a++:b++;return 10*a+b;}
if(mode==="L"){let a=Array(q.length+1).fill(0);for(let d of t){let p=0;for(let i=1;i<=q.length;i++){let x=a[i];a[i]=d===q[i-1]?p+1:Math.max(a[i-1],a[i]);p=x;}}return a[q.length];}
let z=0;for(let h=q.length;h>=2;h--){let n=0;for(let i=0;i+h<=q.length;i++)if(t.includes(q.slice(i,i+h)))n++;z=z*10+n;}return z;}
function perm(s){if(!s)return [""];return [...s].flatMap(d=>perm(s.replace(d,"")).map(q=>d+q));}
function parts(A,q){let H=new Map;for(let t of A){let r=fb(q,t);if(!H.has(r))H.set(r,[]);H.get(r).push(t);}return H;}
function st(A,b){let w=0,c=0;for(let t of A){let y=F[9-t.length];w+=y;c=Math.max(c,y);}return Math.max(0,(b+1)*c-w);}
function small(A,b,p,S){let e=[...D].find(d=>!S.includes(d)),best=[st(A,b),null];
function test(mode,q,c){
 let w=q.length;while(w<=9&&(p>>w&1))w++;if(w>9)w=q.length;let fee=1+(p>>w&1),z=[mode,q.padEnd(w,e),c];
 if(fee>=b)return;let v=[...parts(A,z).values()].reduce((s,B)=>s+st(B,b-fee),0);if(v>best[0])best=[v,z];}
function rec(q){if(q){if(q.length===1)test("G",q,1);else for(let c=1;c<q.length;c++)test("G",q,c);
test("L",q,0);if(q.length>=2)test("R",q,0);}
if(q.length<3)for(let d of S+e)rec(q+d);}
rec("");return best;}
const R=[];for(let [r,ms]of H){if(ms.length!==2)continue;let [s,t]=ms.map(ds);if(Math.max(s.length,t.length)>4)continue;
 let F0=[...perm(s),...perm(t)],L=[0,null],G=[0,null];
 function go(q,tab){let p=896|1<<q[1].length,b=7-(1+(896>>q[1].length&1)),A=parts(F0,q);
 let v=0,steps=[];for(let [x,B]of A){if(!B.every(w=>[...w].sort().join("")===[...B[0]].sort().join("")))return;let z=small(B,b,p,[...B[0]].sort().join(""));v+=z[0];steps.push([x,z]);}
 if(v>tab[0]){tab[0]=v;tab[1]=[q,steps];}}
 for(let x of D)for(let y of D)go(["L",x+y,0],L);
 for(let [S,T]of [[s,t],[t,s]])for(let d of S)if(!T.includes(d))for(let w=S.length;w<=6;w++)for(let c=1;c<=(w===1?1:w-1);c++)go(["G",d.repeat(w),c],G);
 R.push([r,s,t,G[0]-L[0],G,L]);}
R.sort((a,b)=>b[3]-a[3]);console.log(R.length,R.slice(0,5),R.at(-1));
