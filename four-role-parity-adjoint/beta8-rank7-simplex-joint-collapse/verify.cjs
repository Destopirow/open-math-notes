// Stand-alone author certificate, no network, data files or packages. Run: node verify.cjs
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
const states=[[-9,14,1],[-5,8,1],[-1,2,1],[3,-4,1],[7,-10,1],[-1,2,-1],[3,-12,-1]];
function W16(x){const a=W8(x.slice(0,8)),b=W8(x.slice(8));return a.map((v,j)=>v+b[j]).concat(a.map((v,j)=>v-b[j]))}
// All compatible charge splits for a known unsigned histogram and signed augmentation.
function sn16(c,n,fn){let m=(c.reduce((s,x)=>s+x)-n)/2,p=Array(16),suf=[...c,0];for(let i=15;i>=0;i--)suf[i]+=suf[i+1];function rec(i,k){if(i===16)return k===0&&fn(p);for(let j=Math.max(0,k-suf[i+1]);j<=Math.min(k,c[i]);j++){p[i]=c[i]-2*j;if(rec(i+1,k-j))return true}return false}return rec(0,m)}
// At nonsingular characters P fixes Q; at singular ones verify P=-1 and leave Q free.
function check16(key){
let pass=states.map(()=>false),deep=states.map(()=>0),spec;
const ord=ordinary16(key,(c,d,H)=>{if(!spec)spec=W16(H);
for(let k=0;k<states.length;k++)if(!pass[k]){let [p,q,tau]=states[k],target=new Set(),ids=[];for(let j=1;j<16;j++)if(tau*spec[j]!==-4)ids.push(j);
sn16(c,p,P=>{let ph=W16(P),want=[];for(let j=1;j<16;j++){let t=tau*spec[j],z=ph[j];if(t===-4){if(z!==-1)return false;}else{let q=(6-(2+2*t)*z)/(4+t);if(!Number.isInteger(q)||q%2!==0||Math.abs(q)>14)return false;want.push(q)}}target.add(want.join(','));return false});
if(target.size){deep[k]++;pass[k]=sn16(d,q,Q=>{let qh=W16(Q);return target.has(ids.map(j=>qh[j]).join(','))})}}});return {ord,pass,deep}}

function certify(){
 const raw=geometricInputs(),orbits=orbits4(raw);if(Object.keys(raw).length!==736||orbits.length!==12||orbits.reduce((s,x)=>s+x.count,0)!==10416)throw Error('geometric census');
 const direct=[];for(const tau of [-1,1])for(let p=-15;p<=15;p+=2)for(let q=-14;q<=14;q+=2)if((2+16*tau)*p+(4+8*tau)*q===6)direct.push([p,q,tau].join(','));
 if(direct.sort().join('/')!==states.map(s=>s.join(',')).sort().join('/'))throw Error('global signed augmentations');
 const audit=orbits.map(r=>{const H=[...r.key].map(Number),bh=W16(H);
 if(bh[0]!==8||bh.slice(1).some(x=>![-4,0,4].includes(x)))throw Error('spectrum');
 const got=check16(r.key);return {stencil:r.key,labeled:r.count,raw:r.raw,...got};});
 const census=audit.reduce((s,r)=>[s[0]+r.ord.coarse,s[1]+r.ord.splits,s[2]+r.ord.n],[0,0,0]);if(census.join()!==[4219,5991054,1574].join()||audit.some(r=>r.pass.some(Boolean)))throw Error("terminal mismatch");
 return {census,planes:651,offsets:16,planeOffsetClasses:10416,rawHistograms:Object.keys(raw).length,linearOrbits:orbits.length,states,rows:audit};
}
if(typeof module!=='undefined'){module.exports=certify;if(require.main===module)console.log(JSON.stringify(certify(),null,2));}
