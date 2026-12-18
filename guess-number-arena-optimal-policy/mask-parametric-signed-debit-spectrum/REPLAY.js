// Signed debit spectra for fixed physical decision trees; 德谬蕾.
// This self-contained generator and independent literal walker use static rules only.

const RANK=new Function("'use strict';\nconst local=new Function(\"'use strict';\\n\\nconst abc='123478',F=[1];for(let j=1;j<=9;j++)F.push(F.at(-1)*j);\\nconst U=[];for(let M=0;M<64;M++){let t=[...abc].filter((_,i)=>M>>i&1).join(''),k=t.length;if(t.includes(String(k)))continue;U.push({M,t,k,w:F[9-k],n:F[k],mass:F[k]*F[9-k]});}\\nconst Q=[];\\nfunction qwords(v,m){if(v.length===6){let a=9-m;if(a){let word=v.map((n,i)=>abc[i].repeat(n)).join('');Q.push({v,a,word,r:U.map(t=>v.reduce((z,x,i)=>z+(t.M>>i&1?x:0),0))});}return;}\\n for(let d=0;d<=m;d++)qwords([...v,d],m-d);\\n}\\nqwords([],9);\\nfunction fee(b,M,a){return [Math.max(0,b-1-Number(!!(M>>a&1))),M|1<<a];}\\nfunction pad(a,M){let w=a;while(w<=9&&(M>>w&1))w++;return w<=9?w:a}\\nfunction direct(I,b){\\n let mass=0,k0=I[0];for(let i of I){mass+=U[i].mass;if(U[i].w>U[k0].w)k0=i;}\\n return {raw:Math.max(0,(b+1)*U[k0].w-mass),T:(b+1)*U[k0].w>mass?['T',U[k0].t]:['Z']};\\n}\\nfunction ord(i,b,M){\\n const k=U[i].k,w=U[i].w;if(k<=1)return b*w;if(b===0)return 0;\\n if(k===2)return 2*w*fee(b,M,pad(1,M))[0];\\n if(k===3){let[u,N]=fee(b,M,pad(6,M));return w*(4*u+2*fee(u,N,pad(1,N))[0]);}\\n if(k===4){let bs=[];for(let j=1;j<=5;j++){[b,M]=fee(b,M,pad(2,M));bs[j]=b;}\\n  return w*(8*bs[4]+16*bs[5]);}\\n return 0;\\n}\\nconst V=new Map;\\nfunction solve(I,b,M,h){\\n let key=I.join()+':'+b+':'+M+':'+h,c=V.get(key);if(c)return c;\\n let r=direct(I,b);\\n if(I.length===1){const u=ord(I[0],b,M);if(u>r.raw)r={raw:u,T:['O',U[I[0]].t]};V.set(key,r);return r;}\\n if(b===0||h===0)return r;\\n let C=new Map;\\n for(let a of Q){\\n  let x=pad(a.a,M),[u,N]=fee(b,M,x),D=new Map,p=[],id=new Map;\\n  for(let i of I){let t=a.r[i];if(!D.has(t)){id.set(t,D.size);D.set(t,[]);}D.get(t).push(i);p.push(id.get(t));}\\n  if(D.size<=1)continue;\\n  let sig=p.join(',')+':'+x;if(C.has(sig))continue;\\n  let score=0,pr=0;for(let I of D.values()){let t=direct(I,u).raw;\\n   if(I.length===1)score+=Math.max(t,ord(I[0],u,N));\\n   else{let[v,K]=fee(u,N,pad(1,N));t=Math.max(t,I.reduce((s,j)=>s+ord(j,v,K),0));score+=t;pr+=I.length*I.length;}\\n  }C.set(sig,{score,pr,a,x,u,N,D});\\n }\\n let rank=[...C.values()].sort((a,b)=>b.score-a.score||a.pr-b.pr||a.x-b.x).slice(0,h>=3?4:h===2?6:20);\\n for(let {a,x,u,N,D}of rank){let z=0,H={};for(let[t,J]of D){let v=solve(J,u,N,h-1);z+=v.raw;H[t]=v.T;}\\n  if(z>r.raw)r={raw:z,T:['Y',a.word+'0'.repeat(x-a.a),H]};\\n }\\n V.set(key,r);return r;\\n}\\nfunction forced(q,I,b,M,h){\\n let padded=pad(q.a,M),[u,N]=fee(b,M,padded),D=new Map;\\n for(let i of I){let r=q.r[i];if(!D.has(r))D.set(r,[]);D.get(r).push(i);}\\n let z=0,H={};for(let[r,J]of D){let k=solve(J,u,N,h);z+=k.raw;H[r]=k.T;}\\n return {raw:z,T:['Y',q.word+'0'.repeat(padded-q.a),H],rows:[...D].map(([r,I])=>[r,I.length,I.reduce((z,i)=>z+U[i].mass,0)])};\\n}\\nfunction repair(){\\n let I=U.map((_,i)=>i), M=1<<6, controls=[];\\n function profile(v){return Q.find(a=>a.v.join()===v.join());}\\n controls.push(['length',forced(profile([1,1,1,1,1,1]),I,9,M,3)]);\\n // At full-label Y7-9, empty-isolating constraints v(2,3,4,7,8)>0.\\n // Digit 1 is illegal at k=1; allowing its coefficient zero does not create another target at the zero label.\\n let pool=Q.filter(q=>q.a>=7&&q.v.slice(1).every(Boolean)&&q.v[4]<=q.v[5]),rank=[];\\n for(let q of pool){\\n  let D=new Map;for(let i of I){let r=q.r[i];if(!D.has(r))D.set(r,[]);D.get(r).push(i);}\\n  let w=pad(q.a,M),[b,N]=fee(9,M,w),score=0;\\n  for(let I of D.values()){\\n   let u=direct(I,b).raw;if(I.length===1)u=Math.max(u,ord(I[0],b,N));\\n   else{let[v,K]=fee(b,N,pad(1,N));u=Math.max(u,I.reduce((s,j)=>s+ord(j,v,K),0));}score+=u;\\n  }\\n  rank.push({q,score});\\n }\\n rank.sort((a,b)=>b.score-a.score);\\n let R=[];for(let {q} of rank.slice(0,30))R.push(forced(q,I,9,M,3));\\n R.sort((a,b)=>b.raw-a.raw);\\n return {controls,R,U,V:V.size,pool:pool.length};\\n}\\n\\nlet g=repair();\\nfunction pre(P,Q){\\n let [b,M]=fee(9,1<<6,P.length),[u,N]=fee(b,M,Q.length),D=new Map;\\n let obs=(W,t)=>[...W].filter(d=>t.includes(d)).length;\\n for(let i=0;i<U.length;i++){let r=obs(P,U[i].t);if(!D.has(r))D.set(r,[]);D.get(r).push(i);}\\n let forced=0,optional=0,H={},J={},branches=[];\\n for(let [r,I]of D){\\n  let E=new Map;\\n  for(let i of I){let d=obs(Q,U[i].t);if(!E.has(d))E.set(d,[]);E.get(d).push(i);}\\n  let z=0,R={};for(let[d,I0]of E){let x=solve(I0,u,N,3);z+=x.raw;R[d]=x.T;}\\n  forced+=z;H[r]=['Y',Q,R];\\n  let d=direct(I,b);\\n  if(d.raw>=z){optional+=d.raw;J[r]=d.T;}else{optional+=z;J[r]=H[r];}\\n  branches.push([r,I.length,z,d.raw]);\\n }\\n return {P,Q,b,M,u,N,forced,optional,branches,T:['Y',P,J],F:['Y',P,H]};\\n}\\ng.ex=[pre(\\\"222233478\\\",\\\"1778888\\\"),pre(\\\"1778888\\\",\\\"222233478\\\")];\\n\\n\\nreturn {old:g.controls[0][1].T,repair:g.R[0].T};\")();\nconst RANK=[new Function(\"\\nfunction ordFixed(k){\\n const S='012345'.slice(0,k),X=[];function perm(w,m){if(w.length===k){X.push(w);return;}for(let i=0;i<k;i++)if(!(m>>i&1))perm(w+i,m|1<<i);}perm('',0);\\n const Q=new Map;let seed=115881+k;\\n function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>7)%n;}\\n function fb(q,t){let[m,w,c]=q;\\n  if(m==='G'){let z=0;for(let i=0;i<Math.min(k,w.length);i++)if(w[i]===t[i])z+=i<c?10:1;return z;}\\n  if(m==='L'){let D=Array(k+1).fill(0);for(let z of w){let p=0;for(let i=1;i<=k;i++){let b=D[i];D[i]=z===t[i-1]?p+1:Math.max(D[i],D[i-1]);p=b;}}return D[k];}\\n  let z=0;for(let l=w.length;l>=2;l--){z*=10;for(let i=0;i+l<=w.length;i++)z+=+t.includes(w.slice(i,i+l));}return z;\\n }\\n function add(q){let r=X.map(t=>fb(q,t)),D=new Map,idx=r.map(v=>{if(!D.has(v))D.set(v,D.size);return D.get(v);});\\n  if(D.size<=1)return;let key=idx.join(','),a=Q.get(key);if(!a||q[1].length<a.q[1].length)Q.set(key,{q,r});}\\n for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){\\n  add(['L',i+''+j,0]);\\n  for(let a=0;a<k;a++)for(let b=0;b<k;b++){let w=Array(j+1).fill('X');w[i]=a;w[j]=b;add(['G',w.join(''),i+1]);}\\n }\\n for(let a of S)for(let i=0;i<k;i++)add(['G','X'.repeat(i)+a+(i===0?'':'X'),1]);\\n for(let j=0;j<3200;j++){let w='',m=['G','R','L'][rnd(3)],a= m==='G'?3+rnd(k-2):4+rnd(5);\\n  for(let i=0;i<a;i++)w+=S[rnd(k)];let c=m==='G'?1+rnd(a-1):0;add([m,w,c]);}\\n let A=[...Q.values()];\\n function make(I,pre){\\n  if(I.length===1)return ['T',X[I[0]]];let best=Infinity,win;\\n  for(let x of A){let D=new Map;for(let i of I){let r=x.r[i];if(!D.has(r))D.set(r,[]);D.get(r).push(i);}\\n   if(D.size===1)continue;\\n   let a=x.q[1].length,count=D.size,score=0;for(let J of D.values())score+=J.length*Math.log2(J.length);\\n   score+=I.length*(.16*(pre>>a&1)+.022*a);\\n   if(score<best){best=score;win={x,D};}\\n  }\\n  let {x,D}=win,a=x.q[1].length, j=a;while(j<=9&&(pre>>j&1))j++;if(j>9)j=a;\\n  return [x.q,Object.fromEntries([...D].map(([r,I])=>[r,make(I,pre|1<<j)]))];\\n }\\n let T=make(X.map((_,i)=>i),0),path=[];\\n for(let t of X){let a=T,L=[];while(a[0]!=='T'){let[q,H]=a;L.push(q[1].length);a=H[fb(q,t)];}if(a[1]!==t)throw Error('wrong rank');path.push(L);}\\n return {T,path,stats:{k,candidates:A.length,depth:path.reduce((a,x)=>a+x.length,0)/X.length,max:Math.max(...path.map(x=>x.length))}};\\n}\\nreturn ordFixed(4);\\n\")(),...new Function(\"\\nfunction ordFixed(k){\\n const S='012345'.slice(0,k),X=[];function perm(w,m){if(w.length===k){X.push(w);return;}for(let i=0;i<k;i++)if(!(m>>i&1))perm(w+i,m|1<<i);}perm('',0);\\n const Q=new Map;let seed=115881+k;\\n function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>7)%n;}\\n function fb(q,t){let[m,w,c]=q;\\n  if(m==='G'){let z=0;for(let i=0;i<Math.min(k,w.length);i++)if(w[i]===t[i])z+=i<c?10:1;return z;}\\n  if(m==='L'){let D=Array(k+1).fill(0);for(let z of w){let p=0;for(let i=1;i<=k;i++){let b=D[i];D[i]=z===t[i-1]?p+1:Math.max(D[i],D[i-1]);p=b;}}return D[k];}\\n  let z=0;for(let l=w.length;l>=2;l--){z*=10;for(let i=0;i+l<=w.length;i++)z+=+t.includes(w.slice(i,i+l));}return z;\\n }\\n function add(q){let r=X.map(t=>fb(q,t)),D=new Map,idx=r.map(v=>{if(!D.has(v))D.set(v,D.size);return D.get(v);});\\n  if(D.size<=1)return;let key=idx.join(','),a=Q.get(key);if(!a||q[1].length<a.q[1].length)Q.set(key,{q,r});}\\n for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){\\n  add(['L',i+''+j,0]);\\n  for(let a=0;a<k;a++)for(let b=0;b<k;b++){let w=Array(j+1).fill('X');w[i]=a;w[j]=b;add(['G',w.join(''),i+1]);}\\n }\\n for(let a of S)for(let i=0;i<k;i++)add(['G','X'.repeat(i)+a+(i===0?'':'X'),1]);\\n for(let j=0;j<3200;j++){let w='',m=['G','R','L'][rnd(3)],a= m==='G'?3+rnd(k-2):4+rnd(5);\\n  for(let i=0;i<a;i++)w+=S[rnd(k)];let c=m==='G'?1+rnd(a-1):0;add([m,w,c]);}\\n let A=[...Q.values()];\\n function make(I,pre){\\n  if(I.length===1)return ['T',X[I[0]]];let best=Infinity,win;\\n  for(let x of A){let D=new Map;for(let i of I){let r=x.r[i];if(!D.has(r))D.set(r,[]);D.get(r).push(i);}\\n   if(D.size===1)continue;\\n   let a=x.q[1].length,count=D.size,score=0;for(let J of D.values())score+=J.length*Math.log2(J.length);\\n   score+=I.length*(.16*(pre>>a&1)+.022*a);\\n   if(score<best){best=score;win={x,D};}\\n  }\\n  let {x,D}=win,a=x.q[1].length, j=a;while(j<=9&&(pre>>j&1))j++;if(j>9)j=a;\\n  return [x.q,Object.fromEntries([...D].map(([r,I])=>[r,make(I,pre|1<<j)]))];\\n }\\n let T=make(X.map((_,i)=>i),0),path=[];\\n for(let t of X){let a=T,L=[];while(a[0]!=='T'){let[q,H]=a;L.push(q[1].length);a=H[fb(q,t)];}if(a[1]!==t)throw Error('wrong rank');path.push(L);}\\n return {T,path,stats:{k,candidates:A.length,depth:path.reduce((a,x)=>a+x.length,0)/X.length,max:Math.max(...path.map(x=>x.length))}};\\n}\\nreturn [ordFixed(5),ordFixed(6)];\\n\")(),...new Function(\"\\nfunction ordFixed(k){\\n const S='01234567'.slice(0,k),X=[];function perm(w,m){if(w.length===k){X.push(w);return;}for(let i=0;i<k;i++)if(!(m>>i&1))perm(w+i,m|1<<i);}perm('',0);\\n const Q=new Map;let seed=115881+k;\\n function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>7)%n;}\\n function fb(q,t){let[m,w,c]=q;\\n  if(m==='G'){let z=0;for(let i=0;i<Math.min(k,w.length);i++)if(w[i]===t[i])z+=i<c?10:1;return z;}\\n  if(m==='L'){let D=Array(k+1).fill(0);for(let z of w){let p=0;for(let i=1;i<=k;i++){let b=D[i];D[i]=z===t[i-1]?p+1:Math.max(D[i],D[i-1]);p=b;}}return D[k];}\\n  let z=0;for(let l=w.length;l>=2;l--){z*=10;for(let i=0;i+l<=w.length;i++)z+=+t.includes(w.slice(i,i+l));}return z;\\n }\\n function add(q){let r=Int32Array.from(X,t=>fb(q,t)),D=new Map,idx=r.map(v=>{if(!D.has(v))D.set(v,D.size);return D.get(v);});\\n  if(D.size<=1)return;let key=idx.join(','),a=Q.get(key);if(!a||q[1].length<a.q[1].length)Q.set(key,{q,r});}\\n for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){\\n  add(['L',i+''+j,0]);\\n  for(let a=i;a<=i;a++)for(let b=j;b<=j;b++){let w=Array(j+1).fill('X');w[i]=a;w[j]=b;add(['G',w.join(''),i+1]);}\\n }\\n for(let a of S)for(let i=0;i<k;i++)add(['G','X'.repeat(i)+a+(i===0?'':'X'),1]);\\n for(let j=0;j<(k===7?420:190);j++){let w='',m=['G','R','L'][rnd(3)],a= m==='G'?3+rnd(k-2):4+rnd(5);\\n  for(let i=0;i<a;i++)w+=S[rnd(k)];let c=m==='G'?1+rnd(a-1):0;add([m,w,c]);}\\n let A=[...Q.values()];\\n function make(I,pre){\\n  if(I.length===1)return ['T',X[I[0]]];let best=Infinity,win;\\n  for(let x of A){let D=new Map;for(let i of I){let r=x.r[i];if(!D.has(r))D.set(r,[]);D.get(r).push(i);}\\n   if(D.size===1)continue;\\n   let a=x.q[1].length,count=D.size,score=0;for(let J of D.values())score+=J.length*Math.log2(J.length);\\n   score+=I.length*(.16*(pre>>a&1)+.022*a);\\n   if(score<best){best=score;win={x,D};}\\n  }\\n  let {x,D}=win,a=x.q[1].length, j=a;while(j<=9&&(pre>>j&1))j++;if(j>9)j=a;\\n  return [x.q,Object.fromEntries([...D].map(([r,I])=>[r,make(I,pre|1<<j)]))];\\n }\\n let T=make(X.map((_,i)=>i),0),path=[];\\n for(let t of X){let a=T,L=[];while(a[0]!=='T'){let[q,H]=a;L.push(q[1].length);a=H[fb(q,t)];}if(a[1]!==t)throw Error('wrong rank');path.push(L);}\\n return {T,path,stats:{k,candidates:A.length,depth:path.reduce((a,x)=>a+x.length,0)/X.length,max:Math.max(...path.map(x=>x.length))}};\\n}\\nreturn [ordFixed(7),ordFixed(8)];\\n\")()];\nconst V=new Function(\"RANK\",\"\\nfunction fullSupport(RANK){\\n const digs='0123456789',F=[1];for(let j=1;j<=9;j++)F.push(F.at(-1)*j);\\n const U=[];for(let M=0;M<1024;M++){\\n  let t=[...digs].filter((_,i)=>M>>i&1).join(''),k=t.length;if(k>9||t.includes(String(k)))continue;\\n  U.push({M,t,k,w:F[9-k],n:F[k],mass:F[k]*F[9-k],r:3*Number(!!(M&1))+[5,6,9].reduce((z,d)=>z+(M>>d&1),0)});\\n }\\n const Q=[],seen=new Set;\\n function add(w){if(!w||w.length>9)return;let a=w.length;w=[...w].sort().join('');if(seen.has(w))return;seen.add(w);\\n  const c=[...digs].map(d=>[...w].filter(x=>x===d).length);\\n  let R=Uint8Array.from(U,U=>{let u=0,m=U.M;while(m){let z=m&-m;m^=z;u+=c[31-Math.clz32(z)];}return u;});\\n  Q.push({w,a,R});\\n }\\n for(let a=1;a<1023;a++){let w=[...digs].filter((_,i)=>a>>i&1).join('');add(w);}\\n let seed=72933582;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;}\\n for(let j=0;j<2100;j++){let w='',a=3+rnd(7);for(let i=0;i<a;i++)w+=digs[rnd(10)];add(w);}\\n // Initial role-weighted profile witnesses, then exact actual posterior ranking.\\n for(let d of digs)for(let [x,y] of [['123478',2],['012345',3],['0569',4],['23478',4],['13579',3],['02468',3]])add(x+d.repeat(y-1));\\n function fee(b,M,a){return [Math.max(0,b-1-Number(!!(M>>a&1))),M|1<<a];}\\n function pad(a,M){let w=a;while(w<=9&&(M>>w&1))w++;return w<=9?w:a}\\n const VALUE=new Map;\\n function ord(k,b,M){\\n  let key=(k<<14)+(b<<10)+M,v=VALUE.get(key);if(v!==undefined)return v;\\n  const w=F[9-k];\\n  if(k<=1)v=b*w;\\n  else if(b===0)v=0;\\n  else if(k===2)v=2*w*fee(b,M,pad(1,M))[0];\\n  else if(k===3){let[u,N]=fee(b,M,pad(6,M));v=w*(4*u+2*fee(u,N,pad(1,N))[0]);}\\n  else if(k<=8&&RANK[k-4]) {let z=0;for(let P of RANK[k-4].path){let u=b,N=M;for(let a of P){if(u===0)break;[u,N]=fee(u,N,pad(a,N));}z+=u;}\\n   v=z*w;}\\n  else v=0;\\n  VALUE.set(key,v);return v;\\n }\\n function direct(I,b){\\n  let mass=0,k0=I[0];for(let i of I){mass+=U[i].mass;if(U[i].w>U[k0].w)k0=i;}\\n  let v=(b+1)*U[k0].w-mass;return v>0?{raw:v,T:['T',U[k0].t]}:{raw:0,T:['Z']};\\n }\\n const V=new Map;\\n function solve(I,b,M,h){\\n  let key=I.join()+':'+b+':'+M+':'+h,cache=V.get(key);if(cache)return cache;\\n  let r=direct(I,b);\\n  if(I.length===1){const u=ord(U[I[0]].k,b,M);if(u>r.raw)r={raw:u,T:['O',U[I[0]].t]};V.set(key,r);return r;}\\n  if(b===0||h===0)return r;\\n  let mask=0;for(let i of I)mask|=U[i].M;\\n  let filler=[...digs].find(d=>!(mask>>d&1));\\n  let C=new Map;\\n  for(let a of Q){\\n   let x=filler===undefined?a.a:pad(a.a,M),[u,N]=fee(b,M,x),D=new Map,p=[],id=new Map;\\n   for(let i of I){let t=a.R[i];if(!D.has(t)){id.set(t,D.size);D.set(t,[]);}D.get(t).push(i);p.push(id.get(t));}\\n   if(D.size<=1)continue;\\n   let sig=p.join(',')+':'+x;if(C.has(sig))continue;\\n   let score=0,pr=0;for(let I of D.values()){let t=direct(I,u).raw;\\n    if(I.length===1)score+=Math.max(t,ord(U[I[0]].k,u,N));\\n    else{let[v,K]=fee(u,N,pad(1,N));t=Math.max(t,I.reduce((s,j)=>s+ord(U[j].k,v,K),0));score+=t;pr+=I.length*I.length;}\\n   }C.set(sig,{score,pr,a,x,u,N,D});\\n  }\\n  let rank=[...C.values()].sort((a,b)=>b.score-a.score||a.pr-b.pr||a.x-b.x).slice(0,h>=3?3:h===2?5:12);\\n  for(let {a,x,u,N,D}of rank){let z=0,H={};for(let[t,J]of D){let v=solve(J,u,N,h-1);z+=v.raw;H[t]=v.T;}\\n   if(z>r.raw)r={raw:z,T:['Y',a.w+(x>a.a?filler.repeat(x-a.a):''),H]};\\n  }\\n  V.set(key,r);return r;\\n }\\n const I=U.map((_,i)=>i),out=[];\\n for(let r=1;r<=6;r++){\\n  let J=I.filter(i=>U[i].r===r),v=solve(J,9,1<<6,5);\\n  out.push({r,...v,n:J.length,worlds:J.reduce((z,i)=>z+U[i].n,0),mass:J.reduce((z,i)=>z+U[i].mass,0)});\\n }\\n return {out,states:V.size,candidates:Q.length};\\n}\\nreturn fullSupport(RANK);\\n\")(RANK);\n\nreturn {local,V,RANK}")().RANK;

