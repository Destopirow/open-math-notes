// Author certificate: rank-six negative nonzero-XOR beta8 templates.
// Reuses the acknowledged pinned 16-site ordinary selector / marked full-span kernel.
// node verify.cjs rank4    ;    node verify.cjs rank3
'use strict';
const xs=[0,1,2,3,4,5,6,7],B0=[0,1,2,4,8,16,32,63];
function parity(x){x^=x>>4;x^=x>>2;x^=x>>1;return x&1}
const W=xs.map(j=>xs.map(x=>1-2*parity(x&j))),wal=a=>W.map(r=>r.reduce((s,t,i)=>s+t*a[i],0));
const lin=[];for(let a=1;a<8;a++)for(let b=1;b<8;b++)if(b!==a)for(let c=1;c<8;c++)if(c!==a&&c!==b&&c!==(a^b))lin.push(xs.map(j=>((j&1)?a:0)^((j&2)?b:0)^((j&4)?c:0)));
function weak(n,k,fn){const z=Array(k).fill(0);function rec(i,s){if(i===k-1){z[i]=s;fn(z);return}for(let j=0;j<=s;j++){z[i]=j;rec(i+1,s-j)}}rec(0,n)}
const orbit=new Map(),canon=h=>{const key=h.join('');if(!orbit.has(key)){let set=new Set(lin.map(l=>l.map(x=>h[x]).join('')));let v=[...set].sort()[0];for(const k of set)orbit.set(k,v)}return orbit.get(key)};


const ORDS={"10010114":4868,"10010132":514,"10011221":470,"11111111":274,"20000222":1071,"20001113":471,"20021111":336,"30010112":363,"40001111":2901,"00020222":1022,"00021113":431,"00041111":2711,"00111122":498};
const W8=a=>{let q=a.slice();for(let k=1;k<8;k*=2)for(let j=0;j<8;j+=2*k)for(let i=j;i<j+k;i++){let z=q[i],t=q[i+k];q[i]=z+t;q[i+k]=z-t}return q};
const convD=(c,b)=>b===4?1-c:b===-4?3+c:(3-c)/2;
const chooseSplit=(hh)=>{let best=null;for(let l=1;l<16;l++){const h=31-Math.clz32(l),low=(1<<h)-1,H=Array(16).fill(0);for(let x=0;x<16;x++){const nz=(x>>h)&1,y=nz?x^l:x;const j=(y&low)|((y>>(h+1))<<h);H[j+8*nz]=+hh[x]}let proj=xs.map(i=>H[i]+H[i+8]);let key=canon(proj),n=ORDS[key];if(!best||n<best.n)best={l,H,proj,key,n}}return best};
// Weak compositions on the quotient by one line; lift all C differences and infer D exactly.
function ordinary16(hh,visit){
const {l,H,proj}=chooseSplit(hh),b=W8(proj),b1=W8(xs.map(i=>H[i]-H[i+8]));let coarse=0,splits=0,n=0;
weak(15,8,c=>{const C=W8(c),D=C.map((x,i)=>i?convD(x,b[i]):14),d=W8(D).map(x=>x/8);
if(!d.every(x=>x>=0&&Number.isInteger(x)))return;coarse++;
const m=Array(8);function lift(i){if(i<8){for(let v=-c[i];v<=c[i];v+=2){m[i]=v;lift(i+1)}return}splits++;
const ch=W8(m),dt=W8(ch.map((x,j)=>convD(x,b1[j])));for(let j=0;j<8;j++){if(Math.abs(dt[j])>8*d[j]||(8*d[j]+dt[j])%16!==0)return}n++;if(visit){const C16=c.map((v,j)=>(v+m[j])/2).concat(c.map((v,j)=>(v-m[j])/2));const D16=d.map((v,j)=>(v+dt[j]/8)/2).concat(d.map((v,j)=>(v-dt[j]/8)/2));visit(C16,D16,H)}}lift(0)
});return {l,coarse,splits,n}}

