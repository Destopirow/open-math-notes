
function k11reserve(){
 const QQ=[[0,1,2,3,4,8,16],[0,1,2,4,8,15,16]], O=[];
 function cost(W){return W.reduce((s,v)=>s+Math.max(0,Math.ceil((v-2)/3)),0);}
 for(let Q of QQ){
 let R=Array.from({length:32},(_,i)=>i).filter(x=>!Q.includes(x)), base=Array(32).fill(0),H={},ans={},first;
 Q.forEach((v,i)=>{for(let j=0;j<i;j++)base[v^Q[j]]++;});
 for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)for(let k=j+1;k<R.length;k++){
  let A=[R[i],R[j],R[k]], W=base.slice();
  A.forEach((v,i)=>{for(let j=0;j<i;j++)W[v^A[j]]++;for(let q of Q)W[v^q]+=2;});
  let K=cost(W);if(K>11)continue;
  let forbid=new Set(Q.flatMap(q=>[...Q,...A].map(y=>q^y))), S=Array.from({length:31},(_,i)=>i+1).filter(d=>!forbid.has(d));
  for(let d of S){
    W[d]+=2;
    if(cost(W)>11){W[d]-=2;continue;}
    const D=Array.from({length:32},(_,i)=>i).filter(x=>!Q.includes(x)&&!Q.includes(x^d)); // candidate physical C base in zero boxes
    let T=new Set();
    for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)for(let k=j+1;k<D.length;k++){
     let r=[D[i]^D[j],D[i]^D[k],D[j]^D[k]].sort((a,b)=>a-b);
     T.add(r.join());
    }
    for(let key of T){
     let r=key.split(",").map(Number);
     r.forEach(x=>W[x]++);
     let V=cost(W), kind=r.includes(d)?"in":"out";
     if(V<=11){
      H[[kind,V]]=(H[[kind,V]]??0)+1;
      let C=[d,...r.map(x=>d^x)],cap=C.reduce((s,x)=>s+2+3*Math.max(0,Math.ceil((W[x]-2)/3))-W[x],0)+3*(11-V);
      if(kind==="in"||cap>=6){ans[[kind,V]]=(ans[[kind,V]]??0)+1;first??={A,d,r,V,cap};}
     }
     r.forEach(x=>W[x]--);
    }
    W[d]-=2;
  }
 }
 O.push({H,ans,first});
 }
 return O;
}
const O=k11reserve();if(O[1].H["out,11"]!==27780||Object.keys(O[1].H).length!==1||Object.keys(O[1].ans).length)throw Error(JSON.stringify(O));console.log(JSON.stringify(O));