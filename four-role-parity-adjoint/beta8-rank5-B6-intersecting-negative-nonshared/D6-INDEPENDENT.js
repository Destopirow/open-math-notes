const NEG=Number(process.argv[2]);if(![1,2].includes(NEG))throw Error('provide 1 or 2');
// Independent full-32 Walsh reciprocal and unsigned composition enumeration.
const A=[0,5,16,21],B=[0,0,1,2,3,4,8,12],Bs=[1,2,3,4,8,12],G=32;
function transform(a){let b=Array.from(a);for(let h=1;h<b.length;h*=2)for(let i=0;i<b.length;i+=2*h)for(let j=i;j<i+h;j++){const x=b[j],y=b[j+h];b[j]=x+y;b[j+h]=x-y;}return b}
const indic=(a,signed=false)=>{let z=Array(G).fill(0);for(const x of a)z[x]++;if(signed)z[0]=-1;return z};
const alphaHat=transform(indic(A,true)),bsHat=transform(indic(B).map((v,i)=>v-2*Number(i===NEG)));
function reciprocal(a){const hat=transform(a).map((v,j)=>v*alphaHat[j]*bsHat[j]);const inv=transform(hat);if(inv.some(v=>v%128||Math.abs(v)>256))return null;return inv.map(v=>v/128)}
function conv(a,pts){return Array.from({length:G},(_,i)=>pts.reduce((s,k)=>s+a[i^k],0))}
function sum(a){return a.reduce((s,v)=>s+v,0)}
function marg(a){const m=Array(8).fill(0);for(let i=0;i<16;i++){m[i&3]+=a[i];m[4+(i>>2)]+=a[i]}return m}
function periodic(m){for(let i=0;i<8;i+=2)if(m[i]!==m[i+1])return false;return true}
function comps(mass){const out=[],v=Array(16).fill(0);function gen(i,r){if(i===15){v[i]=r;out.push(v.slice());return}for(let x=0;x<=r;x++){v[i]=x;gen(i+1,r-x)}}gen(0,mass);return out}
function signs(c,total){const out=[],s=Array(16).fill(0);function gen(i,r){if(i===16){if(r===0)out.push(s.slice());return}for(let z=Math.max(0,c[i]-2);z<=Math.min(2,c[i]);z++){const d=2*z-c[i];s[i]=d;gen(i+1,r-d)}}gen(0,total);return out}
const comp2=comps(2),comp3=comps(3),comp4=comps(4);
const local=[[],[]];for(let r=0;r<2;r++)for(const d of r?comp2:comp4){const parity=marg(d).map(x=>x%2);if(!periodic(parity))continue;for(const q of signs(d,r?0:2)){const y=q.map(x=>-x);if(!r)y[0]+=2;local[r].push({d,y,key:parity.join("")})}}
let result={initial:{opts0:local[0].length,opts1:local[1].length,pairs:0,int:0,pop:0,cap:0},ordinary:{local0:0,local1:0,nonempty0:0,nonempty1:0,join:0},terminal:{signs:0,int:0}};
const rightPairs=[[2,6],[4,4],[6,2]],records=[];for(const a of local[0])for(const b of local[1]){if(a.key!==b.key)continue;result.initial.pairs++;const p=reciprocal(a.y.concat(b.y));if(!p)continue;result.initial.int++;
const c=p.map(Math.abs),c0=sum(c.slice(0,16)),c1=sum(c.slice(16));if(!rightPairs.some(([u,v])=>u>=c0&&v>=c1&&(u-c0)%2===0&&(v-c1)%2===0))continue;result.initial.pop++;const d=a.d.concat(b.d);
const ad=conv(d,A),bc=conv(c,B),ac=conv(c,A),bd=conv(d,B);
const lo=ad.map((v,i)=>8+3*Number(A.includes(i))-2*v-2*bc[i]),hi=ac.map((v,i)=>8-v-bd[i]);if(lo.some(v=>v<0)||hi.some(v=>v<0))continue;result.initial.cap++;records.push({d,lo,hi});}
const cache=[new Map(),new Map()];const compProfiles=[comp3,comp4].map((cs,r)=>cs.map(c=>{const full=r?Array(16).fill(0).concat(c):c.concat(Array(16).fill(0));return {c,m:marg(c),l:conv(full,A),h:conv(full,B).map(x=>2*x)}}));
function profiles(r,d){const key=d.join(",");if(cache[r].has(key))return cache[r].get(key);const dm=marg(d),out=[];for(const o of compProfiles[r]){if(o.c.some((v,i)=>v+d[i]>4))continue;const m=o.m.map((v,i)=>2*v+dm[i]);if(!periodic(m))continue;out.push({...o,key:m.join(",")})}cache[r].set(key,out);return out}
for(const record of records){const {d,lo,hi}=record;const valid=[0,1].map(r=>profiles(r,d.slice(16*r,16*(r+1))).filter(o=>o.l.every((v,i)=>v<=lo[i])&&o.h.every((v,i)=>v<=hi[i])));for(let r=0;r<2;r++){result.ordinary["local"+r]+=valid[r].length;result.ordinary["nonempty"+r]+=+(valid[r].length>0)}
for(const a of valid[0])for(const b of valid[1]){if(a.key!==b.key||!a.l.every((v,i)=>v+b.l[i]<=lo[i])||!a.h.every((v,i)=>v+b.h[i]<=hi[i]))continue;result.ordinary.join++;for(const pa of signs(a.c,-1))for(const pb of signs(b.c,0)){result.terminal.signs++;const xx=pa.concat(pb);xx[0]++;if(reciprocal(xx))result.terminal.int++;}}}
console.log(JSON.stringify(result));