function wh(a){for(let n=1;n<a.length;n*=2)for(let i=0;i<a.length;i+=2*n)for(let j=i;j<i+n;j++){let x=a[j],y=a[j+n];a[j]=x+y;a[j+n]=x-y}return a}
const aug=(B)=>{let out=[];for(const t of [-1,1])for(let p=-15;p<=15;p+=2)for(let q=-14;q<=14;q+=2)if((2+2*t*B)*p+(4+t*B)*q===6)out.push([p,q,t]);return out};
// Check all occupied locations of the single negative mark. Invert P from Q without dropping any Fourier mode.
function marked4(key){let markCases=[],qtests=0,possible=[],first=null;const Bmax=6,st=aug(Bmax);
const ord=ordinary16(key,(c,d,H)=>{if(!first){first=H.slice();let bh=wh(H.slice());for(let n=0;n<16;n++)if(H[n])for(const [p,q,t] of st){let num=bh.map((b,h)=>t*(b-2*(1-2*parity(h&n))));markCases.push({n,p,q,t,num});}}
 const g={};for(const a of markCases)(g[a.q]??=[]).push(a);let s=Array(16),ss=d.slice();ss[16]=0;for(let i=15;i>=0;i--)ss[i]+=ss[i+1];const hh=Array(16),ph=Array(16);
 for(const q0 in g){let delta=(14-Number(q0))/2;function cv(i,k){if(i<16){for(let m=Math.max(0,k-ss[i+1]);m<=Math.min(k,d[i]);m++){s[i]=d[i]-2*m;cv(i+1,k-m)}return}
 qtests++;for(let j=0;j<16;j++)hh[j]=s[j];wh(hh);
 loop:for(const a of g[q0]){for(let h=0;h<16;h++){let u=a.num[h],p=(6-(4+u)*hh[h])/(2+2*u);if(!Number.isInteger(p)||!(p%2)||Math.abs(p)>15)continue loop;ph[h]=p}wh(ph);for(let h=0;h<16;h++){let x=ph[h];if(Math.abs(x)>16*c[h]||(16*c[h]-x)%32)continue loop}possible.push({n:a.n,p:a.p,q:a.q,t:a.t,H:first,c:c.slice(),d:d.slice(),P:ph.map(y=>y/16),Q:s.slice()})}
 }cv(0,delta)}});
 return {ord,qtests,possible,marks:first?first.map((v,j)=>v?j:-1).filter(j=>j>=0):null}}


function ord3(key,e,regs,visit){const H=[...key].map(Number),bh=W8(H),b1=bh.map(x=>e?-x:x);
let pops=new Map();for(const r of regs){const c0=r.C[0],d0=r.D[0];if(!pops.has(c0))pops.set(c0,new Map());if(!pops.get(c0).has(d0))pops.get(c0).set(d0,[]);pops.get(c0).get(d0).push(r)}
let count=0,coarse=0,splits=0;weak(15,8,(c)=>{const ch=W8(c),D=ch.map((x,j)=>j?convD(x,bh[j]):14),d=W8(D).map(x=>x/8);if(!d.every(x=>x>=0&&Number.isInteger(x)))return;coarse++;let m=Array(8),fd=Array(8),buf=Array(8);
function rec(i,sm){if(i<8){for(let k=0;k<=c[i];k++){m[i]=2*k-c[i];rec(i+1,sm+k)}return}const choices=pops.get(sm);if(!choices)return;splits++;for(let j=0;j<8;j++)buf[j]=m[j];wh(buf);fd[0]=0;for(let j=1;j<8;j++)fd[j]=convD(buf[j],b1[j]);wh(fd); // now 8 times Ddiff without its DC term
for(const [d0,rr] of choices){const dc=2*d0-14;if((4+2*b1[0])*(2*sm-15)+(8+b1[0])*dc!==12)continue;
let ok=true;for(let j=0;j<8;j++){const a=fd[j]+dc;if(Math.abs(a)>8*d[j]||(8*d[j]+a)%16!==0){ok=false;break}}if(!ok)continue;count++;
if(visit){const cc=c.map((v,j)=>(v+m[j])/2).concat(c.map((v,j)=>(v-m[j])/2)),dd=d.map((v,j)=>(8*v+fd[j]+dc)/16).concat(d.map((v,j)=>(8*v-fd[j]-dc)/16));visit(cc,dd,rr)}
}}
rec(0,0)});return {coarse,splits,count}}

