
'use strict';
const expected=(a)=>{let e=a.reduce((s,x)=>s+x,0);if(!e)return 1;
 let v=0,r=0,d=0;
 for(let j=0;j<a.length;j+=2){v+=a[j]-a[j+1];r+=Math.max(0,a[j+1]-a[j]);}
 r+=Math.max(0,v);return r?e+r+Math.max(0,Math.abs(v)-1):e+1;};
const M=new Map,alph='9012';let n=0;
function gen(q){
 if(q){let a=[0,0,0,0];for(let j=0;j+1<q.length;j++){let x=q[j],y=q[j+1];
  if(x==='9'&&(y==='0'||y==='1'))a[+y*2]++;
  else if(y==='9'&&(x==='0'||x==='1'))a[+x*2+1]++;}
  let s=a.join();if(!M.has(s)||M.get(s)>q.length)M.set(s,q.length);n++;
 }
 if(q.length<8)for(let x of alph)gen(q+x);
}
gen('');
for(let [s,k]of M)if(expected(s.split(',').map(Number))!==k)throw Error('cost '+s+' '+k);
let a=[0,0,0,0],N=0;function test(j){if(j===4){let k=expected(a);if(k<=8){N++;if(M.get(a.join())!==k)throw Error('missing profile '+a);}return;}for(let z=0;z<=7;z++){a[j]=z;test(j+1);}}
test(0);
if(N!==M.size)throw Error('scope');
console.log(JSON.stringify({physical:n,profiles:N,truth:'two eligible leaves plus one inactive filler'}));
