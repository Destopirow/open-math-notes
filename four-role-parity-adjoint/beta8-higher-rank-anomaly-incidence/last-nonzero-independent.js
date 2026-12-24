const INPUTS=require('./last-reverse-results.json').out;
function audit(INPUTS){
let B=[0,1,2,3,16,20,24,28],hs=[0,4,8,28],pc=x=>{let n=0;while(x){x&=x-1;n^=1}return n},out=[];
function fwt(v){v=v.slice();for(let k=1;k<v.length;k*=2)for(let i=0;i<v.length;i+=2*k)for(let j=i;j<i+k;j++){let x=v[j],y=v[j+k];v[j]=x+y;v[j+k]=x-y}return v}
function comb(a,k,fun,i=0,acc=[]){if(!k){fun(acc.slice());return}for(let j=i;j<=a.length-k;j++){acc.push(a[j]);comb(a,k-1,fun,j+1,acc);acc.pop()}}
const ok=(...p)=>p.every(a=>a.every(x=>x>=0));
for(let z of INPUTS){let {g,a}=z.cnt;if(g===1)continue;let U=[0,g,32,32^g],K=Array(64).fill(0);for(let i=0;i<4;i++)for(let b of B)K[U[i]^b]+=(a>>i&1?-1:1)*(b===28?-1:1);K=fwt(K);let cnt={g,a,opts0:0,opts1:0,join:0,int:0,ord:0};for(let t of z.ps){if(!t.u.length&&!t.v.length)continue;
let Csig=new Map([...t.P0.map(v=>[Math.abs(v)-1,Math.sign(v)]),...t.Q.map(v=>[Math.abs(v)+31,Math.sign(v)])]),Dsig=new Map([...t.u.map(v=>[Math.abs(v)-1,Math.sign(v)]),...t.v.map(v=>[Math.abs(v)+31,Math.sign(v)])]),L=Array.from({length:64},(_,i)=>4+3*U.includes(i)),H=Array(64).fill(4);
function place(r,s,positions,A,B,l,h){for(let x of positions){for(let a of A)r[x^a]-=l;for(let b of B)s[x^b]-=h}}
place(L,H,Csig.keys(),U,B,1,2);place(L,H,Dsig.keys(),B,U,1,2);
let opts=[[],[]];for(let side=0;side<2;side++){
let al=Array.from({length:32},(_,i)=>i+32*side).filter(i=>B.every(b=>L[i^b]>=2)&&U.every(b=>H[i^b]>=1));for(let ns of [0,2,4])comb(al,ns,ss=>{comb(ss,ns/2,pp=>{if(ss.some(x=>Dsig.get(x)===(pp.includes(x)?1:-1)))return;let X=Array(32).fill(0);for(let x of ss)X[x&31]=pp.includes(x)?1:-1;let F=fwt(X);if(hs.some(h=>F[h]!==0))return;comb(al.filter(x=>!ss.includes(x)&&!Dsig.has(x)),(4-ns)/2,full=>{let r=Array(64).fill(0),s=r.slice();place(r,s,[...ss,...full.flatMap(x=>[x,x])],B,U,-2,-1);if(r.some((x,i)=>x>L[i])||s.some((x,i)=>x>H[i]))return;opts[side].push({F,r,s})})})})}
cnt.opts0+=opts[0].length;cnt.opts1+=opts[1].length;
for(let u of opts[0])for(let v of opts[1]){let r=L.map((x,i)=>x-u.r[i]-v.r[i]),s=H.map((x,i)=>x-u.s[i]-v.s[i]);if(!ok(r,s))continue;cnt.join++;
let Y=fwt(K.map((x,h)=>x*(u.F[h&31]+(h&32?-1:1)*v.F[h&31])));let d=Y.map((x,i)=>(i===0?512:0)-x);if(d.some(x=>x!==0&&Math.abs(x)!==256))continue;let Q=d.flatMap((x,i)=>x?[i]:[]);if(Q.some(i=>Csig.get(i)===Math.sign(d[i])))continue;cnt.int++;place(r,s,Q,U,B,2,1);if(ok(r,s))cnt.ord++}
}out.push(cnt)}return out}
console.log(JSON.stringify(audit(INPUTS)));