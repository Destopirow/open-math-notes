"use strict";
const Q=[[0n,0n,1n],[1n,0n,-1n],[0n,1n,-1n],[1n,1n,1n]];
function moment(v,k){return v.reduce((a,[x,w])=>a+w*x**BigInt(k),0n);}
function third(v,i,j){let s=0n;for(const [x,a] of v)for(const [y,b] of v)for(const[z,c] of v)s+=a*b*c*(x-z)**BigInt(i)*(y-z)**BigInt(j);return s;}
let jets=0,bis=0,blind=0;
for(let j=0n;j<=33n;j++){
 const f=Q.map(([x,y,w])=>[x+j*y,w]),c=2n-3n*j,g=f.map(([x,w])=>[x+c,w]);
 if(moment(f,0)||moment(f,1))throw Error("zeroth and first vanish");
 if(j>0n&&moment(f,2)!==2n*j)throw Error("quadrupole jet");
 if(moment(g,3)-moment(f,3)!==3n*c*moment(f,2))throw Error("projection shift jet");
 if(j===0n){for(let k=0;k<=10;k++)if(moment(g,k)||moment(f,k))throw Error("blind trace");blind++;}
 for(let i=0;i<=16;i++)for(let k=0;k<=16-i;k++){
  if(third(f,i,k)!==third(g,i,k))throw Error("bispectrum invariance");bis++;
 }
 jets++;
}
console.log(JSON.stringify({jets,bis,blind}));