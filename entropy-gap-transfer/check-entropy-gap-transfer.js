
"use strict";
function ok(x,msg="assert"){if(!x)throw Error(msg);}
function sign(x){return x<0n?-1:x>0n?1:0;}
function cmpToCenter(p,s,q){
 const e=BigInt(q-1), z=p*(s-p), w=s*s;
 const Dn=(s-p)**e-p**e, Dd=(s-2n*p)*s**(e-1n);
 const alphaN=z*Dn*Dn,alphaD=w*Dd*Dd*e*e;
 const Pow=1n<<BigInt(2*q-3), mul=alphaN*Pow, residual=alphaD-mul;
 if(residual<0n)return 1;
 return sign(4n*mul*mul*z-residual*residual*w);
}
function dec(a,q){
 let s=a.toString().padStart(q+1,"0");
 return s.slice(0,-q)+"."+s.slice(-q);
}
function bracket(q,k){
 const s=10n**BigInt(k);
 let lo=0n,hi=s*49n/100n;
 ok(cmpToCenter(lo,s,q)<0&&cmpToCenter(hi,s,q)>0);
 while(hi-lo>1n){const mid=(lo+hi)>>1n;if(cmpToCenter(mid,s,q)<0)lo=mid;else hi=mid;}
 ok(cmpToCenter(lo,s,q)<0&&cmpToCenter(hi,s,q)>=0);
 const asym=8*(q-1)**2 * 4**(-q);
 return [q,dec(lo,k),dec(hi,k), (Number(lo)/Number(s)/asym).toPrecision(8)];
}
const result=[5,6,7,9,10,20,50,100].map(q=>bracket(q,Math.max(14,Math.ceil(q*Math.log10(4))+8)));
console.log(JSON.stringify(result));