function build(RANK,oracle=false) {
 const N='0123456789',F=[1];for(let j=1;j<=9;j++)F.push(F.at(-1)*j);
 const support=[];for(let M=0;M<1024;M++){
  let t=[...N].filter((d,i)=>M>>i&1).join(''),k=t.length;
  if(k<=9&&!t.includes(String(k)))support.push({M,t,k,w:F[9-k],n:F[k],mass:F[k]*F[9-k]});
 }
 const P=new Map, Mmemo=new Map,O=new Map, combos=[];
 for(let m=1;m<1024;m++){let I=[...N].filter((d,i)=>m>>i&1).map(Number);if(I.length<=3)combos.push({m,I});}
 function post(A,B){let id=A*1024+B,r=P.get(id);if(r)return r;
  let I=support.filter(x=>(x.M&B)===A),W=0,arg;for(let x of I){W+=x.mass;if(!arg||x.w>arg.w)arg=x;}
  r={I,W,arg};P.set(id,r);return r;}
 function pad(a,M){let w=a;while(w<=9&&(M>>w&1))w++;return w<=9?w:a;}
 function debit(b,M,a){return Math.max(0,b-1-((M>>a)&1));}
 function ord(k,b,M){let key=(k<<14)+(b<<10)+M,v=O.get(key);if(v!==undefined)return v;
  if(oracle) v=b*F[k]*F[9-k];
  else if(k<=1)v=b*F[9-k];else if(!b)v=0;
  else if(k===2)v=2*F[7]*debit(b,M,pad(1,M));
  else if(k===3){let a=pad(6,M),u=debit(b,M,a),N=M|1<<a;v=F[6]*(4*u+2*debit(u,N,pad(1,N)));}
  else if(k<=8){let s=0;for(let L of RANK[k-4].path){let u=b,Q=M;for(let a of L){a=pad(a,Q);u=debit(u,Q,a);Q|=1<<a;if(!u)break;}s+=u;}v=s*F[9-k];}
  else v=0;
  O.set(key,v);return v;
 }
 let calls=0;
 function rec(A,B,b,M){
  let key=A+1024*B+1048576*(M+1024*b),r=Mmemo.get(key);if(r)return r;
  const {I,W,arg}=post(A,B);if(!arg)return [0];
  const d=(b+1)*arg.w-W;
  r=d>0?[d,'T',arg.t]:[0,'Z'];calls++;
  if(b&&I.length===1){const o=ord(arg.k,b,M);if(o>r[0])r=[o,'O',arg.t];}
  else if(b>=2){
   let a0=[1,3,7].map(a=>B?pad(a,M):a);
   for(let {m,I:J} of combos){
    if(B&m)continue;
    let a=a0[J.length-1],u=debit(b,M,a),U=M|1<<a,N=B|m,v=0;
    for(let sub=m;;sub=(sub-1)&m){v+=rec(A|sub,N,u,U)[0];if(!sub)break;}
    if(v>r[0])r=[v,'Y',m,a];
   }
  }
  Mmemo.set(key,r);return r;
 }
 const opt=rec(0,0,10,0);
 function exp(A,B,b,M){
  let v=rec(A,B,b,M),[_,m,g,a]=v;
  if(m!=='Y')return [m,g];
  let J=combos.find(x=>x.m===g).I,w=J.map((d,i)=>String(d).repeat(1<<i)).join(''),H={};
  if(a>w.length){let d=[...N].find((_,i)=>B>>i&1);if(d===undefined)throw Error('padding');w+=d.repeat(a-w.length);}
  for(let sub=g;;sub=(sub-1)&g){
    if(post(A|sub,B|g).I.length){let f=[...w].filter(d=>(A|sub)>>Number(d)&1).length;H[f]=exp(A|sub,B|g,debit(b,M,a),M|1<<a);}
    if(!sub)break;
  }
  return ['Y',w,H];
 }
 return {opt,T:exp(0,0,10,0),stats:{calls,P:P.size,ord:O.size,cache:Mmemo.size,oracle}};
}


