"use strict";
function W(a){let b=a.slice();for(let l=1;l<b.length;l*=2)for(let i=0;i<b.length;i+=2*l)for(let j=i;j<i+l;j++){let v=b[j];b[j]+=b[j+l];b[j+l]=v-b[j+l]}return b;}
function pc(a){let t=0;while(a){a&=a-1;t^=1}return t;}
const results=[];
for(let r of [5,6]){
 const N=1<<r,base=[0,...Array.from({length:r},(_,i)=>1<<i)],extra=Array.from({length:N},(_,i)=>i).filter(x=>!base.includes(x)),need=8-r;
 let n=[0,0,0,0,0],eg;
 function shapes(i,L){if(L.length===need){n[0]++;test(base.concat(L));return}for(let j=i;j<=extra.length-need+L.length;j++)shapes(j+1,[...L,extra[j]])}
 function test(H){
   const signs=H.map(x=>Array.from({length:N},(_,chi)=>1-2*pc(x&chi)));
   const initial=Array.from({length:N},(_,chi)=>signs.reduce((s,l)=>s+l[chi],0));
   let data=[];
   for(let fmask=0;fmask<(1<<need);fmask++){
    let f=initial.map((v,x)=>v-2*signs.slice(r+1).reduce((s,z,i)=>s+((fmask>>i)&1)*z[x],0));let order=Array.from({length:N},(_,i)=>i).sort((a,b)=>Math.abs(f[b])-Math.abs(f[a]));
    n[1]++;data.push({f,order,fmask});
   }
   for(let gmask=0;gmask<256;gmask++){
    const g=initial.map((v,x)=>v-2*signs.slice(1).reduce((s,z,i)=>s+((gmask>>i)&1)*z[x],0));
    for(let {f,order,fmask} of data){if(order.some(x=>(3*g[x])%f[x]))continue;n[2]++;
     let sq=0;const sh=g.map((v,x)=>{let t=3*v/f[x];sq+=t*t;return t});
     if(sq!==33*N&&sq!==37*N)continue;n[3]++;
     const a=W(sh);let last=0,even=0,ok=true;
     for(let v of a){if(!v)continue;if(Math.abs(v)===N)last++;else if(Math.abs(v)===2*N)even++;else{ok=false;break}}
     if(ok&&last===1&&(even===8||even===9)){n[4]++;if(!eg)eg={H,fmask,gmask,a:a.map(v=>v/N),f,g};}
    }
   }
 }
 shapes(0,[]);results.push({r,n,eg});
}
if(JSON.stringify(results.map(x=>[x.r,x.n]))!=="[[5,[2600,20800,21700,660,0]],[6,[1596,6384,6384,0,0]]]")throw Error(JSON.stringify(results));console.log(JSON.stringify(results));
{
 const H=[0,1,2,4,8,16,32],N=64,S=Array.from({length:N},(_,x)=>Array.from({length:N},(_,i)=>1-2*pc(x&i)));
 const f=W(Array.from({length:N},(_,x)=>Number(H.includes(x))));
 let records=0,coeffOK=0;
 function probe(g){records++;const sh=g.map((v,x)=>3*v/f[x]);if(sh.some(x=>x%1))return;let a=W(sh).map(v=>v/N),n1=0,n2=0;
  for(let v of a){if(!v)continue;if(Math.abs(v)===1)n1++;else if(Math.abs(v)===2)n2++;else return;}if(n1===1)coeffOK++;}
 for(let m=0;m<64;m++){
  const g=Array(N).fill(0);H.forEach((v,i)=>g[v]=i?1-2*((m>>(i-1))&1):1);const gh=W(g);probe(gh);
  for(let j=0;j<N;j++)for(let sg of [-1,1]){if(g[j]&&g[j]*sg<0)continue;probe(gh.map((v,x)=>v+2*sg*S[j][x]));}
 }
 if(records!==7808||coeffOK)throw Error(JSON.stringify({records,coeffOK}));console.log(JSON.stringify({h:7,rank:6,records,coeffOK}));
}
