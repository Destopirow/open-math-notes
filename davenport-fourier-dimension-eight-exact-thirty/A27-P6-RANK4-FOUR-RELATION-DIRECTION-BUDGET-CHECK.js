let P=[0,1,2,3,4,8],p2=Array.from({length:16},(_,t)=>P.filter(x=>P.includes(x^t)).length),arr=[],roots=[],localHist={};
for(let mask=0;mask<65536;mask++){
 let Q=Array.from({length:16},(_,x)=>x).filter(x=>mask>>x&1),j=Q.length;if(j>5)continue;
 let M=Array(16).fill(0),N=Array(16).fill(0);
 for(let x of P)for(let y of Q)M[x^y]++;if(Math.max(...M)>2)continue;
 for(let x of Q)for(let y of Q)if(x<y)N[x^y]++;
 if(N.some((v,t)=>t&&v>4-p2[t]/2))continue;
 let c=M.filter(Boolean).length;
 if(!Q.some(x=>P.includes(x))&&!M.some((m,t)=>t&&p2[t]+4*m+2*N[t]>8))roots.push({Q,j,c,cap:Array.from(M,(_,t)=>t?Math.floor((8-p2[t]-4*M[t])/2)-N[t]:999)});
 let canon=Math.min(...Array.from({length:16},(_,t)=>Q.reduce((s,x)=>s+2**(x^t),0)));
 if(mask!==canon)continue;
 arr.push({Q,j,c,N,M});localHist[j+','+c]=(localHist[j+','+c]||0)+1;
}
let types=arr.filter(x=>x.j>0).sort((a,b)=>b.j-a.j||a.c-b.c),hist={},nodes=0,rootHist={};
for(let r of roots){
 rootHist[r.j]=(rootHist[r.j]||0)+1;
 let cnt=0;
 function dfs(i,m,c,cap,b){
 nodes++;if(!m){cnt++;return}if(!b||m>4*b||c<3*m)return;
 for(let j=i;j<types.length;j++){
 let T=types[j];if(T.j>m||T.c>c||T.N.some((v,t)=>v>cap[t]))continue;
 dfs(j,m-T.j,c-T.c,cap.map((x,t)=>x-T.N[t]),b-1);
 }}
 dfs(0,21-r.j,74-r.c,r.cap,15);
 hist[r.j]=(hist[r.j]||0)+cnt;
}
JSON.stringify({localHist,rootHist,roots:roots.length,nodes,hist})