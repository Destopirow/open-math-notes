// Team-authored mathematical certificate (德谬蕾); no dependencies or external inputs.
const mode='YGRL';
function R(q,t){let [m,w,c]=q;if(typeof m==='number')m=mode[m];
 if(m==='Y')return [...w].filter(d=>t.includes(d)).length;
 if(m==='G'){let a=0,b=0;for(let i=0;i<w.length;i++)if(w[i]===t[i])i<c?a++:b++;return 10*a+b;}
 if(m==='L'){let D=Array(t.length+1).fill(0);for(let d of w){let prev=0;for(let j=1;j<=t.length;j++){let v=D[j];D[j]=d===t[j-1]?prev+1:Math.max(D[j-1],v);prev=v;}}return D.at(-1);}
 if(m==='R'){let z=0;for(let j=w.length;j>=2;j--){z*=10;for(let i=0;i<=w.length-j;i++)if(t.includes(w.slice(i,i+j)))z++;}return z;}
 throw Error(m);
}
const F=[1,1,2,6,24,120,720,5040,40320,362880];
function burn(b,M,q){return [Math.max(0,b-1-((M>>q[1].length)&1)),M|1<<q[1].length]}
function pop(x){let r=0;for(;x;x&=x-1)r++;return r;}
function worlds(r){const X=[];for(let k of [r,r+1]){function go(w,S){if(w.length===k){if(R(['Y','023456789',0],w)===r)X.push(w);return;}for(let d=0;d<10;d++)if(!(S>>d&1))go(w+d,S|1<<d)}go('',1<<k)}return X}
function uBell(nmax=120,B=8){
 const E=[[Array(nmax+1).fill(0)],[Array(nmax+1).fill(0)]],C=new Map;
 function vec(j,emin,A){
  const k=j+'/'+emin+'/'+A.join();let out=C.get(k);if(out)return out;
  let D=new Int16Array(nmax+1).fill(-30000);D[0]=0;
  for(let i=0;i<j;i++){let H=new Int16Array(nmax+1).fill(-30000),m=i===0?emin:0;for(let n=m;n<=nmax;n++)for(let q=m;q<=n;q++){let v=D[n-q]+A[q];if(v>H[n])H[n]=v;}D=H;}
  C.set(k,D);return D;
 }
 function compose(n,j,emin,A){return vec(j,emin,A)[n]}
 for(let b=1;b<=B;b++)for(let j of [0,1]) E[j][b]=Array.from({length:nmax+1},(_,n)=>Math.max(n?b+1-n:0,compose(n,7,0,E[j][b-1]),j?compose(n,9,0,E[0][b-1]):-Infinity));
 return {E,compose};
}
const {E,compose}=uBell(),X=worlds(3).filter(t=>R([0,'1111002',0],t)===0);
const abc='4567891',A1={},A2={},A3={},B2={},M=(1n<<120n)-1n;
function bit(f){return X.reduce((s,t,i)=>s|(f(t)?1n<<BigInt(i):0n),0n)}
for(let a of abc){A1[a]=bit(t=>t.includes(a));for(let b of abc){B2[a+b]=bit(t=>t.indexOf(a)>=0&&t.indexOf(a)<t.lastIndexOf(b));A2[a+b]=X.flatMap((t,i)=>t.includes(a+b)?[i]:[]);for(let c of abc)A3[a+b+c]=X.indexOf(a+b+c);}}
function pop(n){let z=0;for(;n;n&=n-1n)z++;return z}

const CAT={};
function get(J,b,n,t){
 let d=Math.max(6,Math.min(7,t)),u=Math.max(7,Math.min(9,t)),k=d+'/'+u;
 if(!CAT[k]){
 let V=[[Array(121).fill(0)],[Array(121).fill(0)]];
 for(let h=1;h<=6;h++)for(let j of [0,1])V[j][h]=Array.from({length:121},(_,n)=>Math.max(n?h+1-n:0,compose(n,d,0,V[j][h-1]),j?compose(n,u,0,V[0][h-1]):-Infinity));
 CAT[k]=V;
 }
 return CAT[k][J][b][n];
}

