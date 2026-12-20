// Standalone exact finite combination check, author replay; independent audit is separate.
for(let t=2;t<=5;t++){
  const P=[0,1,2,4,8,16,(1<<t)-1],DD=new Int8Array(32);
  for(let i=0;i<7;i++)for(let j=0;j<i;j++)DD[P[i]^P[j]]++;
  const D=Array.from({length:31},(_,i)=>i+1).filter(d=>DD[d]);
  const A=Array.from({length:32},(_,i)=>i).filter(i=>!P.includes(i));
  const types=new Set();let np=0;
  for(let a=1;a<32;a++)for(let b=a+1;b<32;b++)if((a^b)>b){
    const c=a^b;
    types.add(D.filter(d=>d===a||d===b||d===c).join(","));
    np++;
  }
  let triples=0,survivors=0;
  for(let i=0;i<25;i++)for(let j=i+1;j<25;j++)for(let k=j+1;k<25;k++){
    ++triples;const R=[A[i],A[j],A[k]],req=[];let ok=true;
    for(const d of D){
      let b=0,c=0;
      for(const x of R){b+= +(x<(x^d)&&R.includes(x^d));c+= +P.includes(x^d);}
      const need=(5-(DD[d]+b+2*c)%3)%3;
      if(need===2){ok=false;break;} if(need===1)req.push(d);
    }
    if(ok&&types.has(req.join(",")))survivors++;
  }
  console.log({t,low:D.length,planes:np,triples,survivors});
  if(survivors)throw Error("unexpected surviving central configuration");
}