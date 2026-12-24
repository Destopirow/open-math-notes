const out=[];
const prefix=[["011",3],["45",1],["236789",0],["2",0],["2",0],["2",0]];
const fact=[1]; for(let i=1;i<=9;i++)fact[i]=fact[i-1]*i;
let total=0,worlds=[],fees=[],b=10,mask=0;
for(let [q,r] of prefix){let fee=(mask>>q.length&1)?2:1;b=Math.max(0,b-fee);mask|=1<<q.length;fees.push({q,r,b,mask});}
function gen(k,s,m){if(s.length===k){total++;if(prefix.every(([q,r])=>[...q].filter(x=>s.includes(x)).length===r))worlds.push(s);return}for(let x=0;x<10;x++)if(x!==k&&!(m>>x&1))gen(k,s+x,m|1<<x)}
for(let k=0;k<=9;k++)gen(k,"",0);
function label(w,q,m){if(m==="G")return [+(w[0]===q[0]),[1,2,3,4].filter(i=>w[i]===q[i]).length].join(",");let runs=[],l=0;for(let i=0;i+1<q.length;i++){if(w.includes(q.slice(i,i+2)))l++;else if(l){runs.push(l);l=0}}if(l)runs.push(l);return runs.sort((a,b)=>a-b).join(",")}
for(let [m,q] of [["G","04422"],["R","01040"]]){let bins={};for(let w of worlds){let l=label(w,q,m);(bins[l]??=[]).push(w)}let H=0,Ho=0;for(let a of Object.values(bins)){let p=a.length/12;H-=p*Math.log2(p);for(let x of [4,5]){let z=a.filter(w=>w.includes(x)).length;if(z)Ho-=0.5*(z/6)*Math.log2(z/6)}}let credit=t=>Object.values(bins).reduce((s,a)=>s+720*Math.max(0,t+1-a.length),0),score=credit(b-1);out.push({m,q,bins,H,Is:H-Ho,Io:Ho,score,terminalByT:Array.from({length:11},(_,t)=>credit(t))})}
const result={total,worlds,fees,results:out}; console.log(JSON.stringify(result,null,2));
