// Rank-six physical template certificate; no external packages or files.
// Run: node verify.cjs negative  ;  node verify.cjs positive
'use strict';
const xs=[0,1,2,3,4,5,6,7],B0=[0,1,2,4,8,16,32,63];
function parity(x){x^=x>>4;x^=x>>2;x^=x>>1;return x&1}
const W=xs.map(j=>xs.map(x=>1-2*parity(x&j))),wal=a=>W.map(r=>r.reduce((s,t,i)=>s+t*a[i],0));
const lin=[];for(let a=1;a<8;a++)for(let b=1;b<8;b++)if(b!==a)for(let c=1;c<8;c++)if(c!==a&&c!==b&&c!==(a^b))lin.push(xs.map(j=>((j&1)?a:0)^((j&2)?b:0)^((j&4)?c:0)));
function weak(n,k,fn){const z=Array(k).fill(0);function rec(i,s){if(i===k-1){z[i]=s;fn(z);return}for(let j=0;j<=s;j++){z[i]=j;rec(i+1,s-j)}}rec(0,n)}
const orbit=new Map(),canon=h=>{const key=h.join('');if(!orbit.has(key)){let set=new Set(lin.map(l=>l.map(x=>h[x]).join('')));let v=[...set].sort()[0];for(const k of set)orbit.set(k,v)}return orbit.get(key)};

function geometricInputs(){
 const raw={};const G=Array.from({length:64},(_,i)=>i);let planes=0;
 for(let u=1;u<64;u++)for(let v=u+1;v<64;v++)if((u^v)>v){
  planes++;let span=new Set([0]),bas=[];
  for(const h of G)if(!parity(h&u)&&!parity(h&v)&&!span.has(h)){bas.push(h);span=new Set([...span,...[...span].map(x=>x^h)])}
  if(bas.length!==4)throw Error('plane annihilator');const pos=B0.map(x=>bas.reduce((s,h,i)=>s+(parity(h&x)<<i),0));
  for(let off=0;off<16;off++){let H=Array(16).fill(0);for(const x of pos)H[x^off]++;let key=H.join('');if(!raw[key])raw[key]={count:0};raw[key].count++}
 }
 if(planes!==651)throw Error('plane census');return raw;
}
function orbits4(raw){
let G=Array.from({length:16},(_,i)=>i),gl=[];for(let a=1;a<16;a++)for(let b=1;b<16;b++)if(a!==b)for(let c=1;c<16;c++)if(![a,b,a^b].includes(c))for(let d=1;d<16;d++)if(![a,b,c,a^b,a^c,b^c,a^b^c].includes(d))gl.push(G.map(x=>((x&1)?a:0)^((x&2)?b:0)^((x&4)?c:0)^((x&8)?d:0)));
if(gl.length!==20160)throw Error('GL4');const covered=new Map(),out={};for(const [h,r] of Object.entries(raw)){if(!covered.has(h)){let set=new Set(gl.map(f=>f.map(i=>h[i]).join(''))),k=[...set].sort()[0];for(const s of set)covered.set(s,k);out[k]={key:k,raw:0,count:0}}
const v=out[covered.get(h)];v.raw++;v.count+=r.count}return Object.values(out).sort((a,b)=>a.key.localeCompare(b.key))}

// Performance hints choose one nonzero direction to split each 16-site problem.
// Any nonzero direction gives the same complete search; these weights do not prune anything.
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

