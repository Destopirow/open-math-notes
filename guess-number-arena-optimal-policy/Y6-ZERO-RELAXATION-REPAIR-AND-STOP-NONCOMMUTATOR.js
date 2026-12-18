'use strict';

const abc='123478',F=[1];for(let j=1;j<=9;j++)F.push(F.at(-1)*j);
const U=[];for(let M=0;M<64;M++){let t=[...abc].filter((_,i)=>M>>i&1).join(''),k=t.length;if(t.includes(String(k)))continue;U.push({M,t,k,w:F[9-k],n:F[k],mass:F[k]*F[9-k]});}
const Q=[];
function qwords(v,m){if(v.length===6){let a=9-m;if(a){let word=v.map((n,i)=>abc[i].repeat(n)).join('');Q.push({v,a,word,r:U.map(t=>v.reduce((z,x,i)=>z+(t.M>>i&1?x:0),0))});}return;}
 for(let d=0;d<=m;d++)qwords([...v,d],m-d);
}
qwords([],9);
function fee(b,M,a){return [Math.max(0,b-1-Number(!!(M>>a&1))),M|1<<a];}
function pad(a,M){let w=a;while(w<=9&&(M>>w&1))w++;return w<=9?w:a}
function direct(I,b){
 let mass=0,k0=I[0];for(let i of I){mass+=U[i].mass;if(U[i].w>U[k0].w)k0=i;}
 return {raw:Math.max(0,(b+1)*U[k0].w-mass),T:(b+1)*U[k0].w>mass?['T',U[k0].t]:['Z']};
}
function ord(i,b,M){
 const k=U[i].k,w=U[i].w;if(k<=1)return b*w;if(b===0)return 0;
 if(k===2)return 2*w*fee(b,M,pad(1,M))[0];
 if(k===3){let[u,N]=fee(b,M,pad(6,M));return w*(4*u+2*fee(u,N,pad(1,N))[0]);}
 if(k===4){let bs=[];for(let j=1;j<=5;j++){[b,M]=fee(b,M,pad(2,M));bs[j]=b;}
  return w*(8*bs[4]+16*bs[5]);}
 return 0;
}
const V=new Map;
function solve(I,b,M,h){
 let key=I.join()+':'+b+':'+M+':'+h,c=V.get(key);if(c)return c;
 let r=direct(I,b);
 if(I.length===1){const u=ord(I[0],b,M);if(u>r.raw)r={raw:u,T:['O',U[I[0]].t]};V.set(key,r);return r;}
 if(b===0||h===0)return r;
 let C=new Map;
 for(let a of Q){
  let x=pad(a.a,M),[u,N]=fee(b,M,x),D=new Map,p=[],id=new Map;
  for(let i of I){let t=a.r[i];if(!D.has(t)){id.set(t,D.size);D.set(t,[]);}D.get(t).push(i);p.push(id.get(t));}
  if(D.size<=1)continue;
  let sig=p.join(',')+':'+x;if(C.has(sig))continue;
  let score=0,pr=0;for(let I of D.values()){let t=direct(I,u).raw;
   if(I.length===1)score+=Math.max(t,ord(I[0],u,N));
   else{let[v,K]=fee(u,N,pad(1,N));t=Math.max(t,I.reduce((s,j)=>s+ord(j,v,K),0));score+=t;pr+=I.length*I.length;}
  }C.set(sig,{score,pr,a,x,u,N,D});
 }
 let rank=[...C.values()].sort((a,b)=>b.score-a.score||a.pr-b.pr||a.x-b.x).slice(0,h>=3?4:h===2?6:20);
 for(let {a,x,u,N,D}of rank){let z=0,H={};for(let[t,J]of D){let v=solve(J,u,N,h-1);z+=v.raw;H[t]=v.T;}
  if(z>r.raw)r={raw:z,T:['Y',a.word+'0'.repeat(x-a.a),H]};
 }
 V.set(key,r);return r;
}
function forced(q,I,b,M,h){
 let padded=pad(q.a,M),[u,N]=fee(b,M,padded),D=new Map;
 for(let i of I){let r=q.r[i];if(!D.has(r))D.set(r,[]);D.get(r).push(i);}
 let z=0,H={};for(let[r,J]of D){let k=solve(J,u,N,h);z+=k.raw;H[r]=k.T;}
 return {raw:z,T:['Y',q.word+'0'.repeat(padded-q.a),H],rows:[...D].map(([r,I])=>[r,I.length,I.reduce((z,i)=>z+U[i].mass,0)])};
}
function repair(){
 let I=U.map((_,i)=>i), M=1<<6, controls=[];
 function profile(v){return Q.find(a=>a.v.join()===v.join());}
 controls.push(['length',forced(profile([1,1,1,1,1,1]),I,9,M,3)]);
 // At full-label Y7-9, empty-isolating constraints v(2,3,4,7,8)>0.
 // Digit 1 is illegal at k=1; allowing its coefficient zero does not create another target at the zero label.
 let pool=Q.filter(q=>q.a>=7&&q.v.slice(1).every(Boolean)&&q.v[4]<=q.v[5]),rank=[];
 for(let q of pool){
  let D=new Map;for(let i of I){let r=q.r[i];if(!D.has(r))D.set(r,[]);D.get(r).push(i);}
  let w=pad(q.a,M),[b,N]=fee(9,M,w),score=0;
  for(let I of D.values()){
   let u=direct(I,b).raw;if(I.length===1)u=Math.max(u,ord(I[0],b,N));
   else{let[v,K]=fee(b,N,pad(1,N));u=Math.max(u,I.reduce((s,j)=>s+ord(j,v,K),0));}score+=u;
  }
  rank.push({q,score});
 }
 rank.sort((a,b)=>b.score-a.score);
 let R=[];for(let {q} of rank.slice(0,30))R.push(forced(q,I,9,M,3));
 R.sort((a,b)=>b.raw-a.raw);
 return {controls,R,U,V:V.size,pool:pool.length};
}

