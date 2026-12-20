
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

const D=[...Array(10).keys()],W=[];
function gen(k,t,M){if(t.length===k){if(k-(M>>1&1)===5)W.push({k,M,j:t.indexOf('1')});return;}for(let d of D)if(d!==k&&!(M>>d&1))gen(k,t+d,M|1<<d);}
gen(5,'',0);gen(6,'',0);
const E=[];
function score(C,m){let b=8-(m===9?2:1),p=512|1<<5|1<<m,total=0;
 for(let [s,n] of Object.entries(C)){let k=Number(s[0]);total+=dual([{n,z:Array.from({length:b},(_,d)=>[(b-d)*F[9-k],U(k,d,p)])}]).bound;}
 return total;
}
for(let c=1;c<5;c++){
 let rows=[];
 for(let h of [0,1,10]){
  let allowed=W.filter(t=>t.j<0||t.j===5?h===0:t.j<c?h===10:h===1),A=[];
  if(h===0)for(let q of [1,2,5,6]){let C={};for(let t of allowed){let s=t.k+'/'+(q!==1&&(t.M>>q&1));C[s]=(C[s]??0)+1;}
   for(let m=6;m<=9;m++)A.push([q,m,score(C,m)]);
  } else {
   let C={};for(let t of allowed){let s=t.k+'/'+(4*(t.M>>0&1)+2*(t.M>>2&1)+(t.M>>3&1));C[s]=(C[s]??0)+1;}
   for(let m=7;m<=9;m++)A.push(['Y023',m,score(C,m)]);
  }
  rows.push([h,A.sort((a,b)=>b[2]-a[2])[0]]);
 }
 E.push({c,rows,cap:rows.reduce((z,x)=>z+x[1][2],0)});
}
console.log(JSON.stringify({n:W.length,E,cap:Math.max(...E.map(x=>x.cap))}));
