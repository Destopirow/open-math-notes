function nativeH3Check(literal,repeat){
let count=0,repeatCount=0;
function make(q){let m=Array(10).fill(0);[...q].forEach((c,i)=>m[+c]|=1<<i);return m}
const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
function L(target,m){let d=0;for(let z of target){let x=m[z]|d;d=x&~(x-((d<<1)|1))}return pop(d)}
function rep(q){let map=new Map;[...q].forEach((x,i)=>{if(!map.has(x))map.set(x,[]);map.get(x).push(i)});let rows=[[]];for(let a of map.values())rows=rows.flatMap(x=>a.map(y=>x.concat(y)));return [...new Set(rows.map(x=>x.sort((a,b)=>a-b).map(j=>q[j]).join("")))].sort()}
function repL(target,ref){let seq=[];for(let x of target){let k=ref.indexOf(String(x));if(k<0)continue;let i=0;while(i<seq.length&&seq[i]<k)i++;seq[i]=k}return seq.length}
let result=[];
for(let row of literal.rows){let r=row.r,qs=row.qs.map(make),counts=qs.map(()=>Array.from({length:2},()=>Array(9).fill(0))),rp=repeat.find(x=>x.r===r),reps=rp?rep(rp.q):[],group=Array(reps.length).fill(0),high=0,rcnt=0,repQ=rp?make(rp.q):null;
function visit(target,j){count++;qs.forEach((m,i)=>counts[i][j][L(target,m)]++);if(rp){rcnt++;repeatCount++;let l=L(target,repQ),ell=reps.map(x=>repL(target,x)),f=Math.max(...ell);if(l!==f)throw Error("representative");if(l>=r-2){if(target.length-l>3)throw Error("defect");high++;group[ell.indexOf(f)]++}}}
for(let j=0;j<=1;j++){
let k=r+j,avail=Array.from({length:9},(_,i)=>i+1).filter(x=>x!==k);
function gen(prefix,mask){if(prefix.length===r){if(!j)visit(prefix,0);else for(let h=0;h<=r;h++)visit([...prefix.slice(0,h),0,...prefix.slice(h)],1);return}for(let x of avail)if(!(mask>>x&1))gen(prefix.concat(x),mask|1<<x)}
gen([],0)}
if(JSON.stringify(counts)!==JSON.stringify(row.counts))throw Error("literal counts "+r);if(rp&&(JSON.stringify(group)!==JSON.stringify(rp.groups)||JSON.stringify(reps)!==JSON.stringify(rp.reps)||high!==rp.high||rcnt!==rp.count))throw Error("repeat "+r);if(rp){let repeated=[...new Set(rp.q)].filter(x=>rp.q.indexOf(x)!==rp.q.lastIndexOf(x));let core=reps.map(q=>[...q].filter(x=>!repeated.includes(x)).join(""));if(new Set(core).size!==1)throw Error("repeat core")}
result.push({r,counts,repeat:rp?{reps,group,high,count:rcnt}:null})}
return {count,repeatCount,rows:result}
}
if(typeof require!=="undefined"&&require.main===module){const fs=require('fs'),p=require('path'),read=n=>JSON.parse(fs.readFileSync(p.join(__dirname,n),'utf8'));console.log(JSON.stringify(nativeH3Check(read('LITERAL-RESULTS.json'),read('REPEATED-REF-RESULTS.json')),null,2))}
