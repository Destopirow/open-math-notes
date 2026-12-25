// Exact rational checks on discrete raw-time laws via their true CDF distances.
const t=[1,2,3,7,15,31],D=96,b=t.map(x=>D*x/(1+x)),N=5,P=[];
function gen(a,n){if(a.length===t.length-1){P.push([...a,n]);return}for(let i=0;i<=n;i++)gen([...a,i],n-i)}gen([],N);
let inequalities=0,witnesses=0,grid=0;
for(let [h,M] of [[t.map(x=>x*x),50],[t.map(x=>x*x*x),200],[[1,3,6,18,54,160],18]]){
const pops=P.filter(v=>v.reduce((s,x,j)=>s+x*h[j],0)<=N*M);
for(let k of [1,4,9,16,64,144,625]){
// J in units 1/D: exact maximize [min(1,M/h_j)*sec]_+
let J=[0,1],win=null;for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){
let sec=(t[j]-t[i])*D-k*(b[j]-b[i]),num=Math.max(0,sec)*M,den=Math.max(M,h[j]);if(num*J[1]>den*J[0]){J=[num,den];win=[i,j]}}
for(let i=0;i<pops.length;i++)for(let j=0;j<i;j++){let c=0,R=0,B=0;for(let u=0;u<t.length-1;u++){c+=pops[i][u]-pops[j][u];R+=Math.abs(c)*(t[u+1]-t[u]);B+=Math.abs(c)*(b[u+1]-b[u])}if((R*D-k*B)*J[1]>3*N*J[0])throw 'secant inequality';inequalities++}
if(win){let [s,v]=win, en=M, ed=2*Math.max(M,h[v]);let v0=t.map(()=>0),v1=t.map(()=>0);v0[0]=v1[0]=ed-en;v0[s]+=en;v1[v]+=en;if([v0,v1].some(z=>z.reduce((a,x,i)=>a+x*h[i],0)>ed*M))throw 'illegal rare pair';let c=0,R=0,B=0;for(let u=0;u<t.length-1;u++){c+=v0[u]-v1[u];R+=Math.abs(c)*(t[u+1]-t[u]);B+=Math.abs(c)*(b[u+1]-b[u])}if(2*(R*D-k*B)*J[1]!==ed*J[0])throw 'witness not half';witnesses++}
grid++}}
console.log(JSON.stringify({histograms:P.length,distortionComparisons:inequalities,secantGrids:grid,positiveExactWitnesses:witnesses}));