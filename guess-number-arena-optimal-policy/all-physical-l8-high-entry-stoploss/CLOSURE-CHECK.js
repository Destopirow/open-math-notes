// Mathematical arc equality partition envelope & exact physical realizability.
function pc(x){let z=0;while(x){x&=x-1;z++}return z}
function rLabel(p,mask){let r=0,z=[];for(let i=0;i<=p.length;i++)if(i<p.length&&(mask>>p[i]&1))r++;else if(r){z.push(r);r=0}return z.sort((a,b)=>a-b).join(',')}
function realizable(p,w){let P=Array.from({length:w},(_,i)=>i);function f(x){return P[x]===x?x:P[x]=f(P[x])}function u(a,b){P[f(a)]=f(b)}let R=[];for(let i=0;i<p.length;i++){let j=R[p[i]];if(j===undefined)R[p[i]]=i;else{u(i,j);u(i+1,j+1)}}let M=new Map;for(let i=0;i<p.length;i++){let s=f(i)+','+f(i+1);if(M.has(s)&&M.get(s)!==p[i])return false;M.set(s,p[i])}return true}
function rgs(n,fn){if(n===0){fn([],0);return}function rec(a,m){if(a.length===n){fn(a,m);return}for(let i=0;i<=m;i++)rec([...a,i],Math.max(m,i+1))}rec([0],1)}
let rows=[];for(let w=1;w<=9;w++){let max=Array(10).fill(0),real=Array(10).fill(0),realSet=new Set,count=0,all=0,physical=new Set,witness=null;
rgs(w-1,(p,m)=>{all++;let ok=realizable(p,w);if(ok){count++;realSet.add(p.join(','))}else if(!witness)witness=p;
let S=Array.from({length:10},()=>new Set);for(let mask=0;mask<1<<m;mask++){let c=pc(mask),label=rLabel(p,mask);for(let k=c+1;k<=9;k++)S[k].add(label)}for(let k=1;k<=9;k++){max[k]=Math.max(max[k],S[k].size);if(ok)real[k]=Math.max(real[k],S[k].size)}});
rgs(w,(word,m)=>{let M=new Map,p=[];for(let i=0;i<w-1;i++){let a=word[i]+','+word[i+1];if(!M.has(a))M.set(a,M.size);p.push(M.get(a))}physical.add(p.join(','))});if(physical.size!==realSet.size||[...physical].some(x=>!realSet.has(x)))throw Error('closure');
rows.push({w,all,physical:physical.size,max:max.slice(1),real:real.slice(1),impossibleWitness:witness})}
let out=rows;console.log(JSON.stringify(out,null,2))