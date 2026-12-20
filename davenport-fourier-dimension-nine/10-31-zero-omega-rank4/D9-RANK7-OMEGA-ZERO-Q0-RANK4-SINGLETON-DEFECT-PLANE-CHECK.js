const rec=[];
for(let k=6;k<=11;k++)for(let A=0;A<=12-k;A++)for(let B=A;B<=12-k-A;B++){
 const C=12-k-A-B;
 if([A,B,C].filter(v=>v>0).length>=2)rec.push([k,A,B,C]);
}
function rows(p,k){
 const R=[];
 for(let a=-8;a<=8;a+=2)for(let b=-8;b<=8;b+=2)for(let c=-8;c<=8;c+=2){
  if(a*a+b*b+c*c!==37+6*(2*k-12)-p*p-28*p-49)continue;
  const K=[((2*p+7)*a+b*c)/3,((2*p+7)*b+a*c)/3,((2*p+7)*c+a*b)/3];
  if(K.every(x=>Number.isInteger(x)&&Math.abs(x)<=8))R.push([a,b,c,...K]);
 }return R;
}
function paired(R){
 let out=[];
 for(const a of R)for(const b of R){
  let x=a.map((u,j)=>(u+b[j])/2),y=a.map((u,j)=>(u-b[j])/2);
  if([...x,...y].every(v=>v%2===0&&Math.abs(v)<=4))out.push([...x,...y]);
 }return out;
}
function run(){
 let O=[];
 for(const [k,A,B,C] of rec){
  let pools=[paired(rows(0,k+A)),paired(rows(0,k+B)),paired(rows(-2,k+C))],N=0,first;
  for(let a of pools[0])for(let b of pools[1])for(let c of pools[2]){
   if(a.every((v,j)=>[-1,1].every(s=>[-1,1].every(t=>{let m=4+s*v+t*b[j]+s*t*c[j];return m>=0&&m%4===0})))){
     N++;first??=[a,b,c];
   }
  }
  O.push({profile:[k,A,B,C],sizes:pools.map(x=>x.length),N,first});
 }return O;
}

const O=run();
const live=O.filter(e=>e.sizes.every(Boolean));
if(O.length!==37||JSON.stringify(live.map(e=>[e.profile,e.sizes]))!==JSON.stringify([[[6,1,5,0],[1,16,96]],[[7,0,4,1],[1,16,24]]])||O.some(e=>e.N))throw Error(JSON.stringify(O));
console.log(JSON.stringify({profiles:O.length,live,valid:0}));