function joint(k,b0,M0) {
 const S='234'.slice(0,k),D=S+'1X',X=[];
 function perm(t,w){if(!t){X.push(w);for(let j=0;j<=k;j++)X.push(w.slice(0,j)+'1'+w.slice(j));return;}
  for(let i=0;i<t.length;i++)perm(t.slice(0,i)+t.slice(i+1),w+t[i]);}
 perm(S,'');
 const W=X.map(t=>t.length===k?9-k:1), WM=new Map,N=X.map((_,i)=>i);
 function fb(q,t){let[m,w,c]=q;
  if(m==='G')return [...w].reduce((z,d,i)=>z+(d===t[i]?(i<c?10:1):0),0);
  if(m==='Y')return [...w].filter(d=>t.includes(d)).length;
  if(m==='R'){let z=0;for(let l=w.length;l>=2;l--){z*=10;for(let j=0;j+l<=w.length;j++)z+=+t.includes(w.slice(j,j+l));}return z;}
  let A=Array(t.length+1).fill(0);for(let d of w){let p=0;for(let i=1;i<=t.length;i++){let b=A[i];A[i]=d===t[i-1]?p+1:Math.max(A[i],A[i-1]);p=b;}}return A.at(-1);
 }
 const Q=new Map;function add(q){
  let P=new Map,R=X.map((t,i)=>fb(q,t));for(let i of N){let f=R[i];P.set(f,(P.get(f)??0)|1<<i);}
  if(P.size<=1)return;const sig=[...P.values()].sort((a,b)=>a-b).join(),old=Q.get(sig);
  if(!old||q[1].length<old.q[1].length)Q.set(sig,{q,P});
 }
 function g(w){if(w)for(let c=1;c<=Math.max(1,w.length-1);c++)add(['G',w,c]);if(w.length<k+1)for(let d of D)g(w+d);}g('');
 function l(w){if(w.length>1)add(['L',w,0]);if(w.length<(k<=2?7:6))for(let d of D.slice(0,-1))if(d!==w.at(-1))l(w+d);}l('');
 function r(w){if(w.length>1)add(['R',w,0]);if(w.length<(k<=2?6:5))for(let d of D)r(w+d);}r('');
 add(['Y','1',0]);const A=[...Q.values()];
 function weight(I){let v=WM.get(I);if(v)return v;let s=0,n=0,b=-1,w=0;for(let K=I;K;K^=K&-K){let j=31-Math.clz32(K&-K),a=W[j];n++;s+=a;if(a>w){w=a;b=j;}}
  v={s,n,b,w};WM.set(I,v);return v;}
 let memo=new Map;
 function pad(a,M){let z=a;while(z<=9&&M>>z&1)z++;return z<=9?z:a;}
 function solve(I,b,M,depth){
  let k=(I*16+b)*1024+M+depth*2**46, known=memo.get(k);if(known)return known;
  let v=weight(I),gain=(b+1)*v.w-v.s,z=gain>0?[gain,['T',X[v.b]]]:[0,['Z']];
  if(v.n<=1||b<=1||!depth)return z;
  let cap=b===7?2500:depth===1?1:depth===2?60:32,B=[],sigs=new Set;
  for(let a of A){
   let q=a.q,h=pad(q[1].length,M),cost=1+(M>>h&1),u=b-cost;if(u<=0)continue;
   let P=[];for(let [f,J] of a.P)if(I&J)P.push([f,I&J]);if(P.length<=1)continue;
   let sg=h+':'+P.map(x=>x[1]).sort((a,b)=>a-b).join();if(sigs.has(sg))continue;sigs.add(sg);
   let lim=0,est=0;
   for(let [f,J] of P){let v=weight(J),t=(u+1)*v.w-v.s;lim+=v.n===1?u*v.s:Math.max(t,(u-1)*v.s);est+=v.n===1?u*v.s:Math.max(t,(u-Math.ceil(Math.log2(v.n)/2))*v.s);}
   if(lim<=z[0])continue;
   B.push([est,lim,q,h,u,P]);
  }
  B.sort((a,b)=>b[0]-a[0]);
  for(let [e,lim,q,h,u,P] of B.slice(0,cap)){
   if(lim<=z[0])continue;
   let v=0,H={};for(let[f,J]of P){let a=solve(J,u,M|1<<h,depth-1);v+=a[0];H[f]=a[1];}
   if(v>z[0])z=[v,[q[0],q[1]+'X'.repeat(h-q[1].length),q[2],H]];
  }
  memo.set(k,z);return z;
 }
 let opt=solve((1<<X.length)-1,b0,M0,4);
 function replay(z){let vals=[];for(let i=0;i<X.length;i++){let t=X[i],node=z[1],b=b0,M=M0;while(node[0]!=='Z'&&node[0]!=='T'){let [m,w,c,H]=node,a=w.length;b=Math.max(0,b-1-(M>>a&1));M|=1<<a;node=H[fb([m,w,c],t)];if(!node)throw Error('missing');}vals.push(node[0]==='Z'?0:node[1]===t?b*W[i]:-W[i]);}if(vals.reduce((a,b)=>a+b,0)!==z[0])throw Error('replay');return vals;}
 return {X,opt,z:replay(opt),q:A.length,memo:memo.size};
}


