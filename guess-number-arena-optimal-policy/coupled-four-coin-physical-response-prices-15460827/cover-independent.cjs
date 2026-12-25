const fs=require('fs'),A=require('../r10/author-index.json'),D=require('./results.json'),P=require('../r11/results.json');
const read=(d,g,base)=>new Map(d.parts[g].flatMap(([n])=>fs.readFileSync(base+n,'utf8').trim().split('\n').map(JSON.parse)));
const X=read(P,'curve','../r11/'),C0=read(D,'cover','./'),front=new Map(fs.readFileSync('front-independent.tsv','utf8').trim().split('\n').map(l=>{let [j,...r]=l.split(' ');return [+j,r.map(x=>{let [a,b,q]=x.split(',');return [+a,+b,q]})]}));
const ds='0123456789',wt=t=>[362880,40320,5040,720,120,24,6,2,1,1][t.length];
function literal(op,q,c,t){if(op==='Y'){let v=0;for(let d of q)v+=t.includes(d);return v}if(op==='G'){let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i])i<c?a++:b++;return a*10+b}if(op==='R'){let r=[],z=0;for(let i=1;i<q.length;i++){if(t.includes(q[i-1]+q[i]))z++;else if(z){r.push(z);z=0}}if(z)r.push(z);return r.sort((x,y)=>x-y).join(',')}let ar=new Uint8Array(t.length+1);for(let d of q){let last=0;for(let i=1;i<=t.length;i++){let a=ar[i];ar[i]=Math.max(ar[i],ar[i-1],last+(d===t[i-1]));last=a}}return ar[t.length]}
let count=0,parts=0,evals=0;
for(let [j,e]of C0){let [s,m,roles,stem]=A.J[j],C=s.split(','),w=C.map(wt),n=C.length,F=front.get(j).sort((a,b)=>b[0]-a[0]||b[1]-a[1]||a[2].localeCompare(b[2]));
if(JSON.stringify(F)!==JSON.stringify(e.front))throw Error('front '+j);
let B=new Map;function add(q){if(!q||![1,2,m].includes(q[1].length))return;let M=new Map,lab=Uint8Array.from(C,t=>{let z=literal(...q,t);if(!M.has(z))M.set(z,M.size);return M.get(z)});if(M.size>1)B.set(String.fromCharCode(...lab),lab)}
function put(s){for(let op of ['Y','L','R'])add([op,s,0]);for(let c=1;c<s.length;c++)add(['G',s,c]);if(s.length===1)add(['G',s,0])}
for(let a of ds){put(a);for(let b of ds){put(a+b);if(m===3)for(let d of ds)put(a+b+d)}}if(m>3){for(let q of [...stem,...X.get(j).menu])add(q);for(let t of C)for(let i=0;i+m<=t.length;i++)put(t.slice(i,i+m))}
let adv=-1,sync=-1,mass=new Int32Array(150),head=new Int32Array(150),used=new Uint8Array(150);
for(let [upper,_,q]of F){if(upper<=Math.min(adv,sync))break;let G=new Map();for(let i=0;i<n;i++){let z=literal('R',q,0,C[i]);if(!G.has(z))G.set(z,[]);G.get(z).push(i)}let T=[...G.values()],H=T.map(I=>Math.max(0,3*Math.max(...I.map(i=>w[i]))-I.reduce((a,i)=>a+w[i],0))),top=H.slice(),co=H.reduce((a,b)=>a+b,0);
for(let p of B.values()){let total=0;for(let g=0;g<T.length;g++){let l=0;for(let i of T[g]){let d=p[i];if(!mass[d])used[l++]=d;mass[d]+=w[i];head[d]=Math.max(head[d],w[i])}let v=0;for(let u=0;u<l;u++){let z=used[u];v+=Math.max(0,2*head[z]-mass[z]);mass[z]=head[z]=0}v=Math.max(v,H[g]);top[g]=Math.max(top[g],v);total+=v}co=Math.max(co,total)}adv=Math.max(adv,top.reduce((a,b)=>a+b,0));sync=Math.max(sync,co);evals++}
if(adv!==e.adv||sync!==e.sync)throw Error('panel '+j+' '+adv+' '+e.adv+' '+sync+' '+e.sync);parts+=B.size;if(++count%100===0)console.error(count,parts,evals)}
console.log({count,parts,evals})
