// Team-authored mathematical replay (德谬蕾); no dependencies or external inputs.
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
function walk(tree,X,b,M,trace,out){
 const W=X.reduce((u,t)=>u+F[9-t.length],0),base=(b+1)*Math.max(...X.map(t=>F[9-t.length]))-W;
 if(tree[0]==='T')return {raw:X.reduce((s,t)=>s+(t===tree[1]?b:-1)*F[9-t.length],0),Q:[]};
 let [q,H]=tree,[u,N]=burn(b,M,q),D=new Map;
 for(let t of X){let a=R(q,t);if(!D.has(a))D.set(a,[]);D.get(a).push(t);}
 let raw=0,Q=[q];
 for(let [a,I]of D){if(!H[a])throw Error(q+' '+a);let J=walk(H[a],I,u,N,[...trace,[q,a]],out);raw+=J.raw;Q.push(...J.Q)}
 Q=[...new Map(Q.map(q=>[JSON.stringify(q),q])).values()];out.push({trace,b,M,n:X.length,raw,max:b*W,Q,W,base}); return {raw,Q};
}
function compressed(X,Q,B,M){
 const A=Q.map(q=>X.map(t=>R(q,t))),W=X.map(t=>F[9-t.length]),C=new Map();
 function v(I,b,M){
  let key=b+'/'+M+'/'+I.join(),p=C.get(key);if(p)return p;
  let w=0,t=I[0];for(let i of I){w+=W[i];if(W[i]>W[t])t=i}
  p={z:(b+1)*W[t]-w,T:['T',X[t]]};
  if(I.length>1)for(let a=0;a<Q.length;a++){
   let H=new Map;
   for(let i of I){let r=A[a][i];if(!H.has(r))H.set(r,[]);H.get(r).push(i)}
   if(H.size===1)continue;
   let [u,N]=burn(b,M,Q[a]),z=0,K={};for(let [r,J] of H){let x=v(J,u,N);z+=x.z;K[r]=x.T;}
   if(z>p.z)p={z,T:[Q[a],K]};
  }
  C.set(key,p);return p;
 }
 let p=v(X.map((_,i)=>i),B,M),q=walk(p.T,X,B,M,[],[]);
 if(q.raw!==p.z)throw Error('replay 2');return {z:p.z,T:p.T,states:C.size};
}
let y={"trace":[[[0,"1111002",0],7],[[0,"355666",0],0]],"b":7,"M":704,"n":72,"raw":34200,"max":60480,"Q":[[0,"78844444",0],[1,"0712",2],[1,"012",1],[1,"021",1],[1,"120",1],[1,"20",1],[1,"721",1],[1,"0812",2],[1,"821",1],[1,"0912",2],[1,"921",1]],"W":8640,"base":-7680};let X=worlds(3).filter(t=>y.trace.every(([q,r])=>R(q,t)===r));
const alt=[0,'78833',0],orig=[0,'78844444',0];if(X.length!==72||y.b!==7||y.M!==704||X.some(t=>R(orig,t)!==R(alt,t))||y.Q.filter(q=>q[1].length===8).length!==1||y.Q.some(q=>q[1].length===5))throw Error('fixture');
for(let [n,e,f] of [[1,25560,25560],[5,25560,25560],[8,16920,25560]]){let h=[0,'3'.repeat(n),0];if(X.some(t=>R(h,t)))throw Error('prefix');let [b,M]=burn(y.b,y.M,h),a=compressed(X,y.Q,b,M),c=compressed(X,[...y.Q,alt],b,M);if(b!==6||a.z!==e||c.z!==f)throw Error('score');console.log(JSON.stringify({n,b,M,a:a.z,c:c.z,oldMemo:a.states,newMemo:c.states}));}
