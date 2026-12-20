'use strict';

const J=[0,1,2,3], chi=x=>1-2*((x^(x>>1))&1),X=J.map(a=>J.map(b=>chi(a&b)),),T={};
const wOK=w=>Number.isInteger(w)&&w>=0&&w<=36&&![0,1,2,32,35,36].includes(w);
for(let p=-8;p<=8;p+=2){let rec={};
for(let c=-9;c<=9;c+=2)for(let u=-8;u<=8;u+=2)for(let v=-8;v<=8;v+=2){
 let row=[6,c,u,v],z=(p*p+24*p+row.reduce((s,x)=>s+x*x,0)-37)/6;
 if(z%2||Math.abs(z)>6)continue;
 if(J.some(t=>{let q=row.reduce((s,x,i)=>s+x*chi(i&t),0);return !wOK((253-p*p-4*p*q-q*q)/12)}))continue;
 if(J.slice(1).some(t=>{let [i,j]=[1,2,3].filter(i=>i!==t),k=((2*p+6)*row[t]+row[i]*row[j])/3;return k%2||Math.abs(k)>(t===1?14:8)}))continue;
 (rec[[z,u,v].join(',')]??=[]).push(c);
}T[p]=rec;}
function comps(n){let out=[],s=[];function f(k){if(s.length===3){out.push([...s,k]);return;}for(let i=0;i<=k;i++){s.push(i);f(k-i);s.pop();}}f(n);return out;}
const fft=a=>X.map(row=>a.reduce((s,v,i)=>s+v*row[i],0));
const Ks=comps(6).filter(a=>a[0]===4&&((a[1]===2)||(a[1]===1&&a[2]===1))).map(k=>[k,fft(k)]);
const Ms=comps(10).filter(a=>fft(a).slice(1).every(p=>Object.keys(T[p]||{}).length));
const Qs=comps(8).map(a=>[a,fft(a)]);
const R=Array.from({length:3},()=>({records:0,trials:0,ambient:0,keep:0})); const sign=z=>chi((z&3)^ (z>>2)); let valid=0,no=0,tight=0,signTrials=0,slack=0, survivors=0;
for(let M of Ms){let p=fft(M);for(let [K,z] of Ks)for(let [U,u] of Qs)for(let [V,v] of Qs){
 let list=J.slice(1).map(i=>T[p[i]][[z[i],u[i],v[i]].join(',')]);if(list.some(x=>!x))continue;
 for(let a of list[0])for(let b of list[1])for(let c of list[2]){
  let cc=[9,a,b,c],C=fft(cc).map(x=>x/4);if(!C.every(x=>Number.isInteger(x)&&x>=0))continue;
  let Z=[[14],[8],[8]];for(let i=1;i<4;i++){let b=2*p[i]+6;Z[0].push((b*cc[i]+u[i]*v[i])/3);Z[1].push((b*u[i]+cc[i]*v[i])/3);Z[2].push((b*v[i]+cc[i]*u[i])/3);}
  let E=Z.map(s=>fft(s).map(x=>x/4));if(!E.every(a=>a.every(x=>Number.isInteger(x)&&x>=0)))continue;
  valid++;
  let rec=R[M[0]],vals=[],ns=[...M.slice(1),...C,...U,...V],cap=[...K,...E.flat()];
  rec.records++; let keep=true; const suite=[[[0,2,-4],[0,0,-4],[0,4,-2],[0,2,-2],[0,0,-2]], [[-1,-4,2],[-1,-4,4],[1,2,-2],[1,2,0]],[[2,2,-2],[2,2,0],[-2,0,-4],[0,-4,-2],[-2,0,-2],[0,-4,0]]][M[0]]; for(let [p0,b0,d0] of suite){
  let dimensionPass=0;
  function signs(i,left,span){
    if(i<ns.length){const l=i+1,newdir=!(span&(1<<l));let bigger=span; if(newdir)for(let t=0;t<16;t++)if(span&(1<<t))bigger|=1<<(l^t); for(let z=newdir?(ns[i]&1):-ns[i];z<=ns[i];z+=2)if(z*z<=left){vals[i]=z;signs(i+1,left-z*z,z?bigger:span);}return;}
    if(left)return;
    rec.trials++;
    let pp=fft([p0,...vals.slice(0,3)]),q=[b0,0,0,0,...vals.slice(3)], kh=[];
    for(let t=0;t<16;t++){
      let p=pp[t&3], y=q.reduce((s,x,i)=>s+x*sign(t&i),0), f=p*p+4*p*y+y*y;
      if(!wOK((253-f)/12))return;
      kh.push((f-37)/6);
    }
    rec.ambient++;
    for(let u=0;u<16;u++){
      let x=kh.reduce((s,h,t)=>s+h*sign(t&u),0)/16;
      if(Math.abs(x)>cap[u]||(x-cap[u])%2||(u===0&&x!==d0))return;
    }
    rec.keep++;dimensionPass++;
  }
  signs(0,37+6*d0-p0*p0-4*p0*b0-b0*b0,1);
   if(dimensionPass){rec[p0+","+b0+","+d0]=(rec[p0+","+b0+","+d0]??0)+1;(rec.examples??=[]).push([p0,b0,d0,M,K,C,U,V,E]);}
  }
 }
}}

if(JSON.stringify(R.map(({examples,...a})=>a))!==JSON.stringify([{records:64,trials:166016,ambient:1536,keep:480,'0,0,-4':64,'0,2,-2':64,'0,0,-2':64,'0,2,-4':32,'0,4,-2':32},{records:48,trials:317024,ambient:768,keep:32,'1,2,0':16},{records:160,trials:797440,ambient:3008,keep:32,'-2,0,-2':32}]))throw Error('totals');
const sh=(x,a)=>x.map((_,i)=>x[i^a]);
for(const [a,b,d,M,K,C,U,V,E] of R[1].examples){const c=C.indexOf(7),u=U.indexOf(4)^1,v=c^u;
if(JSON.stringify([M,K,sh(C,c),sh(U,u),sh(V,v),sh(E[0],c),sh(E[1],u),sh(E[2],v)])!=='[[1,3,3,3],[4,2,0,0],[7,2,0,0],[0,4,2,2],[4,0,2,2],[4,6,2,2],[4,0,2,2],[0,4,2,2]]')throw Error('physical shape');}
for(const [a,b,d,M,K,C,U,V,E] of R[0].examples){const c=C.indexOf(Math.max(...C)),u=U.indexOf(Math.max(...U)),v=c^u;let X=sh(C,c),P=sh(U,u),Q=sh(V,v),Y=sh(E[1],u);let j=P.indexOf(0);
if(Y[j]!==1&&Y[j]!==0)throw Error('wrong K small box');const first=Array.from({length:4},(_,i)=>X[i]*Q[i^j]).filter(Boolean).sort((a,b)=>a-b);
if(!(Y[j]===1&&first.join()==='1,6'||Y[j]===0&&first.join()==='4'))throw Error('empty-P physical exit');}
console.log(JSON.stringify(R.map(({examples,...a})=>({...a,recordsSurviving:examples?.length}))));