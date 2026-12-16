function check(edges){
const n=8,B=256;let g0=0,b=0;const E=Array.from({length:n},()=>new Int32Array(n));
for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)E[u][v]=E[v][u]=1<<b++;
for(const [u,v] of edges)g0|=E[2*u][2*v];
for(let i=0;i<4;i++)g0|=E[2*i][2*i+1];
const dist=new Map([[g0*B,0]]), Q=[g0*B], cache=new Map();
for(let k=0;k<Q.length;k++){const a=Q[k],g=Math.floor(a/B),col=a%B;
if(!cache.has(g)){const T=[];for(let u=0;u<n;u++){const N=[];let h=g,c=0;for(let v=0;v<n;v++)if(g&E[u][v]){N.push(v);c|=1<<v;}
for(let x=0;x<N.length;x++)for(let y=x+1;y<N.length;y++)h^=E[N[x]][N[y]];
T.push([h*B,c]);}cache.set(g,T);}
for(const [h,c] of cache.get(g)){const z=h+(col^c);
if(!dist.has(z)){dist.set(z,dist.get(a)+1);Q.push(z);}}}
const targets=[];
for(let s=0;s<16;s++){let mask=170,h=4;
for(let i=0;i<4;i++)if((s>>i)&1){mask|=1<<(2*i);h--;}
const v=dist.get(g0*B+mask);if(v!==16+h)throw Error(JSON.stringify({edges,s,v,h}));targets.push(v);}
return {edges,graphs:cache.size,states:Q.length,targets};
}
const tests=[[[0,1],[1,2],[2,3]],[[0,1],[1,2],[2,3],[3,0]],[[0,1],[1,2],[2,0],[2,3]]];

console.log(tests.map(check));