function registers(){const out=[];for(let v of [0,1])for(let c0=1;c0<15;c0++)for(let d0=1;d0<14;d0++){
const C=[c0,15-c0],D=[d0,14-d0];if(C.some((c,i)=>4*(c+2*D[i])+8*(2*C[i^v]+D[i^v])!==256+12*+(i===0)))continue;
for(let tau of [-1,1])for(let p0=-C[0];p0<=C[0];p0+=2)for(let p1=-C[1];p1<=C[1];p1+=2)for(let q0=-D[0];q0<=D[0];q0+=2)for(let q1=-D[1];q1<=D[1];q1+=2){const p=[p0,p1],q=[q0,q1];if(p.every((x,i)=>2*(x+2*q[i])+6*tau*(2*p[i^v]+q[i^v])===6*+(i===0)))out.push({B:6,C,D,p,q,v,tau})}
}return out}
function solve3(key,e,rr,keep=false,root=false){let orig=[...key].map(Number),hh=Array(16).fill(0);for(let j=0;j<8;j++)hh[j+8*e]=orig[j];const bh=wh(hh.slice()),admiss=new Map(),stats={transforms:0,trials:0},cnt=Array(2).fill(0);
const transforms=new Map();for(let n=0;n<(root?1:8);n++)if(n<0||orig[n])for(const t of [-1,1]){const a=bh.map((x,h)=>t*(x-(n<0?0:2*(1-2*parity(h&(n+8*e))))));transforms.set(n+','+t,a.map(u=>Array.from({length:29},(_,i)=>{const x=(6-(4+u)*(i-14))/(2+2*u);return Number.isInteger(x)&&x%2&&Math.abs(x)<=15?x:99})))}
const ord=ord3(key,e,rr,(c,d,rs)=>{const jobs=new Map();for(const r of rs)for(let n=0;n<(root?1:8);n++){if((r.B===8)!==(n===-1)||n>=0&&!orig[n])continue;
let id=[r.B,r.C,r.D,r.p,r.q,r.tau,n].join('/');if(!keep&&admiss.has(id))continue;
let k=r.q.join(','),list=jobs.get(k);if(!list){list=[];jobs.set(k,list)}list.push({id,n,b:transforms.get(n+','+r.tau),p0:r.p[0],p1:r.p[1],r})}
function local(D,q){let out=[],u=Array(8),ss=[...D,0];for(let i=7;i>=0;i--)ss[i]+=ss[i+1];function f(i,k){if(i===8){out.push(wh(u.slice()));return}for(let z=Math.max(0,k-ss[i+1]);z<=Math.min(k,D[i]);z++){u[i]=D[i]-2*z;f(i+1,k-z)}}f(0,(ss[0]-q)/2);return out}
const qm=new Map(),pbuf=Array(16),qbuf=Array(16);for(const [k,list] of jobs){const [q0,q1]=k.split(',').map(Number);let l=qm.get('l'+q0),v=qm.get('r'+q1);if(!l)qm.set('l'+q0,l=local(d.slice(0,8),q0));if(!v)qm.set('r'+q1,v=local(d.slice(8),q1));for(const a of l)for(const b of v){stats.transforms++;for(let j=0;j<8;j++){qbuf[j]=a[j]+b[j];qbuf[j+8]=a[j]-b[j]}
loop:for(const job of list){if(!keep&&job.hit)continue;stats.trials++;for(let j=0;j<16;j++){const x=job.b[j][qbuf[j]+14];if(x===99)continue loop;pbuf[j]=x}
if(pbuf[0]!==job.p0+job.p1||pbuf[8]!==job.p0-job.p1)continue;wh(pbuf);for(let j=0;j<16;j++)if(Math.abs(pbuf[j])>16*c[j]||(16*c[j]-pbuf[j])%32)continue loop;
job.hit=true;if(keep)admiss.set(admiss.size,{r:job.r,n:job.n,c:c.slice(),d:d.slice(),P:pbuf.map(x=>x/16),Q:wh(qbuf.slice()).map(x=>x/16)});else admiss.set(job.id,{r:job.r,n:job.n});cnt[+(job.r.B===8)]++ }
}}});return{ord,stats,cnt,admiss:[...admiss.values()]}}


