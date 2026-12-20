function rows(p,k){
 const R=[];
 for(let a=-8;a<=8;a+=2)for(let b=-8;b<=8;b+=2)for(let c=-8;c<=8;c+=2){
  if(a*a+b*b+c*c!==37+6*(2*k-12)-p*p-28*p-49)continue;
  const K=[((2*p+7)*a+b*c)/3,((2*p+7)*b+a*c)/3,((2*p+7)*c+a*b)/3];
  if(K.every(x=>Number.isInteger(x)&&Math.abs(x)<=8))R.push([a,b,c,...K]);
 }return R;
}
function paired(R){
 let out=[];
 for(const a of R)for(const b of R){
  let x=a.map((u,j)=>(u+b[j])/2),y=a.map((u,j)=>(u-b[j])/2);
  if([...x,...y].every(v=>v%2===0&&Math.abs(v)<=4))out.push([...x,...y]);
 }return out;
}

function gate(n){
const w=(x,i)=>((x&i)^((x&i)>>1))&1?-1:1;
const comp=(m,i=0,t=[],R=[])=>{if(i===n-1){R.push([...t,m]);return R;}for(let v=0;v<=m;v++)comp(m-v,i+1,[...t,v],R);return R;};
const spec=x=>Array.from({length:n-1},(_,j)=>x.reduce((s,v,i)=>s+v*w(j+1,i),0));
let RR={},out=[],counts={},rowsCost=0;
for(let M of comp(10)){
 if(M[0]>7 || M[0]<0)continue;
 let p=spec(M);if(p.some(x=>x===-10||x===10))continue;
 for(let N of comp(12)){
 let z=spec(N),L=[];
 if(p.some((v,i)=>z[i]===12?v!==2:v>0))continue;
 let A=2*(128/n-1)+3*N[0]-21-(M[0]*(M[0]-1)/2)-14*M[0];
 if(A<0||N.some((v,i)=>i&&v===0&&7*M[i]>128/n))continue;
 if(M.slice(1).reduce((s,v)=>s+v*(v-1)/2,0)>A)continue;
 for(let i=0;i<n-1;i++){let key=p[i]+","+z[i];L.push(RR[key]??=rows(p[i],(z[i]+12)/2));}
 if(L.some(a=>!a.length))continue;
 let W=Array.from({length:n},(_,i)=>Array.from({length:n-1},(_,j)=>w(j+1,i)));
 let pool=[];
 for(let a of L[0])for(let b of n===2?[[]]:L[1])for(let c of n===2?[[]]:L[2]){
  let B= n===2?[a]:[a,b,c];
  let inv=Array.from({length:6},(_,j)=>W.map(r=>(8+B.reduce((s,v,i)=>s+v[j]*r[i],0))/n));
  if(inv.some(x=>x.some(v=>!Number.isInteger(v)||v<0)))continue;
  pool.push(inv);
 }
 if(pool.length){
 let key=M[0]+","+N[0];counts[key]=(counts[key]??0)+1;
 out.push({M,N,sz:pool.length,inv:pool[0],pool});
 }
 }
}
return {counts,out};
}