function graft(R,BANK,RANK) {
 const N='0123456789',F=[1];for(let j=1;j<=9;j++)F.push(F.at(-1)*j);
 const U=[];for(let m=0;m<1024;m++){let t=[...N].filter((d,i)=>m>>i&1).join('');if(t.length<=9&&!t.includes(""+t.length))U.push([m,t]);}
 function fee(b,M,a){return Math.max(0,b-1-Number(!!(M>>a&1)));}
 function pad(a,M){let z=a;while(z<=9&&M>>z&1)z++;return z<=9?z:a;}
 function ord(k,b,M){
  if(k<=1)return F[9-k]*b;
  if(k===2)return F[7]*2*fee(b,M,pad(1,M));
  if(k===3){let a=pad(6,M),u=fee(b,M,a),N=M|1<<a;return F[6]*(4*u+2*fee(u,N,pad(1,N)));}
  if(k!==4)throw Error('k');let v=0;
  for(let L of RANK[0].path){let u=b,Q=M;for(let a of L){a=pad(a,Q);u=fee(u,Q,a);Q|=1<<a;if(!u)break;}v+=u;}
  return v*F[5];
 }
 function old(T,I,b,M){
  if(T[0]==='Z')return 0;
  if(T[0]==='T')return I.reduce((z,[m,s])=>z+(s===T[1]?(b+1):0)*F[9-s.length]-F[s.length]*F[9-s.length],0);
  if(T[0]==='O'){if(I.length!==1||I[0][1]!==T[1])throw Error('not known');return ord(T[1].length,b,M);}
  let w=T[1],a=w.length,P=new Map;
  for(let [m,s] of I){let f=[...w].filter(d=>s.includes(d)).length;if(!P.has(f))P.set(f,[]);P.get(f).push([m,s]);}
  return [...P].reduce((z,[f,J])=>z+old(T[2][f],J,fee(b,M,a),M|1<<a),0);
 }
 function code(T,f){if(T[0]==='Z')return ['Z'];if(T[0]==='T')return ['T',f(T[1])];let [m,w,c,H]=T;
   return ['Q',[m,f(w),c],Object.fromEntries(Object.entries(H).map(([z,V])=>[z,code(V,f)]))];}
 let patches=[];
 function visit(T,I,b,M,path){
  if(T[0]!=='Y')return T;
  if(I.length===2){
   let [lo,hi]=[...I].sort((a,b)=>a[1].length-b[1].length),k=lo[1].length,a=lo[0]^hi[0];
   if(k<=3&&(a&(a-1))===0&&lo[1].length+1===hi[1].length){
    let B=BANK[k+':'+M];if(B&&b===7){
     let v=B.opt[0]*F[8-k], pre=old(T,I,b,M);
     if(v>pre){
      let unknown=String(31-Math.clz32(a)), dummy=[...N].find(d=>!hi[1].includes(d));
      let f=w=>[...w].map(d=>d==='1'?unknown:d==='X'?dummy:lo[1][Number(d)-2]).join('');
      patches.push({path,lo:lo[1],hi:hi[1],b,M,pre,v});return code(B.opt[1],f);
     }
    }
   }
  }
  let w=T[1],a=w.length,P=new Map;
  for(let [m,s] of I){let f=[...w].filter(d=>s.includes(d)).length;if(!P.has(f))P.set(f,[]);P.get(f).push([m,s]);}
  return ['Y',w,Object.fromEntries([...P].map(([f,J])=>[f,visit(T[2][f],J,fee(b,M,a),M|1<<a,[...path,[w,f]])]))];
 }
 const T=visit(R.T,U,10,0,[]);
 return {T,patches,raw:R.opt[0]+patches.reduce((z,p)=>z+p.v-p.pre,0)};
}


