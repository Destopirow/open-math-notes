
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
if(result.p!==882864)throw Error('real source seed');
const base=normRoll(importOld(result.T),Full,B0,P0);
if(base.v!==888582)throw Error('normalized baseline');
// No conditional installation on a label the old root did not actually ask.
if(!base.t.Q||base.t.Q.a!=='Y'||base.t.Q.q!=='1111223')throw Error('true retained first coded Y');
const TTop=new Map(base.t.V),rows=[];
for(let [u,U] of splitIDs(Full,base.t.Q)){
 if(!U.every(i=>Targets[i].k===6))continue;
 const old=base.t.V.get(u);
 if(!old.Q||old.Q.a!=='Y'||old.Q.q!=='00007786')throw Error('true retained long second coded Y');
 const R=new Map(old.V);
 for(let [v,J] of splitIDs(U,old.Q)){
  if(J.length!==2160)continue;
  const F=J.reduce((m,i)=>m&Targets[i].M,1023),O=J.reduce((m,i)=>m|Targets[i].M,0)&~F;
  const C=[...'0123456789'].filter(d=>F>>+d&1),U=[...'0123456789'].filter(d=>O>>+d&1);
  if(U.join('')!=='459'||C.length!==4&&C.length!==5)throw Error('genuine role shape');
  const native=Kit[C.length-4],xx=Object.fromEntries([...C.map((x,i)=>[i,x]),...U.map((x,i)=>[i+C.length,x]),['9','6']]);
  const translate=q=>[...q].map(x=>xx[x]).join('');
  const World=native.W.map(o=>translate(o.t));
  const A=new Set(J.map(i=>Targets[i].t));if(!World.every(t=>A.has(t))||A.size!==World.length)throw Error('true full conditional family');
  function lift(P){
   if(!P.Q)return leave(P.g>=0?World[P.g]:null);
   const Q=ask(P.Q.m,translate(P.Q.lit),P.Q.c),H=new Map;
   for(let C of P.T.values()){
    const lab=Lift.direct(World[C.I[0]],Q.a,Q.q,Q.c);
    for(let id of C.I)if(Lift.direct(World[id],Q.a,Q.q,Q.c)!==lab)throw Error('exact real class');
    if(H.has(lab))throw Error('physical replies collide');
    H.set(lab,lift(C));
   }
   return node(Q,H);
  }
  const graft=lift(native.P), top=new Map(base.t.V);top.set(u,node(old.Q,new Map([...old.V].map(([x,Y])=>[x,x===v?graft:Y]))));
  const A0=verify(base.t,J),A1=verify(node(base.t.Q,top),J);
  if(A1.signed!==6*native.P.v)throw Error('independent r5 physical objective');
  if(A1.signed>A0.signed)R.set(v,graft);
  rows.push({u,v,common:C.join(''),old:A0.signed,nw:A1.signed,counts:[A1.good,A1.bad,A1.zero],gain:Math.max(0,A1.signed-A0.signed)});
 }
 TTop.set(u,node(old.Q,R));
}
const V=verify(node(base.t.Q,TTop)),gain=rows.reduce((s,x)=>s+x.gain,0);
if(rows.length!==15||V.signed!==888582+gain)throw Error('complete literal r5 score');
console.log(JSON.stringify({gain,V,rows}));
