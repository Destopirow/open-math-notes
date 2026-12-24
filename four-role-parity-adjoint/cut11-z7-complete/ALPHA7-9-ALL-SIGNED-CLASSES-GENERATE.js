function generateClasses(n,d){
 const par=x=>x.toString(2).replace(/0/g,"").length%2,N=1<<d;
 function gl(){if(!d)return [[0]];let a=[];function rec(B,S){if(B.length===d){a.push(Array.from({length:N},(_,x)=>B.reduce((s,b,i)=>s^(x>>i&1?b:0),0)));return}for(let x=1;x<N;x++)if(!S.includes(x))rec(B.concat(x),S.concat(S.map(y=>y^x)))}rec([],[0]);return a}
 let gens=gl(),raw=0,valid=0,arr=[],out=[],c=Array(N).fill(0);
 function visit(i,left){if(i===N-1){c[i]=left;raw++;for(let w=1;w<N;w++){let a=0;for(let x=0;x<N;x++)if(par(w&x))a+=c[x];if(a<4||a%2)return}valid++;arr.push(c.slice());return}for(let v=0;v<=left;v++){c[i]=v;visit(i+1,left-v)}}visit(0,n);
 let seen=new Set;arr.sort((a,b)=>a.join(",").localeCompare(b.join(",")));
 for(let c of arr){let key=c.join(",");if(seen.has(key))continue;let stab=[];for(let f of gens){let z=Array(N).fill(0);for(let x=0;x<N;x++)z[f[x]]=c[x];let k=z.join(",");seen.add(k);if(k===key)stab.push(f)}
 for(let t=0;t<N;t++){if(stab.some(f=>f[t]<t))continue;let cols=[];for(let x=0;x<N;x++)for(let j=0;j<c[x];j++)cols.push(x);
 let piv=[],S=[0];for(let j=0;j<n;j++)if(!S.includes(cols[j])){piv.push(j);S=S.concat(S.map(x=>x^cols[j]))}if(piv.length!==d)throw "rank";
 let non=Array.from({length:n},(_,i)=>i).filter(i=>!piv.includes(i)),points=Array(n),sign=Array(n).fill(1);
 for(let j=0;j<non.length;j++)points[non[j]]=j?1<<(j-1):0;
 for(let j=0;j<d;j++){let row=0;for(let w=0;w<N;w++)if(piv.every((k,i)=>par(w&cols[k])===+(i===j))){row=w;break}points[piv[j]]=non.reduce((z,k)=>z^(par(row&cols[k])?points[k]:0),0)}
 for(let f=0;f<N;f++)if(piv.reduce((s,k,j)=>s^(f>>j&1?cols[k]:0),0)===t){for(let j=0;j<d;j++)if(f>>j&1)sign[piv[j]]=-1;break}
 if(new Set(points).size!==n)throw "collision";out.push({c:c.slice(),t,points,sign,r:n-d-1});
 }}return {n,d,raw,valid,classes:out};
}