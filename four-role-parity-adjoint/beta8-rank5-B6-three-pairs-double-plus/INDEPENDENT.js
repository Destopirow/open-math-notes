
const N=8,zero=()=>Array(N).fill(0),sum=a=>a.reduce((s,x)=>s+x,0),key=a=>a.join(",");
function wal(a){return Array.from({length:N},(_,i)=>a.reduce((s,x,j)=>{let p=i&j;p^=p>>2;p^=p>>1;return s+((p&1)?-x:x)},0))}
function comp(m,n=N){if(n===1)return [[m]];let out=[];for(let j=0;j<=m;j++)for(let t of comp(m-j,n-1))out.push([j,...t]);return out}
const weak=Array.from({length:5},(_,i)=>comp(i));
const B=zero(),Bs=zero();[0,1,2,4].forEach(i=>B[i]=2);[0,1,2].forEach(i=>Bs[i]=2);
let cases=[],keys=new Set;for(let i=1;i<N;i++)for(let j=1;j<N;j++)if(i!==j){let U=[0,i,j,i^j].sort((a,b)=>a-b);if(!keys.has(key(U))){keys.add(key(U));cases.push({U,w:1,a:0})}}
for(let g=1;g<N;g++)for(let a of [0,g])cases.push({U:[0,g],w:2,a});cases.push({U:[0],w:4,a:0});
let out=[];
for(let {U,w,a} of cases){
 let A=zero(),alpha=zero();U.forEach(i=>A[i]=w);if(w===1)U.forEach(i=>alpha[i]=i===0?-1:1);else alpha[a]=2;
 let ah=wal(alpha),bh=wal(Bs);
 let conv=(k,x)=>Array.from({length:N},(_,i)=>k.reduce((s,z,j)=>s+z*x[i^j],0));
 function bank(r){let map=new Map;for(let p of weak[r?2:1])for(let m of weak[2]){
 let C=p.map((v,i)=>v+m[i]),X=p.map((v,i)=>v-m[i]+(!r&&i===0?1:0));let z=wal(wal(X).map((v,i)=>v*ah[i]*bh[i]));
 if(z.some(v=>v%(4*N)))continue;let Q=z.map((v,i)=>(r&&i===0?2:0)-v/(4*N));if(Q.some(q=>Math.abs(q)>4))continue;let D=Q.map(Math.abs),d=sum(D);if(d>8)continue;
 let k=key(C)+"/"+key(D);map.set(k,{C,D,d});}
 return Array.from(map.values());
 }
 let L=bank(0),R=bank(1),cnt={U,w,a,n0:L.length,n1:R.length,joins:0,trueReg:0,profiles:0,fill:0};
 for(let l of L)for(let r of R){let C0=l.C,C1=r.C,D0=r.D,D1=l.D;if(l.d+r.d>8)continue;cnt.joins++;if(C0.some((v,i)=>v+D0[i]>8)||C1.some((v,i)=>v+D1[i]>8))continue;
 let c0=C0.map((v,i)=>v+2*D0[i]),c1=C1.map((v,i)=>v+2*D1[i]),z0=C0.map((v,i)=>2*v+D0[i]),z1=C1.map((v,i)=>2*v+D1[i]);
 let ca0=conv(A,c0),ca1=conv(A,c1),bz0=conv(B,z0),bz1=conv(B,z1);
 let H=ca1.map((v,i)=>16-v-bz0[i]);if(H.some(v=>v<0))continue;
 for(let k of (w===1?[0]:Array.from({length:N},(_,i)=>i))){
 let target=ca0.map((v,i)=>16+(w===1?3*A[i]:6*(+(i===a)+ +(i===k)))-v-bz1[i]);if(target.some(v=>v<0))continue;cnt.trueReg++;
 for(let d0 of [2,4,6,8]){let d1=8-d0,extra0=d0-r.d,extra1=d1-l.d;if(extra0<0||extra1<0||extra0%2||extra1%2)continue;cnt.profiles++;
 let bank0=new Set;for(let add of weak[extra0/2]){if(add.some((v,i)=>C0[i]+D0[i]+2*v>8))continue;let x=conv(A,add).map(v=>4*v),y=conv(B,add).map(v=>2*v);if(x.some((v,i)=>v>target[i])||y.some((v,i)=>v>H[i]))continue;bank0.add(key(x)+"/"+key(y));}
 for(let add of weak[extra1/2]){if(add.some((v,i)=>C1[i]+D1[i]+2*v>8))continue;let x=conv(B,add).map((v,i)=>target[i]-2*v),y=conv(A,add).map((v,i)=>H[i]-4*v);if(x.some(v=>v<0)||y.some(v=>v<0))continue;if(bank0.has(key(x)+"/"+key(y)))cnt.fill++;}
 }
 }
 }
 out.push(cnt)
}
return out;