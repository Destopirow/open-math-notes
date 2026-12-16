function bfs(t,m){
const n=t*m, B=2**n, E=Array.from({length:n},()=>[]);let b=0;
for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)E[u][v]=E[v][u]=1<<b++;
let g0=0, leaves=0;
for(let i=0;i<t;i++){for(let j=i+1;j<t;j++)g0|=E[i*m][j*m]; for(let j=1;j<m;j++){g0|=E[i*m][i*m+j];leaves|=1<<(i*m+j);}}
const seen=new Set([g0*B]), cache=new Map();let q=[g0*B],d=0,out={};
while(q.length){let next=[];for(const k of q){const g=Math.floor(k/B), c=k%B;
if(g===g0&&(c===leaves||c===B-1)&&!(c in out))out[c]=d;
let T=cache.get(g);if(!T){T=E.map((row,u)=>{let l=[], ng=g, flips=0;for(let v=0;v<n;v++)if(g&row[v]){l.push(v);flips|=1<<v;}
for(let a=0;a<l.length;a++)for(let z=a+1;z<l.length;z++)ng^=E[l[a]][l[z]];
return [ng*B,flips];});cache.set(g,T);}
for(const [g2,dc] of T){const k2=g2+(c^dc);if(!seen.has(k2)){seen.add(k2);next.push(k2);}}}
q=next;d++;}
return {t,m,graphs:cache.size,states:seen.size,all:out[B-1],leaves:out[leaves]};
}
console.log([bfs(2,2), bfs(4,2)]);
