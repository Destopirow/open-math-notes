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

function E(){
let masks=0,nrow=0,npair=0,N=0,live=[];
const RP={};
const pair=(k,m,n)=>{
let key=[k,m,n].join();if(RP[key])return RP[key];let out=[];
for(let a of rows(-2*m,k))for(let b of rows(-2*n,k)){
let x=a.map((u,j)=>(u+b[j])/2),y=a.map((u,j)=>(u-b[j])/2);
if([...x,...y].every(v=>v%2===0&&Math.abs(v)<=4))out.push([...x,...y]);}
return RP[key]=out;
};
for(let k=0;k<12;k++)for(let A=0;A<=12-k;A++)for(let B=A;B<=12-k-A;B++){
let C=12-k-A-B;if(C<B||[A,B,C].filter(v=>v>0).length<2)continue;
for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let c=0;c<=4;c++)for(let d=0;d<=4;d++)for(let e=0;e<=4;e++){
 let f=6-a-b-c-d-e;if(f<0||f>4)continue;
 if((a+b+c+d)%2||(a+b+e+f)%2||(b+d+f)%2!==1)continue;
 masks++;
 let pool=[pair(k+A,a,b),pair(k+B,c,d),pair(k+C,e,f)];
 if(pool.some(x=>!x.length))continue;npair++;
 let m=0,first;
 for(let a of pool[0])for(let b of pool[1])for(let c of pool[2])
 if(a.every((v,j)=>[-1,1].every(s=>[-1,1].every(t=>{let m=4+s*v+t*b[j]+s*t*c[j];return m>=0&&m%4===0})))){m++;first??=[a,b,c];}
 if(m){N+=m;live.push({k,A,B,C,b:[a,b,c,d,e,f],m,first});}
}
}
return {masks,npair,N,live};
}
const O=E();
if(O.masks!==5162||O.npair!==20||O.N!==11640||O.live.length!==7)throw Error(JSON.stringify(O));
console.log(JSON.stringify(O,null,2));