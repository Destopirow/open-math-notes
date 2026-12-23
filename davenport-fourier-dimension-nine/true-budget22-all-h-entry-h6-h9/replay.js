function signatures(P,C,h,distinct){let es=[];for(let v=0;2*v<=C;v++)if(!distinct||!v)for(let e=0;2*v+e<=C;e++)for(let d=0;d<=P;d++){let m=C-2*v-e,p=P-C+3*v+e-2*d,n=e+d;if(p<v||(p+n-h-1)%3||m<0)continue;es.push([p,n,d,m]);}return es}
function coverPrice(s,t,p,n){return s+t>=p+n&&2*s+t>=2*p+n&&s+2*t>=p+2*n}
function choose(a){return a*(a-1)/2}
function product(a,b,c,d,p,n){return coverPrice(a*c+b*d,b*c+a*d,p,n)}
function diagonal(a,b,p,n){return coverPrice(choose(a)+choose(b),a*b,p,n)}
function caseRole(h,L,H,dist){let x=2*h-12,y=12-h, ls=signatures(...L,h,dist),rs=signatures(...H,h,false),total=0,pass=[];for(const l of ls)for(const r of rs){if(!product(l[0],l[1],r[0],r[1],64-h,x)||!product(x,y,l[0],l[1],r[1],64-r[0]-r[1])||!product(x,y,r[0],r[1],l[1],64-l[0]-l[1]))continue;
total++;let c=0;for(let p=0;p<64;p++)for(let n=0;n<64-p;n++){let z=63-p-n;if(diagonal(x,y,p,n)&&diagonal(l[0],l[1],n,z)&&diagonal(r[0],r[1],n,z))c++;}if(c)pass.push([l,r,c]);}
return {L,H,dist,number:ls.length,total,pass};}

const R=n=>Array.from({length:n},(_,i)=>i), mod=x=>(x%3+3)%3, par=x=>{let a=0;while(x){x&=x-1;a^=1}return a};
const vec=(n,k)=>k===1?[[n]]:R(n+1).flatMap(i=>vec(n-i,k-1).map(x=>[i,...x]));
function sources(p,n){const rk=p+n-7,M=1<<rk,G=rk===1?[[0,1]]:R(4).slice(1).flatMap(a=>R(4).slice(1).filter(b=>b!==a).map(b=>[0,a,b,a^b]));
const seen=new Set, out=[];let marked=0;
for(const P of vec(p,M))for(const N of vec(n,M)){if(R(M).slice(1).some(w=>{let t=P.reduce((s,v,i)=>s+par(w&i)*(v+N[i]),0);return t%2||t<4}))continue;
marked++;const key=P.join()+'|'+N.join();if(seen.has(key))continue;for(const m of G)seen.add(m.map(i=>P[i]).join()+'|'+m.map(i=>N[i]).join());
const cols=[], weights=[];for(const [v,row] of [[2,N],[1,P]])for(let j=0;j<M;j++)for(let k=0;k<row[j];k++){cols.push(j);weights.push(v);}
const code=R(M).map(v=>cols.reduce((s,g,i)=>s|(par(g&v)<<i),0)),canon=x=>Math.min(...code.map(v=>x^v));
const sum=[0];for(let i=1;i<p+n;i++){let z=canon(1^(1<<i));if(!sum.includes(z))sum.push(...sum.map(v=>canon(z^v)));}
if(sum.length!==64)throw Error('rank');
const A=Array(64).fill(0);for(let i=0;i<p+n;i++){let x=sum.indexOf(canon(1^(1<<i)));if(x<0||A[x])throw Error('physical');A[x]=weights[i];}
out.push({P,N,A});}
if(marked!==seen.size)throw Error('proper orbit cover');return {p,n,marked,out};}

