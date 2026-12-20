const F=[1,1,2,6,24,120,720,5040,40320,362880], D="0123456789";
const qs=[["G","3030403",3],["L","0132031"],["R","03530335"],["Y","1227789"],["G","012345678",4]];
function feedback([mod,q,c],t){
if(mod==="Y")return [...q].reduce((z,d)=>z+(t.includes(d)?1:0),0);
if(mod==="G"){let a=0,b=0;for(let i=0;i<q.length;i++)if(t[i]===q[i])i<c?a++:b++;return 10*a+b;}
if(mod==="L"){let a=Array(q.length+1).fill(0);for(let d of t){let p=0;for(let i=1;i<=q.length;i++){let h=a[i];a[i]=d===q[i-1]?p+1:Math.max(a[i],a[i-1]);p=h;}}return a[q.length];}
let z=0;for(let k=q.length;k>=2;k--){let a=0;for(let i=0;i+k<=q.length;i++)if(t.includes(q.slice(i,i+k)))a++;z=10*z+a;}return z;}
function add(m,r,d,c){let a=m.get(r)||[0,0,0];a[0]+=d;a[1]+=d*c;a[2]=Math.max(a[2],c);m.set(r,a);}
function fall(n,k){return k>n?0:F[n]/F[n-k];}
const lists=[];
for(let k=0;k<=9;k++){let B=[...new Set("01"+k)].filter(d=>d!==String(k)),U=[...D].filter(d=>d!==String(k)&&!B.includes(d)),A=[];
function gen(t,m,n){if(t.length===k){if(!t.includes("01")&&!t.includes("10"))A.push(t);return;}for(let i=0;i<B.length;i++)if(!(m>>i&1))gen(t+B[i],m|1<<i,n);if(n<U.length)gen(t+"*",m,n+1);}
gen("",0,0);lists.push([B,U,A]);}
const brute=qs.map(()=>new Map),count=[0,0],outside=[0,0];
function enumWorld(t,m){let k=t.length;if(!(m>>k&1)){let w=F[9-k],a=!t.includes("01")&&!t.includes("10");let x=a?count:outside;
x[0]++;x[1]+=w;if(a)qs.forEach((q,i)=>add(brute[i],feedback(q,t),1,w));}if(k<9)for(let d of D)if(!(m>>d&1))enumWorld(t+d,m|1<<d);}
enumWorld("",0);
let Ns=lists.map((a,k)=>a[2].length);
const result=[];
for(let i=0;i<qs.length;i++){let q=qs[i],M=new Map,n=0;
for(let k=0;k<=9;k++){let [_B,U,A]=lists[k],N=U.filter(d=>q[1].includes(d)),P=U.filter(d=>!N.includes(d));
for(let t of A){function refine(j,m,w,h){if(j===t.length){let d=fall(P.length,h);if(!d)return;let r=feedback(q,w);add(M,r,d,F[9-k]);n++;return;}
if(t[j]!=="*"){refine(j+1,m,w+t[j],h);return;}
for(let a=0;a<N.length;a++)if(!(m>>a&1))refine(j+1,m|1<<a,w+N[a],h);
if(h<P.length)refine(j+1,m,w+P[h],h+1);}
refine(0,0,"",0);}}
const ordered=m=>[...m].sort((a,b)=>a[0]-b[0]);if(JSON.stringify(ordered(M))!==JSON.stringify(ordered(brute[i])))throw Error("different actual hist");
let b=8-(q[1].length===8?1:0),v=0;for(let [n,w,c]of M.values())v+=Math.max(0,(b+1)*c-w);
result.push([q,n,M.size,b,v]);}
console.log({count,outside,Ns,n:Ns.reduce((s,n)=>s+n,0),result});
