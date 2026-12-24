function graph(n,eq,fix=[]){
 let N=n+1,D=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?0:1e6)),P=Array.from({length:N},(_,i)=>i);function root(x){while(P[x]!==x){P[x]=P[P[x]];x=P[x]}return x}function join(a,b){a=root(a);b=root(b);if(a!==b)P[b]=a}function edge(a,b,w){D[a][b]=Math.min(D[a][b],w)}
 for(let j=1;j<=n;j++){edge(j-1,j,1);edge(j,j-1,0)}for(let [a,b,w]of [...eq,...fix.map(([i,v])=>[i-1,i,v])]){edge(a,b,w);edge(b,a,-w);join(a,b)}
 for(let k=0;k<N;k++)for(let i=0;i<N;i++)for(let j=0;j<N;j++)D[i][j]=Math.min(D[i][j],D[i][k]+D[k][j]);if(D.some((r,i)=>r[i]<0))return null;
 let fixed=[],free=[];for(let j=1;j<=n;j++)if(D[j-1][j]+D[j][j-1]===0){fixed.push([j,D[j-1][j]]);join(j-1,j)}else free.push(j);
 let E=free.map(j=>[root(j-1),root(j),j]),Q=Array.from({length:n+1},(_,i)=>i);function qr(x){while(Q[x]!==x){Q[x]=Q[Q[x]];x=Q[x]}return x}function qu(a,b){a=qr(a);b=qr(b);if(a!==b)Q[b]=a}
 let tree=new Map,seen=new Set;function add(a,b,j){if(!tree.has(a))tree.set(a,[]);tree.get(a).push([b,j])}
 for(let [a,b,j]of E){if(a===b)throw Error("free loop");let path=null,q=[[a,[]]],vis=new Set([a]);for(let i=0;i<q.length;i++){let [v,p]=q[i];if(v===b){path=p;break}for(let [u,e]of tree.get(v)||[])if(!vis.has(u)){vis.add(u);q.push([u,p.concat(e)])}}if(path)for(let e of path)qu(j,e);else{add(a,b,j);add(b,a,j)}}
 let C=new Map;for(let j of free){let r=qr(j);if(!C.has(r))C.set(r,[]);C.get(r).push(j)}return {fixed,blocks:[...C.values()],E,dist:D}
}

function main(){let all=[];for(let z=0;z<256;z++){let s=0;for(let i=0;i<8;i++)s+=z>>i&1;if(s===4)all.push(z)}
 let I=[];for(let a=0;a<8;a++)for(let b=a+1;b<=8;b++)I.push([a,b]);let pc=z=>{let s=0;while(z){z&=z-1;s++}return s},n=0,blocks={},time=Date.now();
 for(let ia=0;ia<I.length;ia++)for(let ib=ia;ib<I.length;ib++){let [a,b]=I[ia],[c,d]=I[ib],A=((1<<b)-1)^((1<<a)-1),B=((1<<d)-1)^((1<<c)-1),H=new Map;
 for(let z of all){let key=pc(z&A)+","+pc(z&B);if(!H.has(key))H.set(key,[]);H.get(key).push(z)}
 for(let [key,L]of H){let [h,j]=key.split(",").map(Number),g=graph(8,[[0,8,4],[a,b,h],[c,d,j]]),M=L.length,S=Array(8).fill(0),Q=Array.from({length:8},()=>Array(8).fill(0));
 for(let z of L)for(let i=0;i<8;i++)if(z>>i&1){S[i]++;for(let j=0;j<8;j++)if(z>>j&1)Q[i][j]++}
 let fixed=S.flatMap((v,i)=>v===0||v===M?[[i+1,v===M?1:0]]:[]);if(JSON.stringify(fixed)!==JSON.stringify(g.fixed))throw Error("fixed");
 let free=Array.from({length:8},(_,i)=>i).filter(i=>S[i]>0&&S[i]<M),C=[],seen=new Set;for(let i of free)if(!seen.has(i)){let q=[i];seen.add(i);for(let k=0;k<q.length;k++)for(let j of free)if(!seen.has(j)&&M*Q[q[k]][j]!==S[q[k]]*S[j]){seen.add(j);q.push(j)}C.push(q.map(i=>i+1).sort((a,b)=>a-b))}
 if(JSON.stringify(C)!==JSON.stringify(g.blocks))throw Error("cov "+JSON.stringify({g,C,key,a,b,c,d}));let p=g.blocks.reduce((s,B)=>s*new Set(L.map(z=>B.map(i=>z>>(i-1)&1).join(""))).size,1);if(p!==M)throw Error("product");n++;blocks[C.length]=(blocks[C.length]||0)+1
 }}return {pairs:I.length*(I.length+1)/2,cells:n,blocks,chosen:graph(8,[[0,8,4],[1,3,2],[2,6,2]]),ms:Date.now()-time}
}
console.log(JSON.stringify(main(),null,2));