function fullRegisters(){let out=[];for(let v of [0,1])for(let a of [0,1])for(let c=1;c<15;c++){let C=[c,15-c],D=C.map(x=>22-2*x);if(D.some(x=>x<=0))continue;for(let p0=-c;p0<=c;p0+=2)for(let q0=-D[0];q0<=D[0];q0+=2){let p=[p0,1-p0],q=[q0,-8-q0];if(Math.abs(p[1])>C[1]||Math.abs(q[1])>D[1])continue;if(p.every((_,j)=>2*(p[j^a]+2*q[j^a]-3*+((j^a)===0))-6*(2*p[j^v]+q[j^v])===0))out.push({C,D,p,q,v,am:2*a,tau:-1,B:6})}}return out}
function elim4(ws,rows){
let stats={records:ws.length,registrations:rows.length,dSplits:0,pSplits:0,cOptions:0,terminal:0},witness=[];
for(let z of ws){const{c,d,P,Q,H,n}=z, bh=wh(H.slice()),sb=bh.map((x,j)=>x-2*(1-2*parity(j&n)));
for(const r of rows){const t=r.tau*(1-2*((r.v^(r.am>>1))&1)),dp=d.map((v,j)=>(v+Q[j])/2),dm=d.map((v,j)=>(v-Q[j])/2),p0=Array(16),d0=Array(16),q0=Array(16),c0=Array(16),capP=[...dp,0],capM=[...dm,0];
for(let j=15;j>=0;j--){capP[j]+=capP[j+1];capM[j]+=capM[j+1]}function fill(j,u,v){if(j<16){for(let a=Math.max(0,u-capP[j+1]);a<=Math.min(u,dp[j]);a++)for(let b=Math.max(0,v-capM[j+1]);b<=Math.min(v,dm[j]);b++){d0[j]=a+b;q0[j]=a-b;fill(j+1,u-a,v-b)}return}
stats.dSplits++;const qh=wh(q0.map((v,j)=>2*v-Q[j])),ph=qh.map((v,h)=>(6-(4+t*sb[h])*v)/(2+2*t*sb[h]));if(ph.some(x=>!Number.isInteger(x)))return;wh(ph);
for(let h=0;h<16;h++){const k=(16*P[h]+ph[h])/32;if(!Number.isInteger(k)||Math.abs(k)+Math.abs(P[h]-k)>c[h])return;p0[h]=k}if(p0.reduce((s,x)=>s+x,0)!==r.p[0])return;stats.pSplits++;function cs(j,cnt){if(j<16){for(let a=Math.abs(p0[j]);a<=Math.min(cnt,c[j]-Math.abs(P[j]-p0[j]));a+=2){c0[j]=a;cs(j+1,cnt-a)}return}if(cnt)return;stats.cOptions++;const zh=wh(c0.map((v,i)=>2*(2*v-c[i])+2*d0[i]-d[i]));if(zh.some((x,k)=>x*bh[k]!==0))return;stats.terminal++;witness.push({z,r,c0:c0.slice(),d0:d0.slice(),p0:p0.slice(),q0:q0.slice()})}
cs(0,r.C[0])}
fill(0,(r.D[0]+r.q[0])/2,(r.D[0]-r.q[0])/2)}}
return {stats,witness}}
const originals={six:[0,1,2,4,8,15,16,16],four:[0,1,2,3,16,20,24,28]};
function geoms(kind){const beta=originals[kind],out=[];
for(let u=1;u<32;u++)for(let v=u+1;v<32;v++)if((u^v)>v){let bas=[],span=new Set([0]);for(let h=1;h<32;h++)if(!parity(h&u)&&!parity(h&v)&&!span.has(h)){bas.push(h);span=new Set([...span,...[...span].map(x=>x^h)])}const proj=x=>bas.reduce((s,h,i)=>s+(parity(h&x)<<i),0);if(bas.length!==3)throw Error('L');
let b=beta.map(proj),hist=Array(8).fill(0);b.forEach(j=>hist[j]++);let key=canon(hist); // mark 0 by genuine affine normalization (outer v=1 only)
const shapes=[];for(let bit of [1,2,3]){let h=0;while(parity(h&u)+2*parity(h&v)!==bit)h++;
let raw=Array(8).fill(0);for(let j=0;j<8;j++)raw[b[j]]+=1-2*parity(h&beta[j]);
let ks=new Set();for(const a of lin)if(a.map(x=>hist[x]).join('')===key)for(let t=0;t<8;t++){const diff=a.map((x,j)=>raw[x]*(1-2*parity(j&t))); // mark at physical 0 also anchored at new bit zero by outside lift
ks.add(diff.join(','))}shapes.push([...ks].sort()[0]);}out.push({u,v,key,gs:[...new Set(shapes)].sort()})}return out}

