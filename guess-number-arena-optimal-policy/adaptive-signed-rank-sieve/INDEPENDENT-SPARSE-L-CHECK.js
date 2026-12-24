function independentSieve(){
const fact=[1];for(let i=1;i<=9;i++)fact.push(i*fact.at(-1));
const policy=h=>{if(!h.length)return ["Y","123456789"];let r=h[0];if(r===0)return ["S",""];if(r===1){if(h.length===1)return ["G","010",1];let g=h[1];if(g==="1,1")return ["S","01"];if(h.length===2)return ["Y","11223"];let y=h[2];if(y!==1&&y!==2)return ["F"];if(h.length===3)return ["R",y===2?"102":"030"];let a=h[3]!=="";return ["S",y===2?(a?(g[0]==="1"?"02":"10"):"1"):(a?(g[0]==="1"?"03":"30"):"3")]}if(r===2){if(h.length===1)return ["G","1122",2];if(h[1]!=="1,1")return ["F"];if(h.length===2)return ["L","012"];return ["S",h[2]===2?"102":"012"]}return ["F"]};
function agg(a,b){if(a[0]==="G")return [b.slice(0,a[2]).filter(Boolean).length,b.slice(a[2]).filter(Boolean).length].join(",");let lens=[],n=0;for(let z of b.concat([false])){if(z)n++;else if(n){lens.push(n);n=0}}return lens.sort((a,b)=>a-b).join(",")}
function Y(t,w){let m=0;for(let d of w)if(t.includes(d))m++;return m}
function truth(t,e){let [a,b,d]=e;return a==="pin"?t[d]===String(b):t.includes(String(b)+String(d))}
function getE(a,i){return a[0]==="G"?["pin",Number(a[1][i]),i]:["arc",Number(a[1][i]),Number(a[1][i+1])]}
function L(t,w){let D=Array(w.length+1).fill(0);for(let x of t){let prev=0;for(let j=1;j<=w.length;j++){let old=D[j];D[j]=x===w[j-1]?prev+1:Math.max(D[j],D[j-1]);prev=old}}return D.at(-1)}
function label(t,a){if(a[0]==="Y")return Y(t,a[1]);if(a[0]==="L")return L(t,a[1]);return agg(a,Array.from({length:a[1].length-(a[0]==="R"?1:0)},(_,i)=>truth(t,getE(a,i))))}
function generate(k,fn){function go(t,m){if(t.length===k){fn(t);return}for(let d=0;d<10;d++)if(d!==k&&!(m>>d&1))go(t+d,m|1<<d)}go("",0)}
function play(t){let h=[],used=new Set,b=10;while(b>0){let a=policy(h);if(a[0]==="F")return 0;if(a[0]==="S")return a[1]===t?b:-1;b=Math.max(0,b-(used.has(a[1].length)?2:1));used.add(a[1].length);h.push(label(t,a))}return 0}
let direct=Array(10).fill(0),worlds=0,correct=0,wrong=0,zero=0,pools=[];for(let k=0;k<10;k++){let P=[];generate(k,t=>{let v=play(t);worlds++;direct[k]+=v*fact[9-k];if(v>0)correct++;else if(v<0)wrong++;else zero++;if(k<=3)P.push(t)});pools.push(P)}
function forced(C,e,k){let [a,b,d]=e;if(b===k||a==="pin"&&d>=k||a==="arc"&&(d===k||d===b))return false;let adj=Array.from({length:11},()=>[]);for(let [t,x,y]of C){let u=t==="pin"?10:x,v=t==="pin"?x:y,w=t==="pin"?y:1;adj[u].push([v,w]);adj[v].push([u,-w])}let u=a==="pin"?10:b,v=a==="pin"?b:d,need=a==="pin"?d:1;let dist=new Map([[u,0]]),queue=[u];for(let i=0;i<queue.length;i++){let z=queue[i];for(let [q,w] of adj[z])if(!dist.has(q)){dist.set(q,dist.get(z)+w);queue.push(q)}}return dist.has(v)?dist.get(v)===need:null}
function evaluate(cut){let parts=[],lo=0,hi=0,terms=0,cuts=0;for(let k=0;k<4;k++){let w=fact[9-k];function boundary(P,b,sign){cuts++;let M=P.length*w;lo-=M*(sign>0?1:b);hi+=M*(sign>0?b:1);return 0}
function node(h,used,b,C,P,rank,sign){if(!P.length||!b)return 0;if(rank>=cut)return boundary(P,b,sign);let a=policy(h);if(a[0]==="F")return 0;if(a[0]==="S"){terms++;return sign*w*((b+1)*P.includes(a[1])-P.length)}const bit=1<<a[1].length,bb=Math.max(0,b-((used&bit)?2:1)),newUsed=used|bit;if(!bb)return 0;
if(a[0]==="Y"||a[0]==="L"){let groups=new Map;for(let t of P){let y=label(t,a);if(!groups.has(y))groups.set(y,[]);groups.get(y).push(t)}return [...groups].reduce((s,[y,L])=>s+node(h.concat(y),newUsed,bb,C,L,rank,sign),0)}
function bits(i,v,C,P,rank,sign){if(!P.length)return 0;if(rank>=cut)return boundary(P,bb,sign);if(i===a[1].length-(a[0]==="R"?1:0))return node(h.concat(agg(a,v)),newUsed,bb,C,P,rank,sign);let e=getE(a,i),f=forced(C,e,k);if(f!==null)return bits(i+1,v.concat(f),C,P,rank,sign);
let x=bits(i+1,v.concat(false),C,P,rank,sign),T=P.filter(t=>truth(t,e));return x+bits(i+1,v.concat(true),C.concat([e]),T,rank+1,sign)+bits(i+1,v.concat(false),C.concat([e]),T,rank+1,-sign)}
return bits(0,[],C,P,rank,sign)}
parts.push(node([],0,10,[],pools[k],0,1))}
return {cut,parts,total:parts.reduce((a,b)=>a+b,0),lo,hi,terms,cuts}}
return {worlds,correct,wrong,zero,direct,total:direct.reduce((a,b)=>a+b,0),expansion:[1,2,3,4,5].map(evaluate)}
}
console.log(JSON.stringify(independentSieve(),null,2));