function FW(a){for(let n=1;n<a.length;n*=2)for(let i=0;i<a.length;i+=2*n)for(let j=0;j<n;j++){const x=a[i+j],y=a[i+j+n];a[i+j]=x+y;a[i+j+n]=x-y;}return a;}
function conv(a,b){return a.map((_,i)=>a.reduce((s,v,j)=>s+v*b[i^j],0));}
function permit(A,B,f,stat){
 if(B.some(v=>v<0||v>4*f))return false;
 const n=A.length,AB=conv(A,B),d=AB.map(v=>{const L=Math.max(0,Math.ceil((4*f-v)/2));return L+mod(v-4*f-L);});
 if(d.some(v=>v>4*f))return false;
 let left=(23-d.reduce((s,v)=>s+v,0))/3;
 if(left<0||left%1)return false;
 const cap=d.map(v=>Math.floor((4*f-v)/3));
 const need=conv(A,d).map((a,i)=>Math.max(0,Math.ceil((4*f-2*B[i]-a)/3)));
 const used=Array(n).fill(0),base=need.slice(),iorder=R(n).filter(i=>A[i]);
 const reach=R(n).map(i=>iorder.map(j=>[j^i,A[j]]));let seen=new Set;
 function search(L){
  stat[0]++;
  let tokens=0,rows=0,odd=0;for(let j=0;j<n;j++){const a=d[j]+3*used[j];tokens+=Math.ceil(a/2);rows+=Math.max(0,a-2*f);odd+=a&1;}if(tokens>14||rows>9||odd>5+L)return false;
  if(need.reduce((a,v)=>a+Math.max(0,v),0)>12*L)return false;
  let best=null,bestScore=Infinity;for(let i=0;i<n;i++)if(need[i]>0){let arr=reach[i].filter(([j])=>used[j]<cap[j]);let s=arr.reduce((a,[j,h])=>a+h*Math.min(L,cap[j]-used[j]),0);if(s<need[i])return false;if(s-need[i]<bestScore){bestScore=s-need[i];best=arr;}}
  if(best===null)return true;if(!L)return false;
  const k=used.join(',');if(seen.has(k))return false;seen.add(k);
  for(const [j] of best){used[j]++;for(const [i,h] of reach[j])need[i]-=h;const z=search(L-1);used[j]--;for(const [i,h] of reach[j])need[i]+=h;if(z)return true;}return false;
 }
 return search(left);
}
function solvePhysical(A,P,N,extra){
 const act=FW(A.slice()).map(v=>mod(v)!==0);
 let sp=[0],basis=[];
 while(sp.length<64){let box=new Set(sp),best=null,value=Infinity;
 for(let v=1;v<64;v++)if(!box.has(v)){const l=sp.reduce((s,x)=>s+(act[v^x]?1:0),0);if(l<value){best=v;value=l;}}
 sp=sp.concat(sp.map(x=>x^best));basis.push(best);
 }
 const site=R(64).map(i=>basis.reduce((s,a,j)=>s|(par(i&a)<<j),0)), carriers=[];
 for(let n=1;n<=64;n*=2){let a=Array(n).fill(0);site.forEach((x,i)=>a[x&(n-1)]+=A[i]);carriers.push(a);}
 const stage=Array.from({length:7},()=>[0,0,0]),cover=[0],witness=[];
 function go(p,n,k){let m=p.length;stage[k][0]++;
 const B=p.map((v,i)=>2*v+n[i]+(!i?extra:0));
 if(!permit(carriers[k],B,64/m,cover))return;stage[k][1]++;
 if(m===64){witness.push({p,n,B});return;}
 let f=32/m,H=R(m).filter(i=>act[sp[i+m]]),lists=p.map((pv,i)=>{
 const L=[[],[],[]];for(let a=0;a<=pv;a++)for(let b=0;b<=n[i];b++)if((i>0||b>0)&&a+b<=f&&pv+n[i]-a-b<=f)
 L[mod(2*(a-b)-(pv-n[i]))].push([a,b]);return L;});
 const tr=lists.map(l=>R(3).filter(i=>l[i].length));if(tr.some(a=>!a.length))return;
 let num=tr.reduce((s,a)=>s*a.length,1),tail=Array(m).fill(0),q=Array(m);
 function lift(r){const aa=Array(2*m),bb=Array(2*m);function rec(j){if(j===m){go(aa,bb,k+1);return;}for(const [a,b] of lists[j][r[j]]){aa[j]=a;bb[j]=b;aa[j+m]=p[j]-a;bb[j+m]=n[j]-b;rec(j+1);}}rec(0)}
 if(num<2**H.length){function rec(j){if(j===m){stage[k][2]++;let a=FW(q.slice());if(a.every((v,i)=>(mod(v)!==0)===act[sp[i+m]]))lift(q);return;}for(const a of tr[j]){q[j]=a;rec(j+1);}}rec(0);}
 else for(let b=0;b<2**H.length;b++){stage[k][2]++;H.forEach((i,j)=>tail[i]=(b>>j&1)?1:-1);let a=FW(tail.slice()).map(x=>mod(x*m));if(a.every((x,i)=>lists[i][x].length))lift(a);}
 }
 go([P],[N],0);return {stage,cover,basis,witness}
}
const signature=Array.from({length:7},(_,i)=>i+6).map(h=>[h,caseRole(h,[10,3],[9,5],true),caseRole(h,[11,1],[9,5],false),caseRole(h,[11,1],[8,7],false)]);
const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}));};
eq(signature.map(([h,...s])=>s.map(z=>[z.total,z.pass.length])),[[[3,2],[2,0],[2,0]],[[11,0],[6,0],[9,0]],[[20,3],[17,0],[24,0]],[[27,2],[17,0],[24,0]],[[35,12],[21,6],[31,10]],[[40,40],[31,31],[46,45]],[[37,37],[22,22],[34,34]]]);
console.log(JSON.stringify({signature}));for(const h of [8,9]){
 const S=h===8?sources(4,4):sources(6,3), out=S.out.map(({A})=>solvePhysical(A,h===8?8:10,h===8?4:3,h===8?3:0));
 eq([S.marked,S.out.length],h===8?[9,9]:[177,38]);if(out.some(r=>r.witness.length))throw Error("live necessary branch");console.log(JSON.stringify({h,source:S,out}));}