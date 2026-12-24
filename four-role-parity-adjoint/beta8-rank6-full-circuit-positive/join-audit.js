function audit(rows){
 let hist={}, rejected=[],surv=[];
 function pWeights(c,p,origin){let out=[];for(let w=Math.abs(p);w<=c;w+=2){if(origin){for(let s of [w-1,w+1]){if(s>=0&&[0,8,12].includes(s))out.push(s)}}else if([0,8,12].includes(w))out.push(w)}return [...new Set(out)]}
 for(const [i,row] of rows.entries()){
  const {h,v,C,D,p,q}=row,valid=new Set();
  for(const a of pWeights(C[0],p[0],true))for(const b of pWeights(C[1],p[1],false)){
    const es=h===2?[[a===12?-1:a/2,b===12?-1:b/2]]:a===12||b===12?[[-1,-1]]:!a&&!b?[[0,0]]:!!a!==!!b?[[2,2]]:[[0,0],[4,4]];
    for(const e of es){
      let works=true;
      for(let j=0;j<2;j++){
        let found=false;
        for(let w=Math.abs(q[j]);w<=D[j];w+=2){
           if(w> D[j]||w< Math.abs(q[j])||((D[j]-w)&1))continue;
           const x=e[j^v];
           if(x<0||(w%2===0&&(w===x||w+x>=8)))found=true;
        }
        if(!found)works=false;
      }
      if(works)valid.add(JSON.stringify([a,b,e.map(x=>x<0?null:x)]));
    }
  }
  let k=h+','+Boolean(valid.size);hist[k]=(hist[k]||0)+1;if(valid.size)surv.push({i,states:[...valid].sort()});else rejected.push(i)
 }
 return {hist,rejected,surv}
}return audit(INPUTS);