function dual(M0=392,b0=7) {
 const S='23',D='1234X',X=[],W=[];
 const supports=['23','123','234','1234'];
 function perm(s,t,w){if(!s){X.push(t);W.push(w);return;}for(let i=0;i<s.length;i++)perm(s.slice(0,i)+s.slice(i+1),t+s[i],w);}
 for(let s of supports)perm(s,'',s.length===2?42:s.length===3?6:1);
 const n=X.length;
 function fb(q,t){let[m,w,c]=q;
  if(m==='G')return [...w].reduce((z,d,i)=>z+(d===t[i]?(i<c?10:1):0),0);
  if(m==='Y')return [...w].filter(d=>t.includes(d)).length;
  if(m==='R'){let z=0;for(let l=w.length;l>=2;l--){z*=10;for(let j=0;j+l<=w.length;j++)z+=+t.includes(w.slice(j,j+l));}return z;}
  let A=Array(t.length+1).fill(0);for(let d of w){let p=0;for(let i=1;i<=t.length;i++){let b=A[i];A[i]=d===t[i-1]?p+1:Math.max(A[i],A[i-1]);p=b;}}return A.at(-1);
 }
 const bits=X.map((_,i)=>1n<<BigInt(i)),Q=new Map;
 function add(q){
  let P=new Map;for(let i=0;i<n;i++){let f=fb(q,X[i]);P.set(f,(P.get(f)??0n)|bits[i]);}
  if(P.size<=1)return;const sig=[...P.values()].sort().join(),old=Q.get(sig);
  if(!old||q[1].length<old.q[1].length)Q.set(sig,{q,P});
 }
 function g(w){if(w)for(let c=1;c<=Math.max(1,w.length-1);c++)add(['G',w,c]);if(w.length<4)for(let d of D)g(w+d);}g('');
 function l(w){if(w.length>1)add(['L',w,0]);if(w.length<6)for(let d of D.slice(0,-1))if(d!==w.at(-1))l(w+d);}l('');
 function r(w){if(w.length>1)add(['R',w,0]);if(w.length<6)for(let d of D)r(w+d);}r('');
 for(let w of ['1','4','14','114','144'])add(['Y',w,0]);
 const A=[...Q.values()],map=new Map;
 function weight(I){let v=map.get(I);if(v)return v;let s=0,n=0,b=-1,w=0;for(let i=0;i<bits.length;i++)if(I&bits[i]){let a=W[i];n++;s+=a;if(a>w){w=a;b=i;}}v={s,n,b,w};map.set(I,v);return v;}
 let memo=new Map;
 function pad(a,M){let z=a;while(z<=9&&M>>z&1)z++;return z<=9?z:a;}
 function solve(I,b,M,depth){
  let key=I*131072n+BigInt(b*8192+M*8+depth), known=memo.get(key);if(known)return known;
  let v=weight(I),gain=(b+1)*v.w-v.s,z=gain>0?[gain,['T',X[v.b]]]:[0,['Z']];
  if(v.n<=1||b<=1||!depth)return z;
  let cap=b===b0?120:depth===1?1:depth===2?24:12,B=[],sigs=new Set;
  for(let a of A){
   let q=a.q,h=pad(q[1].length,M),cost=1+(M>>h&1),u=b-cost;if(u<=0)continue;
   let P=[];for(let [f,J] of a.P)if(I&J)P.push([f,I&J]);if(P.length<=1)continue;
   let sg=h+':'+P.map(x=>x[1]).sort().join();if(sigs.has(sg))continue;sigs.add(sg);
   let lim=0,est=0;
   for(let [f,J] of P){let v=weight(J),t=(u+1)*v.w-v.s;lim+=v.n===1?u*v.s:Math.max(t,(u-1)*v.s);est+=v.n===1?u*v.s:Math.max(t,(u-Math.ceil(Math.log2(v.n)/2))*v.s);}
   if(lim<=z[0])continue;
   B.push([est,lim,q,h,u,P]);
  }
  B.sort((a,b)=>b[0]-a[0]);
  for(let [e,lim,q,h,u,P] of B.slice(0,cap)){
   if(lim<=z[0])continue;
   let v=0,H={};for(let[f,J]of P){let a=solve(J,u,M|1<<h,depth-1);v+=a[0];H[f]=a[1];}
   if(v>z[0])z=[v,[q[0],q[1]+'X'.repeat(h-q[1].length),q[2],H]];
  }
  memo.set(key,z);return z;
 }
 let opt=solve((1n<<BigInt(n))-1n,b0,M0,4);
 function replay(z){let vals=[];for(let i=0;i<n;i++){let t=X[i],node=z[1],b=b0,M=M0;while(node[0]!=='Z'&&node[0]!=='T'){let [m,w,c,H]=node,a=w.length;b=Math.max(0,b-1-(M>>a&1));M|=1<<a;node=H[fb([m,w,c],t)];if(!node)throw Error('missing');}vals.push(node[0]==='Z'?0:node[1]===t?b*W[i]:-W[i]);}if(vals.reduce((a,b)=>a+b,0)!==z[0])throw Error('replay');return vals;}
 return {X,opt,v:replay(opt),n,memo:memo.size,states:map.size,bank:A.length};
}

const root=build(RANK,false),BANK={};for(let [k,M] of [[1,896],[2,896],[3,896],[3,392]])BANK[k+':'+M]=joint(k,7,M);
const old=graft(root,BANK,RANK),x=dual(),T=JSON.parse(JSON.stringify(old.T));
function translate(T,f){if(T[0]==='Z')return ['Z'];if(T[0]==='T')return ['T',f(T[1])];let [m,w,c,H]=T;
   return ['Q',[m,f(w),c],Object.fromEntries(Object.entries(H).map(([z,V])=>[z,translate(V,f)]))];}
const A=[{"d":2,"k":2,"b":7,"M":392,"P":[["0559999",1],["14488880",2],["233",0]],"I":["01","016","017","0167"],"n":38,"W":21600},{"d":2,"k":2,"b":7,"M":392,"P":[["0559999",1],["14488880",5],["233",0]],"I":["08","068","078","0678"],"n":38,"W":21600},{"d":2,"k":2,"b":7,"M":392,"P":[["0559999",4],["14488880",1],["233",0]],"I":["19","169","179","1679"],"n":38,"W":21600},{"d":2,"k":2,"b":7,"M":392,"P":[["0559999",4],["14488880",4],["233",0]],"I":["89","689","789","6789"],"n":38,"W":21600},{"d":2,"k":2,"b":7,"M":392,"P":[["0559999",5],["14488880",1],["233",0]],"I":["09","069","079","0679"],"n":38,"W":21600}];
for(let z of A){let lo=z.I[0], opt=[...z.I.at(-1)].filter(d=>!lo.includes(d)),dummy=[..."0123456789"].find(d=>!z.I.at(-1).includes(d)),f=w=>[...w].map(d=>d==='1'?opt[0]:d==='4'?opt[1]:d==='X'?dummy:lo[Number(d)-2]).join('');
 let V=T;for(let i=0;i<z.P.length-1;i++)V=V[2][z.P[i][1]];V[2][z.P.at(-1)[1]]=translate(x.opt[1],f);}


