// Exact bounded replay: node DAVENPORT-WANG-CODIMENSION-THREE-TORSION-FILL-CHECK.js
const makeDNF=(den)=>{
let out=[],A=[3,3,3,2,2,2,2];let mask=i=>1<<i,val=(z,i,sgn)=>[z+sgn*A[i]*den,mask(i)],merge=(a,b)=>[a[0]+b[0],a[1]|b[1]];
for(let i=0;i<den**5;i++){let x=i,z=[];for(let j=0;j<5;j++){z.push(x%den);x=Math.floor(x/den)}
let rows=[];
outer:for(let a=-1;a<=3;a++)for(let b=-1;b<=5;b++)for(let c=-1;c<=6;c++)for(let d=-1;d<=4;d++)carry:for(let e=-1;e<=5;e++){
if(z[0]+den*a<=0||z[0]+den*a>=3*den)continue carry;
let X=[z[0]+den*a,3*(z[1]+den*b),3*(z[2]+den*c),3*(z[3]+den*d),6*(z[4]+den*e)], k=[X[0],X[1]-X[0],X[2]-2*X[0],X[3]-X[0],X[4]-X[1]-X[2]-2*X[0]];
// Signed bounds encode addition of deleted mass to lower or subtraction from upper.
if(k.slice(1).some((n,j)=>n<=0||n>=(j<2?5:6)*den))continue carry;
let lo=[[0,0],val(k[1],1,-1),val(k[2],2,-1)],hi=[val(0,5,1),[k[1],0],[k[2],0]],L=[val(k[3],3,-1),val(k[4],4,-1)],H=[[k[3],0],[k[4],0]];
let comps=[[[0,0],[k[0],0]],[[k[0],0],val(0,0,1)]];
for(let [aa,bb] of [[lo,hi],[L,H],[lo,H],[L,hi.map(v=>merge(v,val(0,6,1))) ]])for(let u of aa)for(let v of bb)comps.push([u,v]);
let C={};for(let [u,v] of comps){let slack=v[0]-u[0],Cmask=u[1]|v[1];if(slack<=0)continue carry;if(Cmask&&slack<2*den)C[Cmask]=Math.min(C[Cmask]??1e9,slack);}
let rr=Object.entries(C).map(([m,k])=>[+m,k]);rr=rr.filter(([m,k])=>!rr.some(([n,l])=>m!==n&&(m&n)===m&&l<=k));if(!rr.length){rows=[[]];break outer}
if(rows.some(r=>r.every(([m,k])=>rr.some(([n,l])=>(m&n)===m&&l<=k))))continue;
rows=rows.filter(r=>!rr.every(([m,k])=>r.some(([n,l])=>(m&n)===m&&l<=k)));rows.push(rr)
}
out.push(rows)
}
return out
};
const grid4=(DG)=>{
let badplanes=[[14,20,26],[1,26,27]], den=4;
function ds(n,d){return Array.from({length:5},(_,i)=>Math.floor(n/d**i)%d)}
function ix(v,d){return v.reduce((s,a,i)=>s+a*d**i,0)}
let spaces=[];
for(let [z,t] of badplanes){let b=ds(z,2),c=ds(t,2), seen=new Set(),out=[];
for(let i=0;i<32;i++)for(let j=0;j<32;j++){let v=ds(i,2).map((v,k)=>b[k]+2*v),w=ds(j,2).map((v,k)=>c[k]+2*v),els=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a||b)els.push(ix(v.map((u,k)=>(a*u+b*w[k])%4),4));els.sort((a,b)=>a-b);let key=els.join();if(!seen.has(key)){seen.add(key);out.push(els)}}
spaces.push(out);
}
let overlaps=0,grid=0,checked=0,fail=[];
function prof(D,left){
 if(D.length<7){for(let a=0;a<=left;a++)prof([...D,a],left-a);return;}
 grid++;let sums=Array.from({length:128},(_,m)=>D.reduce((s,d,i)=>s+((m>>i)&1)*d,0));
 let arr=new Int8Array(1024);
 function good(p){if(!arr[p])arr[p]=DG[p].some(r=>r.every(([m,c])=>sums[m]<c))?1:-1;return arr[p]===1}
 for(let i=0;i<2;i++){
  if(badplanes[i].some(b=>good(ix(ds(b,2).map(v=>2*v),4))))continue;
  overlaps++;
  for(let sp of spaces[i]){checked++;if(!sp.some(good))fail.push({D,i,sp});}
 }
}
prof([],7);return {grid,shapes:spaces.map(x=>x.length),overlaps,checked,fail}
};
const D2=makeDNF(2),D4=makeDNF(4),bad2=[];
const subsets=new Set([1,2,4,8,16,32,64,34,36,72,80,104,112]);
for(const DD of [D2,D4])for(const x of DD)for(const y of x)for(const [m,c] of y)if(!subsets.has(m)||c<=0)throw Error('network mask');
function prof(D,left){
 if(D.length<7){for(let a=0;a<=left;a++)prof([...D,a],left-a);return;}
 const sum=m=>D.reduce((s,d,i)=>s+(m>>i&1)*d,0);
 const bad=D2.map((r,i)=>(!r.some(row=>row.every(([m,c])=>sum(m)<c))?i:0)).filter(Boolean);
 for(const a of bad)for(const b of bad){const c=a^b;if(a<b&&b<c&&bad.includes(c))bad2.push([D,[a,b,c]]);}
}
prof([],3);
const want=[[[0,0,0,3,0,0,0],[14,20,26]],[[1,0,0,2,0,0,0],[1,26,27]]];
if(JSON.stringify(bad2)!==JSON.stringify(want))throw Error(JSON.stringify(bad2));
const r=grid4(D4);
if(r.grid!==3432||r.shapes.join()!=='64,64'||r.overlaps!==16||r.checked!==1024||r.fail.length)throw Error(JSON.stringify(r));
console.log(JSON.stringify({bad2,r}));