function invlift(w,g,summarize=true){
const idx=[0,1,2,3,4,5,6,7],gs=g.slice();gs[0]-=2;const hs=W8(gs);if(hs.some(x=>![2,-2,6,-6].includes(x)))throw Error('bad signed odd-bit spectrum');
const inv=W8(hs.map(x=>6/x)); // N_other = -s*tau * (inv * W_small)/24
const cost=b=>idx.reduce((q,x)=>q*(1+w.c[b+x])*(1+w.d[b+x]),1);
const base=cost(0)<=cost(8)?0:8,other=8-base,order=idx.slice().sort((a,b)=>w.c[other+a]+w.d[other+a]-w.c[other+b]-w.d[other+b]);
const p1=Array(8),q1=Array(8),p2=Array(8),q2=Array(8),wantW=Array(8),wantN=Array(8),M=Array(8),N=Array(8);
let tried=0,signed=0,feasible=[],seen=new Set();
function ordinary(b,pp,qq,a,k,action){const t=Array(8),z=Array(8);function run(x){if(x<8){const j=b+x,c=w.c[j],d=w.d[j],P=w.P[j],Q=w.Q[j];for(let c0=Math.abs((P+pp[x])/2);c0<=c-Math.abs((P-pp[x])/2);c0+=2)for(let d0=Math.abs((Q+qq[x])/2);d0<=d-Math.abs((Q-qq[x])/2);d0+=2){const cx=2*c0-c,dx=2*d0-d;t[x]=cx+2*dx;z[x]=2*cx+dx;if(run(x+1))return true}return false}
let f=idx.map(i=>idx.reduce((sum,j)=>sum+g[i^j]*z[j],0)),q=t.map((v,i)=>3*k*+(b+i===0)-a*v);return action(f,q)}
return run(0)}
function orient(x){if(x<8){let b=base+x;for(let p=-w.c[b];p<=w.c[b];p+=2)for(let q=-w.d[b];q<=w.d[b];q+=2){p1[x]=p;q1[x]=q;M[x]=p+2*q-3*+(b===0);N[x]=2*p+q;orient(x+1)}return}tried++;
for(const j of order){let y=0,n=0;for(let i=0;i<8;i++){y+=gs[j^i]*N[i];n+=inv[j^i]*M[i]}if(y%2||n%24)return;wantW[j]=-y/2;wantN[j]=-n/24;}
pick:for(const s of [-1,1]){let h=s*w.r.tau;for(const j of order){const b=other+j,m=h*wantW[j]+3*+(b===0),n=h*wantN[j],p=(2*n-m)/3,q=(2*m-n)/3;if(!Number.isInteger(p)||!Number.isInteger(q)||Math.abs(p)>w.c[b]||Math.abs(q)>w.d[b]||(w.c[b]-p)%2||(w.d[b]-q)%2)continue pick;p2[j]=p;q2[j]=q}
signed++;for(const a of [0,4])for(const k of [-4,0,4]){if(a===4&&(s<0||k<0)||seen.has([a,s,k].join()))continue;
const keys=new Set();ordinary(base,p1,q1,a,k,(f,d)=>{keys.add(f.concat(d).join(','));return false});
if(ordinary(other,p2,q2,a,k,(f,d)=>keys.has(d.concat(f).join(',')))){seen.add([a,s,k].join());feasible.push([a,s,k])}}
}}
orient(0);return {tried,signed,feasible}}

