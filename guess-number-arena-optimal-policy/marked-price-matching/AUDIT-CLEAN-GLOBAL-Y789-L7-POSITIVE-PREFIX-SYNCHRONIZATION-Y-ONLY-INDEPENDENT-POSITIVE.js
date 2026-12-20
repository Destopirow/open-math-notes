function independent(e,r){
 const m=e.reduce((a,b)=>a+b),f=[1];for(let i=1;i<=9;i++)f.push(f[i-1]*i);
 const names=Array.from({length:10},(_,i)=>i),supports=[[],[],[],[],[],[]];
 for(let k=1;k<=5;k++){function choose(a,j,sum){if(a.length===k){if(sum===r)supports[k].push(a);return}for(let d=j;d<10;d++)if(d!==k)choose([...a,d],d+1,sum+e[d]);}choose([],0,0)}
 let singles=supports[1].flat();if(singles.length<=1)return {cap:443520*singles.length};
 const pair=supports[2].flatMap(([a,b])=>[[a,b],[b,a]]);
 function obey(mass,labels){return [...new Set(labels)].reduce((s,l)=>s+Math.max(0,443520-4*(mass.get(l)??0)),0)}
 let L=0,G=0,Y=0,coeff=Array(10).fill(0);
 function bump(M,k,w){M.set(k,(M.get(k)??0)+w)}
 function gcase(first,second,separate){let mass=new Map;let label=(x,y)=>(x===first?1:0)+(y!==-99&&y===second?(separate?3:1):0);for(let [x,y] of pair)bump(mass,label(x,y),5040);return obey(mass,singles.map(x=>label(x,-99)))}
 for(let first of names)for(let second of [-99,...names])for(let separate of [false,true])G=Math.max(G,gcase(first,second,separate));
 function lcase(set){let mass=new Map;for(let [x,y] of pair){let n=+set.has(x)+set.has(y);if(n!==2)bump(mass,n,5040)}return obey(mass,singles.map(x=>+set.has(x)))}
 function lrec(i,S){if(i===10){L=Math.max(L,lcase(S));return}lrec(i+1,S);S.add(i);lrec(i+1,S);S.delete(i)}lrec(0,new Set);
 let middle=supports.slice(2).flatMap((a,i)=>a.map(z=>[z,f[i+2]*f[7-i]]));
 function trial(){let M=new Array(10).fill(0);for(let [s,w] of middle){let index=0;for(let d of s)index+=coeff[d];M[index]+=w}let labels=0;for(let d of singles)labels|=1<<coeff[d];let v=0;for(let i=0;i<10;i++)if(labels>>i&1)v+=Math.max(0,443520-4*M[i]);Y=Math.max(Y,v)}
 function yrec(i,w){if(i===9){coeff[i]=w;trial();return}for(let j=0;j<=w;j++){coeff[i]=j;yrec(i+1,w-j)}}let visited=0;for(let w=1;w<=9;w++)if(w!==m)yrec(0,w);
 let stop=Math.max(0,443520-4*middle.reduce((s,[z,w])=>s+w,0));
 return {Y,L,G,stop,cap:Math.max(Y,L,G,stop,443520)};
}