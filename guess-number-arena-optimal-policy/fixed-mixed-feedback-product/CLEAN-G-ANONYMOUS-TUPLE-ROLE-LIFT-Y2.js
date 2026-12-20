const T=[],F=[362880,40320,5040,720];function rec(t,m){let k=t.length;if(k>=2&&!(m>>k&1)&&k-(m>>1&1)===2)T.push(t);if(k<3)for(let d=0;d<10;d++)if(!(m>>d&1))rec(t+d,m|1<<d);}rec("",0);
const names="0123456789";let compiled=0,trans=0;
function stat(A,b){let w=0,t=null,p=0;for(let i of A){let a=T[i],v=F[a.length];w+=v;if(v>p){p=v;t=a;}}let val=(b+1)*p-w;return val>0?{v:val,g:t}:{v:0,z:true};}
function label(t,q,c){let a=0,b=0;for(let i=0;i<3;i++)if(t[i]===q[i])i<c?a++:b++;return 10*a+b;}
function split(A,q,c){let H=new Map;for(let i of A){let r=label(T[i],q,c);if(!H.has(r))H.set(r,[]);H.get(r).push(i);}return H;}
function actions(mask,orbit){if(!orbit)return [...names];let L=[],u=0;for(let d of names)if(mask>>d&1)L.push(d);else if(u++<3)L.push(d);return L;}
function minimizable(q,mask){let used=0;for(let d of q)if(!(mask>>d&1)&&!(used>>d&1)){let a=0;while(((mask|used)>>a)&1)a++;if(+d!==a)return false;used|=1<<d;}return true;}
function plan(A,b,h,mask,orbit){
let base=stat(A,b);if(h>=6||A.length===1)return base;
let L=actions(mask,orbit),best=null,rank=[-1,Infinity];
for(let a of L)for(let c of L)for(let d of L){let q=a+c+d;if(orbit&&!minimizable(q,mask))continue;
for(let cut=1;cut<=2;cut++){trans++;let H=split(A,q,cut);if(H.size<2)continue;
let v=0,w=0;for(let B of H.values()){v+=stat(B,b-1).v;w+=B.length*B.length;}
if(v>rank[0]||v===rank[0]&&w<rank[1]){rank=[v,w];best={q,cut,H};}}}
if(!best)return base;
let {q,cut,H}=best, nm=mask;for(let d of q)nm|=1<<d;let M={},v=0;for(let [r,B]of H){let n=plan(B,b-1,h+1,nm,orbit);M[r]=n;v+=n.v;}
if(v<=base.v)return base;
compiled++;return {v,q:q.padEnd(3+h,"0"),cut,M};
}
function run(orbit){compiled=trans=0;let tree=plan(T.map((_,i)=>i),9,0,14,orbit),s=0,n=[0,0,0],by=[0,0,0,0];
for(let t of T){let b=9,m=1<<9,p=tree;while(p.q){let w=p.q.length;b-=1+(m>>w&1);m|=1<<w;p=p.M[label(t,p.q,p.cut)];}if(p.z){n[2]++;continue;}let ok=p.g===t,x=F[t.length]*(ok?b:-1);s+=x;by[t.length]+=x;n[ok?0:1]++;}
if(tree.v!==s)throw Error("replay");return {s,n,by,compiled,trans,root:[tree.q,tree.cut]};}
const reps=new Set;for(let t of T){let a="",map=new Map;for(let d of t){if("123".includes(d))a+=d;else{if(!map.has(d))map.set(d,String.fromCharCode(97+map.size));a+=map.get(d);}}reps.add(a);}
console.log(T.length,reps.size,[...reps].sort(),run(false),run(true));