function run4(){const records=['0000001100111111','1000000101111110'].flatMap(k=>marked4(k).possible),regs=fullRegisters();const {stats}=elim4(records,regs);
if([stats.records,stats.registrations,stats.dSplits,stats.pSplits,stats.cOptions,stats.terminal].join()!=='64,8,16224,640,520,0')throw Error('h1 comparison');return stats;}
const samples={"10011221":["1,0,0,-1,-1,-2,-2,1","1,0,0,-1,-1,-2,0,-1"],"20000222":["0,0,0,0,0,-2,-2,0"],"20021111":["0,0,0,-2,-1,-1,-1,1","2,0,0,-2,-1,-1,-1,-1"]};
function run3(){const regs=registers(),shapes={six:geoms('six'),four:geoms('four')},keys=new Set();weak(8,8,z=>{if(W8(z).slice(1).every(x=>x%4===0&&Math.abs(x)<=4))keys.add(canon(z))});
if(regs.length!==21||keys.size!==13||Object.values(shapes).some(a=>a.length!==155))throw Error('bank/geometry');const rooted=new Set(Object.values(shapes).flat().map(z=>z.key)),rows=[],ws={};
for(const e of [0,1])for(const k of [...(e?rooted:keys)].sort()){
const q=solve3(k,e,regs.filter(r=>r.v===e),true,!!e);rows.push({e,k,ordinary:q.ord.count,matched:q.admiss.length});
if(!e&&q.admiss.length)throw Error('v=0 match');if(e)ws[k]=q.admiss;
for(const w of q.admiss)if(!e||w.n!==0||w.r.C.join()!=='7,8'||w.r.D.join()!=='2,12'||w.r.p.join()!=='-1,0'||w.r.q.join()!=='2,0')throw Error('unexpected survivor');}
if(rows.length!==22||Object.values(ws).flat().length!==608||Object.entries(ws).some(([k,a])=>a.length!==({'20000222':240,'10011221':128,'20021111':240}[k]||0)))throw Error('16-site census');
const tests={},geometries={};for(const[kind,a]of Object.entries(shapes)){let cnt=0,uses={};for(const z of a){if(!ws[z.key].length)continue;
const choice=samples[z.key].find(c=>z.gs.includes(c));if(!choice)throw Error('missing actual bit');const id=z.key+'/'+choice;uses[id]=(uses[id]||0)+1;cnt++;
if(!tests[id]){let sum=[0,0,0],g=choice.split(',').map(Number);for(const w of ws[z.key]){const v=invlift(w,g);sum[0]+=v.tried;sum[1]+=v.signed;sum[2]+=v.feasible.length}
if(sum[2])throw Error('lift found');tests[id]={coarse:ws[z.key].length,smallSignedChoices:sum[0],integralSignedOrientations:sum[1],feasible:sum[2]}}}
geometries[kind]={total:a.length,reaching32:cnt,uses}}
if(geometries.six.reaching32!==60||geometries.four.reaching32!==99||Object.keys(tests).length!==5)throw Error('coverage');return {registers:21,rows,geometries,tests};}
if(typeof module!=='undefined'){module.exports={run4,run3,registers,fullRegisters};if(require.main===module){const key=process.argv[2];if(!['rank4','rank3'].includes(key))throw Error('Use: node verify.cjs rank4  or  node verify.cjs rank3');console.log(JSON.stringify(key==='rank4'?run4():run3(),null,2));}}
