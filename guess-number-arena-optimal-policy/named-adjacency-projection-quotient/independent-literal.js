// Enumerate actual target words, using directed induced edge sets (not maximal blocks).
const Q=63,Q2=127,x=6;const fac=[1];for(let j=1;j<=10;j++)fac.push(fac[j-1]*j);
const pop=v=>{let n=0;while(v){v&=v-1;n++}return n};
const ch=(n,k)=>n>=k&&k>=0?fac[n]/fac[k]/fac[n-k]:0;
function sig(w,q){let p=0,order="",edges=[];for(let j=0;j<w.length;j++){const d=w[j];if(!(q>>d&1))continue;p|=1<<d;order+=d;if(j&&q>>w[j-1]&1)edges.push(10*w[j-1]+d)}edges.sort((a,b)=>a-b);const z=pop(p)-edges.length,base=p+":"+edges.join(",");return {p,z,u:base,o:base+"|"+order}}
const rows=[new Map(),new Map()];let worlds=0;
function record(w,k){worlds++;const a=sig(w,Q),b=sig(w,Q2);for(let mode=0;mode<2;mode++){let key=mode?a.o:a.u,ck=mode?b.o:b.u,row=rows[mode].get(key);if(!row){row={p:a.p,z:a.z,c:new Uint32Array(10),kids:new Map()};rows[mode].set(key,row)}row.c[k]++;row.kids.set(ck,b.p*11+b.z)}}
for(let k=0;k<=9;k++){const w=[];function gen(mask){if(w.length===k){record(w,k);return;}for(let d=0;d<10;d++)if(d!==k&&!(mask>>d&1)){w.push(d);gen(mask|1<<d);w.pop()}}gen(0)}
function count(q,p,z,k,mode){if(p>>k&1)return 0;const d=pop(p),a=10-pop(q)-(!(q>>k&1)?1:0),u=k-d;if(u<0||u>a)return 0;let f=1;for(let j=0;j<u;j++)f*=a-j;return f*(d?ch(u+1,z)*(mode?1:fac[z]):1)}
const result=[];for(let mode=0;mode<2;mode++){let checks=0,edgeChecks=0,incidences=0;for(const row of rows[mode].values()){for(let k=0;k<=9;k++){if(row.c[k]!==count(Q,row.p,row.z,k,mode))throw Error("mass");checks++;}
let got=new Map();for(const id of row.kids.values())got.set(id,(got.get(id)||0)+1);incidences+=row.kids.size;
let expected=new Map();function add(p,z,m){if(m>0&&Array.from({length:10},(_,k)=>count(Q2,p,z,k,mode)).some(c=>c>0))expected.set(p*11+z,m)}add(row.p,row.z,1);const p=row.p|1<<x,z=row.z;if(!row.p)add(p,1,1);else {add(p,z+1,mode?z+1:1);add(p,z,2*z);add(p,z-1,mode?z-1:z*(z-1));}
if(expected.size!==got.size||[...expected].some(([id,m])=>got.get(id)!==m))throw Error("transition");edgeChecks++}
result.push({mode,profiles:rows[mode].size,checks,edgeChecks,incidences})}console.log(JSON.stringify({worlds,result}));