const keys=[...new Set(X.map(t=>[...t].sort().join('')))], idx=X.map(t=>keys.indexOf([...t].sort().join(''))),YQ=[],GQ=[];
function Ygen(v,u){if(v.length===6){let a=9-u;if(a)YQ.push([a,keys.map(t=>v[t[0]-4]+v[t[1]-4]+v[t[2]-4])]);return}for(let i=0;i<=u;i++)Ygen([...v,i],u-i);}
Ygen([],9);
for(let a of abc)for(let b of abc)for(let c of abc)for(let h of [1,2])GQ.push(X.map(t=>R([1,a+b+c,h],t)));
const Arcs=[];for(let a of '456789')for(let b of '456789')if(a!==b)Arcs.push(X.flatMap((t,i)=>t.includes(a+b)?[i]:[]));
function test(I,M){
 let J=+(0===(M>>8&1)),N=I.length,Z=new Int8Array(keys.length), live=Array(X.length).fill(false);
 for(let i of I){Z[idx[i]]++;live[i]=true;}
 let C=new Int8Array(10),S=new Int8Array(10),G=new Int8Array(24);
 let best=[-1,-1,-1,-1,-1],W=Arcs.map(P=>P.reduce((s,j)=>s+ +live[j],0)).sort((a,b)=>b-a),P=[0];for(let w of W)P.push(P.at(-1)+w);
 let lookup=keys.map((_,i)=>[get(0,6,i,1),get(1,6,i,1)]);
 for(let a=1;a<=9;a++){
  let paid=M>>a&1,h=+(J&&a!==8);
  if(paid){best[4]=Math.max(best[4],compose(N,Math.max(6,a+1),0,E[h][5]));continue;}
  best[3]=Math.max(best[3],compose(N,Math.min(4,a+1),0,E[h][6]));
  let fan=[1,2,3,4,5,6,6,7,8][a-1];best[2]=Math.max(best[2],compose(N,fan,Math.max(0,N-P[a-1]),E[h][6]));
 }
 for(let a of GQ){G.fill(0);for(let i of I)G[a[i]]++;let z=0;for(let n of G)z+=E[J][6][n];if(z>best[1])best[1]=z;}
 for(let [a,q] of YQ){
  let w=a;while(w<=9&&(M>>w&1))w++;if(w>9)continue;
  C.fill(0);S.fill(0);for(let i=0;i<Z.length;i++)if(Z[i]){C[q[i]]+=Z[i];S[q[i]]++;}
  let h=+(J&&w!==8),z=0;
  for(let i=0;i<C.length;i++)if(C[i])z+=C[i]===6&&S[i]===1?28:get(h,6,C[i],S[i]);
  if(z>best[0])best[0]=z;
 }
 return {z:Math.max(0,8-N,...best),best,N};
}

function cap(k,a) {
let I=0,max=-1,win=null,keep=[];function run(q){
 I++;let arcs=[],ix=[];
 for(let i=1;i<q.length;i++){let p=10*q[i-1]+q[i],z=arcs.indexOf(p);if(z<0){z=arcs.length;arcs.push(p)}ix.push(z)}
 let keys=new Set;
 for(let S=0;S<1<<arcs.length;S++){
  let rem=S,in0=0,out0=0,L=0,ok=true,A=new Int8Array(a).fill(-1);
  while(rem){let m=rem&-rem;rem^=m;let p=arcs[31-Math.clz32(m)],u=p/10|0,v=p%10;
   if(u===v||(in0>>v&1)||(out0>>u&1)){ok=false;break}
   in0|=1<<v;out0|=1<<u;A[u]=v;
  }
  if(!ok||pop(in0|out0)>k)continue;
  for(let u=0;u<a&&ok;u++)for(let v=A[u];v>=0;v=A[v])if(v===u){ok=false;break}
  if(!ok)continue;
  let key=0,h=0;
  for(let d of ix)if(S>>d&1){h++;key+=(10**h-1)/9;}else h=0;
  keys.add(key);
 }
 if(keys.size>=6)keep.push(q.join(''));if(keys.size>max){max=keys.size;win=q.join('');}
}
function rec(q,n){if(q.length===a){run(q);return;}for(let i=0;i<=n;i++)rec([...q,i],Math.max(n,i+1))}
rec([0],1);return {a,k,I,max,win,keep};
}
function pop(x){let z=0;for(;x;x&=x-1)z++;return z;}

const patterns=cap(3,6).keep;
if(JSON.stringify(patterns)!==JSON.stringify(["010120","011201","012001","012020"]))throw Error('pattern classification');
const R6=[];
for(let p of patterns)for(let a of abc)for(let b of abc)for(let c of abc)if(a!==b&&a!==c&&b!==c){
 let w=[...p].map(d=>(a+b+c)[d]).join('');R6.push(X.map(t=>R([2,w,0],t)));
}
function Rspecial(I){
 let s=compose(I.length,5,0,E[0][6]),H=new Int8Array(80);
 for(let Z of R6){H.fill(0);for(let i of I)H[Z[i]]++;s=Math.max(s,H.reduce((d,n)=>d+E[0][6][n],0));}
 return s;
}
const stats=Array.from({length:9},(_,a)=>({a,count:0,plain:-1,activated:0,residual:0,ext:-1,final:-1}));
function visit(w,j){
 if(w.length&&w.length!==7){
  let a=w.length,p=+(a!==8),o=stats[a],D=new Int16Array(89),I=[];o.count++;
  for(let i=0;i<X.length;i++){let q=R([2,w,0],X[i]);D[q]++;if(!q)I.push(i)}
  let flat=D.reduce((s,n)=>s+E[p][7][n],0);o.plain=Math.max(o.plain,flat);
  let u=flat;
  if(flat>572){
    o.activated++;let q=test(I,640|1<<a),base=flat-E[p][7][I.length];
    u=base+Math.min(q.z,E[p][7][I.length]);o.ext=Math.max(o.ext,u);
    if(u>572){o.residual++;if(a!==8)throw Error('wrong residual width');
     q.best[2]=Math.min(q.best[2],Rspecial(I));u=base+Math.min(Math.max(0,8-I.length,...q.best),E[p][7][I.length]);
    }
  }
  o.final=Math.max(o.final,u);
 }
 if(w.length===8)return;
 for(let d of abc){let i=abc.indexOf(d);if(i<6&&i>j)continue;visit(w+d,Math.max(j,i<6?i+1:0));}
}
visit('',0);
if(X.length!==120||stats[6].activated!==149||stats[6].ext!==570||stats[8].activated!==2185||stats[8].ext!==575||stats[8].residual!==519||stats.some(z=>z.final>572))throw Error('verified scope');
console.log(JSON.stringify(stats));

