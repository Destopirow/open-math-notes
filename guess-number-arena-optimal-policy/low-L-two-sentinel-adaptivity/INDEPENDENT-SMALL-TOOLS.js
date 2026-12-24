function smallTools(){
let insert=[],minima=[];
for(let k=3;k<=9;k++){let C=Array.from({length:k-2},(_,i)=>i+2),total=0,map=new Set;for(let p=0;p<k;p++)for(let q=p+1;q<k;q++)for(let a=0;a<2;a++){let w=C.slice();w.splice(p,0,a);w.splice(q,0,1-a);let Q1=C.concat(k,k),s=w.filter((x,i)=>x===Q1[i]).length;let Q2=Array(k).fill(k);Q2[s]=0;for(let i=s+1;i<k;i++)if(i>=2)Q2[i]=C[i-2];let z=[0,0];w.forEach((x,i)=>{if(x===Q2[i])z[i<=s?0:1]++});if(s!==p||k-1-z[1]!==q||Number(z[0]===0)!==a)throw Error("decode");map.add([s,...z].join(","));total++}insert.push({k,targets:total,distinct:map.size})}
for(let n=1;n<=8;n++){let count=Array(n+1).fill(0),all=0;function rec(w,used){if(w.length===n){all++;let no123=true;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(w[i]<w[j]&&w[j]<w[k])no123=false;let A=new Set(),m=n;for(let x of w)if(x<m){A.add(x);m=x}let B=w.filter(x=>!A.has(x)),decreasing=B.every((x,i)=>i===0||B[i-1]>x);if(no123!==decreasing)throw Error("two chains");if(!no123)return;let V=Array.from({length:n},(_,i)=>n-1-i),v=[],p=[],sum=0;for(let x of V){if(A.has(x))sum++;else v.push(sum)}sum=0;for(let x of w){if(A.has(x))sum++;else p.push(sum)}if(v.some((x,i)=>!(p[i]>x)))throw Error("path order");let amin=V.filter(x=>A.has(x)),bmin=V.filter(x=>!A.has(x)),a=0,b=0;let reconstructed=w.map(x=>A.has(x)?amin[a++]:bmin[b++]);if(w.some((x,i)=>x!==reconstructed[i]))throw Error("inverse");count[A.size]++;return}
for(let x=0;x<n;x++)if(!(used>>x&1))rec(w.concat(x),used|1<<x)}
rec([],0);minima.push({n,all,count,total:count.reduce((a,b)=>a+b,0)})}
return {insert,minima}
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(smallTools(),null,2));
