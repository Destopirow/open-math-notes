
const F=[1];for(let i=1;i<=10;i++)F[i]=F[i-1]*i;
const P=(n,h)=>n<h||h<0?0:F[n]/F[n-h];
const W=k=>F[9-k],TAX=550000,REFUND=200000;
function words(v,r,k,s=''){
 const arr=[];const mask=[...s].reduce((u,d)=>u|1<<+d,0);
 let S=[...s].reduce((u,d)=>u+v[+d],0);
 function rec(t,M,f){if(t.length===k){if(f===r)arr.push(t);return;}
 for(let d=0;d<10;d++)if(d!==k&&!(M>>d&1)&&f+v[d]<=r)rec(t+d,M|1<<d,f+v[d]);}
 if(!s.includes(String(k)))rec(s,mask,S);return arr;
}
function G(q,t,c){let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i])i<c?a++:b++;return a+','+b;}
function D(v,s,k){return Array.from({length:10},(_,i)=>String(i)).filter((d,i)=>v[i]===0&&d!==String(k)&&!s.includes(d));}
function debt(v,s,k,a){let d=D(v,s,k),h=k-s.length,j=Math.max(0,Math.min(a,k)-s.length);
 return s.includes(String(k))||d.length<h?0:P(d.length,h)-j*P(d.length-1,h-1);}
function avoid(d,h,q){
 if(d.length<h)return 0;
 let e=Array(h+1).fill(0);e[0]=1;
 for(const x of d){const a=[...q].filter(z=>z===x).length;for(let j=h;j>0;j--)e[j]+=a*e[j-1];}
 return e.reduce((u,x,j)=>u+(-1)**j*x*P(d.length-j,h-j),0);
}
function get(v,s,k,p,a){
 if(s.includes(String(k)))return {exact:0,tag:null};
 let d=D(v,s,k),h=k-s.length;const q=p.slice(s.length,k),b=Math.max(0,Math.min(a,k)-p.length);
 let z=avoid(d,h,q),B=0,tag=null;
 for(const x of d){const n=avoid(d.filter(t=>t!==x),h-1,q);if(n>B){B=n;tag=x;}}
 return {exact:z-b*B,tag,z,B};
}
const v=[2,0,0,1,1,0,0,0,4,0],r=1,q='35527',c=2,h=3;
const outs={},state=Array.from({length:6},(_,k)=>words(v,r,k));
for(let k=1;k<=5;k++)for(const t of state[k]){
 const z=G(q,t,c);if(!outs[z])outs[z]=Array(6).fill(0);outs[z][k]++;
}
let compare=[];
for(const [z,x] of Object.entries(outs))if(x[1]){
 const debt0=x.slice(2).reduce((u,n,k)=>u+n*W(k+2),0);
 let lower=0;
 const opt=state[1].filter(t=>G(q,t,c)===z);
 for(let k=2;k<=3;k++)lower+=x[k]*W(k);
 for(let k=4;k<=5;k++)for(const s of opt)lower+=W(k)*debt(v,s,k,q.length);
 if(lower>debt0)throw Error('wrong lower');
 compare.push({z,short:opt,counts:x,lower,debt0,old:W(1)*TAX,newUpper:Math.max(0,W(1)*TAX-REFUND*lower),true:Math.max(0,W(1)*TAX-REFUND*debt0)});
}
let ks=[4,5],sample=ks.map(k=>words(v,1,k,'3')),mins=[Infinity,Infinity],joint=Infinity,win='';
for(let d=0;d<100;d++){const q='355'+String(d).padStart(2,'0');
 let z=sample.map(A=>A.filter(t=>G(q,t,2)===G(q,'3',2)).length);
 mins=mins.map((u,i)=>Math.min(u,z[i]));const p=z.reduce((u,n,i)=>u+n*W(ks[i]),0);
 if(p<joint){joint=p;win=q;}
}
let conditional=ks.map(k=>get(v,'3',k,'355',5));
if(mins.some((x,i)=>x!==conditional[i].exact)||joint!==9504||mins[0]!==60||mins[1]!==72)throw Error('unmatched common suffix');
const vz=[2,1,1,1,1,1,1,1,0,0];
let actual0=words(vz,0,2).filter(t=>G('0',t,1)==='0,0').length;
let empty=debt(vz,'',2,1),sing=words(vz,0,1).reduce((u,s)=>u+debt(vz,s,2,1),0);
if(empty+sing<=actual0||Math.max(empty,sing)>actual0)throw Error('overlap control');
console.log(JSON.stringify({compare,conditional,mins,joint,win,zero:{actual0,empty,sing}}));