function orbitY(RANK,words){
 const N='012346789',Q0='234678',F=[1];for(let j=1;j<=9;j++)F.push(F.at(-1)*j);
 function fb([m,w,c],t){
  if(m==='Y')return [...w].filter(d=>t.includes(d)).length;
  if(m==='G')return [...w].reduce((z,d,i)=>z+(d===t[i]?(i<c?10:1):0),0);
  if(m==='R'){let z=0;for(let a=w.length;a>=2;a--){z*=10;for(let i=0;i+a<=w.length;i++)z+=+t.includes(w.slice(i,i+a));}return z;}
  let A=Array(t.length+1).fill(0);for(let d of w){let p=0;for(let i=1;i<=t.length;i++){let b=A[i];A[i]=d===t[i-1]?p+1:Math.max(A[i-1],b);p=b;}}return A.at(-1);
 }
 const U=[];for(let m=257;m<512;m+=2){
  let s=[...N].filter((_,j)=>m>>j&1).join(''),k=s.length;if(k>9||s.includes(""+k))continue;
  let F0=Array.from({length:7},()=>[]);
  function go(x,t){if(!x){F0[0].push(t);return;}for(let j=0;j<x.length;j++)go(x.slice(0,j)+x.slice(j+1),t+x[j]);}
  go(s,'');U.push({m,s,k,F0});
 }
 function fee(b,M,a){return Math.max(0,b-1-((M>>a)&1));}
 function pad(a,M){let z=a;while(z<=9&&(M>>z&1))z++;return z<=9?z:a;}
 function groups(q,I){let D=new Map;for(let t of I){let f=fb(q,t);if(!D.has(f))D.set(f,[]);D.get(f).push(t);}return D;}
 function fix(q,w){return [q[0],q[1]+'5'.repeat(w-q[1].length),q[2]];}
 function ord(s){
  if(s.length<=1)return ['T',s];
  if(s.length===2)return ['P',['G',s[0],1],{10:['T',s],0:['T',s[1]+s[0]]}];
  if(s.length===3){let [a,b,c]=s;return ['P',['R',a+b+a+b+c+a,0],{13:['T',a+b+c],0:['T',a+c+b],12:['T',b+c+a],3:['T',c+a+b],1:['P',['G',b,1],{10:['T',b+a+c],0:['T',c+b+a]}]}];}
  let tr=w=>[...w].map(d=>d==='X'?'5':s[d]).join('');
  function walk(T){if(T[0]==='T')return ['T',tr(T[1])];let [q,H]=T;
   return ['P',[q[0],tr(q[1]),q[2]],Object.fromEntries(Object.entries(H).map(([z,T])=>[z,walk(T)]))];}
  return walk(RANK[s.length-4].T);
 }
 const O=U.map(x=>[x.s,[...x.s].reverse().join(''),x.s.length?x.s.slice(1)+x.s[0]:''].map(ord));
 function optimalKnown(I,k,T,b,M){
  let w=F[9-k],v=(b+1-I.length)*w,r=v>0?[v,['T',I[0]]]:[0,['Z']];
  if(!b||I.length<=1||T[0]==='T')return r;
  let q=fix(T[1],pad(T[1][1].length,M)),D=groups(q,I);
  if(D.size===1){const[f,J]=D.entries().next().value;return optimalKnown(J,k,T[2][f],b,M);}
  let a=q[1].length,u=fee(b,M,a),N=M|1<<a,z=0,H={};
  for(let[f,J]of D){let p=optimalKnown(J,k,T[2][f],u,N);z+=p[0];H[f]=p[1];}
  return z>r[0]?[z,['Q',q,H]]:r;
 }
 
 const QS=new Map,SM=new Map;
 function smallOrd(I,s,b,M){
    let k=s.length,dummy='5',alphabet='1234'.slice(0,k),T0=I.map(t=>[...t].map(d=>alphabet[s.indexOf(d)]).join('')).sort(),key=T0.join(',')+':'+k+':'+b+':'+M,old=SM.get(key);
    function tr(w){return [...w].map(d=>d==='X'?dummy:s[Number(d)-1]).join('');}
    function translate(T){if(T[0]==='Z')return T;if(T[0]==='T')return ['T',tr(T[1])];let [m,q,H]=T;
     return ['Q',[q[0],tr(q[1]),q[2]],Object.fromEntries(Object.entries(H).map(([z,V])=>[z,translate(V)]))];}
    if(old)return [old[0]*F[9-k],translate(old[1])];
    if(!QS.has(k)){
      let Q=[];const D=alphabet+'X';
      function g(w){if(w)for(let c=1;c<=Math.max(1,w.length-1);c++)Q.push(['G',w,c]);if(w.length<k)for(let d of D)g(w+d);}g('');
      function l(w){if(w.length>1)Q.push(['L',w,0]);if(w.length<Math.min(5,k+1))for(let d of alphabet)if(d!==w.at(-1))l(w+d);}l('');
      function r(w){if(w.length>1)Q.push(['R',w,0]);if(w.length<(k===4?4:6))for(let d of D)r(w+d);}r('');
      QS.set(k,Q);
    }
    function rec(I,b,M){
     const key=I.join(',')+':'+k+':'+b+':'+M,old=SM.get(key);if(old)return old;
     let v=b+1-I.length,r=v>0?[v,['T',I[0]]]:[0,['Z']];
     if(I.length<2||b<2)return r;
     let D0=new Set;
     for(let q0 of QS.get(k)){
      let a=pad(q0[1].length,M),q=[q0[0],q0[1]+'X'.repeat(a-q0[1].length),q0[2]],z=fee(b,M,a);if(!z)continue;
      let H=groups(q,I);if(H.size<2)continue;
      if(H.size===I.length&&z===b-1){r=[z*I.length,['Q',q,Object.fromEntries([...H].map(([f,J])=>[f,['T',J[0]]]))]];break;}
      let sig=a+':'+[...H.values()].map(x=>x.join(',')).sort().join(';');if(D0.has(sig))continue;D0.add(sig);
      let lim=0;for(let J of H.values())lim+=J.length===1?z:Math.max(z+1-J.length,(z-1)*J.length);if(lim<=r[0])continue;
      let y=0,S={};for(let[f,J]of H){let v=rec(J,z,M|1<<a);y+=v[0];S[f]=v[1];}
      if(y>r[0])r=[y,['Q',q,S]];
     }
     SM.set(key,r);return r;
    }
    let z=rec(T0,b,M);return [z[0]*F[9-k],translate(z[1])];
 }

const out={};
 for(let word of words){ const Q=['Y',word,0],R={};out[word]=R; const a=word.length, b0=8-(a===7),M0=128|1<<a;for(let L=0;L<=a;L++){
  const P=U.map((x,i)=>({i,m:x.m,s:x.s,k:x.k,I:fb(Q,x.s)===L?x.F0[0]:[],w:F[9-x.k]})).filter(x=>x.I.length);
  const K=new Map,Known=new Map;
  const pool=[];for(let m=1;m<512;m++){let I=[...N].filter((d,j)=>m>>j&1);if(I.length<=3)pool.push({m,w:I.map((d,j)=>d.repeat(1<<j)).join('')});}
  function post(A,B){return P.filter(x=>(x.m&B)===A);}
  function stop(I,b){let w=0,t0=0,g;
   for(let x of I){w+=x.w*x.I.length;if(x.w>t0){t0=x.w;g=x.I[0];}}
   let v=(b+1)*t0-w;return v>0?[v,['T',g]]:[0,['Z']];
  }
  function joint(I,b,M){
   if(I.length!==2)return null;let [C,D]=I;
   if(C.s.length>D.s.length)[C,D]=[D,C];
   if(C.s.includes('1')||(L!==1&&C.k!==L)||D.s!=='1'+C.s)return null;
   // Exactly ascending projected order at real L=full visible length.
   let base=L===1?[...C.s].reverse().join(''):C.s;let q=['G',base+'1',base.length];q=fix(q,pad(q[1].length,M));
   let a=q[1].length,H={},n=0;
   for(let x of I)for(let t of x.I){let f=fb(q,t);if(H[f])throw Error('joint collision');H[f]=['T',t];n+=x.w;}
   return [n*fee(b,M,a),['Q',q,H]];
  }
  function rec(A,B,b,M){
   let key=A+1024*B+1048576*(M+1024*b),z=K.get(key);if(z)return z;
   const I=post(A,B);if(!I.length)return [0];
   let r=stop(I,b);
   if(!b)return r;
   if(I.length===1){let x=I[0],q=x.i+':'+b+':'+M,c=Known.get(q);
    if(!c){for(let t of O[x.i]){let z=optimalKnown(x.I,x.k,t,b,M);if(!c||z[0]>c[0])c=z;}if(x.k<=4&&x.I.length<=6){let z=smallOrd(x.I,x.s,b,M);if(z[0]>c[0])c=z;}Known.set(q,c);}
    if(c[0]>r[0])r=c;
   } else if(b>=2){
    
    for(let {m,w} of pool){
     if(B&m)continue;
     let a=pad(w.length,M),u=fee(b,M,a),N=M|1<<a,E=B|m,v=0,H={},seen=0;
     for(let j=m;;j=(j-1)&m){
      let J=post(A|j,E);if(J.length){let f=fb(['Y',w,0],J[0].s),z=rec(A|j,E,u,N);v+=z[0];H[f]=z[1];seen++;}
      if(!j)break;}
     if(seen>1&&v>r[0])r=[v,['Q',['Y',w+'5'.repeat(a-w.length),0],H]];
    }
   }
   K.set(key,r);return r;
  }
  const r=rec(257,257,b0,M0);R[L]={r,n:P.reduce((s,x)=>s+x.I.length,0),mass:P.reduce((s,x)=>s+x.I.length*x.w,0),cache:K.size,known:Known.size};
 }
 }
 return out;
}



