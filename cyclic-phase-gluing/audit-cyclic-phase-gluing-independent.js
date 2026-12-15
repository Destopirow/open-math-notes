"use strict";
const ok=(b,m)=>{if(!b)throw Error(m);};
const R=n=>Array.from({length:n},(_,i)=>i), M=(x,n)=>(x%n+n)%n, equal=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
const shift=(a,h)=>a.map((_,x)=>a[M(x-h,a.length)]);
const orbit=(a,b)=>R(a.length).some(h=>equal(shift(a,h),b));
const tally=(w,o,l)=>w.reduce((s,_,t)=>s+Number(o.every((d,i)=>w[(t+d)%w.length]===l[i])),0);
function spatial3(a,b,q) {
  const n=a.length,u=a.concat(a),v=b.concat(b),stat=new Int16Array(q*q*q);
  let rows=0;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    stat.fill(0);
    for(let x=0;x<n;x++){
      stat[(u[x]*q+u[x+i])*q+u[x+j]]++;
      stat[(v[x]*q+v[x+i])*q+v[x+j]]--;
    }
    ok(stat.every(d=>d===0),"unequal spatial triple histogram");
    rows++;
  }
  return rows;  // lower degrees via summing over the other labels or repeating positions
}
function allSingle(a,b,q) {
  ok(!orbit(a,b),"joint translate");
  for(let i=0;i<q;i++)ok(orbit(a.map(k=>Number(k===i)),b.map(k=>Number(k===i))),"monochromatic orbit");
}
const c=Array(210).fill(4),d=c.slice(),crt=(b,x,y,z)=>M(105*b+70*x+126*y+120*z,210);
for(let b=0;b<2;b++)for(let x=0;x<3;x++)for(let y=0;y<5;y++)for(let z=0;z<7;z++){
  const t=crt(b,x,y,z);ok(t%2===b&&t%3===x&&t%5===y&&t%7===z,"CRT");
  if(z===0&&(x===0||x===1)){c[t]=Number(x!==b);d[t]=1-c[t];}
  if(z===1&&(y===0||y===1))c[t]=d[t]=2+Number(y!==b);
}
allSingle(c,d,5);
const offs=[crt(0,0,0,0),crt(1,1,0,0),crt(0,0,0,1),crt(1,0,1,1)], labs=[0,0,2,2];
ok(equal(offs,[0,175,120,141]),"C210 fourth offsets");
ok(tally(c,offs,labs)===1&&tally(d,offs,labs)===0,"C210 fourth");
const pairUnion=w=>w.map(x=>Number(x===0||x===2));
ok(tally(pairUnion(c),offs,[1,1,1,1])===1&&tally(pairUnion(d),offs,[1,1,1,1])===0,"C210 pair union fourth");
const r210=spatial3(c,d,5);
// Simon's old two regular C12 orbit witness after the private-label layer lift C12 x C5.
const s=R(60).map(t=>t%5===0?Number(t%12%6>=2):t%5===1?2+Number(t%12%4>=2):4),
      sp=R(60).map(t=>t%5===1?2+Number(M(t%12-1,12)%4>=2):s[t]);
allSingle(s,sp,5);
const so=[0,25,36,1]; // mod (12,5): (0,0),(1,0),(0,1),(1,1)
ok(tally(s,so,labs)===1&&tally(sp,so,labs)===0,"Simon lift fourth");
const r60=spatial3(s,sp,5);
// Complex C4 branches, compare both independent information types exactly over Gaussian integers.
const add=([a,b],[c,d])=>[a+c,b+d],cmul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],
      conj=([a,b])=>[a,-b], sum=(a,b)=>a.map((x,i)=>add(x,b[i])), zs=a=>a.map(v=>v.join(",")).join("|"),
      corr=(a,b)=>a.map((_,t)=>a.reduce((s,x,i)=>add(s,cmul(x,conj(b[(i+t)%a.length]))),[0,0])),
      gorbit=(a,b)=>R(a.length).some(h=>zs(shift(a,h))===zs(b));
const chi=[[1,0],[0,1],[-1,0],[0,-1]], chiBar=chi.map(conj),iChi=chi.map(x=>cmul([0,1],x));
ok(zs(corr(chi,chiBar))===zs(corr(shift(chi,1),chiBar)),"exclusive cross blindness");
ok(!gorbit(sum(chi,chiBar),sum(shift(chi,1),chiBar)),"exclusive sum detects order4");
ok(zs(sum(chi,iChi))===zs(sum(shift(chi,3),shift(iChi,1))),"shared sum blindness");
ok(zs(corr(chi,iChi))!==zs(corr(shift(chi,3),shift(iChi,1))),"shared cross detects order4");
const pq=[[2,2],[2,3],[3,2],[3,3]], stats=[];
for(const [p,k] of pq){
  const n=p**k,L=k+1,Q=L*p, vec=R(n).map(x=>R(k).map(j=>Math.floor(x/p**j)%p)),
    dot=(v,i)=>i<k?v[i]:v.reduce((a,b)=>a+b,0)%p, addV=(a,b)=>a.map((c,i)=>(c+b[i])%p),
    word=vec.flatMap(v=>R(L).map(i=>p*i+dot(v,i))),
    target=vec.flatMap(v=>R(L).map(i=>p*i+M(dot(v,i)-(i===0?1:0),p))),
    shifts=[];
  for(const a of vec)for(let b=0;b<L;b++){
    const u=vec.flatMap(v=>R(L).map(i=>{
      const j=M(i-b,L);return p*j+dot(addV(v,a),j);
    }));
    if(b===0)ok(!equal(u,target),"noncyclic joint with no layer shift");
    else ok(!equal(u,target),"noncyclic joint with moving layers");
    let good=0;
    for(let l=0;l<Q;l++)if(u.every((w,t)=>(w===l)===(target[t]===l)))good|=1<<l;
    shifts.push(good);
  }
  let checks=0;
  for(let mask=1;mask<(1<<Q);mask++){
    let weight=0;for(let t=mask;t;t&=t-1)weight++;
    if(weight>k)continue;
    ok(shifts.some(g=>(g&mask)===mask),"noncyclic projected orbit");checks++;
  }
  function allZero(a){return vec.reduce((s,_,x)=>s+Number(R(L).every(i=>a[x*L+i]===p*i)),0);}
  ok(allZero(word)===1&&allZero(target)===0,"noncyclic final mixed witness");
  stats.push([p,k,checks]);
}
console.log(JSON.stringify({spatialHistogramRows:[r210,r60],offsets:offs,priorSimonOffsets:so,complexBranches:2,noncyclic:stats}));