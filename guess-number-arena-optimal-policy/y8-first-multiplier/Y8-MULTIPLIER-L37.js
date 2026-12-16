'use strict';
const F=[1];for(let i=1;i<=9;i++)F[i]=i*F[i-1];
function pop(n){n-=n>>>1&0x55555555;n=(n&0x33333333)+(n>>>2&0x33333333);return ((n+(n>>>4)&0x0f0f0f0f)*0x01010101)>>>24}
function ftable(seg,n){let f=new Float64Array(n+1),j=0;for(let [w,s]of seg)for(let a=0;a<w&&j<n;a++,j++)f[j+1]=f[j]+s;for(;j<n;j++)f[j+1]=f[j];return f;}
function canon(s){let v=new Int8Array(9).fill(-1),u=0,k='';for(let x of s){let i=+x;if(v[i]<0)v[i]=u++;k+=v[i]}return [k,u]}
function run(D,rg=4,minA=3,maxA=7){
 const cache=new Map, Q=[],fs=[null,...D.out.map(x=>ftable(x.seg,282240))],top=Array.from({length:10},()=>[0,0]),wit=Array.from({length:10},()=>[null,null]);
 let leaves=0,n=0,tries=0;
 function shadow(q,r){
  let H=cache.get(q);if(H)return H;
  H=new Int32Array(10);
  let p=new Uint16Array(9),w=F[8]/F[r];if(!w)throw Error('rank');
  for(let i=0;i<q.length;i++)p[+q[i]]|=1<<i;
  function visit(U,S){
   if(!U){H[pop(S)]+=w;leaves++;return;}
   for(let t=U;t;t&=t-1){let x=t&-t,i=31-Math.clz32(x),u=S|p[i];visit(U^x,u&~(u-((S<<1)|1)));}
  }
  visit((1<<r)-1,0);cache.set(q,H);return H;
 }
 function word(q,r){
  n++;let H=[];
  for(let i=0;i<9;i++){
   let [p,s]=i<r?canon(q.replaceAll(String(i),'')):[q,r];H.push(shadow(p,s));
  }
  let z=new Int32Array(10);for(let h of H)for(let j=0;j<=q.length;j++)z[j]+=h[j];
  for(let mask=0;mask<512;mask++){if(pop(mask)!==rg)continue;
   let A=new Int32Array(q.length+1),B=new Int32Array(q.length+1),a0=0,b0=0;
   for(let l=0;l<=q.length;l++){let x=0;for(let j=0;j<9;j++)if(mask>>j&1)x+=H[j][l];A[l]=x;B[l]=z[l]-x;a0+=A[l];b0+=B[l];}
   if(a0!==rg*40320||b0!==(9-rg)*40320)throw Error('mass');
   for(let width=Math.max(minA,q.length);width<=maxA;width++){
    let f=fs[width],u=0,v=0;tries++;
    for(let h=0;h<=q.length;h++){u+=f[A[h]];v+=f[B[h]];}
    if(u>top[width][0]||v>top[width][1]){
     let p=[],h=0,g=rg,al='012345679';for(let x=0;x<9;x++)p[x]=al[mask>>x&1?h++:g++];
     let Q=[...q].map(x=>p[+x]).join('')+'8'.repeat(width-q.length);
     if(u>top[width][0]){top[width][0]=u;wit[width][0]={q:Q,h:[...A]};}
     if(v>top[width][1]){top[width][1]=v;wit[width][1]={q:Q,h:[...B]};}
    }
   }
  }
 }
 function grow(q,r){
  word(q,r);
  if(q.length<maxA)for(let j=0;j<Math.min(9,r+1);j++)grow(q+j,Math.max(r,j+1));
 }
 grow('',0);
 return {n,leaves,tries,cache:cache.size,top,wit};
}


if(typeof require==='function'&&require.main===module){
 const fs=require('node:fs'),A=require('node:assert/strict'),D=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
 const v=run(D,4,3,7);A.equal(v.n,1156);A.equal(v.leaves,52610);A.deepEqual(v.top.slice(3,8).map(x=>x[0]),[571787777118,575181054918,565772305818,567790732344,556188003870]);console.log(JSON.stringify(v));
 }
