function check(){
 // Integers in Q(i), build count-weighted laws by adding the last categorical reading (not factorial-weighted powers).
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1]], mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]], neg=a=>[-a[0],-a[1]], scale=(a,n)=>a.map(v=>v*n), zero=()=>[0n,0n], abs=x=>x<0n?-x:x;
 const p=[[[3n,0n],[40n,0n],[3n,0n]],[[0n,3n],[40n,0n],[0n,-3n]],[[-3n,-3n],[40n,0n],[-3n,3n]]];
 const shift=[[3n,-4n],[5n,0n],[3n,4n]];
 function extend(v,w){let z=Array.from({length:v.length+2},zero);for(let k=0;k<v.length;k++)for(let j=0;j<3;j++)z[k+j]=add(z[k+j],mul(v[k],w[j]));return z;}
 const res=[];
 let rows=new Map([["0,0",[[1n,0n]]]]);
 for(let L=0;L<=16;L++){
  let norm=Array.from({length:2*L+1},zero);
  let tot=Array(L+2).fill(0n);
  for(let [key,v] of rows){for(let i=0;i<v.length;i++)norm[i]=add(norm[i],v[i]);for(let j=0;j<3;j++){let a=extend(v,p[j].map(c=>scale(c,5n))),b=extend(v,p[j].map((c,k)=>mul(c,shift[k])));for(let k=1;k<=L+1;k++)tot[k]+=abs(a[L+1+k][0]-b[L+1+k][0]);}}
  if(norm.some((a,i)=>a[0]!== (i===L?120n**BigInt(L):0n)||a[1]))throw Error("mass");
  let den=600n*120n**BigInt(L);for(let k=1;k<=L+1;k++)if(tot[k]**2n*BigInt(k*k)>4n*BigInt(L+1)*den**2n)throw Error("score");
  res.push({L,cells:3*rows.size,harmonics:L+1,maxRatioNumerator:tot.reduce((a,b)=>a>b?a:b).toString()});
  let next=new Map();for(let [key,v] of rows){let [a,b]=key.split(",").map(Number);for(let j=0;j<3;j++){let k=[a+(j===0),b+(j===1)].join(","),w=extend(v,p[j]);if(!next.has(k))next.set(k,w);else next.set(k,next.get(k).map((c,i)=>add(c,w[i])));}}rows=next;
 }
 // Exact randomization and expected phase from original category probabilities at rational unit phases.
 let phases=0;for(let t=-30;t<=30;t++){let z=BigInt(t),den=1n+z*z,X=1n-z*z,Y=2n*z,n=[20n*den+3n*X,20n*den+3n*Y,20n*den-3n*(X+Y)];let raw=[[40n,-20n],[-20n,40n],[-20n,-20n]];if(n.some(x=>x<=12n*den)||raw.some(v=>v[0]**2n+v[1]**2n>=3600n))throw Error("positive"); if(n.reduce((s,v,j)=>s+v*raw[j][0],0n)!==180n*X||n.reduce((s,v,j)=>s+v*raw[j][1],0n)!==180n*Y)throw Error("moment");phases++;}
 return {rows:res,totalCells:res.reduce((s,x)=>s+x.cells,0),checkedHarmonics:res.reduce((s,x)=>s+x.harmonics,0),phases};
}
console.log(JSON.stringify(check(),null,2));
