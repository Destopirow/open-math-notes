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
return {O,raw,stages,feasible,maxU:Math.max(1,...O.map(o=>o.u)),maxV:Math.max(1,...O.map(o=>o.v))}}

const types=gate(2,10,9,5,4).O.map(o=>[o.k,o.x,o.y,o.u,o.v]);
const H=new Map();let totalOrdered=0;let Z=[[2,0,0,0],[0,2,0,0],[1,1,0,0],[0,0,1,0],[0,0,0,1]];
function histogram(ix){totalOrdered++;let S=ix.map(i=>types[i]),r=[18,50,10,90],credit=[0,0],Cxy=0;
for(let [k,x,y,u,v]of S){[x,y,u,v].forEach((a,i)=>r[i]-=a);credit[0]+=(k%2)*x+u*v;credit[1]+=(k%2)*y+u*v;Cxy+=u*v-x*y}
if(credit[0]<2||credit[1]<10)return; // thresholds: max(c if p odd,p if c odd)=2; d odd => q=10.
let counts=[(r[0]-Cxy)/2,(r[1]-Cxy)/2,Cxy,r[2],r[3]];
if(counts.some(n=>n<0||n%1)||counts.reduce((a,b)=>a+b,0)+S.length!==128)return;
let A=S.map(v=>[1,...v.slice(1)]).concat(Z.map((v,i)=>[counts[i],...v]));
let parity=0,pairs=new Map();for(let [n,x,y,u,v]of A){let C=[x,y,u,v].map(a=>a*(a-1)/2).concat([x*u,x*v,y*u,y*v]);for(let i=0;i<C.length;i++)if((n*C[i])%2)parity^=1<<i;let k=x+','+u;pairs.set(k,(pairs.get(k)||0)+n)}
if(parity||[...pairs.values()].some(n=>n%2))return;
let key=ix.slice().sort((a,b)=>a-b).join(',');H.set(key,{S:key.split(',').map(i=>types[+i]),N:counts,dC:(pairs.get('2,0')||0)/2,m:(pairs.get('1,1')||0)/2})}
for(let a=0;a<types.length;a++)for(let b=0;b<types.length;b++)for(let c=0;c<types.length;c++)for(let d=0;d<types.length;d++)histogram([a,b,c,d]);
function rank(points){let span=new Set([0]),d=0;for(let v of points)if(!span.has(v)){let add=[...span].map(x=>x^v);for(let a of add)span.add(a);d++}return d}
function pop(x){let q=0;while(x){x&=x-1;q++}return q}
let totals=[],kernels=[],union=[];
for(let r=3;r<=5;r++){let n=1<<r,B=Array.from({length:r},(_,i)=>1<<i),rest=Array.from({length:n-1},(_,i)=>i+1).filter(i=>!B.includes(i));let choose=[];function selections(a,ix){if(a.length===5-r){choose.push(a);return}for(let i=ix;i<rest.length;i++)selections([...a,rest[i]],i+1)}selections([],0);
let C=Array.from({length:n},(_,a)=>Array.from({length:n},(_,x)=>pop(a&x)%2?-1:1));
let checked=0,acc=0,all=new Set();
for(let extra of choose)for(let sg=0;sg<1<<extra.length;sg++){let stat={};let denom=C.map(row=>2+B.reduce((s,x)=>s+row[x],0)+extra.reduce((s,x,j)=>s+row[x]*((sg>>j&1)?-1:1),0));if(denom.some(d=>315%d||!(d%2)))throw Error('odd spectrum');
let mult=denom.map(d=>315/d);
function check(pos,sign){checked++;let F=C.map((row,i)=>mult[i]*pos.reduce((s,x,j)=>s+sign[j]*row[x],0));let support=[];for(let x=0;x<n;x++){let v=0;for(let a=0;a<n;a++)v+=F[a]*C[a][x];if(v!==0){if(Math.abs(v)!==105*n)return;support.push(x);if(support.length>10)return}}
if(!support.length)return;let t=[pos.length,support.length,rank(support.map(x=>x^support[0]))].join(',');stat[t]=(stat[t]||0)+1;all.add(t);acc++}
function enumK(p,sz,Z){if(p.length===sz){for(let sig=0;sig<1<<(sz-1);sig++)check(p,[1,...p.slice(1).map((_,i)=>sig>>i&1?-1:1)]);return}for(let j=Z;j<n;j++)enumK([...p,j],sz,j+1)}for(let sz=1;sz<=4;sz++)enumK([0],sz,1);
kernels.push({r,extra,sg,stat});}
totals.push({r,seen:choose.length*(1<<(5-r)),checked,acc});union.push({r,triples:[...all].sort()})}
console.log(JSON.stringify({types,histograms:[...H.values()],totalOrdered,totals,union,kernels},null,2));
