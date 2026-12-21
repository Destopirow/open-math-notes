'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
const V=[0,1,2,3],H=Array.from({length:32},(_,i)=>i);
function pop(x){let z=0;for(;x;x&=x-1)z++;return z;}
function comp(n,emit,v=[],k=0){
 if(k===3){emit(v.concat(n));return;}
 for(let i=0;i<=n;i++)comp(n-i,emit,v.concat(i),k+1);
}
function conv(X,Y){let a=V.map(()=>0);for(const u of V)for(const v of V)a[u^v]+=X[u]*Y[v];return a;}
function chi(x,k){return pop(x&k)%2?-1:1;}
function translate(a,s){return V.map(x=>a[x^s]);}
function nestedEq(a,b){return JSON.stringify(a)===JSON.stringify(b);}
const Ac=[],Bc=[];
comp(9,a=>Ac.push({a,aa:conv(a,a)}));
comp(3,a=>Bc.push({a,aa:conv(a,a)}));
check(Ac.length===220&&Bc.length===20,'full mass compositions, all four true physical boxes');
function admit(w){
 let stacks=0,central=[],gate=[],end=[],inad={frac:0,negative:0};
 for(const A of Ac)for(let b=0;b<Bc.length;b++)for(let c=b;c<Bc.length;c++)for(let d=0;d<Bc.length;d++){
  stacks++;
  const [B,C,D]=[Bc[b],Bc[c],Bc[d]];
  if(!V.every(t=>A.aa[t]+A.a[t^w]+2*A.a[t]+B.aa[t]+C.aa[t]+D.aa[t]+B.a[t]+C.a[t]+D.a[t^w]===32+17*Number(t===0)-Number(t===w)))continue;
  const P=V.map(t=>2*A.a[t]+Number(t===w));
  const Q=[B,C,D].map(({a},i)=>V.map(t=>2*a[t]+Number(t===(i===2?w:0))));
  check(P.reduce((n,x)=>n+x,0)===19&&Q.every(q=>q.reduce((n,x)=>n+x,0)===7),'same-source physical support mass');
  const trueCentral=V.map(t=>conv(P,P)[t]+4*P[t]+Q.reduce((k,X)=>k+conv(X,X)[t],0));
  check(trueCentral.every((x,t)=>x===128+72*Number(!t)),'unexpanded actual central equation');
  const J=translate(P,w),U=translate(Q[2],w);
  const G=V.map(t=>J[t]+2*Number(t===w)-Q[0][t]-Q[1][t]-U[t]);
  const Ghat=V.map(k=>G.reduce((s,x,t)=>s+x*chi(t,k),0));
  check(Ghat[0]===0&&G.every(x=>x%4===0),'true coherent G array DC/divisibility');
  central.push({P,Q,G,Ghat});
  if(!Ghat.slice(1).every(x=>Math.abs(x)===16))continue;
  const P2=P.map((x,t)=>2*x+Number(t===0)), K=[];
  let frac=false,neg=false;
  for(let i=0;i<3;i++){
    const L=conv(P2,Q[i]),R=conv(Q[(i+1)%3],Q[(i+2)%3]);
    const K3=V.map(t=>L[t]+R[t]-64);
    if(K3.some(x=>x%3))frac=true;
    if(K3.some(x=>x<0))neg=true;
    K.push(K3.map(x=>x/3));
  }
  gate.push({P,Q,G,Ghat,K,frac,neg});
  if(frac)inad.frac++;if(neg)inad.negative++;
  if(!frac&&!neg){
    check(K.every(r=>r.reduce((s,v)=>s+v,0)===22),'actual role K mass on four cells');
    check(P.join(',')==='1,6,6,6'&&Q.every(q=>q[0]===5&&q.slice(1).sort((a,b)=>a-b).join(',')==='0,0,2'),'common P and three exterior Q shapes');
    const slots=Q.map(q=>q.indexOf(2));
    check(new Set(slots).size===3&&K.every((r,i)=>r.every((x,t)=>x===(!t?0:t===slots[i]?2:10))),'true three central zero W cells and outer K placement');
    end.push({P,Q,K,G,Ghat,slots});
  }
 }
 return {w,stacks,central:central.length,gate:gate.length,admissible:end.length,inad,end};
}
const q0=admit(0),q1=admit(1);
check(nestedEq([q0.central,q0.gate,q0.admissible,q1.central,q1.gate,q1.admissible],[104,12,3,113,12,0]),'full independent four-box stages');
const labels=q0.end.map(x=>{
 const f=[0,...x.slots];
 check((f[1]^f[2])===f[3],'true common quotient basis');
 function norm(a){return f.map(t=>a[t]);}
 return JSON.stringify([norm(x.P),x.Q.map(norm),x.K.map(norm)]);
});
check(new Set(labels).size===1,'same one physical orbit by a common V quotient basis');
function sets(s,k,emit,acc=[]){
 if(!k){emit(acc);return;}
 for(let i=0;i<=s.length-k;i++)sets(s.slice(i+1),k-1,emit,acc.concat(s[i]));
}
function ordinary(A,B){
 const W=H.map(()=>0);for(const a of A)for(const b of B)W[a^b]++;
 return W;
}
function evenOddEq(X,Y){
 const goal=new Set(Y);
 return H.every(t=>X[t]%2===Number(goal.has(t)));
}
function hull(A){
 // Independent GF(2) elimination of true differences from an actual anchor.
 const rows=Array(5).fill(0);
 for(let i=1;i<A.length;i++){
    let x=A[0]^A[i];
    for(let b=4;b>=0;b--)if(x>>b&1){
      if(rows[b])x^=rows[b];else{rows[b]=x;break;}
    }
 }
 let sp=[0];for(const k of rows)if(k)sp=sp.concat(sp.map(v=>v^k));
 return sp.sort((a,b)=>a-b);
}
function terminal(A){
 const final=[],result={A,visited:0,capAB:0,plusFive:0,capBCandAC:0,shape:{}};
 const T=hull(A);
 sets(H.slice(1),4,R=>{
  result.visited++;
  const B=[0,...R],AB=ordinary(A,B);
  if(AB.some(w=>w>2))return;
  result.capAB++;
  const C=AB.flatMap((w,i)=>w%2?[i]:[]);
  if(C.length!==5)return;
  result.plusFive++;
  const BC=ordinary(B,C),AC=ordinary(A,C);
  if(BC.some(w=>w>2)||AC.some(w=>w>2))return;
  result.capBCandAC++;
  check(evenOddEq(BC,A)&&evenOddEq(AC,B),'same actual role odd support across every pair equation');
  const U=hull(B),V=hull(C),J=hull(A.concat(B));
  const mode=[T,U,V,J].map(w=>Math.log2(w.length)).join(',');
  check(nestedEq(T,U)&&nestedEq(T,V)&&nestedEq(T,J),'all three same genuine rank-four linear direction carrier');
  check(C.every(c=>T.includes(c^C[0])),'one true C affine half above same T');
  // Each ordinary product and required odd-support set are in the same actual T half.
  check([ [A,BC],[B,AC],[C,AB] ].every(([S,Z])=>Z.every((x,t)=>!x||T.includes(t^S[0]))),'one true complementary-half mixed hit obligation');
  result.shape[mode]=(result.shape[mode]||0)+1;
  final.push({A,B,C,carrier:T});
 });
 return {result, final};
}
const c3=terminal([0,1,2,3,4]),c4=terminal([0,1,2,4,8]);
check(c3.result.visited===31465&&c4.result.visited===31465&&c3.final.length===0&&c4.final.length===60,'all two actual affine normal form anchored cases');
check(nestedEq(c4.result.shape,{'4,4,4,4':60}),'final complete common T ranks');
console.log(JSON.stringify({ac:Ac.length,bc:Bc.length,quotient:[q0,q1],oneOrbit:JSON.parse(labels[0]),cores:[c3.result,c4.result],anchors:c4.final}));
