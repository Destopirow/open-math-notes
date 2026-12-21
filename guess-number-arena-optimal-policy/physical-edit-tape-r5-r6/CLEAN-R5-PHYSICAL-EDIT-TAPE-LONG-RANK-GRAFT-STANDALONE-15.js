
'use strict';
const Kit=(function(){

'use strict';
const F='0123456789',ghost='9',k=6;
function profile(common,opt,seed=1,tune=1){
 const E=common+opt, cm=[...common].reduce((z,x)=>z|1<<+x,0),W=[];
 function gen(s,M){if(s.length===k){if((M&cm)===cm){
  let P=new Int8Array(10).fill(-1);for(let i=0;i<k;i++)P[+s[i]]=i;
  W.push({t:s,M,P});}return;}
  for(let d of E)if(!(M>>+d&1))gen(s+d,M|1<<+d);
 }
 gen('',0);
 const obs=(p,m,q,c)=>{
  if(m==='G'){if(q.length===1)return +(p.P[q[0]]===0);let r=0;
   for(let j=0;j<Math.min(k,q.length);j++)if(p.P[q[j]]===j)r+=j<c?10:1;return r;
  }if(m==='Y'){let r=0;for(let x of q)r+=p.M>>x&1;return r;}
  if(m==='L'){let s=0;for(let x of q){let i=p.P[x],z=s|(i<0?0:1<<i);s=z&~(z-((s<<1)|1));}return POP[s];}
  let r=0,z=0;
  for(let j=1;j<q.length;j++){
   let x=p.P[q[j-1]],y=p.P[q[j]];
   if(x>=0&&y===x+1){z++;for(let j=0;j<z;j++)r+=1<<(4*j);}
   else z=0;
  }
  return r;
 };
 const POP=Array.from({length:64},(_,i)=>i.toString(2).replaceAll('0','').length);
 const M=new Map();let visited=0,probed=0,designer=0;
 const build=(I,b,p,d)=>{
  visited++;
  let n=I.length,G=Math.max(0,b+1-n),best={v:G,g:G?I[0]:-1,I};
  if(n<=1||b<=1)return best;
  // Sampling is deterministic only as a pure function of the actual posterior.
  let R=(seed+32*d+I[0]+n*100003)>>>0;
  function rand(n){R^=R<<13;R^=R>>>17;R^=R<<5;return (R>>>0)%n;}
  const options=[], used=new Set;
  function add(m,q,c=0){
   if(q.length<1||q.length>9||m==='R'&&q.length===1||m==='G'&&q.length>1&&(c<1||c>=q.length))return;
   const code=[m,q,c].join('/');
   if(used.has(code))return;used.add(code);
   let w=q.length;while(w<=9&&(p>>w&1))w++;if(w>9)w=q.length;
   let bb=b-1-(p>>w&1);if(bb<=0)return;
   if(m==='G'&&q.length===1&&w>1)c=1;
   let lit=q.padEnd(w,ghost),x=[...lit].map(Number),H=new Map;
   for(let id of I){let r=obs(W[id],m,x,c);H.set(r,(H.get(r)??0)+1);}
   if(H.size<2)return;
   let U=0,est=0;
   for(let s of H.values()){
    const s0=Math.max(0,bb+1-s);
    U+=s===1?bb:Math.max(s0,s*Math.max(0,bb-1));
    let val=s0;
    for(let i=0;i<bb;i++){
     // A heuristic capacity spectrum, not certified.
     const max=i===0?1:i===1?5:i===2?21:i===3?92:i===4?375:i===5?1700:10000;
     val+=s===1&&i===0?0:Math.min(s,0.8*max);
    }
    est+=Math.min(s*bb,s===1?bb:val);
   }
   if(U<=best.v)return;
   let loss=0;for(let s of H.values())loss+=s*Math.log2(s);
   let v=est-0.09*loss+0.12*H.size;
   const P={m,q,c,lit,w,bb,x,U,v};options.push(P);return P;
  }
  let commonBits=1023,allBits=0;
  for(let i of I){commonBits&=W[i].M;allBits|=W[i].M;}
  let A=[...E].filter(d=>allBits>>+d&1),C=A.filter(d=>commonBits>>+d&1),U=A.filter(d=>!(commonBits>>+d&1));
  for(let x of U){add('Y',x);for(let y of U)if(x!==y)add('Y',x+y+y);}
  for(let x of A){add('G',x);if(n<100)for(let y of A)if(x!==y){add('L',x+y);add('R',x+y);}}
  const tries=n>80?11:n>20?7:n>5?5:3;
  for(let i=0;i<tries;i++){
   let t=W[I[rand(n)]].t,u=W[I[rand(n)]].t;
   add('G',t,3);add('G',t.slice(0,5),2);add('G',t.slice(0,4),2);
   add('G',t.slice(0,3),1);
   if(i%2===0)add('G',t.slice(0,2),1);
   add('L',t);add('L',t.split('').reverse().join(''));add('R',t);
   if(i%2===0){add('L',t.slice(0,5));add('R',t.slice(0,5));}
   if(i%3===0){let s=[...t].map((x,j)=>rand(2)?u[j]:x).join('');add('G',s,3);add('L',[...new Set(t+u)].join(''));}
  }
  if(tune&&n>=7){
   // Track cross-support positional and adjacent-pair evidence on the live posterior.
   let N=Array.from({length:k},()=>new Int32Array(10)),E=Array.from({length:10},()=>new Int32Array(10));
   for(let i of I){let t=W[i].t;for(let j=0;j<k;j++){N[j][+t[j]]++;if(j)E[+t[j-1]][+t[j]]++;}}
   const S=N.map(row=>A.slice().sort((x,y)=>row[+y]-row[+x]||+x-+y));
   add('G',S.map(a=>a[0]).join(''),3);add('G',S.map(a=>a[Math.min(1,a.length-1)]).join(''),3);
   for(let a of A.slice(0,n>100?A.length:3)){
    let q=a;
    for(let i=1;i<Math.min(6,A.length);i++){
     let x=A.filter(s=>!q.includes(s)).sort((x,y)=>E[+q.at(-1)][+y]-E[+q.at(-1)][+x]||+x-+y)[0];q+=x;
    }
    add('R',q);add('L',q);
   }

   if(tune===1){
    let Q=options.filter(p=>p.m==='G'&&p.q.length>=3).sort((a,b)=>b.v-a.v)[0];
    if(Q)for(let j=0;j<Q.q.length;j++){
     let init=Q;
     for(let x of S[j].slice(0,3)){
      const P=add('G',init.q.slice(0,j)+x+init.q.slice(j+1),init.c);
      if(P&&P.v>Q.v){Q=P;designer++;}
     }
    }
   }else{
    // Store exact live positions, not expected slot marginals.
    const C=Array.from({length:k},()=>Array.from({length:10},()=>[]));
    for(let i=0;i<n;i++)for(let j=0;j<k;j++)C[j][W[I[i]].t.charCodeAt(j)-48].push(i);
    const seeds=options.filter(Q=>Q.m==='G'&&Q.q.length>=3).sort((a,b)=>b.v-a.v).slice(0,n>110?4:n>30?2:1);
    for(let Q of seeds){
     let q=[...Q.q].map(Number),c=Q.c,bb=Q.bb,H=new Int32Array(64),r=new Int8Array(n),V=new Float64Array(n+1);
     for(let i=0;i<n;i++){let z=obs(W[I[i]],'G',q,c);r[i]=z;H[z]++;}
     V[0]=0;V[1]=bb+.12;
     for(let z=2;z<=n;z++){
      let v=Math.max(0,bb+1-z);
      for(let d=0;d<bb;d++)v+=Math.min(z,.8*[1,5,21,92,375,1700,10000][d]);
      V[z]=Math.min(z*bb,v)-.09*z*Math.log2(z)+.12;
     }
     function evals(){let v=0;for(let x of H)v+=V[x];return v;}
     function edit(I,a){
       for(let i of I){H[r[i]]--;r[i]+=a;H[r[i]]++;}
     }
     function setslot(j,to){let old=q[j],a=j<c?10:1;if(old===to)return;
      edit(C[j][old],-a);edit(C[j][to],a);q[j]=to;}
     function setcut(t){
      for(let j=Math.min(c,t);j<Math.max(c,t);j++)edit(C[j][q[j]],t>c?9:-9);
      c=t;
     }
     let value=evals(),before=value;
     const test=A.map(Number).concat([+ghost]);
     for(let h=0;h<(n>30?2:1);h++){
      const v0=value;
      for(let j=0;j<q.length;j++){
       let old=q[j],x=old;
       for(let y of test)if(y!==old){setslot(j,y);let z=evals();if(z>value+1e-8){value=z;x=y;}setslot(j,old);}
       setslot(j,x);
      }
      let old=c,x=c;
      for(let t=1;t<q.length;t++)if(t!==old){setcut(t);let z=evals();if(z>value+1e-8){value=z;x=t;}setcut(old);}
      setcut(x);
      if(value<=v0+1e-8)break;
     }
     if(value>before+1e-8){designer++;add('G',q.join(''),c);}
    }
   }

  }
  options.sort((a,b)=>b.v-a.v);
  let histories=new Set(),h=0;
  for(let Q of options){
   if(Q.U<=best.v)continue;
   let H=new Map;
   for(let id of I){let z=obs(W[id],Q.m,Q.x,Q.c);if(!H.has(z))H.set(z,[]);H.get(z).push(id);}
   let key=Q.w+'/'+[...H.values()].sort((a,b)=>a[0]-b[0]).map(I=>I.join('.')).join('/');
   if(histories.has(key))continue;histories.add(key);
   if(h++>=(d===0?4:d===1?2:1))break;
   let v=0,T=new Map;probed++;
   for(let [r,J] of H){
    let u=build(J,Q.bb,p|1<<Q.w,d+1);v+=u.v;T.set(r,u);
   }
   if(v>best.v)best={v,Q,T,I};
  }
  return best;
 };
 const P=build([...W.keys()],7,896,0);
 console.log(JSON.stringify({common,opt,k,n:W.length,v:P.v,first:P.Q&&[P.Q.m,P.Q.lit,P.Q.c],visited,probed,designer,tune,seed}));
 return {P,W,obs};
}

return [profile('0123','456',1,2),profile('01234','567',1,2)];
})();
function score(t,m,q,c=0){
 if(m==='Y')return [...q].reduce((z,x)=>z+t.includes(x),0);
 if(m==='G')return q.length===1?+t.startsWith(q):[...q].reduce((z,x,j)=>z+(t[j]===x?(j<c?10:1):0),0);
 if(m==='R'){
  let z=0;for(let l=2;l<=q.length;l++)for(let j=0;j+l<=q.length;j++)if(t.includes(q.slice(j,j+l)))z+=1<<(4*(l-2));return z;}
 let D=Array.from({length:t.length+1},()=>Array(q.length+1).fill(0));
 for(let j=1;j<=q.length;j++)for(let i=1;i<=t.length;i++)D[i][j]=(t[i-1]===q[j-1])?D[i-1][j-1]+1:Math.max(D[i-1][j],D[i][j-1]);return D[t.length][q.length];
}
const H=new Map;
function go(t){
 if(t.length===6){
  if(score(t,'Y','023456789')===5){
   const u=score(t,'Y','1111223'),v=score(t,'Y','00007786'),z=u+'/'+v;
   if(!H.has(z))H.set(z,[]);H.get(z).push(t);
  }return;
 }
 for(let d of '012345789')if(!t.includes(d))go(t+d);
}
go('');
let rows=[];
for(let [z,J] of H)if(J.length===2160){
 const C=[...'012378'].filter(d=>J.every(t=>t.includes(d))),U='459';
 if(C.length!==4&&C.length!==5)throw Error('real mixed role shape');
 const {W,P}=Kit[C.length-4];
 const ren=Object.fromEntries([...C.map((x,i)=>[i,x]),...[...U].map((x,i)=>[i+C.length,x]),['9','6']]);
 const lift=q=>[...q].map(x=>ren[x]).join('');
 const worlds=W.map(x=>lift(x.t));
 const SA=new Set(J);
 if(worlds.some(t=>!SA.has(t))||J.length!==worlds.length)throw Error('full actual isomorphism');
 function conv(T){
  if(!T.Q)return {g:T.g<0?null:worlds[T.g]};
  const Q=[T.Q.m,lift(T.Q.lit),T.Q.c],V=new Map;
  for(let U of T.T.values()){
   const r=score(worlds[U.I[0]],...Q);
   if(U.I.some(i=>score(worlds[i],...Q)!==r)||V.has(r))throw Error('true occupied label transport');
   V.set(r,conv(U));
  }
  return {Q,V};
 }
 const T=conv(P);let v=0,C0=[0,0,0];
 for(let t of J){
  let b=10,p=0,U=T;
  function act(m,q,c){b=Math.max(0,b-1-(p>>q.length&1));p|=1<<q.length;return score(t,m,q,c);}
  if(act('Y','023456789',0)!==5||act('Y','1111223',0)+'/'+act('Y','00007786',0)!==z||b!==7||p!==896)throw Error('true paid entrance');
  while(U.Q){U=U.V.get(act(...U.Q));if(!U)throw Error('unexpected literal branch');}
  if(U.g!==null){if(U.g===t){v+=b;C0[0]++;}else{v--;C0[1]++;}}
  else{
   while(b)act('Y','0',0);let X=[];
   for(let d of '0123456789')if(act('Y',d,0)){let j=0;while(j<X.length&&act('L',X[j]+d,0)===2)j++;X.splice(j,0,d);}
   if(X.join('')!==t)throw Error('active S zero');C0[2]++;
  }
 }
 if(v!==P.v)throw Error('literal r5 signed');
 rows.push({z,common:C.join(''),raw:6*v,C:C0});
}
if(rows.length!==15)throw Error('all eligible cells');
console.log(JSON.stringify({n:rows.length,total:rows.reduce((s,x)=>s+x.raw,0),rows}));