function probe(T,RANK,r0,Probes) {
 const N='0123456789',F=[1];for(let j=1;j<=9;j++)F.push(F.at(-1)*j);
 const X=[];for(let k=0;k<=9;k++){
  function rec(w,M){if(w.length===k){if([...w].reduce((z,d)=>z+(d==='0'?1:d==='5'?2:d==='9'?4:0),0)===r0)X.push(w);return;}
   for(let d=0;d<10;d++)if(!(M>>d&1))rec(w+d,M|1<<d);
  }rec('',1<<k);
 }
 const W=X.map(t=>F[9-t.length]);
 const N0=X.map((_,i)=>i);
 function fb([m,w,c],t){
  if(m==='Y')return [...w].filter(d=>t.includes(d)).length;
  if(m==='G')return [...w].reduce((z,d,i)=>z+(d===t[i]?(i<c?10:1):0),0);
  if(m==='R'){let z=0;for(let a=w.length;a>=2;a--){z*=10;for(let i=0;i+a<=w.length;i++)z+=+t.includes(w.slice(i,i+a));}return z;}
  let A=Array(t.length+1).fill(0);for(let d of w){let p=0;for(let i=1;i<=t.length;i++){let b=A[i];A[i]=d===t[i-1]?p+1:Math.max(A[i-1],b);p=b;}}return A.at(-1);
 }
 function qPad(q,d,M){let[m,w,c]=q,a=w.length;while(a<=9&&(M>>a&1))a++;if(a>9)a=w.length;return [m,w+d.repeat(a-w.length),c];}
 function order(s){
  if(s.length<=1)return ['T',s];
  const dummy=[...N].find(d=>!s.includes(d)),p=(q,H)=>['P',q,dummy,H];
  if(s.length===2)return p(['G',s[0],1],{10:['T',s],0:['T',s[1]+s[0]]});
  if(s.length===3){let [a,b,c]=s;return p(['R',a+b+a+b+c+a,0],{13:['T',a+b+c],0:['T',a+c+b],12:['T',b+c+a],3:['T',c+a+b],1:p(['G',b,1],{10:['T',b+a+c],0:['T',c+b+a]})});}
  if(s.length>=9)return ['Z'];
  let tr=w=>[...w].map(d=>d==='X'?dummy:s[d]).join('');
  function map(Q){if(Q[0]==='T')return ['T',tr(Q[1])];let [q,H]=Q;return p([q[0],tr(q[1]),q[2]],Object.fromEntries(Object.entries(H).map(([z,V])=>[z,map(V)])));}
  return map(RANK[s.length-4].T);
 }
 function groups(q,I){let D=new Map;for(let i of I){let f=fb(q,X[i]);if(!D.has(f))D.set(f,[]);D.get(f).push(i);}return D;}
 const stats=[];
 function solve(T,I,b,M,skip,record){
  let W0=0,j=I[0];for(let i of I){W0+=W[i];if(W[i]>W[j])j=i;}
  const gain=(b+1)*W[j]-W0;
  let v=gain>0?[gain,['T',X[j]]]:[0,['Z']];
  if(!b||I.length<=1)return v;
  if(T[0]==='T'||T[0]==='Z')return v;
  if(T[0]==='O')return solve(order(T[1]),I,b,M,skip,record);
  let q,H;
  if(T[0]==='Y'){q=['Y',T[1],0];H=T[2];}
  else if(T[0]==='Q'){q=T[1];H=T[2];}
  else if(T[0]==='P'){q=qPad(T[1],T[2],M);H=T[3];}
  else throw Error('node');
  const a=q[1].length,D=groups(q,I);
  if(D.size===1&&skip){let [f,J]=D.entries().next().value;record.skips++;return solve(H[f],J,b,M,skip,record);}
  let u=Math.max(0,b-1-Number(!!(M>>a&1))),N=M|1<<a;
  let z=0,S={};
  for(let [f,J] of D){if(!H[f])throw Error('missing');let x=solve(H[f],J,u,N,skip,record);z+=x[0];S[f]=x[1];}
  return z>v[0]?[z,['Q',q,S]]:v;
 }
 const st={skips:0};const v=solve(T,N0,9,128,true,st);const answer={noProbe:{raw:v[0],T:v[1],st}};
 for(let q of Probes) {
   const a=q[1].length,b=9-1-Number(a===7),M=128|1<<a,D=groups(q,N0),result=[];
   for(let skip of [false,true]){
    let raw=0,H={},rows=[],st={skips:0};for(let[f,I]of D){let z=solve(T,I,b,M,skip,st);raw+=z[0];H[f]=z[1];rows.push([f,I.length,z[0]]);}
    result.push({raw,T:['Q',q,H],rows,skip,st});
   }
   answer[q.join(':')]=result;
 }
 return {answer,n:X.length};
}


function spectrum(Tpool,r0=5){
 const D='0123456789',F=[1],X=[];for(let j=1;j<=9;j++)F.push(F.at(-1)*j);
 function fb([m,w,c],t){
  if(m==='Y')return [...w].filter(d=>t.includes(d)).length;
  if(m==='G')return [...w].reduce((z,d,i)=>z+(d===t[i]?(i<c?10:1):0),0);
  if(m==='R'){let z=0;for(let a=w.length;a>=2;a--){z*=10;for(let i=0;i+a<=w.length;i++)z+=+t.includes(w.slice(i,i+a));}return z;}
  let A=Array(t.length+1).fill(0);for(let d of w){let p=0;for(let i=1;i<=t.length;i++){let b=A[i];A[i]=d===t[i-1]?p+1:Math.max(A[i-1],b);p=b;}}return A.at(-1);
 }
 for(let k=0;k<=9;k++){
  function go(w,M){if(w.length===k){if([...w].filter(d=>d==='0').length+2*Number(w.includes('5'))+4*Number(w.includes('9'))===r0)X.push(w);return;}
   for(let d=0;d<10;d++)if(!(M>>d&1))go(w+d,M|1<<d);
  }go('',1<<k);
 }
 const pop=Array.from({length:512},(_,x)=>x.toString(2).replaceAll('0','').length),raw={};
 const cap=32;
 function grid(rows){
  const poly=()=>new Float64Array(cap);
  const MS=Array.from({length:512},poly);
  for(let [S,k,w] of rows)MS[S][k]+=w;
  for(let a=1;a<512;a*=2)for(let S=0;S<512;S++)if(!(a&S))for(let k=0;k<cap;k++)MS[S][k]+=MS[S|a][k];
  for(let S=0;S<512;S++)for(let r=0;r<pop[S];r++)for(let k=cap-1;k>=0;k--)MS[S][k]=(k===0?0:MS[S][k-1])-MS[S][k];
  for(let a=1;a<512;a*=2)for(let S=0;S<512;S++)if(a&S)for(let k=0;k<cap;k++)MS[S][k]+=MS[S^a][k];
  return MS;
 }
 for(let [z,T] of Object.entries(Tpool)){
  let C=new Map,E=new Map,H=0,depths=new Set;
  for(let t of X){
   let V=T,d=0,S=0,w=F[9-t.length];while(V[0]==='Q'){let q=V[1];S|=1<<(q[1].length-1);d++;V=V[2][fb(q,t)];if(!V)throw Error('missing');}
   if(V[0]==='Z'){H+=w;continue;}
   d=2*d-pop[S];if(d+pop[S]>=cap)throw Error('truncation');depths.add(d+pop[S]);
   let Z=V[1]===t?C:E,key=S+512*d;Z.set(key,(Z.get(key)??0)+w);
  }
  const sparse=[... [C,E].map(Z=>[...Z].map(([key,v])=>[key%512,key>>9,v]))];
  const [CS,ES]=sparse.map(grid),V={};
  for(let M=0;M<512;M++)if(M>>6&1){
    const c=new Float64Array(cap),e=new Float64Array(cap);
    for(let [Z,A] of [[c,sparse[0]],[e,sparse[1]]])for(let [S,d,w] of A)Z[d+pop[S&M]]+=w;
    if(c.some((n,k)=>n!==CS[M][k])||e.some((n,k)=>n!==ES[M][k]))throw Error('transforms');
    let F=[];for(let b=0;b<=9;b++){let v=0;for(let d=0;d<b;d++)v+=(b-d)*c[d]-e[d];F.push(v);}
    V[M]=F;
  }
  raw[z]={V,values:V[64],C:Array.from(CS[64]).slice(0,12),E:Array.from(ES[64]).slice(0,12),sparse:sparse.map(a=>a.length),fallback:H,n:X.length,maxD:Math.max(...depths)};
 }
 const reach=[];
 for(let M=0;M<512;M++)if(M>>6&1)for(let b=10-pop[M];b>=1;b-=2)reach.push([M,b]);
 function dom(a,b){
  let x=raw[a],y=raw[b],strict=0,fail=0,witness;
  for(let [M,b] of reach){let v=x.V[M][b]-y.V[M][b];strict+=+(v>0);fail+=+(v<0);if(v<0&&!witness)witness=[M,b,x.V[M][b],y.V[M][b]];}
  return {a,b,strict,fail,witness};
 }
 let table=[];for(let a in raw)for(let b in raw)if(a!==b)table.push(dom(a,b));
 return {raw,table,reach:reach.length};
}

