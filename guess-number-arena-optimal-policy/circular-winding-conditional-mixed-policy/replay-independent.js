const fs=require("node:fs"),path=require("node:path"),dir=process.argv[2]||__dirname,stem='CLEAN-WINDING-MIXED-ACTUAL-BACKEND', get=f=>JSON.parse(fs.readFileSync(path.join(dir,stem+f+'.json'),'utf8'));const TREES={M:{q:'Y12356789',k:Object.fromEntries([0,1,3,4,5,6,7].map(i=>[i,get('-M-'+i)]))},Y:get('-Y')};

function lcs(q,p){const n=p.length,d=new Uint8Array(n+1);for(let i=0;i<q.length;i++){let last=0;for(let j=1;j<=n;j++){let prev=d[j];d[j]=q[i]===p[j-1]?last+1:Math.max(d[j-1],d[j]);last=prev;}}return d[n];}
function piv(p,A){let i=A.indexOf(p),q=p;for(let x=1;x<A.length;x++)q+=A[(i+A.length-x)%A.length];return q+p}
function words(D,k,run){const rec=(mask,s)=>{if(s.length===k){run(s);return}for(let i=0;i<D.length;i++)if(!(mask>>i&1))rec(mask|1<<i,s+D[i]);};rec(0,"");}
const f=n=>n<2?1:n*f(n-1),full="0123456789",A="01234567",q0=piv("0",A),q4=piv("4",A);
const ring=(s,A)=>{let tot=0;for(let j=0;j<s.length;j++)tot+=(A.indexOf(s[(j+1)%s.length])-A.indexOf(s[j])+A.length)%A.length;return tot/A.length}
const W=[],counts=Array(10).fill(0),rot=counts.slice();let N=0,gate=0;for(let k=0;k<=9;k++)words(full.replace(String(k),""),k,s=>{N++;if(!s.includes("0")||!s.includes("4"))return;gate+=f(9-k);if(lcs(q0,s)!==2||lcs(q4,s)!==2)return;W.push(s);counts[k]++;const S=[...s].filter(x=>A.includes(x)).join(''),B=[...A].filter(x=>S.includes(x)).join('');if(ring(S,B)===1)rot[k]++;});
function flows(t,s){let b=6,P=2**2+2**9,at=0;
while(t.q!==undefined){const m=t.q[0],w=t.q.slice(1),l=w.length;if(l<1||l>9||!/^[0-9]+$/.test(w))throw Error('bad literal');const fee=(P>>l&1)+1;if(fee>b)throw Error('fee '+s);P|=1<<l;b-=fee;at++;let h=0;
if(m==="G"){if(l!==1)throw Error('G nonunary');h=+(w===s[0]);}
else if(m==="Y"){for(const d of w)if(s.includes(d))h++}
else if(m==="L")h=lcs(w,s);
else if(m==="R"){const edges=new Set();for(let i=1;i<s.length;i++)edges.add(s[i-1]+s[i]);let k=0;for(let j=1;j<=w.length;j++)if(j<w.length&&edges.has(w[j-1]+w[j]))k++;else if(k){h+=4**(k-1);k=0;}}
else throw Error('mode');t=t.k[h];if(!t)throw Error('missing reachable reply');}
const z=t.s;if(typeof z!=="string"||!/^[0-9]{2,9}$/.test(z)||new Set(z).size!==z.length||z.includes(String(z.length)))throw Error('invalid S');
return [z===s?b:-1,at];}
function evalTree(T){let by=Array.from({length:10},()=>[0,0,0,0]);for(const s of W){let w=f(9-s.length),v=flows(T,s)[0],row=by[s.length];row[0]+=v*w;row[v>0?1:v===0?2:3]++;}return {by,sum:by.reduce((s,z)=>s.map((v,i)=>v+z[i]),[0,0,0,0])};}
const supports=new Set(W.map(s=>[...s].sort().join(''))),MASS=W.reduce((v,s)=>v+f(9-s.length),0),R=[...supports].reduce((v,s)=>v+f(9-s.length),0);
function parity24(){
const n=24,p=0,arcs=[[1,2],[2,3],[3,12],[12,13],[13,14],[14,1]];
let tot=Array(64).fill(0),pred=tot.slice(), hist={},ins={},num=0,cell=0,pins=0;
for(let s=1;s<n;s++)for(let t=s+1;t<n;t++){
 if(s<=12&&12<=t)continue;cell++;
 const fixed=Array(n).fill(-1);for(let i=1;i<n;i++)if(i<=s||i>=t)fixed[i]=i===s||i>t?1:0;
 function count(mask){let adj=Array.from({length:n},()=>[]);const f=(u,v,j)=>{adj[u].push([v,j]);adj[v].push([u,j]);};
 for(let i=1;i<n;i++)if(fixed[i]>=0)f(0,i,fixed[i]);
 for(let j=0;j<arcs.length;j++)if(mask>>j&1){const [u,v]=arcs[j];if(u>v)return 0;f(u,v,0);for(let w=u+1;w<v;w++)f(u,w,1);}
 let val=Array(n).fill(-1),components=-1;for(let i=0;i<n;i++)if(val[i]<0){components++;val[i]=0;let Q=[i];for(let k=0;k<Q.length;k++){let u=Q[k];for(const [v,j] of adj[u]){const w=val[u]^j;if(val[v]<0){val[v]=w;Q.push(v);}else if(val[v]!==w)return 0;}}}return 2**components;}
 for(let m=0;m<64;m++)pred[m]+=count(m);
 for(let k=0;k<2**(t-s-1);k++){num++;const x=fixed.map((v,i)=>v<0?((k>>(i-s-1))&1):v);
 let z=[...x.keys()].slice(1);const w=[...z.filter(i=>x[i]),0,...z.filter(i=>!x[i])];let E=new Set(w.slice(1).map((j,i)=>w[i]+","+j));
 let mask=0;arcs.forEach(([a,b],i)=>{if(E.has(a+","+b))mask|=1<<i});for(let k=mask;;k=(k-1)&mask){tot[k]++;if(!k)break}
 function run(B,F){let out=[],n=0;for(let j=1;j<=B.length;j++)if(j<B.length&&F.has(B[j-1]+","+B[j]))n++;else if(n){out.push(n);n=0}return out.sort((a,b)=>a-b).join(",");}
 const r=run([1,2,3,12,13,14,1,2],E);hist[r]=(hist[r]||0)+1;
 if(E.has("2,3")){let inx=w.indexOf(3);let W=w.slice();W.splice(inx,0,24);let E=new Set(W.slice(1).map((j,i)=>W[i]+","+j));const r=run([1,2,24,3,4],E);ins[r]=(ins[r]||0)+1;
 for(let j=1;j<n;j++){let pr=x[j]?1+x.slice(1,j).reduce((a,b)=>a+b,0):j+1+x.slice(j+1).reduce((a,b)=>a+b,0);if(pr>inx)pr++;if(W[pr-1]!==j)throw Error("real rank");pins++;}}
 }
}
if(tot.some((a,i)=>a!==pred[i]))throw Error("parity subset");
return {num,cell,hist,ins,pins,tot};}