function gl4(){let a=[],G=Array.from({length:16},(_,i)=>i);for(let u=1;u<16;u++)for(let v=1;v<16;v++)if(u!==v)for(let w=1;w<16;w++)if(![u,v,u^v].includes(w))for(let z=1;z<16;z++)if(![u,v,w,u^v,u^w,v^w,u^v^w].includes(z))a.push(G.map(x=>((x&1)?u:0)^((x&2)?v:0)^((x&4)?w:0)^((x&8)?z:0)));return a}
function translationCheck(ws){const reps=new Map(ws.map(w=>[w.H.join('')+'/'+w.n,w])),gl=gl4(),S=new Set();for(const w of reps.values())for(const L of gl){let n=L.indexOf(w.n);S.add(L.map(x=>w.H[x]).join('')+'/'+n)}let table=[];for(const w of reps.values()){let pass=[];for(let off=0;off<16;off++)if(S.has(w.H.map((_,j)=>w.H[j^off]).join('')+'/'+(w.n^off)))pass.push(off);table.push(pass)}return {markedOrbits:S.size,total:reps.size,table}}
function splitInside(w){const {c,d,H}=w,b=wh(H.slice());let candidates=0,ordinary=0,c1=Array(16);function rec(i){if(i<16){for(let k=0;k<=c[i];k++){c1[i]=k;rec(i+1)}return}candidates++;const ch=wh(c1.slice()),d1=wh(ch.map((x,h)=>((h===0?256:0)-(4+2*b[h])*x)/(8+b[h])));
if(d1.every((x,j)=>x%16===0&&x>=0&&x<=16*d[j]))ordinary++;}rec(0);return [candidates,ordinary]}
function negative(){const src=orbits4(geometricInputs()),w=[],rows=[];for(const u of src){const z=marked4(u.key);w.push(...z.possible);rows.push({stencil:u.key,planeOffsets:u.count,line:z.ord.l,ordinary:z.ord.n,qSplits:z.qtests,matched:z.possible.length});}
const shifts=translationCheck(w),splits=w.map(splitInside).reduce((a,r)=>[a[0]+r[0],a[1]+r[1]],[0,0]),sums=rows.reduce((a,r)=>[a[0]+r.ordinary,a[1]+r.qSplits,a[2]+r.matched],[0,0,0]);
if(sums.join()!=='1574,1861226,64'||w.some(v=>v.p!==1||v.q!==-8||v.t!==-1||v.H.some(y=>y>1))||splits.join()!=='355328,0'||shifts.total!==8||shifts.table.some(a=>a.length!==8))throw Error('negative terminal');
return {sums,rows,markedRepresentatives:shifts.total,markedOrbitSize:shifts.markedOrbits,survivingShiftCounts:shifts.table.map(a=>a.length),insideSectorSplits:splits};
}
// Coarse (8 sites) then prescribed outer-bit C split, fixing the outer D contrast by its actual population.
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
for(let tau of [-1,1])for(let p0=-C[0];p0<=C[0];p0+=2)for(let p1=-C[1];p1<=C[1];p1+=2)for(let q0=-D[0];q0<=D[0];q0+=2)for(let q1=-D[1];q1<=D[1];q1+=2){const p=[p0,p1],q=[q0,q1];if(p.every((x,i)=>2*(x+2*q[i])+8*tau*(2*p[i^v]+q[i^v])===6*+(i===0)))out.push({B:8,C,D,p,q,v,tau})}
}return out}
function solve3(key,e,rr,keep=false){let orig=[...key].map(Number),hh=Array(16).fill(0);for(let j=0;j<8;j++)hh[j+8*e]=orig[j];const bh=wh(hh.slice()),admiss=new Map(),stats={transforms:0,trials:0},cnt=Array(2).fill(0);
const transforms=new Map();for(let n=-1;n<=-1;n++)if(n<0||orig[n])for(const t of [-1,1]){const a=bh.map((x,h)=>t*(x-(n<0?0:2*(1-2*parity(h&(n+8*e))))));transforms.set(n+','+t,a.map(u=>Array.from({length:29},(_,i)=>{const x=(6-(4+u)*(i-14))/(2+2*u);return Number.isInteger(x)&&x%2&&Math.abs(x)<=15?x:99})))}
const ord=ord3(key,e,rr,(c,d,rs)=>{const jobs=new Map();for(const r of rs)for(let n=-1;n<=-1;n++){if((r.B===8)!==(n===-1)||n>=0&&!orig[n])continue;
let id=[r.B,r.C,r.D,r.p,r.q,r.tau,n].join('/');if(!keep&&admiss.has(id))continue;
let k=r.q.join(','),list=jobs.get(k);if(!list){list=[];jobs.set(k,list)}list.push({id,n,b:transforms.get(n+','+r.tau),p0:r.p[0],p1:r.p[1],r})}
function local(D,q){let out=[],u=Array(8),ss=[...D,0];for(let i=7;i>=0;i--)ss[i]+=ss[i+1];function f(i,k){if(i===8){out.push(wh(u.slice()));return}for(let z=Math.max(0,k-ss[i+1]);z<=Math.min(k,D[i]);z++){u[i]=D[i]-2*z;f(i+1,k-z)}}f(0,(ss[0]-q)/2);return out}
const qm=new Map(),pbuf=Array(16),qbuf=Array(16);for(const [k,list] of jobs){const [q0,q1]=k.split(',').map(Number);let l=qm.get('l'+q0),v=qm.get('r'+q1);if(!l)qm.set('l'+q0,l=local(d.slice(0,8),q0));if(!v)qm.set('r'+q1,v=local(d.slice(8),q1));for(const a of l)for(const b of v){stats.transforms++;for(let j=0;j<8;j++){qbuf[j]=a[j]+b[j];qbuf[j+8]=a[j]-b[j]}
loop:for(const job of list){if(!keep&&job.hit)continue;stats.trials++;for(let j=0;j<16;j++){const x=job.b[j][qbuf[j]+14];if(x===99)continue loop;pbuf[j]=x}
if(pbuf[0]!==job.p0+job.p1||pbuf[8]!==job.p0-job.p1)continue;wh(pbuf);for(let j=0;j<16;j++)if(Math.abs(pbuf[j])>16*c[j]||(16*c[j]-pbuf[j])%32)continue loop;
job.hit=true;if(keep)admiss.set(admiss.size,{r:job.r,c:c.slice(),d:d.slice(),P:pbuf.map(x=>x/16),Q:wh(qbuf.slice()).map(x=>x/16)});else admiss.set(job.id,{r:job.r});cnt[+(job.r.B===8)]++ }
}}});return{ord,stats,cnt,admiss:[...admiss.values()]}}

