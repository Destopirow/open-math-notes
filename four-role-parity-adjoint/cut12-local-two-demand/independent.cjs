// Independent cost-max DP and population enumerator. Compare with independent-results.json.
const result={};
for(const p of [1,2,8,10,11]){
  const q=12-p,z=2*p-12,ec=(20+z*(z+3))/6;
  for(const r of [6,7,8]){
    const n=2**(8-r),pc=19-p,qc=10+p,rows=[];
    for(let c=0;c<=pc;c++)for(let d=0;d<=qc;d++){
      const v=(24-p)*c+(12+p)*d-2**(r+1);
      if(v>=0&&v%3===0&&v/3<=ec)rows.push([c,d,v/3]);
    }
    const cache=new Map();
    function valid(c,d,e){
      const key=[c,d,e].join();if(cache.has(key))return cache.get(key);
      const S=Math.max(p%2?c:0,c%2?p:0),T=Math.max(q%2?d:0,d%2?q:0);
      let f=Array.from({length:e+1},()=>Array(S+1).fill(-1));f[0][0]=0;
      for(let k=1;k<=e;k++){
        const o=Array(S+1).fill(-1);
        for(let u=0;u<=Math.min(p,d);u++)for(let v=0;v<=Math.min(q,c);v++){
          let total=2+3*k-2*(u+v);if(total<0)continue;
          for(let x=0;x<=Math.min(p-u,c-v,total);x++){
            let y=total-x;if(y>Math.min(q-v,d-u))continue;
            let a=Math.min(S,u*v+(k%2)*x),b=Math.min(T,u*v+(k%2)*y);
            o[a]=Math.max(o[a],b);
          }
        }
        for(let a=0;a<=S;a++)if(o[a]>=0)for(let j=0;j+k<=e;j++)for(let b=0;b<=S;b++)if(f[j][b]>=0){
          let m=Math.min(S,a+b);f[j+k][m]=Math.max(f[j+k][m],Math.min(T,o[a]+f[j][b]));
        }
      }
      let ok=f[e][S]>=T;cache.set(key,ok);return ok;
    }
    let counts=[0,0,0],accepted=[];
    function walk(i,seq,c,d,e){
      if(seq.length===n){
        if(c!==pc||d!==qc||e!==ec)return;counts[0]++;
        if(seq.filter(t=>t[0]>0).length<9-r||seq.filter(t=>t[1]>0).length<9-r)return;counts[1]++;
        if(!seq.every(t=>valid(...t)))return;counts[2]++;accepted.push(seq);return;
      }
      for(let j=i;j<rows.length;j++){const [a,b,k]=rows[j];if(c+a<=pc&&d+b<=qc&&e+k<=ec)walk(j,seq.concat([rows[j]]),c+a,d+b,e+k);}
    }
    walk(0,[],0,0,0);result[`${p},${r}`]={counts,accepted};
  }
}
console.log(JSON.stringify(result,null,2));