const mixed={N,gate,counts,rot,M:evalTree(TREES.M),Y:evalTree(TREES.Y),MASS,supports:supports.size,R,cap:6*R-MASS};
const check=JSON.stringify(mixed);if(check!=="{\"N\":986410,\"gate\":1149120,\"counts\":[0,0,2,27,0,803,2120,3274,592,144],\"rot\":[0,0,2,27,0,750,1830,2527,344,72],\"M\":{\"by\":[[0,0,0,0],[0,0,0,0],[40320,2,0,0],[29520,25,0,2],[0,0,0,0],[-5448,174,173,456],[-7674,198,399,1523],[-3730,362,638,2274],[293,343,144,105],[186,135,3,6]],\"sum\":[53467,1239,1357,4366]},\"Y\":{\"by\":[[0,0,0,0],[0,0,0,0],[20160,1,0,1],[1440,7,0,20],[0,0,0,0],[-16944,35,0,768],[-12024,35,0,2085],[-6394,21,0,3253],[-561,7,0,585],[-138,1,0,143]],\"sum\":[-14461,107,0,6855]},\"MASS\":68796,\"supports\":107,\"R\":11180,\"cap\":-1716}")throw Error(check);
const parity=parity24();if(JSON.stringify(parity)!=="{\"num\":4072,\"cell\":110,\"hist\":{\"2\":511,\"3\":1,\"4\":1,\"1,2\":1022,\"1,1,2\":1532,\"1,2,2\":1003,\"1,5\":1,\"1,1,3\":1},\"ins\":{\"2\":256,\"3\":510,\"4\":2283},\"pins\":70127,\"tot\":[4072,3049,3049,2538,4,2,2,1,3049,2026,2026,1515,4,2,2,1,3049,2026,2026,1515,4,2,2,1,2538,1515,1515,1004,4,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}")throw Error('parity');
console.log(JSON.stringify({mixed,parity}));