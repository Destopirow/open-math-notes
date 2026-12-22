function audit214B(primitive,cut,sky,pins,ledger){
const {E,F,adjust,contracts,cap,Gl,rs,zeroGamma,ch}=new Function('sky','TAX',primitive+';return {E,F,adjust,contracts,cap,Gl,rs,zeroGamma,ch}') (sky,660000n);
const {T}=new Function('module',cut+';return {T}')({}), D=1000000n, gate=21430001000000n, max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b;
const groups=['1,1,1,1,2,3:0','1,1,1,1,2,3:1','1,1,1,1,2,3:2','1,1,1,1,2,3:3','1,1,1,2,4:0','1,1,1,2,4:2','1,1,1,2,4:4','1,1,2,5:1','1,2,2,4:2'],tied=['1,1,1,6:1','1,1,1,6:6','2,2,2,3:2','2,2,2,3:3'];
const keys=new Set(), hist=new Map, prim=new Map, cuts=new Map, zc=new Map;
function* partitions(total,lo=1){if(!total)yield [];else for(let v=lo;v<=total;v++)for(const suf of partitions(total-v,v))yield [v,...suf];}
for(const pt of partitions(9)){for(let e of new Set([...pt,0]))keys.add(pt.join()+':'+e);}
const dict=new Map(ledger.Y9Ledger);if(keys.size!==97||dict.size!==97||[...keys].some(k=>!dict.has(k)))throw Error('ledger coverage');
const inherited=[...keys].filter(k=>!groups.includes(k)&&!tied.includes(k)).map(k=>BigInt(dict.get(k))).reduce(max);
function profiles(pt){const padded=pt.concat(Array(10-pt.length).fill(0));return Array.from({length:10},(_,k)=>new Map([...new Set(padded)].map(e=>{
let avail=padded.slice(), H=Array(10).fill(0);avail.splice(avail.indexOf(e),1);
function subset(i,n,s){if(n===0){H[s]+=F[k];return;}for(;i<=9-n;i++)subset(i+1,n-1,s+avail[i]);}subset(0,k,0);
if(H.reduce((a,b)=>a+b)!==F[9]/F[9-k])throw Error('length mass');return [e,H];})));}
function* vectors(p,e){const a=Array(10).fill(0),b=Array(10);for(const v of p)a[v]++;a[e]--;b[9]=e;function* rec(i){if(i===9)yield b.slice();else for(let v=0;v<10;v++)if(a[v]){a[v]--;b[i]=v;yield*rec(i+1);a[v]++;}}yield*rec(0);}
function raw(H,a,j){
const idx=(a-1)*4+[0,3,2,1][j], id=idx+':'+H;
if(cuts.has(id))return cuts.get(id);
const n=H.reduce((x,y)=>x+y),W=H.reduce((v,h,k)=>v+h*F[9-k],0),{A,B,L,b}=T[idx];
if(!n)return 0;
let capacities=[0,0], layering=[0,0], v=0;
for(let k=0;k<=9;k++){v+=H[k];if(k===8)continue;const w=k===9?1:F[9-k]-F[8-k];capacities[0]+=w*Math.min(...A[k].map((x,i)=>x+i*v));capacities[1]+=w*Math.min(...B[k].map((x,i)=>x+i*(v- +(v===n))));}
for(let t=0;t<=b;t++)for(let opt=0;opt<=1;opt++){if(opt&&t===0)continue;let used=0;for(let k=0;k<=9;k++){let m=Math.min(H[k],Math.max(0,Math.min(n-opt,L[k][t])-used));used+=m;layering[opt]+=m*F[9-k];}}
const ans=Math.max(0,10*F[9-H.findIndex(Boolean)]-W,Math.min(capacities[0],layering[0])-W,Math.min(capacities[1],layering[1]));
cuts.set(id,ans);return ans;
}
function values(H,r,P,credit,needCut) {
const p=P[r], price=BigInt(p)*D, W=H.reduce((s,n,k)=>s+n*F[9-k],0), Wmid=H.slice(2,6).reduce((s,n,j)=>s+n*F[7-j],0), kmax=H.findLastIndex(Boolean);
if(kmax<0){if(needCut)throw Error('unexpected empty label');return [-price,-price,-price];}
let signed=-price, rawstop=-price;
for(let k=0;k<10;k++)if(H[k]){const w=BigInt(F[9-k]);let v=10n*w*D-BigInt(W)*D-price;rawstop=max(v,rawstop);signed=max(signed,v-(k<=1?660000n*w:0n)+240000n*(BigInt(Wmid)-(k>=2&&k<=5?w:0n)));}
let local=rawstop,joint=rawstop;
for(let a=1;a<=9;a++)for(let m=0;m<4;m++){
let mass=0n;for(let k=0;k<10;k++)if(H[k]){
const n=H[k], id=[k,r,p,n,a,m].join();let val=prim.get(id);
if(val===undefined){val=min(adjust(k,r,p,n),min(E.value(k,9,p,n,a),contracts(E,k,9,p,n,a,m)));prim.set(id,val);}mass+=val;}
const f=Math.min(a,kmax),g=a===1?1+Math.min(1,kmax):Math.max(...Array.from({length:a-1},(_,i)=>(Math.min(kmax,i+1)+1)*(1+Math.max(0,f-i-1)))), fan=[a+1,g,1+f,rs[kmax][a].length][m], G=BigInt(Gl[a]),C=BigInt(cap(-1,1<<9,1+ +(a===9)));
let h=0,w0=0;if(m===1){h=1;for(let i=0;i<=kmax-f;i++)w0+=F[9-f]/F[9-f-i];}else if(m===2&&kmax<=a){h=1;w0=ch(a,kmax);}else if(m===3&&kmax>=2&&kmax<=a){h=rs[kmax][a].filter(x=>x===kmax-1).length;w0=a-kmax+1;}
let rebate=(price*BigInt(Math.min(fan,Gl[a]))+G-1n)/G;
if(h){let hg=min(BigInt(h)*C,BigInt(w0)*G);const den=G*C;rebate=min(rebate,(price*(BigInt(fan-h)*C+hg)+den-1n)/den);}
let costed=mass-price+rebate;signed=max(signed,costed);
let mshort=m===0?([1,2,3,4].filter(i=>i*(i-1)/2<=a).at(-1)):m===3?1:2;
let short=a===9?0:r===0?362880+40320*Math.min(credit,mshort-1):40320*Math.min(credit,mshort);
let next=costed+660000n*BigInt(short);local=max(local,next);
if(needCut){calls++;joint=max(joint,min(next,BigInt(raw(H,a,m))*D-price));}
}
return [signed,local,joint];}
let calls=0,per={},base=[],meet=[],physical=0,tiedPhysical=0,tiedPeak=0n;
for(const g of groups.concat(tied)){
const [str,last]=g.split(':'),pt=str.split(',').map(Number),e9=+last,p=pins.find(x=>x.pt.join()===str&&x.e9===e9).P,C=D*BigInt(p.reduce((x,y)=>x+y));
const H0=profiles(pt), isT=tied.includes(g);per[g]=[0,'0'];let top=0n;
for(const pre of vectors(pt.concat(Array(10-pt.length).fill(0)),e9)){
if(isT)tiedPhysical++;else physical++;
const count=Array(10).fill(0);for(let d=0;d<10;d++)if(d!==1)count[pre[d]]++;
const HH=Array.from({length:10},(_,r)=>pre.map((v,k)=>H0[k].get(v)[r]));
let q=C,lr=C;for(let r=0;r<10;r++){const out=values(HH[r],r,p,count[r],false);q+=out[0];lr+=out[1];}
const gamma=Math.min(685440,362880+40320*count.reduce((s,n,i)=>s+Math.min(n,i===0?3:4),0));
let c=660000n*BigInt(gamma);
if(q+c>=21520423000000n){const mask=pre.reduce((m,x,i)=>x===0?m|(1<<i):m,0);if(!zc.has(mask))zc.set(mask,zeroGamma(9,mask).max);c=60000n*BigInt(Math.min(11*gamma,zc.get(mask)+count.slice(1).reduce((s,n)=>s+Math.min(n,4)*443520,0)));}
const u=min(q+c,lr);top=max(top,u);
if(u<gate)continue;
if(isT)throw Error('tied activation');
base.push({pt,e9,pre,u:String(u)});
let M=C;for(let r=0;r<10;r++)M+=values(HH[r],r,p,count[r],true)[2];
const b=min(q+c,M);meet.push({pt,e9,pre,u:String(b)});
per[g][0]++;per[g][1]=String(max(BigInt(per[g][1]),b));
}
if(isT)tiedPeak=max(tiedPeak,top);
}
return {calls,physical,tiedPhysical,tiedPeak:String(tiedPeak),inherited:String(inherited),per,base,meet};
}
// Usage: node this.js SIGNED CUT SKY1 SKY2 SKY3 Y9_LEDGER [output.json]
// Use exact team-math Git blobs indicated in the companion audit; no external runtime.
const fs=require('node:fs');
const paths=process.argv.slice(2);
if(paths.length<6||paths.length>7)throw Error('six pinned math inputs required');
const [s,c,...data]=paths.slice(0,6).map(p=>fs.readFileSync(p,'utf8'));
const j=s.lastIndexOf('const fun=');
const {full,sky,pins}=new Function('require','process',s.slice(0,j)+';return {full,sky,pins};')(()=>({readFileSync:i=>data[+i]}),{argv:['node','clean','0','1','2']});
const out=audit214B(full.slice(0,full.indexOf('function prep')),c,sky,pins,JSON.parse(data[3]));
if(paths[6])fs.writeFileSync(paths[6],JSON.stringify(out));
console.log(JSON.stringify({...out,base:out.base.length,meet:out.meet.length}));