let g=repair();
function pre(P,Q){
 let [b,M]=fee(9,1<<6,P.length),[u,N]=fee(b,M,Q.length),D=new Map;
 let obs=(W,t)=>[...W].filter(d=>t.includes(d)).length;
 for(let i=0;i<U.length;i++){let r=obs(P,U[i].t);if(!D.has(r))D.set(r,[]);D.get(r).push(i);}
 let forced=0,optional=0,H={},J={},branches=[];
 for(let [r,I]of D){
  let E=new Map;
  for(let i of I){let d=obs(Q,U[i].t);if(!E.has(d))E.set(d,[]);E.get(d).push(i);}
  let z=0,R={};for(let[d,I0]of E){let x=solve(I0,u,N,3);z+=x.raw;R[d]=x.T;}
  forced+=z;H[r]=['Y',Q,R];
  let d=direct(I,b);
  if(d.raw>=z){optional+=d.raw;J[r]=d.T;}else{optional+=z;J[r]=H[r];}
  branches.push([r,I.length,z,d.raw]);
 }
 return {P,Q,b,M,u,N,forced,optional,branches,T:['Y',P,J],F:['Y',P,H]};
}
g.ex=[pre("222233478","1778888"),pre("1778888","222233478")];


function replay(T){
 const ranks=Array.from({length:7},()=>({n:0,raw:0,wrong:0,rest:0,queries:0}));
 function actual(t){
  let b=10,M=0,steps=0;
  function obs(m,w,c){
   if(!/^[0-9]{1,9}$/.test(w)||m==='G'&&!(w.length===1?c===1:c>=1&&c<w.length))throw Error('grammar');
   let a=w.length;b=Math.max(0,b-1-Number(!!(M>>a&1)));M|=1<<a;steps++;
   if(m==='Y')return [...w].filter(d=>t.includes(d)).length;
   if(m==='G')return Number(w[0]===t[0])*10; // only the first slot can hit; other slots are known absent padding
   if(m==='L'){let d=Array(t.length+1).fill(0);for(let z of w){let p=0;for(let i=1;i<=t.length;i++){let q=d[i];d[i]=z===t[i-1]?p+1:Math.max(d[i-1],q);p=q;}}return d.at(-1);}
   if(m==='R'){let z=0;for(let l=w.length;l>=2;l--){z*=10;for(let j=0;j+l<=w.length;j++)z+=+t.includes(w.slice(j,j+l));}return z;}
   throw Error('mode');
  }
  function before(a,c,apad){let w=apad?pad(2,M):2;return obs('L',a+c+'0'.repeat(w-2),0)===2;}
  function order(s){
   if(s.length<=1)return s;
   if(s.length===2){let [a,c]=s;return obs('G',a+'0'.repeat(pad(1,M)-1),1)===10?s:c+a;}
   if(s.length===3){
    let[a,c,d]=s;
    let r=obs('R',a+c+a+c+d+a+'0'.repeat(pad(6,M)-6),0);
    if(r===1)return obs('G',c+'0'.repeat(pad(1,M)-1),1)===10?c+a+d:d+c+a;
    return {13:a+c+d,0:a+d+c,12:c+d+a,3:d+a+c}[r];
   }
   if(s.length!==4)throw Error('bank order');
   let [a,c,d,e]=s,L=before(a,c,true)?[a,c]:[c,a],R=before(d,e,true)?[d,e]:[e,d],z='';
   while(L.length&&R.length)z+=before(L[0],R[0],true)?L.shift():R.shift();
   return z+L.concat(R).join('');
  }
  function zero(){
   while(b>0)obs('Y','0',0);let z=[];
   for(let d of '0123456789')if(obs('Y',d,0)) {
    let i=0;while(i<z.length&&!before(d,z[i],false))i++;z.splice(i,0,d);
   }
   if(z.join('')!==t||b!==0)throw Error('zero decoder');
   return z.join('');
  }
  let r=obs('Y','000569',0),node=r?['Z']:T,k=t.length;
  while(node[0]==='Y'){let d=obs('Y',node[1],0);node=node[2][d];if(!node)throw Error('missing real reply');}
  let guess=node[0]==='Z'?zero():node[0]==='O'?order(node[1]):node[1];
  if(typeof guess!=='string'||new Set(guess).size!==guess.length||guess.includes(String(guess.length)))throw Error('active guess');
  const w=F[9-k],d=ranks[k];d.n++;d.raw+=(guess===t?b:-1)*w;d.wrong+=+(guess!==t);d.rest+=b;d.queries+=steps;
 }
 for(let k=0;k<=6;k++){
  function rec(w,M){if(w.length===k){actual(w);return;}for(let i=0;i<6;i++)if(!(M>>i&1)&&abc[i]!==String(k))rec(w+abc[i],M|1<<i);}rec('',0);
 }
 return {ranks,n:ranks.reduce((s,x)=>s+x.n,0),raw:ranks.reduce((s,x)=>s+x.raw,0)};
}
let c=replay(g.controls[0][1].T),a=replay(g.R[0].T),both=g.ex.map(x=>[replay(x.F).raw,replay(x.T).raw]);
if(a.n!==1646||c.raw!==5024640||a.raw!==5228160||[g.controls[0][1].raw,g.R[0].raw].join()!==[c.raw,a.raw].join())throw Error('literal replay');
if(JSON.stringify(both)!==JSON.stringify([[4834560,5228160],[4834560,4834560]])||g.ex.some((x,i)=>x.forced!==both[i][0]||x.optional!==both[i][1]))throw Error('order replay');
console.log(JSON.stringify({base:c,repair:a,order:both,pool:g.pool,states:g.V,A:g.R[0].T[1],B:g.ex[0].Q,profiles:g.R.slice(0,5).map(x=>[x.raw,x.T[1]]),zeroMass:744480,trees:{baseline:g.controls[0][1].T,repair:g.R[0].T,AB:g.ex[0].T,BA:g.ex[1].T}}));
