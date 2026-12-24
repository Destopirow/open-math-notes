function audit(){
const A0=[0,1,2,3,16,20,24,28], hs=[0,4,8,28],par=x=>{let a=0;while(x){x&=x-1;a^=1}return a},sign=(x,h)=>1-2*par(x&h);
const comb=(xs,k,fun,start=0,acc=[])=>{if(!k){fun(acc.slice());return}for(let i=start;i<=xs.length-k;i++){acc.push(xs[i]);comb(xs,k-1,fun,i+1,acc);acc.pop()}};
const cells=Array.from({length:32},(_,i)=>i);
function valid(x){return hs.every(h=>x.reduce((s,v,i)=>s+v*sign(i,h),0)===0)}
function fwt(a){a=a.slice();for(let k=1;k<a.length;k*=2)for(let j=0;j<a.length;j+=2*k)for(let t=j;t<j+k;t++){const v=a[t],w=a[t+k];a[t]=v+w;a[t+k]=v-w}return a}
function load(a,q,p){for(const x of q)a[x]+=p}
function makeBank(n,origin,sum){let out=[];comb(cells,n,ss=>{let positive=(n+sum)/2;comb(ss,positive,pp=>{let a=Array(32).fill(0);a[0]=origin;for(let i of ss)a[i]-=pp.includes(i)?1:-1;let norm=a.reduce((t,v)=>t+v*v,0);if(norm<=8&&valid(a))out.push({ss,pp,norm,a,F:fwt(a)})})});return out}
let bank0=[...makeBank(2,2,2),...makeBank(4,2,2)],bank1=[...makeBank(0,0,0),...makeBank(2,0,0)];
let out=[];
for(const g of [1,4,5])for(const a of [1,2,4,7,8,11,13,14]){
const U=[0,g,32,32^g], kernel=Array(64).fill(0);for(let i=0;i<4;i++)for(const b of A0)kernel[U[i]^b]+=(a>>i&1?-1:1)*(b===28?-1:1);
const K=fwt(kernel),recip=(u,v)=>{let F=Array.from({length:64},(_,h)=>K[h]*(u[h&31]+((h&32)?-1:1)*v[h&31]));let h=fwt(F);return h.every(x=>x===0||Math.abs(x)===256)?h.map(x=>x/256):null};
const cap0=()=>Array.from({length:64},(_,x)=>4+3*U.includes(x)),cap1=()=>Array(64).fill(4);
const deposit=(r,s,pts,L,H,l,h)=>{for(let x of pts){for(let b of L)r[x^b]-=l;for(let b of H)s[x^b]-=h}};
const okay=(...r)=>r.every(a=>a.every(x=>x>=0));
const count={g,a,norm:0,int:0,cap:0,ord:0,partial:0,pop:0,parity:0,fill:0,nodes:0};
for(let u of bank0)for(let v of bank1){if(u.norm+v.norm>8)continue;count.norm++;
let C=recip(u.F,v.F);if(!C)continue;count.int++;
let cp=C.flatMap((v,i)=>v?[i]:[]),c2n=cp.filter(x=>x<32).length,c3n=cp.length-c2n;
if(![[2,6],[4,4],[6,2]].some(([a,b])=>a>=c2n&&b>=c3n&&(a-c2n)%2===0&&(b-c3n)%2===0))continue;count.cap++;
let D=[...u.ss,...v.ss.map(x=>x+32)],Dsign=new Map([...u.ss.map(x=>[x,u.pp.includes(x)?1:-1]),...v.ss.map(x=>[x+32,v.pp.includes(x)?1:-1])]);
let r=cap0(),s=cap1();deposit(r,s,D,U,A0,2,1);deposit(r,s,cp,A0,U,2,1);if(!okay(r,s))continue;count.ord++;
let opts=[[],[]];for(let t=0;t<2;t++){
let allowed=cells.filter(x=>U.every(b=>r[(x+32*t)^b]>=1)&&A0.every(b=>s[(x+32*t)^b]>=2));
let quota=t?4:3,sum=t?0:-1;
for(let j=quota%2;j<=quota;j+=2)if(j>=Math.abs(sum)){comb(allowed,j,ss=>{comb(ss,(j+sum)/2,pp=>{if(ss.some(x=>Dsign.get(x+32*t)===(pp.includes(x)?1:-1)))return;let x=Array(32).fill(0);if(!t)x[0]=1;for(let y of ss)x[y]+=pp.includes(y)?1:-1;if(!valid(x))return;comb(allowed.filter(y=>!ss.includes(y)&&!Dsign.has(y+32*t)),(quota-j)/2,full=>{let pos=[...ss,...full.flatMap(x=>[x,x])].map(x=>x+32*t);let L=Array(64).fill(0),H=L.slice();deposit(L,H,pos,U,A0,-1,-2);if(L.every((x,k)=>x<=r[k])&&H.every((x,k)=>x<=s[k]))opts[t].push({F:fwt(x),pos,L,H})})})})}
}
for(let a0 of opts[0])for(let a1 of opts[1]){let R=r.map((x,i)=>x-a0.L[i]-a1.L[i]),S=s.map((x,i)=>x-a0.H[i]-a1.H[i]);if(!okay(R,S))continue;let d=recip(a0.F,a1.F);if(!d)continue;let dp=d.flatMap((v,i)=>v?[i]:[]);if(dp.some(i=>C[i]===-d[i]))continue;deposit(R,S,dp,A0,U,1,2);if(!okay(R,S))continue;count.partial++;
let d2n=dp.filter(x=>x<32).length,d3n=dp.length-d2n;
for(let [c2,c3,d2,d3] of [[2,6,8,0],[4,4,4,4],[6,2,0,8]]){let qs=[4-u.ss.length,2-v.ss.length,c2-c2n,c3-c3n,d2-d2n,d3-d3n];if(qs.some(x=>x<0||x%2))continue;count.pop++;if(R.some(x=>x%2)||S.some(x=>x%2))continue;count.parity++;
let occ=[new Set([...D,...a0.pos,...a1.pos]),new Set([...cp,...dp])],RR=R.map(x=>x/2),SS=S.map(x=>x/2);qs=qs.map(x=>x/2);
function fill(i,min){count.nodes++;if(i===6)return RR.every(x=>x===0)&&SS.every(x=>x===0);if(qs[i]===0)return fill(i+1,0);let t=i%2,side=+(i>=2),L=side?A0:U,H=side?U:A0,c=i>=4?1:2,e=i>=4?2:1;for(let j=min;j<32;j++){let x=j+32*t;if(occ[side].has(x)||L.some(b=>RR[x^b]<c)||H.some(b=>SS[x^b]<e))continue;occ[side].add(x);deposit(RR,SS,[x],L,H,c,e);qs[i]--;if(fill(i,j+1))return true;qs[i]++;deposit(RR,SS,[x],L,H,-c,-e);occ[side].delete(x)}return false}
if(fill(0,0))count.fill++;
}}
}
out.push(count)
}
return {banks:[bank0.length,bank1.length],out}
}
console.log(JSON.stringify(audit()));