const W=['124678','122446788','112244678','122336677','13456789','14488880'];
const vals=orbitY(RANK,W),oldProbe=probe(T[2][5],RANK,5,[]).answer.noProbe;
if(oldProbe.raw!==856723)throw Error('control');
const all={old:oldProbe.T};for(const [q,x] of Object.entries(vals))all[q]=['Q',['Y',q,0],Object.fromEntries(Object.entries(x).filter(([a,r])=>r.n).map(([a,r])=>[a,r.r[1]]))];
const f=spectrum(all);if(f.raw['122446788'].values[9]!==859460||!f.table.some(x=>x.a==='122446788'&&x.b==='112244678'&&!x.fail&&x.strict===201)||f.reach!==704)throw Error('spectrum');



// Independently implemented target enumeration, reply semantics and ordered-fee walk.
function independentSignedR5(trees,submittedAudit=null){
 const D='012346789',F=[1],worlds=[],weights=Array(10).fill(0),N=[...Array(9)].map((_,i)=>i+1);
 for(let i=1;i<=9;i++)F.push(F.at(-1)*i);
 function rec(t,k){if(t.length===k){if(t.includes('0')&&t.includes('9')){worlds.push(t);weights[k]+=F[9-k];}return;}for(let d of D)if(Number(d)!==k&&!t.includes(d))rec(t+d,k);}
 for(let k=2;k<=9;k++)rec('',k);
 function makeAsk(t){let pos=Array(10).fill(0);for(let i=0;i<t.length;i++)pos[t.charCodeAt(i)-48]|=1<<i;
 const hits=new Set;for(let i=0;i<t.length;i++)for(let j=i+2;j<=t.length;j++)hits.add(t.slice(i,j));
 return (m,v,c)=>{
   if(!/^[0-9]{1,9}$/.test(v)||!['G','R','L','Y'].includes(m)||m==='G'&&!(Number.isInteger(c)&&c>=1&&(c<v.length||v.length===1&&c===1)))throw Error('grammar '+[m,v,c]);
   if(m==='Y'){let f=0;for(let d of v)f+=Number(pos[d]>0);return f;}
   if(m==='G'){let a=0,b=0;for(let j=0;j<t.length&&j<v.length;j++)if(v[j]===t[j]){if(j<c)a++;else b++;}return 10*a+b;}
   if(m==='L'){let s=0;for(let d of v){let x=pos[d]|s;s=x&~(x-((s<<1)|1));}let n=0;for(;s;s&=s-1)n++;return n;}
   let a=0;for(let width=v.length;width>=2;width--){a*=10;for(let i=0;i+width<=v.length;i++)a+=Number(hits.has(v.slice(i,i+width)));}return a;
 };
 }
 const names=Object.keys(trees),G=Object.fromEntries(names.map(w=>[w,new Map()])),Z=Object.fromEntries(names.map(w=>[w,0]));
 let decoderInstances=0;
 for(const t of worlds){let ask=makeAsk(t),weight=F[9-t.length];if(ask('Y','0559999')!==5)throw Error('false posterior');let got=[];
   for(let d of '0123456789')if(ask('Y',d,0)){let j=0;while(j<got.length&&ask('L',got[j]+d,0)===2)j++;got.splice(j,0,d);}
   if(got.join('')!==t)throw Error('zero legal reconstruct');decoderInstances++;
   for(const name of names){let node=trees[name],path='';while(node[0]==='Q'){let [mode,word,cut]=node[1];path+=word.length;let out=ask(mode,word,cut);node=node[2][out];if(!node)throw Error('missing '+[name,t,out]);}
     if(node[0]==='Z'){Z[name]+=weight;continue;}if(node[0]!=='T')throw Error('unknown terminal');
     let x=node[1];if(typeof x!=='string'||!/^\d{0,9}$/.test(x)||new Set(x).size!==x.length||x.includes(String(x.length)))throw Error('illegal submit');
     const c=G[name].get(path)??[0,0];c[Number(x!==t)]+=weight;G[name].set(path,c);
   }
 }
 const reach=new Map(),todo=[[128,9]];
 for(let j=0;j<todo.length;j++){let [mask,b]=todo[j],key=mask*10+b;if(reach.has(key))continue;reach.set(key,[mask,b]);if(b)for(let w of N)todo.push([mask|1<<w,Math.max(0,b-1-((mask>>w)&1))]);}
 const positive=[...reach.values()].filter(z=>z[1]>0).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const allMasks=Array.from({length:512},(_,i)=>i*2).filter(m=>m&128);
 function pay(path,mask,b){for(let w of path){w=Number(w);b=Math.max(0,b-1-((mask>>w)&1));mask|=1<<w;if(!b)break;}return b;}
 function value(name,mask,b){let v=0;for(let [path,[C,E]] of G[name]){let u=pay(path,mask,b);if(u>0)v+=u*C-E;}return v;}
 const V={};for(let name of names){V[name]={};for(let mask of allMasks){V[name][mask]=[];for(let b=0;b<=9;b++)V[name][mask][b]=b?value(name,mask,b):0;
   if(submittedAudit&&V[name][mask].some((x,i)=>x!==submittedAudit.raw[name].V[mask/2][i]))throw Error('full 256-mask x 10-balance difference '+[name,mask]);}}
 function cumulativeCorrect(name,mask,d){let n=0;for(let [path,[C,E]]of G[name]){let b=pay(path,mask,100);if(100-b<=d)n+=C;}return n;}
 let table=[];for(let a of names)for(let b of names)if(a!==b){let v=positive.map(([m,n])=>V[a][m][n]-V[b][m][n]);table.push({a,b,pos:v.filter(x=>x>0).length,neg:v.filter(x=>x<0).length,min:Math.min(...v),max:Math.max(...v)});}
 return {worlds:worlds.length,mass:weights.reduce((a,b)=>a+b),weights,decoderInstances,reach:positive.length,reach0:[...reach.values()].filter(z=>!z[1]).length,values:Object.fromEntries(names.map(name=>[name,V[name][128]])),Z,groups:Object.fromEntries(names.map(name=>[name,G[name].size])),cut8:cumulativeCorrect("122446788",128,8)-cumulativeCorrect("112244678",128,8),table};
}
const checked=independentSignedR5(all,f);
const pair=checked.table.find(x=>x.a==='122446788'&&x.b==='112244678');
if(checked.worlds!==85958||checked.mass!==345600||checked.reach!==704||checked.cut8!==-1162||pair.pos!==201||pair.neg!==0||checked.values['122446788'][7]!==371042||checked.values.old[7]!==379332)throw Error('literal audit');
console.log(JSON.stringify({checked:7*256*10,worlds:checked.worlds,mass:checked.mass,reachable:checked.reach,pair,cut8:checked.cut8,values:checked.values}));
