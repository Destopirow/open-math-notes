
'use strict';
const FORBID=new Set([0,1,2,32,35,36]), I=n=>Array.from({length:n},(_,i)=>i);
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const sign=(h,x)=>1-2*(pop(h&x)%2);
const eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const sum=a=>a.reduce((s,x)=>s+x,0), same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const srcM={1:[14,17,14,22],0:[15,16,20,16]};
function weight(p,q){return (253-p*p-4*p*q-q*q)/12;}
function sigRows(p,M){
 const O=[];
 for(let a=-M[0];a<=M[0];a+=2)for(let b=-M[1];b<=M[1];b+=2){
  const u=weight(p,a+b),v=weight(p,a-b);
  if(![u,v].every(x=>Number.isInteger(x)&&x>=0&&x<=36&&!FORBID.has(x)))continue;
  const r=[a,b,36-u-v,v-u];
  if(r.some((x,i)=>Math.abs(x)>M[i]||((x-M[i])%2)!==0))continue;
  if((p*p+4*p*a+a*a+b*b)!==37+6*r[2]||(2*p+a)*b!==3*r[3])throw Error('paired ambient lifts do not match half equations');
  O.push(r);
 }
 return O;
}
function phaseFlag(c){
 // Actual coordinate columns for P: 0 is an actual circuit vertex.
 // Put c-2 circuit basis vertices first, then all coloops; last nonbasis
 // circuit vertex is their sum, with no coloop contribution.
 const P=[0,...I(c-2).map(i=>1<<i),(1<<(c-2))-1,...I(10-c).map(i=>1<<(c-2+i))];
 const chars=I(c===8?2:3).map(i=>1<<(c-2+i));
 if(c===8)for(let i=1;i<=4;i++)chars.push(1|(1<<i));
 const flips=chars.map(h=>P.flatMap((x,i)=>sign(h,x)<0?[i]:[]));
 if(c===8&&!same(flips,[[8],[9],[1,2],[1,3],[1,4],[1,5]]))throw Error('wrong physical common pivot/star positions');
 if(c!==8&&!same(flips,[[c],[c+1],[c+2]]))throw Error('wrong physical coloop positions');
 const csum=new Set([0]);
 for(let a of chars){if(csum.has(a))throw Error('dependent flag');for(let x of [...csum])csum.add(x^a);}
 const vect=I(1<<chars.length).map(h=>{
  let d=0;for(let i=0;i<chars.length;i++)if(h>>i&1)d^=chars[i];
  return sum(P.map(x=>sign(d,x)));
 });
 if(c!==8&&!eq(vect,[10,8,8,6,8,6,6,4]))throw Error('wrong physical coloop signs');
 if(c===8&&vect.some((p,h)=>p!==10-2*(pop(h&3)+pop(h>>2)+(pop(h>>2)%2))))throw Error('wrong physical star signs');
 return {P,chars,flips,vect};
}
function inverse(R,C=0){
 const n=R.length;
 return I(n).map(x=>{
  const v=R.reduce((a,r,h)=>a+r[C]*sign(h,x),0);
  if(v<0||v%n)throw Error('nonintegral or negative physical marginal');
  return v/n;
 });
}
function masslaw(){
 const p10=[];for(let q=-31;q<=31;q+=2){const w=weight(10,q);if(Number.isInteger(w)&&w>=0&&w<=36)p10.push([q,w]);}
 const keep=p10.filter(([q,w])=>!FORBID.has(w)).map(([q,w])=>({q,w,omega:((31-q)/2)%2,M:[(31+q)/2,(31-q)/2,36-w,w]}));
 if(!same(keep.map(x=>x.M),[srcM[1],srcM[0]]))throw Error('wrong V2 actual law');
 return {p10,keep};
}
function chOpts(M,allowed,ord){
 const n=M.length, out=[], base=I(n).filter(i=>M[i]).sort((a,b)=>M[b]-M[a]), s=new Int8Array(n);
 const row=base.map(x=>ord.map(h=>sign(h,x))), S=sum(M), md=ord.map(h=>{
  const r=allowed[h];return I(2*S+1).map(z=>Math.min(...r.map(x=>Math.abs(x-(z-S)))));
 });
 function walk(j,left){
  if(j===base.length){out.push(s.slice());return;}
  const m=M[base[j]], coeff=row[j], r=left-m;
  for(let x=-m;x<=m;x+=2){
   let ok=true;for(let i=0;i<n;i++){s[i]+=x*coeff[i];if(md[i][s[i]+S]>r)ok=false;}
   if(ok)walk(j+1,r);
   for(let i=0;i<n;i++)s[i]-=x*coeff[i];
  }
 }
 walk(0,S);
 out.sort((a,b)=>{for(let i=0;i<n;i++)if(a[i]!==b[i])return a[i]-b[i];return 0;});
 return out;
}
function range(list,a,b,idx,v,upper){
 let lo=a,hi=b;
 while(lo<hi){const j=(lo+hi)>>1,x=list[j][idx];if(x<v||(upper&&x===v))lo=j+1;else hi=j;}
 return lo;
}
function tryExtend(R,fullP,cached){
 const n=R.length, M=R[0], PP=I(4).map(c=>inverse(R,c)), all=I(n).map(j=>cached[fullP[n+j]]);
 if(all.some(a=>a.length===0))return [];
 const ord=I(n).sort((a,b)=>all[a].length-all[b].length||a-b);
 const vals=I(4).map(c=>all.map(x=>[...new Set(x.map(v=>v[c]))]));
 const C=PP.map((mass,c)=>chOpts(mass,vals[c],ord));if(C.some(a=>!a.length))return [];
 const result=[], add=Array(n);
 function rec(j,from,to){
  if(j===n){
   const fine=R.concat(add.map(x=>x.slice()));
   for(let c=0;c<4;c++){
    const v=inverse(fine,c);
    if(PP[c].some((x,i)=>x!==v[i]+v[i+n]))throw Error('child fails real parent-cell marginal');
   }
   result.push(fine);
   return;
  }
  for(const z of all[ord[j]]){
   const a=[],b=[];let ok=true;
   for(let c=0;c<4;c++){
    const y=C[c], k=range(y,from[c],to[c],j,z[c],false);
    if(k===to[c]||y[k][j]!==z[c]){ok=false;break;}
    a.push(k);b.push(range(y,k,to[c],j,z[c],true));
   }
   if(ok){add[ord[j]]=z;rec(j+1,a,b);}
  }
 }
 rec(0,[0,0,0,0],C.map(a=>a.length));return result;
}
function bKey(x){return x.flat().join(',');}
function canonical(rows){
 const out=[], set=new Set(rows.map(bKey));
 if(set.size!==rows.length)throw Error('duplicate signed row');
 for(const R of rows){
  const n=R.length,k=bKey(R);let min=k, os=new Set();
  for(let swap=0;swap<2;swap++)for(let x=0;x<n;x++){
   const L=I(n).map(h=>{
    let α=h;if(swap&&(h&1)!==((h>>1)&1))α=h^3;
    const [a,b,u,w]=R[α], s=sign(h,x);return [a,s*b,u,s*w];
   });
   const id=bKey(L);if(id<min)min=id;
   if(set.has(id))os.add(id);
  }
  if(min===k)out.push({R,within:os.size});
 }
 if(out.reduce((z,x)=>z+x.within,0)!==rows.length)throw Error('canonicalization lost partial orbit');
 return out.map(x=>x.R);
}
function low(P,M){
 const C=Object.fromEntries([...new Set(P)].map(p=>[p,sigRows(p,M)]));
 let R=[[M]], arr=[];
 for(let i=2;i<=8;i*=2){R=R.flatMap(x=>tryExtend(x,P,C));arr.push(R.length);}
 return {R,C,arr};
}
function action(){
 const law=masslaw();
 const col=[],star=[];
 for(let ω of [1,0]){
  const M=srcM[ω], L=low(phaseFlag(4).vect,M), Q=low(phaseFlag(8).vect,M);
  const agree=phaseFlag(6).vect;if(!eq(agree,phaseFlag(4).vect))throw Error('true coloop flags differ');
  const profile=L.R.map(r=>[r[1][0],r[2][0],r[4][0]]);
  col.push({omega:ω,stages:L.arr,profiles:profile,all:L.R});
  if(ω===1&&L.R.length||ω===0&&(L.R.length!==12||profile.some(r=>r.filter(x=>x===1).length!==2||r.filter(x=>x!==1).some(x=>![-3,-13].includes(x)))))throw Error('three-coloop mismatch');
  const P=phaseFlag(8).vect;
  let R=Q.R, r=[R.length], partition=[];
  for(let d=4;d<=(ω?4:6);d++){
   const B=canonical(R);r.push(B.length);
   const child=B.map(z=>tryExtend(z,P,Q.C));r.push(sum(child.map(x=>x.length)));R=child.flat();
   partition.push({d,degrees:child.map(x=>x.length),masks: I(4).map(c=>B.map(z=>inverse(z,c)))});
  }
  if(R.length)throw Error('unexpected true flag end');
  star.push({omega:ω,initial:Q.arr,counts:r,partition});
 }
 if(!same(star.map(x=>x.counts),[[144,9,0],[576,74,16,6,12,6,0]]))throw Error('eight-circuit counts mismatch '+JSON.stringify(star.map(x=>x.counts)));
 return {law,flags:[4,6,8].map(c=>({c,...phaseFlag(c)})),coloops:col,eight:star};
}

console.log(JSON.stringify(action()));
