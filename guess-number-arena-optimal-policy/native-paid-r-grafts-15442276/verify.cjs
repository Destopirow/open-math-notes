// Author certificate; no external dependencies except Node and stdlib Python 3.
// READ the contestant archive AS BYTES. Never import, interpolate or execute it.
'use strict';
const fs=require('node:fs'), crypto=require('node:crypto'), cp=require('node:child_process');
const cap=[
 [
  2,
  [
   5736253,
   5736280
  ],
  4,
  1008,
  3,
  7,
  9,
  "273"
 ],
 [
  3,
  [
   4155782,
   4155851
  ],
  3,
  1016,
  10,
  5,
  6,
  "5894301"
 ],
 [
  3,
  [
   4154405,
   4154504
  ],
  3,
  1016,
  16,
  7,
  8,
  "3081594"
 ],
 [
  3,
  [
   4161906,
   4161958
  ],
  4,
  1008,
  8,
  13,
  14,
  "9384015"
 ],
 [
  3,
  [
   4164222,
   4164249
  ],
  4,
  1008,
  3,
  7,
  9,
  "591"
 ],
 [
  3,
  [
   4175232,
   4175257
  ],
  4,
  1008,
  4,
  8,
  10,
  "841"
 ],
 [
  3,
  [
   4168651,
   4168676
  ],
  4,
  1008,
  4,
  8,
  10,
  "451"
 ],
 [
  3,
  [
   4171445,
   4171470
  ],
  4,
  1008,
  4,
  8,
  10,
  "091"
 ],
 [
  3,
  [
   4179033,
   4179060
  ],
  4,
  1008,
  3,
  7,
  9,
  "593"
 ]
];
function verify(b,P,cap){
'use strict';
function insist(x,s){if(!x)throw Error(s||'assertion failed')}
function u(i,n){let z=0;while(n--)z=z*256+b[i++];return z}
const cache=new Map();
function node(p){
 const [l,h]=p;if(cache.has(l)){const e=cache.get(l);insist(e.h===h);return e}
 let t=b[l],a=l+5,e={h};if(t<128){insist(h-l===3);e.sub=u(l,3)}
 else{let raw=String(u(l+1,4));insist(raw[0]==='1');let q=raw.slice(1);insist(/^[0-9]{1,9}$/.test(q)&&t<=139);
 if(t<=136)insist(q.length===1?t===128:0<t-128&&t-128<q.length);
 Object.assign(e,{t,q,ch:new Map()});while(a<h){let y=b[a++],n=b[a++];if(!n){n=u(a,4);a+=4}insist(!e.ch.has(y)&&n>0&&a+n<=h);e.ch.set(y,[a,a+n]);a+=n}insist(a===h)}
 cache.set(l,e);return e
}
const D='0123456789',fact=n=>n<2?1:n*fact(n-1);
function perms(s){return s.length?[...s].flatMap(c=>perms(s.replace(c,'')).map(t=>c+t)):['']}
function rank(s){let t='0123456789'.replace(String(s.length),''),j=0,off=0,step=1;for(let k=0;k<s.length;k++){off+=step;step*=9-k}
 for(let i=0;i<s.length;i++){const z=t.indexOf(s[i]);insist(z>=0);j=j*t.length+z;t=t.replace(s[i],'')}return off+j}
function R(q,s){let v=[];for(let w=q.length;w>=2;--w){let z=0;for(let j=0;j+w<=q.length;j++)if(s.includes(q.slice(j,j+w)))z++;v.push(z)}return v}
function lab(t,q,s){if(t<=136){if(t===128)return +(s[0]===q[0]);let a=0,d=0,c=t-128;for(let i=0;i<q.length&&i<s.length;i++)if(s[i]===q[i]){if(i<c)a++;else d++}return a*10+d}
 if(t===137)return [...q].reduce((v,c)=>v+Number(s.includes(c)),0);
 if(t===138){let a=Array(s.length+1).fill(0);for(let c of q){let d=[0];for(let j=0;j<s.length;j++)d.push(Math.max(d[j],a[j+1],a[j]+Number(c===s[j])));a=d}return a[s.length]}
 const v=R(q,s).reverse();let code=0;for(let r=v.length;r>=1;r--){let count=v[r-1]-2*(v[r]||0)+(v[r+1]||0);for(let j=0;j<count;j++)code=code*2**(r+1)+2**r-1}return code
}
function pair(p,q){return p[0]===q[0]&&p[1]===q[1]}
function fee(b,M,q){let w=q.length;return [Math.max(0,b-1-((M>>w)&1)),M|(1<<w)]}
function pin(q,src,dest){let a=src+[...D].filter(c=>!src.includes(c)).join(''),d=dest+[...D].filter(c=>!dest.includes(c)).join('');return [...q].map(c=>d[a.indexOf(c)]).join('')}
const supports=[];for(let m=0;m<1024;m++){let s=[...D].filter((_,i)=>m>>i&1).join('');if(!s.includes(String(s.length))&&s.length<=9)supports.push(s)}
function fallback(C,s,nb,N){let sup=[...s].sort().join('');let preds=Object.fromEntries([...sup].map(c=>[c,0]));
 for(let a=0;a<sup.length;a++)for(let j=a+1;j<sup.length;j++){let q=sup[a]+sup[j],y=lab(138,q,s);[nb,N]=fee(nb,N,q);insist(y===1||y===2);preds[y===2?sup[j]:sup[a]]++}
 let sol=[...sup].sort((a,d)=>preds[a]-preds[d]).join('');insist(sol===s&&C.includes(sol));return nb
}
const ALL=cap.map(z=>({i:z[0],p:z[1],b:z[2],M:z[3],n:z[4],old:z[5],v:z[6],q:z[7]}));
let diff=0,checked=0,targets=0,before=0,after=0,summary={};
const dest=P.patch.filter(x=>[2,3].includes(x[8]));
insist(dest.length===11&&P.patch.length===134);
for(let i of [2,3]){const z=ALL.filter(x=>x.i===i).sort((a,d)=>a.p[0]-d.p[0]);insist(z.every((x,j)=>!j||z[j-1].p[1]<=x.p[0]));}
for(let jj=0;jj<dest.length;jj++){let [d,iv,B,M,trace,,known,,ix]=dest[jj], [kind,ds,dp]=P.dictionary[ix];insist(kind==='full'&&d.length===ds.length);
 let phys=[0,b.length],cb=10,cm=0,ss=supports;
 for(let [q,y] of trace){let o=node(phys);insist(o.t===137&&o.q===q);phys=o.ch.get(y);insist(phys);ss=ss.filter(s=>lab(137,q,s)===y);[cb,cm]=fee(cb,cm,q)}
 insist(pair(phys,iv)&&cb===B&&cm===M&&ss.length===1&&ss[0]===d&&node(phys).t!==137);
 for(let j=0;j<jj;j++){let p=dest[j][1];insist(p[1]<=iv[0]||iv[1]<=p[0])}
 const C=perms(d),rows=ALL.filter(x=>x.i===ix),by=new Map(rows.map(x=>[x.p[0],x]));
 const cells=new Map(rows.map(x=>[x.p[0],[]])),rawBy=new Map(rows.map(x=>[x.p[0],0]));
 function old(p,s,b,M){while(b>0){let o=node(p);if('sub' in o)return rank(pin(s,d,ds))===o.sub?b:-1;let q=pin(o.q,ds,d),y=lab(o.t,q,s);p=o.ch.get(y);insist(p);if(o.t!==137)[b,M]=fee(b,M,q)}return 0}
 let orig=0,modified=0;
 for(let s of C){let p=dp,bb=B,mm=M;while(bb>0){let z=by.get(p[0]);if(z){insist(pair(p,z.p)&&bb===z.b&&mm===z.M);cells.get(p[0]).push(s);break}
 let o=node(p);if('sub' in o)break;let q=pin(o.q,ds,d);p=o.ch.get(lab(o.t,q,s));insist(p);if(o.t!==137)[bb,mm]=fee(bb,mm,q)}
 let v=old(p,s,bb,mm);orig+=v;if(by.has(p[0]))rawBy.set(p[0],rawBy.get(p[0])+v);else modified+=v}
 for(let z of rows){let C1=cells.get(z.p[0]),q=pin(z.q,ds,d),[nb,N]=fee(z.b,z.M,q);insist(C1.length===z.n&&rawBy.get(z.p[0])===z.old);let groups=new Map();for(let s of C1){let y=R(q,s).join(',');if(!groups.has(y))groups.set(y,[]);groups.get(y).push(s)}
 let v=0;for(let A of groups.values()){
 if(A.length===1){v+=nb;continue}if(A.length===2&&nb>=2){let w;for(let a of d)for(let c of d)if(a<c&&lab(138,a+c,A[0])!==lab(138,a+c,A[1])&&!w)w=a+c;
 insist(w);let [bb]=fee(nb,N,w);for(let s of A){let B1=A.filter(x=>lab(138,w,x)===lab(138,w,s));insist(B1.length===1&&B1[0]===s);v+=bb}continue}
 for(let s of A)v+=fallback(A,s,nb,N)}
 insist(v===z.v);modified+=v;checked++}
 let wt=fact(9-d.length);insist(orig*wt===known);diff+=(modified-orig)*wt;before+=orig*wt;after+=modified*wt;targets+=C.length;
 let a=summary[ix]??={branches:0,orders:0,gain:0};summary[ix]=a;a.branches++;a.orders+=C.length;a.gain+=(modified-orig)*wt
}
insist(targets===38160&&checked===60&&diff===230);
return {before,after,targets,checked,summary,delta:diff,baseline:15442046,candidate:15442046+diff}
}
if(process.argv.length!==4)throw Error('usage: node verify.cjs inert-entrant-source.bin PLAN.json');
const raw=fs.readFileSync(process.argv[2]), plan=fs.readFileSync(process.argv[3]);
const hash=(a,alg='sha256')=>crypto.createHash(alg).update(a).digest('hex');
if(raw.length!==5519686||hash(raw)!=='fd722769bd86239414cf1026b20a2ae0a39762a548e9c3f6cbb9db6043506c9c')throw Error('not the pinned archive');
if(hash(Buffer.concat([Buffer.from('blob '+plan.length+'\0'),plan]),'sha1')!=='a8523c30177d1df89300fee2571e0efcbf968247')throw Error('not the pinned sorter manifest');
const extract=String.raw`import sys,lzma,base64,re
s=sys.stdin.buffer.read(5519687)
m=re.search(rb'\n_TREE = decompress\(b64decode\(b"""\n([A-Za-z0-9+/=\r\n]+)\n"""\)\)\s*\Z',s)
assert m is not None
x=base64.b64decode(b''.join(m.group(1).split()),validate=True)
d=lzma.LZMADecompressor(format=lzma.FORMAT_XZ,memlimit=64<<20)
t=d.decompress(x,max_length=7221933)
assert d.eof and not d.unused_data and len(t)==7221932
sys.stdout.buffer.write(t)`;
const dec=cp.spawnSync('python3',['-I','-B','-c',extract],{input:raw,maxBuffer:8<<20});
if(dec.status!==0)throw Error('inert extraction failed: '+String(dec.stderr));
console.log(JSON.stringify(verify(dec.stdout,JSON.parse(plan),cap),null,2));
