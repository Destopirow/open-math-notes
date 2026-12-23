function census(n){
 const rows=new Map, groups=new Map;
 function go(i,prev,x){if(i===9){const v=x.concat(n+8-prev),pt=v.filter(Boolean).sort((a,b)=>a-b).join(),k=pt+(n===9?':'+v[9]:'');if(v.some(r=>r<0)||v.reduce((a,b)=>a+b)!==n||rows.has(v.join('')))throw Error("weak vectors");rows.set(v.join(''),k);groups.set(k,(groups.get(k)??0)+1);return;}
 for(let j=prev+1;j<=n+i;j++)go(i+1,j,x.concat(j-prev-1));}
 go(0,-1,[]);return{rows,groups};
}
function histogram(v){
 const F=[1];for(let k=1;k<=9;k++)F.push(F.at(-1)*k);
 const w=Array.from({length:10},()=>Array(10).fill(0));
 for(let a=0;a<1024;a++){const D=[];for(let j=0;j<10;j++)if(a>>j&1)D.push(j);const k=D.length;if(k>9||D.includes(k))continue;const r=D.reduce((s,j)=>s+v[j],0);w[k][r]+=F[k];}
 return w;
}
function literal(v){
 const w=Array.from({length:10},()=>Array(10).fill(0));
 for(let k=0;k<10;k++){function dfs(d,used,r){if(d===k){w[k][r]++;return;}for(let j=0;j<10;j++)if(j!==k&&!(used>>j&1))dfs(d+1,used|1<<j,r+v[j]);}dfs(0,0,0);}
 if(JSON.stringify(w)!==JSON.stringify(histogram(v)))throw Error("literal true feedback");
 return w;
}
if(typeof module!=='undefined')module.exports={census,literal};