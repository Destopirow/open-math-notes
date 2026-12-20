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

function r3proj(){
 const A=gate(4).out.filter(x=>x.M[0]===3);
 const M=[3,2,2,3],N=[11,0,0,1],B=[0,2,2,4];
 const out=A.filter(x=>x.M.join()===M.join()).map(x=>[x.N,x.sz]);
 let R=A.find(x=>x.M.join()===M.join()&&x.N.join()===N.join());
 for(let P of R.pool){
  const shifts=P.map(a=>[0,1,2,3].find(k=>a.every((v,i)=>v===B[i^k])));
  if(shifts.includes(undefined)||(shifts[0]^shifts[1]^shifts[2])||shifts.slice(0,3).join()!==shifts.slice(3).join())throw Error("shear");
 }
 return {n:A.length,out};
}
function k11reserve(){
 const QQ=[[0,1,2,3,4,8,16],[0,1,2,4,8,15,16]], O=[];
 function cost(W){return W.reduce((s,v)=>s+Math.max(0,Math.ceil((v-2)/3)),0);}
 for(let Q of QQ){
 let R=Array.from({length:32},(_,i)=>i).filter(x=>!Q.includes(x)), base=Array(32).fill(0),H={},ans={},first;
 Q.forEach((v,i)=>{for(let j=0;j<i;j++)base[v^Q[j]]++;});
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)for(let k=j+1;k<R.length;k++){
  let A=[R[i],R[j],R[k]], W=base.slice();
  A.forEach((v,i)=>{for(let j=0;j<i;j++)W[v^A[j]]++;for(let q of Q)W[v^q]+=2;});
  let K=cost(W);if(K>11)continue;
  let forbid=new Set(Q.flatMap(q=>[...Q,...A].map(y=>q^y))), S=Array.from({length:31},(_,i)=>i+1).filter(d=>!forbid.has(d));
  for(let d of S){
    W[d]+=2;
    if(cost(W)>11){W[d]-=2;continue;}
    const D=Array.from({length:32},(_,i)=>i).filter(x=>!Q.includes(x)&&!Q.includes(x^d)); // candidate physical C base in zero boxes
    let T=new Set();
    for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)for(let k=j+1;k<D.length;k++){
     let r=[D[i]^D[j],D[i]^D[k],D[j]^D[k]].sort((a,b)=>a-b);
     T.add(r.join());
    }
    for(let key of T){
     let r=key.split(",").map(Number);
     r.forEach(x=>W[x]++);
     let V=cost(W), kind=r.includes(d)?"in":"out";
     if(V<=11){
      H[[kind,V]]=(H[[kind,V]]??0)+1;
      let C=[d,...r.map(x=>d^x)],cap=C.reduce((s,x)=>s+2+3*Math.max(0,Math.ceil((W[x]-2)/3))-W[x],0)+3*(11-V);
      if(kind==="in"||cap>=6){ans[[kind,V]]=(ans[[kind,V]]??0)+1;first??={A,d,r,V,cap};}
     }
     r.forEach(x=>W[x]--);
    }
    W[d]-=2;
  }
 }
 O.push({H,ans,first});
 }
 return O;
}
function rowEnergy(){
  let O={};
  for(let D of [0,2])for(let c of [-3,-1,1,3]){
  let Z=new Map();
  for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let e=-2;e<=2;e++)
  for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)
  for(let X=-1;X<=1;X++)for(let Y=-1;Y<=1;Y++)for(let V=-1;V<=1;V++){
   let u=[a,b,e],f=[x,y,z],g=[X,Y,V];
   let h=u.reduce((s,v,i)=>s+v*f[i],0), h2=u.reduce((s,v,i)=>s+v*g[i],0);
   if(h!==h2||(!D&&h))continue;
   if(u.some((v,i)=>c*v+u[(i+1)%3]*u[(i+2)%3]+f[(i+1)%3]*f[(i+2)%3]+g[(i+1)%3]*g[(i+2)%3]+D*(f[i]+g[i])))continue;
   let t=[...u,...f,...g].reduce((s,v)=>s+v*v,0);
   if(!Z.has(h))Z.set(h,new Set());
   Z.get(h).add(t);
  }
  O[D+","+c]=Z;
  }
  return O;
}
function k11spect(){
 const O=rowEnergy(), Q=[0,1,2,3,4,8,16];
 const coords=Array.from({length:32},(_,i)=>i),F=coords.map(a=>coords.map(x=>([1,2,4,8,16].filter(i=>x&a&i).length%2)?-1:1));
 const q=F.map(r=>Q.reduce((s,x)=>s+r[x],0));
 const R=coords.filter(x=>!Q.includes(x)), base=Array(32).fill(0);
 Q.forEach((v,i)=>{for(let j=0;j<i;j++)base[v^Q[j]]++;});
 const f=v=>Math.max(0,Math.ceil((v-2)/3));
 const cap=W=>W.reduce((s,v)=>s+f(v),0);
 const total={},some={},first={};
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)for(let k=j+1;k<R.length;k++){
  let A=[R[i],R[j],R[k]], W=base.slice(), ah=F.map(r=>A.reduce((s,x)=>s+r[x],0));
  A.forEach((v,i)=>{for(let j=0;j<i;j++)W[v^A[j]]++;for(let q of Q)W[v^q]+=2;});
  let K=cap(W);if(K>11)continue;
  let forbid=new Set(Q.flatMap(q=>[...Q,...A].map(y=>q^y))), S=coords.slice(1).filter(d=>!forbid.has(d));
  for(let d of S){
    W[d]+=2;
    if(cap(W)>11){W[d]-=2;continue;}
    const D=coords.filter(x=>!Q.includes(x)&&!Q.includes(x^d)); 
    for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)for(let k=j+1;k<D.length;k++){
      let C=[D[i],D[j],D[k]], r=[C[0]^C[1],C[0]^C[2],C[1]^C[2]];
      r.forEach(x=>W[x]++);
      let V=cap(W), kind=r.includes(d)?"in":"out";
      if(V<=11){
       let G=[d,...r.map(x=>d^x)], Ccap=G.reduce((s,x)=>s+2+3*f(W[x])-W[x],0)+3*(11-V);
       if(kind==="in"||Ccap>=6){
        total[kind]=(total[kind]??0)+1;
        let K=W.map(f),Ks=K.flatMap((v,i)=>v?[[i,v]]:[]);
        let ok=true;
        for(let l=1;l<32;l++){
         const a=ah[l], b=q[l], c=C.reduce((s,x)=>s+F[l][x],0), D=F[l][d]+1, h=D?-(a+c+2*b)/2:0;
         const E=O[D+","+c].get(h);
         if(!E){ok=false;break;}
         const v=a*a+4*a*b+b*b+2*D*D+c*c, z=Ks.reduce((s,[x,w])=>s+w*F[l][x],0);
         if(![...E].some(e=>{let k=(v+4*e-37)/6;return Number.isInteger(k)&&Math.abs(k-z)<=11-V&&(11-V-(k-z))%2===0;})){ok=false;break;}
        }
        if(ok){some[kind]=(some[kind]??0)+1;first[kind]??={A,C,d,V,K};}
       }
      }
      r.forEach(x=>W[x]--);
    }
    W[d]-=2;
  }
 }
 return {total,some,first};
}
const P=r3proj(), R=k11reserve(), S=k11spect();
if(P.n!==6||JSON.stringify(P.out)!=="[[[7,0,0,5],1],[[11,0,0,1],16]]"||R[1].H["out,11"]!==27780||Object.keys(R[1].ans).length||String([S.total.in,S.total.out])!=="81432,134424"||Object.keys(S.some).length)
throw Error(JSON.stringify({P,R,S}));
console.log(JSON.stringify({P,R,S}));