function go(M,gates){
let all=Array.from({length:32},(_,i)=>i),out=[];

for(let q of [[0,1,2,3,4,8,16],[0,1,2,4,8,15,16]]){
 let allw=gates.map(()=>[]);let counts=gates.map(()=>0),ex=counts.map(()=>null), ntests=0;
 function sets(n){let out=[];function go(S,j){if(S.length===n){if(norm(S)===raw(S))out.push(S);return;}for(let i=j;i<=32-(n-S.length);i++)go([...S,i],i+1);}go([0],1);return out;}
 function raw(S){return S.reduce((m,x)=>m|1<<x,0)>>>0;}
 function norm(S){return Math.min(...S.map(x=>raw(S.map(y=>x^y))));}
 let Bset=sets(M[1]),Cset=sets(M[2]),aff=[];
 function perms(S,R){if(!R.length){let f=[1,2,4,8,16].map(x=>S[q.indexOf(x)]^S[0]),L=all.map(x=>f.reduce((y,v,j)=>y^(x>>j&1?v:0),0));if(new Set(L).size===32&&q.every(x=>q.includes(L[x]^S[0])))aff.push([L,S[0]]);return;}for(let v of R)perms([...S,v],R.filter(x=>x!==v));}
 perms([],q);
 for(let a of M[0]?all.filter(a=>!q.includes(a)):[-1]){
 if(a>=0&&aff.some(([L,b])=>(L[a]^b)<a))continue;
 let Ga=aff.filter(([L,b])=>a<0||(L[a]^b)===a).map(([L])=>L);
 let m=Array(32).fill(0);
 for(let i=0;i<7;i++)for(let j=0;j<i;j++)m[q[i]^q[j]]++;
 if(a>=0)for(let b of q)m[a^b]+=2;
 if(m.reduce((s,n)=>s+(n/3|0),0)>Math.max(...gates.map(g=>g[0]))) continue;
 for(let B of Bset){
 let b0=raw(B);if(Ga.some(L=>norm(B.map(x=>L[x]))<b0))continue;
 let St=Ga.filter(L=>norm(B.map(x=>L[x]))===b0);
 for(let C of Cset){
 let c0=raw(C);if(St.some(L=>norm(C.map(x=>L[x]))<c0))continue;
  let p=[...B.map(x=>32+x),...C.map(x=>64+x)], w=new Uint8Array(128);w.set(m);
  for(let i=0;i<p.length;i++){for(let j=0;j<i;j++)w[p[i]^p[j]]++;if(a>=0)w[p[i]^a]++;for(let b of q)w[p[i]^b]+=2;}
  if(a>=0)p.unshift(a);
  let n=[0,0,0,0];for(let i=1;i<128;i++)n[i>>5]+=w[i]/3|0;
  let S=[];
  function rec(i,gg){
    if(S.length===M[3]){ for(let j of gg){counts[j]++;allw[j].push({a,B,C,D:[...S],n:[...n]});ex[j]??={a,B,C,D:[...S],n:[...n]};}return;}
    for(let j=i;j<=32-(M[3]-S.length);j++){
     let t=96+j, update=[];
     let add=(h,k)=>{let b=(w[h]+k)/3|0, delta=b-(w[h]/3|0);n[h>>5]+=delta;w[h]+=k;update.push([h,k,delta]);};
     for(let v of p)add(v^t,1);for(let v of S)add(v^j,1);for(let b of q)add(b^t,2);
     let G=gg.filter(g=>n.every((v,k)=>v<=gates[g][k]));
     if(G.length){S.push(j);rec(j+1,G);S.pop();}
     for(let k=update.length-1;k>=0;k--){let [h,r,c]=update[k];w[h]-=r;n[h>>5]-=c;}
    }
  }
  let gg=gates.map((_,i)=>i).filter(g=>n.every((v,k)=>v<=gates[g][k]));if(gg.length){ntests++;rec(0,gg);}
 }
 }
 }
 out.push({q,allw,counts,ex,ntests});
}
return {gates,out};
}
function orbs(M,N,pool){let maps=[];for(let a of [4,8,12])for(let b of [4,8,12])if(a!==b)for(let u=0;u<4;u++)for(let v=0;v<4;v++)for(let sw of [0,1]){
 let g=[1,sw?3:2,a^u,b^v],L=Array.from({length:16},(_,i)=>g.reduce((z,x,j)=>z^(i>>j&1?x:0),0));
 if(M.every((x,j)=>M[L[j]]===x&&N[L[j]]===N[j])) maps.push(L);
}
let D=pool.map(p=>[[7,0,0,0,...p.slice(0,3).flat()],[...N,...p.slice(3).flat()]]),k=x=>x.flat().join(','), R=new Map(D.map(x=>[k(x),x])),out=[];
let all=new Set(R.keys());for(let [s,V] of R){if(!R.has(s))continue;let set=new Set;for(let L of maps){let x=V.map(p=>L.map(z=>p[z])),u=k(x);if(!all.has(u))throw Error('not closed');set.add(u);}for(let u of set)R.delete(u);out.push({Q:V[0],K:V[1],size:set.size});}return out
}
const Q0=[0,1,2,3,4,8,16];
const lut=Array.from({length:32},(_,i)=>Array.from({length:32},(_,j)=>{let z=i&j;z^=z>>>4;z^=z>>>2;z^=z>>>1;return 1-2*(z&1)}));
const cn=(x,y,j)=>x[0]*y[j]+x[1]*y[1^j]+x[2]*y[2^j]+x[3]*y[3^j];
const av=Q=>{let S=[[]];for(let q of Q)S=S.flatMap(v=>Array.from({length:q+1},(_,i)=>[...v,2*i-q]));return S.map(v=>({v,auto:v.map((_,j)=>cn(v,v,j))}));};
function config(core) {
 let {a,B,C,D,n}=core,P=[a<0?[]:[a],B,C,D],p=P.flatMap((S,j)=>S.map(x=>32*j+x));
 let W=new Uint8Array(128);for(let i=0;i<10;i++){for(let j=0;j<i;j++)W[p[i]^p[j]]++;for(let b of Q0)W[p[i]^b]+=2;}for(let i=0;i<7;i++)for(let j=0;j<i;j++)W[Q0[i]^Q0[j]]++;
 W[0]=0;
 let K=[...W].map(u=>u/3|0);if(K.reduce((s,k,j)=>(s[j>>5]+=k,s),[0,0,0,0]).join()!==n.join())throw Error('n mismatch');
 return {P,K};
}
function run(core,orb){
 let {P,K}=config(core),Q=orb.Q,KN=orb.K, sets=[4,8,12].map(i=>av(Q.slice(i,i+4)));
 let by=new Map; for(let Z of sets[2]){let E=by.get(Z.auto[0])||[];E.push(Z);by.set(Z.auto[0],E);}
 let sl=core.n.map((x,j)=>KN[j]-x), cap=(v,n)=>Number.isInteger(v)&&Math.abs(v)<=n&&((v-n)&1)===0;
 let sizes=[];
 for(let h=1;h<32;h++){
  let sign=lut[h], A=P.map(S=>S.reduce((a,x)=>a+sign[x],0)), b=Q0.reduce((a,x)=>a+sign[x],0), Ab=A.map((a,j)=>2*a+(j?0:b));
  let H=A.map((a,j)=>37*(j===0)+6*sign.reduce((s,z,x)=>s+z*K[32*j+x],0)-cn(A,A,j)-4*b*A[j]-(j===0?b*b:0));
  let count=0;
  for(let X of sets[0])for(let Y of sets[1]){
    let z=H[0]-X.auto[0]-Y.auto[0];
    for(let d=-sl[0];d<=sl[0];d+=2)for(let Z of by.get(z+6*d)||[]){
      if([1,2,3].some(j=>!cap((X.auto[j]+Y.auto[j]+Z.auto[j]-H[j])/6,sl[j])))continue;
      let V=[X.v,Y.v,Z.v],ok=true;
      for(let i=0;i<3&&ok;i++){let L=V[(i+1)%3],M=V[(i+2)%3];
       for(let j=0;j<4;j++)if(!cap((cn(Ab,V[i],j)+cn(L,M,j))/3,KN[4*(i+1)+j])){ok=false;break;}
      }
      if(ok)count++;
    }
  }
  sizes.push(count);if(!count)break;
 }
 return sizes;
}
let R=gate(4).out,groups=[], hist={},all=0;
const C4=[0,1,2,3], chk=(ok,msg)=>{if(!ok)throw Error(msg);};
const massSanity=({Q,K},M,N)=>{
 const Q0=Q.slice(0,4), E=[Q.slice(4,8),Q.slice(8,12),Q.slice(12,16)];
 for(let j=0;j<4;j++){
  const lh=cn(M,M,j)+4*cn(M,Q0,j)+cn(Q0,Q0,j)+E.reduce((s,v)=>s+cn(v,v,j),0);
  chk(lh===128+(j===0?37:0)+6*N[j],"H mass row");
  for(let i=0;i<3;i++){
   const ext=2*cn(M,E[i],j)+cn(Q0,E[i],j)+cn(E[(i+1)%3],E[(i+2)%3],j);
   chk(ext===64+3*K[4*(i+1)+j],"exterior mass row");
  }
 }
};
let Ms=[...new Set(R.filter(y=>y.M[0]<=1).map(y=>[y.M[0],...y.M.slice(1).sort((a,b)=>a-b)].join()))];
chk(Ms.length===8,"low occupation shapes");
let tables=[];
for(let M of Ms){
 let inlet=R.filter(y=>y.M.join()===M);
 let {gates,out}=go(inlet[0].M,inlet.map(y=>y.N));
 let totals=[0,0], hct=out.map(x=>x.allw.reduce((a,b)=>a+b.length,0));
 for(let q=0;q<2;q++)for(let i=0;i<gates.length;i++){
  const cores=out[q].allw[i];if(!cores.length)continue;
  chk(q===0,"six-circuit core unexpectedly survived");
  for(let o of orbs(inlet[i].M,inlet[i].N,inlet[i].pool)){
   massSanity(o,inlet[i].M,inlet[i].N);
   for(let c of cores){
    let h=run(c,o),j=h.length;
    chk(!h.at(-1),JSON.stringify({M,N:inlet[i].N,c,o,h}));
    hist[j]=(hist[j]||0)+1;all++;totals[q]++;
   }
  }
 }
 tables.push({M,N:gates,coreCounts:out.map(x=>x.counts),hct,rowsChecked:totals});
}
chk(all===709,"core-orbit total "+all);
console.log(JSON.stringify({all,hist,tables}));