// One-bit refinement: each of the four 2-site lines is a separate exact signed + ordinary joint test.
function lift2(w){let ops=[];for(let i=0;i<16;i++){const pp=(w.c[i]+w.P[i])/2,pm=w.c[i]-pp,qp=(w.d[i]+w.Q[i])/2,qm=w.d[i]-qp;let a=[];
for(let z=0;z<=pp;z++)for(let y=0;y<=pm;y++)for(let u=0;u<=qp;u++)for(let f=0;f<=qm;f++){let c=2*(z+y)-w.c[i],d=2*(u+f)-w.d[i],p=2*(z-y)-w.P[i],q=2*(u-f)-w.Q[i];a.push([c+2*d,2*c+d,p+2*q-3*+(i===0),2*p+q]);}ops.push(a)}
let out=[];for(let A of [0,4])for(let s of [1,-1])for(let K of [-4,0,4]){if(A===4&&(s<0||K<0))continue;
let ok=true;for(let i of [0,2,4,6]){let keys=new Set();for(let h of [0,8]){let n=0;for(const v of ops[h+i])for(const u of ops[h+i+1]){const o=3*K*+(h+i===0)-A*v[0];if(o!==-A*u[0]||v[2]!==u[2])continue;let z=2*(v[1]+u[1]),wN=2*w.r.tau*(v[3]+u[3]),wantS=-2*s*v[2],k=(h?[z,wN,o,wantS]:[o,wantS,z,wN]).join(',');if(!h)keys.add(k);else if(keys.has(k))n++}if(h&&!n)ok=false;}if(!ok)break}if(ok)out.push([A,s,K]);}return out}
function positive(){
let rs=registers();if(rs.length!==70)throw Error('bank census');let keys=new Set();weak(8,8,z=>{if(W8(z).slice(1).every(x=>x%4===0&&Math.abs(x)<=4))keys.add(canon(z))});if(keys.size!==13)throw Error('geometry');
let rows=[],surv=[],total=[0,0,0];
for(const key of [...keys].sort())for(let e of [0,1]){const z=solve3(key,e,rs.filter(r=>r.v===e));const{coarse,splits,count}=z.ord;total[0]+=coarse;total[1]+=splits;total[2]+=count;
rows.push({key,e,coarse,splits,ordinary:count,matchedScopes:z.admiss.length});
for(const x of z.admiss){const r=x.r;if(e!==1||!['00020222','20000222'].includes(key)||r.C.join()!=='7,8'||r.D.join()!=='2,12'||r.p.join()!=='-1,0'||r.q.join()!=='2,0')throw Error('unexpected surviving scope');surv.push({key,e,C:r.C,D:r.D,p:r.p,q:r.q,tau:r.tau});}}
const rr=rs.filter(r=>r.v===1&&r.C[0]===7&&r.D[0]===2&&r.p[0]===-1&&r.q[0]===2&&r.q[1]===0),all=solve3('22202000',1,rr,true).admiss;
const ok=all.map(lift2);if(total.join()!=='31860,7472799,40602'||surv.length!==4||all.length!==72||ok.some(a=>a.length))throw Error('positive terminal');
return {registers:rs.length,localStencils:keys.size,totals:total,rows,surv,symmetryNormalizedFullConfigurations:all.length,compatible32SiteRegistrations:ok.flat().length};
}
if(typeof module!=='undefined'){module.exports={positive,negative};if(require.main===module){const m=process.argv[2];if(m!=='positive'&&m!=='negative')throw Error('Use: node verify.cjs positive   or   node verify.cjs negative');console.log(JSON.stringify(m==='positive'?positive():negative(),null,2));}}