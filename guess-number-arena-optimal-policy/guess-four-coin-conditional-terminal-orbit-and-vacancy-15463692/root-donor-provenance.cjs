const fs=require('fs'),zlib=require('zlib'),crypto=require('crypto'),A=require('../r10/author-index.json'),D=require('./results.json')
const fail=(x,m)=>{if(!x)throw Error(m)},same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),sum=a=>a.reduce((x,y)=>x+y,0),fact=n=>n<2?1:n*fact(n-1),w=t=>fact(9-t.length),M=Math.max,m=Math.min
function read(p,g){let base=p===17?'.':'../r'+p,idx=require(base+'/results.json');return idx.parts[g].flatMap(([f,h,n])=>{let b=fs.readFileSync(base+'/'+f);fail(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')===h,'blob');let t=b.toString().trimEnd();if(f.endsWith('.gz64'))t=t.split('\n').map(x=>zlib.gunzipSync(Buffer.from(x,'base64')).toString()).join('').trimEnd();t=t.split('\n').map(JSON.parse);fail(t.length===n,'row length');return t})}
let gl=new Map;for(let [p,g,c]of [[10,'ledger',4],[11,'native',6],[12,'native',7],[13,'native',9],[14,'native',7],[15,'native',8]])for(let r of read(p,g))gl.set(r[0],[r[1],r[3],r[c]]);
const G=A.J.map(()=>[-Infinity,Infinity]);for(let [j,l,h]of gl.values()){G[j][0]=M(G[j][0],l);G[j][1]=m(G[j][1],h)}
let names=A.J.map(r=>r[0].split(',')),WM=names.map(a=>sum(a.map(w))),U=new Map(read(10,'upper')),modes='YLRG';
const banks=G.map(([,cap],j)=>{let q=U.get(j)[6];return [cap,m(cap,M(...q.slice(0,3))),...Array(4).fill(m(cap,q[3]))]});
let r15=read(15,'native'),r14=read(14,'native'),old=new Map(r15.filter(r=>r[3]<r[8]).map(r=>[r[0],r]));for(let r of r14){let b=banks[r[1]];b[1]=m(b[1],r[9]);for(let i=0;i<4;i++)b[i+2]=m(b[i+2],r[10][i])}for(let [j,r]of read(15,'transport'))for(let k=0;k<6;k++)banks[j][k]=m(banks[j][k],r.u,r.upper[k])
const tar=k=>k===0?4:k===1?3:2;
for(let [j,S]of names.entries()){fail([...'0123456789'].some(d=>S.every(s=>s.includes(d))||S.every(s=>!s.includes(d))),'Y padding');for(let i=3;i<9;i++)fail([...'0123456789'].some(d=>S.every(s=>s[i]===d)||S.every(s=>s[i]!==d)),'G padding');banks[j]=banks[j].map((c,k)=>m(c,tar(k)*WM[j]))}
const N=new Map(read(16,'native').map(r=>[r[1],r])),F=new Map(read(15,'fresh')),H=new Map(read(16,'high')),R=new Map(),r9=require('../r9/results.json');
for(let [f,h,n]of r9.parts){let b=fs.readFileSync('../r9/'+f);fail(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')===h,'R9 blob');let a=b.toString().trimEnd().split('\n').map(JSON.parse);fail(a.length===n,'R9 count');for(let r of a)R.set(r.j,r)}
let count={},references=0,rayEntries=0,total=0;
let donors=read(17,'source'), receivers=read(17,'registry'),max=Array(10).fill(0);for(let [i,[S]]of receivers){let c=Array(10).fill(0);for(let t of S.split(','))c[t.length]++;max=max.map((v,l)=>Math.max(v,c[l]))}
function bits(x){return +!!x[0]+2*!!x[1]+4*!!x[2]}
for(let [i,[ty,S,us,ref,adj]]of donors){count[ty]=(count[ty]??0)+1;let W=sum(S.map(w));let lens=Array(10).fill(0);for(let s of S)lens[s.length]++;let maxW=sum(lens.map((v,l)=>v&&Math.min(v,max[l])*fact(9-l)));let B=ty==='exchange'?2:1,credit=ty==='ray'?2:0;fail(S.length>=2&&maxW>Math.floor((W+Math.min(...us)-credit)/(B+1)),'eligibility '+i);
 for(let [k,[r,p]]of ref.entries()){
 let [type,j,a]=r.split(':');j=+j;a=+a;fail(p.length===10&&[...p].sort().join('')==='0123456789','permutation');let src,cap;
 if(type==='E'){fail(ty==='tariff','E type');let e=A.E[j];src=e[2];cap=e[4]}
 if(type==='B'){fail(ty==='exchange','B type');src=names[j];cap=Math.min(banks[j][k+2],N.get(j)?.[9][k]??Infinity,N.get(j)?.[7]??Infinity)}
 if(type==='F'){fail(ty==='tariff','F type');let q=F.get(j),r=q.fills[a][1];fail(r.neutral,'F neutrality');src=q.gate[a][2].map(i=>names[j][i]);cap=Math.min(r.u,r.capped[k])}
 if(type==='H'){fail(ty==='tariff','H type');let [gate,t]=H.get(j).gate[a],mask=+gate.split('/')[1];fail(t.neutral,'H neutrality');src=names[j].filter((_,i)=>mask>>>i&1);cap=Math.min(t.u,(t.caps??t.capped??t.U0)[k]);}
 if(type==='R'){fail(ty==='ray','R type');let r=R.get(j);src=r.key.split(',');fail(src.every(t=>w(t)===1),'nonunit ray');cap=k===2?r.s:src.length;
 let sorted=src.map((s,i)=>[[...s].map(d=>p[+d]).join(''),[r.top[i][1]?r.s+1:r.top[i][2]||r.near[i][1]?r.s:r.s-1,bits(r.top[i]),bits(r.near[i])]]).sort((a,b)=>a[0]<b[0]?-1:1);
 fail(same(sorted.map(x=>x[1]),adj),'ray deletion chart '+i);rayEntries+=src.length;
 }
 fail(src&&same(src.map(s=>[...s].map(d=>p[+d]).join('')).sort(),S)&&cap===us[k],'source cap '+[i,k,r,cap,us[k]]);references++;
 }
 total+=S.length;
}
fail(donors.length===5580&&references===22320&&same(count,{exchange:1698,ray:796,tariff:3086}),'source census');
console.log(JSON.stringify({donors:donors.length,count,references,total,rayEntries}));
// Independently apply the declared full-front and chronological paid-register predicates to every old open class.
let opens=new Map(read(16,'native').filter(r=>r[3]<r[7]).map(r=>[r[1],r])),front=new Map(read(17,'front')),stage=new Map(read(17,'stages')),paid=new Map(read(17,'paid')),final=new Map(read(17,'final')),selected=[];
for(let [j,p]of opens){let prev=H.get(j)??F.get(j);let register=prev? p[8]>p[3]&&prev.u>p[3]:names[j].length<=32&&p[7]>Math.max(...p[9]);fail(register===front.has(j),'front predicate '+j);if(register)selected.push(j)}
let first=0,second=0,still=0;
for(let j of selected){let f=front.get(j),p=opens.get(j),s=stage.get(j),z=final.get(j),maxPaid=Math.max(...p[9]),active=(v,u)=>maxPaid>v&&(u<=v||u<Math.min(maxPaid,p[7])),a=active(f.v,f.u),b=!a&&active(s[3][0],s[3][1]);first+=+a;second+=+b;fail((a||b)===paid.has(j),'paid predicate '+j);if(!a&&!b&&active(z.freshScore,z.fr))still++}
fail(opens.size===1352&&selected.length===212&&first===167&&second===4&&still===0,'registrations');
console.log(JSON.stringify({classes:opens.size,front:selected.length,first,second,still}));
