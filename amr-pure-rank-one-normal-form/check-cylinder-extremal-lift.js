// Run with Node.js. Finite exact endpoint lift.
console.log(JSON.stringify((() => {
 const D=[[-2,0],[3,1],[3,-1],[8,0]]; // coordinates are A/2, B sqrt(7)/2
 const ch=[[0,1,1,1],[0,0,1,1],[0,0,0,1]]; // probability 1/3 each
 const check=(v)=>{if(!v)throw Error('exact test failed');};
 let norms=0,cylinder=0;
 for(let a=0;a<4;a++)for(let b=0;b<4;b++){
   let x=0;
   for(const f of ch)for(const g of ch){
      const [A,B]=D[2*f[a]+g[b]];
      x+=A*A+7*B*B;
   }
   check(x===36*(1+a)*(1+b));norms++;
 }
 for(const f of ch)for(const g of ch)for(let a=0;a<4;a++)for(let a1=0;a1<4;a1++)for(let b=0;b<4;b++)for(let b1=0;b1<4;b1++){
   for(let j=0;j<2;j++) check(D[2*f[a]+g[b]][j]+D[2*f[a1]+g[b1]][j]===D[2*f[a]+g[b1]][j]+D[2*f[a1]+g[b]][j]);
   cylinder++;
 }
 return {endpointFactors:[1,4],allFactors:[1,2,3,4],orthogonalBranches:9,norms,cylinder};
})()));
