'use strict';
const F=[1];for(let i=1;i<=9;i++)F[i]=i*F[i-1];
const ch=(n,k)=>k<0||k>n?0:F[n]/F[k]/F[n-k];
function ftable(seg,n){let f=new Float64Array(n+1),j=0;for(let [w,s]of seg){for(let a=0;a<w&&j<n;a++,j++)f[j+1]=f[j]+s;}for(;j<n;j++)f[j+1]=f[j];return f;}
const allowed='012345679';
function gpairs(x,y,k,rg){
 const dim=(x+1)*(y+1), stride=y+1, pairs=[];
 for(let u=0;u<=x;u++)for(let v=0;v<=y;v++)if(u+v)pairs.push([u,v]);
 function lists(cnt){
  let all=[],a=[];
  function go(u,v,j){all.push([u,v,a.slice()]);if(a.length===cnt)return;
   for(let k=j;k<pairs.length;k++){let [s,t]=pairs[k];if(u+s<=x&&v+t<=y){a.push(pairs[k]);go(u+s,v+t,k);a.pop();}}
  }go(0,0,0);return all;
 }
 const aa=lists(rg), bb=lists(9-rg),res=[], P=new Int32Array(dim),S=new Int32Array(dim),T=new Int32Array(dim);
 function evaluate(A,B){
  P.fill(0);S.fill(0);T.fill(0);P[0]=1;
  let w=[...A,...Array.from({length:rg-A.length},()=>[0,0]),...B,...Array.from({length:9-rg-B.length},()=>[0,0])];
  for(let d=0;d<9;d++){
   let [u,v]=w[d];
   for(let i=x;i>=0;i--)for(let j=y;j>=0;j--){
    let t=i*stride+j,l=i?t-stride:-1,r=j?t-1:-1;
    let a=S[t]+(l<0?0:u*S[l])+(r<0?0:v*S[r])+(d<rg?P[t]:0),
        b=T[t]+(l<0?0:u*T[l])+(r<0?0:v*T[r])+(d>=rg?P[t]:0);
    P[t]+=(l<0?0:u*P[l])+(r<0?0:v*P[r]);S[t]=a;T[t]=b;
   }
  }
  let g0=[],g1=[],z0=0,z1=0;
  for(let i=0;i<=x;i++)for(let j=0;j<=y;j++){
   let a=0,b=0;
   for(let u=i;u<=x;u++)for(let v=j;v<=y;v++){
    let h=(u+v-i-j)&1?-1:1, c=h*ch(u,i)*ch(v,j)*F[k-u-v],t=u*stride+v;
    a+=c*S[t];b+=c*T[t];
   }
   if(a<0||b<0)throw Error('negative');g0.push(a);g1.push(b);z0+=a;z1+=b;
  }
  if(z0!==rg*F[k]||z1!==(9-rg)*F[k])throw Error('mass');
  return [g0,g1,w];
 }
 return {aa,bb,evaluate};
}
function ys(a,rg){
 const parts=[];
 function go(m,k,u,p,cb){if(k===0){cb(p,m);return;}
  for(let j=u;j<=m;j++)go(m-j,k-1,j,p.concat(j),cb);
 }
 // Enumerate counts on distinguished group of size 2 and on the other 7 digits.
 go(a,rg,0,[],(L,rest)=>go(rest,9-rg,0,[],(R,excluded)=>{
  const x=a-excluded,C=[L,R].map(D=>{const M=new Int32Array(a+1);for(let t of D)M[x-t]+=F[8];return [...M];});
  parts.push([C,[...L,...R],excluded]);
 }));
 return parts;
}
function compile(D,rg=4,widths=[4]){
 const k=8,out=[];
 for(let {a,seg}of D.out){if(!widths.includes(a))continue;const f=ftable(seg,282240),score=l=>l.reduce((z,x)=>z+f[x],0);
  let v=[-1,-1],w=[null,null],num=0;
  for(let c=1;c<Math.max(2,a);c++){
   let x=Math.min(k,c),y=Math.max(0,Math.min(k,a)-c),{aa,bb,evaluate}=gpairs(x,y,k,rg);
   for(let [u,v0,L]of aa)for(let [u1,v1,R]of bb)if(u+u1<=x&&v0+v1<=y){
    num++;let h=evaluate(L,R);
    for(let i=0;i<2;i++){let z=score(h[i]);if(z>v[i]){v[i]=z;let ll='',rr='';for(let j=0;j<9;j++){ll+=allowed[j].repeat(h[2][j][0]);rr+=allowed[j].repeat(h[2][j][1]);}
     w[i]={q:ll+'8'.repeat(x-ll.length)+rr+'8'.repeat(y-rr.length)+'8'.repeat(a-x-y),cut:c,h:h[i]};}}
   }
  }
  let y=[-1,-1],wy=[null,null],ny=0;
  for(let [h,co,z0]of ys(a,rg)){
   ny++;for(let i=0;i<2;i++){let z=score(h[i]);if(z>y[i]){y[i]=z;wy[i]={q:co.map((x,j)=>allowed[j].repeat(x)).join('')+'8'.repeat(z0),h:h[i]};}}
  }
  out.push({a,num,ny,G:v,Y:y,cellG:w,cellY:wy});
 }
 return out;
}

if(typeof require==='function'&&require.main===module){
 const fs=require('node:fs'),A=require('node:assert/strict'),D=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
 const v=compile(D,4,[4]);A.equal(v[0].num,255);A.equal(v[0].ny,38);A.equal(v[0].G[0],589684424334);A.equal(v[0].Y[0],589684424334);console.log(JSON.stringify(v));
 }
