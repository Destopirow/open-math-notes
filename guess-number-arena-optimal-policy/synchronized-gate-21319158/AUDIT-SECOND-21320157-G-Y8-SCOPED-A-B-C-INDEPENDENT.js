function independent(old,updated,admit,gold){
const check=(b,x)=>{if(!b)throw Error(x)}, key=(p,a)=>p.join('.')+'/'+a.join('.'), canon=v=>key(v.filter(x=>x).sort((a,b)=>a-b),[v[2],v[8],v[9]]);
const groups=new Map, roots=new Map;
function gen(v,left){if(v.length===9){v=v.concat(left);const k=canon(v);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(v.join(''));roots.set(v.join(''),v);return;}for(let i=0;i<=left;i++)gen(v.concat(i),left-i);}
gen([],8);check(roots.size===24310&&groups.size===477,'all true groups');
check(old.length===477&&new Set(old.map(g=>key(g.p,g.A))).size===477&&old.every(g=>groups.get(key(g.p,g.A))?.length===g.count&&canon([...g.win])===key(g.p,g.A)),'old identities');
const gate=21320158000000,O=new Map(old.map(g=>[key(g.p,g.A),g])),I=old.filter(g=>g.max>=gate),S=new Set(I.map(g=>key(g.p,g.A)));
const inherited=Math.max(...old.filter(g=>g.max<gate).map(g=>g.max));check(I.length===58&&I.reduce((a,b)=>a+b.count,0)===6783&&inherited===21320151892319,'gate/inherit');
check(admit.length===58&&new Set(admit.map(g=>key(g.p,g.A))).size===58&&admit.every(g=>{let h=O.get(key(g.p,g.A));return S.has(key(g.p,g.A))&&g.max===h.max&&g.count===h.count&&g.win.join()===h.win.join()}),'admit identity');
check(updated.length===58&&new Set(updated.map(g=>key(g.p,g.A))).size===58&&updated.every(g=>{const k=key(g.p,g.A),h=O.get(k);return S.has(k)&&g.n===h.count&&g.old===h.max&&canon([...g.win])===k&&g.max<gate}),'new exact columns');
const f=[1];for(let i=1;i<=9;i++)f.push(f[i-1]*i);
const supports=v=>{const a=Array.from({length:9},()=>[]);for(let m=0;m<1024;m++){let k=0,r=0;for(let d=0;d<10;d++)if(m&(1<<d)){k++;r+=v[d]}if(k<10&&!(m&(1<<k)))a[r].push([m,k]);}return a};
let nonempty=0; for(const g of I)for(const name of groups.get(key(g.p,g.A)))nonempty+=supports(roots.get(name)).filter(z=>z.length).length;check(nonempty===60807,'real visible lanes');
const z1=[0,0,0,0,0,1,1,0,2,4],z2=[0,0,0,0,0,1,1,0,4,2],R1=supports(z1)[1],R2=supports(z2)[1];check(JSON.stringify(R1)===JSON.stringify(R2),'two whole posteriors');
const M1=Array.from({length:10},(_,d)=>Array.from({length:10},(_,k)=>R1.filter(([m,j])=>j===k&&(m>>d&1)).length*f[Math.max(0,k-1)]));const live=Array.from(new Set(R1.map(x=>x[1]))).sort((a,b)=>a-b);
const GH=new Map;
function gh(q){const out=[];for(let k=0;k<10;k++){const m=Math.min(k,5),v=Array(1<<m).fill(0),row=Array(12).fill(0);for(let b=0;b<(1<<m);b++){let D=new Set,ok=true;for(let i=0;i<m;i++)if(b>>i&1){if(q[i]===k||D.has(q[i]))ok=false;D.add(q[i]);}v[b]=ok?f[9-D.size]/f[9-k]:0;}for(let j=0;j<m;j++)for(let b=0;b<(1<<m);b++)if(!(b>>j&1))v[b]-=v[b|(1<<j)];for(let b=0;b<(1<<m);b++){let l=0,r=0;for(let i=0;i<m;i++)if(b>>i&1)i<2?l++:r++;row[4*l+r]+=v[b];}check(row.every(x=>x>=0)&&row.reduce((a,b)=>a+b)===f[9]/f[9-k],'true G census');out.push(row);}return out;}
const words=[];for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<10;c++)if(a!==b&&a!==c&&b!==c){let q=[a,a,b,a,c];words.push(q.join(''));GH.set(q.join(''),gh(q));}
check(words.length===720,'720 names');const q0=GH.get('00102');check(JSON.stringify(q0)===JSON.stringify(gold.win.H),'literal entire row');
const same=words.filter(w=>JSON.stringify(GH.get(w))===JSON.stringify(q0));check(same.join()==='00102,00103,00104,00201,00203,00204','six names same full typed histogram');
const ar=[0];for(let w=1;w<=9;w++){const patterns=new Set;for(let mask=0;mask<1<<Math.max(0,w-1);mask++){let n=0,L=[];for(let i=0;i<w;i++){if(mask>>i&1)n++;else if(n){L.push(n);n=0;}}patterns.add(L.sort((a,b)=>a-b).join());}ar[w]=Math.max(w+1,w===1?2:Math.floor((w+2)**2/4),patterns.size);}
const leaf=(D,M)=>D===0?1:Math.max(1,...ar.map((n,w)=>w===0||D<1+(M.has(w)?1:0)?0:n*leaf(D-1-(M.has(w)?1:0),new Set([...M,w]))));
const A=[0,1,2].map(d=>leaf(d,new Set([5])));check(A.join()==='1,30,750','physical arity');
let cuts=[3,6].map(j=>{const counts=q0.map(x=>x[j]);check(counts.slice(0,5).every(v=>v===0),'no short');const w=counts.flatMap((n,k)=>Array(n).fill(f[9-k]));const mass=w.reduce((a,b)=>a+b,0),rank=A.map(n=>w.slice(0,n).reduce((a,b)=>a+b,0)),raw=6*mass+rank.reduce((a,b)=>a+b,0),comp=240000*counts[5]*f[4];return{counts,mass,rank,raw,comp};});
const stale=gold.profiles.filter(g=>g.q!=='00102').sort((a,b)=>Number(b.cap)-Number(a.cap))[0];check(stale.q==='00012'&&Number(stale.cap)===21320157510779,'inherited G shapes');
return{groups:groups.size,roots:roots.size,admitted:I.length,names:6783,inherited,nonempty,live,typedSupports:R1.length,h1:M1,allNewMax:Math.max(...updated.map(g=>g.max)),G:{same,ar,A,cuts,stale}};
}
module.exports=independent;
