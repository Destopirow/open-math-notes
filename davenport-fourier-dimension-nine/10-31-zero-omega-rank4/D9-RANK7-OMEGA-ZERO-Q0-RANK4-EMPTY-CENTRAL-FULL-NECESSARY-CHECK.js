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

function full(){
let x=Array(8).fill(0),out=[];
const bit=(x)=>((x^(x>>1)^(x>>2))&1);
let counts=[0,0];const pair=Array.from({length:5},(_,i)=>Array.from({length:13},(_,k)=>rows(-2*i,k).length));
function done(){
 if(![1,2,3,4,5,6,7].every(a=>x.some((v,i)=>v&&bit(i&a))))return;
 let K=[];for(let a=1;a<8;a++)K.push(x.reduce((s,v,i)=>s+(bit(i&a)?0:v),0));
 for(let type=0;type<2;type++){
 const b=type?[1,1,1,2,0,0,0]:[3,1,1,0,0,0,0];
 if(K.every((k,j)=>pair[b[j]][k])){counts[type]++;out.push({type,x:x.slice(),K});}
 }}
function dfs(i,left){if(i===7){x[i]=left;done();return;}for(let v=0;v<=left;v++){x[i]=v;dfs(i+1,left-v);}}
dfs(0,12);return {counts,out};
}
const O=full();if(String(O.counts)!=="63,285")throw Error(JSON.stringify(O.counts));console.log(JSON.stringify(O,null,2));