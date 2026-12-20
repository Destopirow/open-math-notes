
'use strict';
const A=[0,2,4,6,9,12,16,20,25,30],Rc=[0,1,2,3,5,7,11,15,22,30],Q=[0,2,3,4,5,6,7,8,9,10],F=[1];for(let j=1;j<=9;j++)F.push(F[j-1]*j);
const OM=Object.create(null),UM=Object.create(null);
function width(k,m){
 let n=Math.min(k,m),g=Math.floor((n+2)*(n+2)/4);
 return Math.max(g,Math.min(k,m)+1,Rc[m]); // support-known Y constant, L generous including zero, R all profile count
}
function U(k,d,p){
 let key=[k,d,p].join('/');if(UM[key]!==undefined)return UM[key];let z=1;
 for(let m=1;m<=9;m++){let f=1+(p>>m&1);if(f<=d) z=Math.max(z,width(k,m)*U(k,d-f,p|1<<m));}
 return UM[key]=z;
}
function dual(V){let B=null,breaks=new Map([['zero',[0n,1n]]]);
 for(let {n,z:A} of V)for(let [x,u,p] of A) {
  breaks.set('z'+x+':'+u,[BigInt(x)*BigInt(u),1n]);
  for(let [y,v] of A){if(u===v)continue;let num=BigInt(x-y)*BigInt(u)*BigInt(v),den=BigInt(v-u);
   if(den<0n){den=-den;num=-num;}if(num>=0n)breaks.set(num+'/'+den,[num,den]);}
 }
 for(let [n,d] of breaks.values()){
  let N=n,D=d,prices=[];
  for(let {n:K,z:A} of V){let aa=0n,bb=1n;
   for(let [x,u] of A){let a=BigInt(x)*d*BigInt(u)-n,b=BigInt(u)*d;if(a*bb>aa*b){aa=a;bb=b;}}
   prices.push([aa.toString(),bb.toString()]);N=N*bb+BigInt(K)*aa*D;D*=bb;
  }
  if(!B||N*B.D<B.N*D)B={N,D,prices,z:[n.toString(),d.toString()]};
 }
 return {bound:Number(B.N/B.D),prices:B.prices,z:B.z};
}
function ord(k,b,p){
 const key=[k,b,p].join('/');if(OM[key]!==undefined)return OM[key];
 if(!b)return 0;
 let n=F[k],A=Array.from({length:b},(_,i)=>[(b-i)*F[9-k],U(k,i,p)]);
 return OM[key]=dual([{n,z:A}]).bound;
}

const D=[...Array(10).keys()],S=[];
for(let M=0;M<1024;M++){let k=M.toString(2).replaceAll('0','').length;if(k===10||M>>k&1)continue;let r=k-(M>>1&1);if(r>=5&&r<=7)S.push({M,k,r});}
const out=[];
for(let r of [5,6,7]){
 let rows=[];
 function val(H,w){
  let b=8-(w===9||w===r?2:1),p=512|1<<r|1<<w,total=0;
  for(let [key,n] of Object.entries(H)){let k=Number(key[0]);total+=dual([{n,z:Array.from({length:b},(_,d)=>[(b-d)*F[9-k],U(k,d,p)])}]).bound;}
  return total;
 }
 for(let c=1;c<r;c++){
  const hist=(h,b)=>{
   let H={};for(let {M,k} of S.filter(x=>x.r===r)){
    let m=k===r?(h===0?F[k]:0):F[r]*({0:1,10:c,1:r-c}[h]);if(!m)continue;
    let q=h===0?(b===1?0:(M>>b&1)):4*(M&1)+2*(M>>2&1)+(M>>3&1),key=[k,q].join('/');H[key]=(H[key]??0)+m;
   }
   return H;
  };
  let Q=[];
  for(let h of [0,1,10]){
   let E=[];
   for(let b of h===0?[1,2,r,r+1]:[0]){let H=hist(h,b);
    for(let w=h===0?r+1:7;w<=9;w++)E.push([b,w,val(H,w)]);
   }
   Q.push([h,E.sort((a,b)=>b[2]-a[2])[0]]);
  }
  rows.push({c,cap:Q.reduce((a,[h,q])=>a+q[2],0),Q});
 }
 out.push({r,top:rows.sort((a,b)=>b.cap-a.cap)[0],rows});
}
console.log(JSON.stringify(out));
