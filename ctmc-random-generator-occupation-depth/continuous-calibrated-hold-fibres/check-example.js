function verify(){
 const abs=a=>a<0n?-a:a,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
 function normalized(v){const h=v.reduce(gcd,0n);return h?v.map(x=>x/h):null}
 function rank(v){let a=v.map(r=>r.slice()),i=0;for(let j=0;j<4&&i<a.length;j++){
 let k=i;while(k<a.length&&a[k][j]===0n)k++;if(k===a.length)continue;[a[i],a[k]]=[a[k],a[i]];
 for(let k=i+1;k<a.length;k++){let q=a[i][j],p=a[k][j];a[k]=a[k].map((x,t)=>q*x-p*a[i][t])}i++}return i}
 function determinant(v){let total=0n;function perm(j,used,sign,w){if(j===4){total+=sign*w;return}for(let k=0;k<4;k++)if(!used.includes(k)){let inv=used.filter(t=>t>k).length;perm(j+1,used.concat(k),inv%2?-sign:sign,w*v[j][k])}}perm(0,[],1n,1n);return total}
 function at(num,den){const a=BigInt(num),D=BigInt(den);const pos=[3,4], g=[[1,1],[1,-1],[-1,1],[-1,-1]], edges=Array.from({length:8},()=>[]), add=(u,v,l,fn)=>edges[u].push([v,l,g.map(([x,y])=>fn(x,y))]);
 for(let b=0;b<2;b++){let s=b?-1:1;add(0,pos[b],0,(x,y)=>x===s?D:0n);add(1,pos[b],0,(x,y)=>y===s?D:0n);add(2,pos[b],2,(x,y)=>x*y===s?a:D-a)}
 add(3,5,1,()=>D);add(4,5,1,()=>D);add(5,6,1,()=>a);add(5,7,0,()=>D-a);add(6,5,2,()=>D);
 const Q=[],seen=new Set,rows=new Map;function ins(i,A,B,w){let v=normalized(w);if(!v)return;const key=[i,A,B,...v].join();if(seen.has(key))return;seen.add(key);Q.push([i,A,B,v])}
 for(let i=0;i<8;i++)ins(i,0,0,[D,D,D,D]);for(let j=0;j<Q.length;j++){let [i,A,B,v]=Q[j];if(A===8&&B===8)rows.set(v.join(),v);for(let [t,l,pr]of edges[i])ins(t,Math.min(8,A+Number(l===1)),Math.min(8,B+Number(l===2)),v.map((x,k)=>x*pr[k]))}
 let matrix=[[D,D,D,D],edges[0][0][2],edges[1][0][2],edges[2][0][2]];const det=determinant(matrix),expect=-2n*(2n*a-D)*D**3n,r=rank([...rows.values()]);if(det!==expect||r!==(2n*a===D?3:4))throw Error("rank/determinant");
 let tv=abs(2n*a-D);return {z:num+"/"+den,allPrefixRank:r,scaledDeterminant:String(det),tv:String(tv)+"/"+den,normalizedRows:rows.size,visited:Q.length}}
 const result=[[1,4],[49,100],[1,2],[51,100],[3,4]].map(([a,b])=>at(a,b));
 // n-th difference with n=8 annihilates all powers 0,...,7, not the 8th.
 let moment=[];let coeff=[1n,-8n,28n,-56n,70n,-56n,28n,-8n,1n];for(let k=0;k<=8;k++)moment.push(coeff.reduce((s,c,j)=>s+c*BigInt(j+1)**BigInt(k),0n));if(moment.slice(0,8).some(x=>x!==0n)||moment[8]!==40320n)throw Error("difference");return {matrixChecks:result,nullMomentsOnScaledNodes:moment.map(Number)}}
console.log(JSON.stringify(verify(),null,2));
