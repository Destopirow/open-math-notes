// Independent tail-capacity frontier: maximize second demand given first demand and
// *achieved* switch supply, not the author's array of max supply for two demands.
function gate(p,q,c,d,e){
let sx=(p%2?c:0),sy=(q%2?d:0);if(c%2)sx=Math.max(sx,p);if(d%2)sy=Math.max(sy,q);
const C=n=>n*(n-1)/2;let O=[];
for(let k=1;k<=e;k++)for(let u=0;u<=Math.min(p,d);u++)for(let v=0;v<=Math.min(q,c);v++)for(let x=0;x<=Math.min(p-u,c-v);x++){
let y=2+3*k-2*(u+v)-x;if(y<0||y>Math.min(q-v,d-u))continue;
O.push({u,v,x,y,k,a:(k&1)*x+u*v,b:(k&1)*y+u*v,s:[Math.floor((u+v)/2),Math.floor(u/2),Math.floor(v/2),Math.min(u,v)],r:[C(u)+C(v)+x*y,C(u),C(v),x*y]})}
let raw=O.length,stages=[],feasible=true;
while(true){let prev=O.length;for(let j=0;j<4;j++){
// Every tail capacity is <= its budget. At (n,a,w), store maximum b clipped to sy.
let dim=(sx+1)*(e+1),D=Array.from({length:e+1},()=>new Int16Array(dim).fill(-1));D[0][0]=0;
for(let n=0;n<e;n++)for(let a=0;a<=sx;a++)for(let w=0;w<=n;w++){let b=D[n][a*(e+1)+w];if(b<0)continue;for(let o of O){let t=n+o.k;if(t>e)continue;let h=Math.min(sx,a+o.a)*(e+1)+w+o.s[j];D[t][h]=Math.max(D[t][h],Math.min(sy,b+o.b))}}
function meets(n,a,b,w){if(w>n)return false;for(let a2=a;a2<=sx;a2++)for(let w2=w;w2<=n;w2++)if(D[n][a2*(e+1)+w2]>=b)return true;return false}
feasible=meets(e,sx,sy,0);O=O.filter(o=>meets(e-o.k,Math.max(0,sx-o.a),Math.max(0,sy-o.b),o.r[j]))}
stages.push(O.length);if(prev===O.length)break}
return {raw,stages,feasible,maxU:Math.max(1,...O.map(o=>o.u)),maxV:Math.max(1,...O.map(o=>o.v))}}
const rows=[[2,[8,7,6],[9,5,4]],[8,[3,11,4],[8,7,4]],[8,[5,10,8],[6,8,0]],[10,[2,12,12],[7,8,6]],[10,[4,11,14],[5,9,4]],[11,[1,12,11],[7,9,14]],[11,[3,11,12],[5,10,13]]];let ranked7=rows.map(([p,a,b])=>({p,cells:[a,b],first:gate(p,12-p,...a),second:gate(p,12-p,...b)}));let full8=[1,2,8,10,11].map(p=>({p,...gate(p,12-p,19-p,10+p,(20+(2*p-12)*(2*p-9))/6)}));let mixed=[];for(let m=0;m<=11;m+=3){let k=2*m/3,minTotal=k+23-2*m,clique=m*(m-1)/2;mixed.push({m,k,minTotal,clique,passes:minTotal<=11&&clique<=11-k})}console.log(JSON.stringify({ranked7,full8,mixed},null,2));
