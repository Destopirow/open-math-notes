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

function coupling(){
const R=full(), H=Array.from({length:8},(_,a)=>Array.from({length:8},(_,i)=>((a&i)^((a&i)>>1)^((a&i)>>2))&1?-1:1));
let F=[];
function add(x,i,left){if(i===7){x[i]=left;F.push(H.slice(1).map(w=>w.reduce((s,v,j)=>s+v*x[j],0)));return;}for(let v=0;v<=left;v++){x[i]=v;add(x,i+1,left-v);}}
add(Array(8).fill(0),0,8);
let top=0,live=[],tested=0;
for(let e of R.out){
 const b=e.type?[1,1,1,2,0,0,0]:[3,1,1,0,0,0,0];
 const L=e.K.map((k,j)=>rows(-2*b[j],k));
 const S=L.map(r=>new Set(r.map(x=>x[0]))), V=F.filter(x=>x.every((v,j)=>S[j].has(v)));top=Math.max(top,V.length);
 
 const lookup=new Map(V.map((x,j)=>[x.join(),j]));
 let C=0, first,sh={};
 for(let a=0;a<V.length;a++)for(let b=a;b<V.length;b++){
 let P=V[a],Q=V[b],opts=L.map((v,j)=>v.filter(x=>x[0]===P[j]&&x[1]===Q[j]));
 if(opts.some(x=>!x.length))continue;
 function dfs(i,c,K){
  if(i===7){
   if((lookup.get(c.join())??-1)<b)return;
   for(let j=0;j<3;j++)if(H.some(w=>{const u=8+K.reduce((d,r,t)=>d+r[j]*w[t+1],0);return u<0||u%8;}))return;
   C++;let hist=[P,Q,c].flatMap(F=>H.map(w=>(8+F.reduce((s,v,t)=>s+v*w[t+1],0))/8)).filter(x=>x>=2).sort().join();sh[hist]=(sh[hist]??0)+1;first??=[P,Q,c,K];return;}
  for(let row of opts[i])dfs(i+1,[...c,row[2]],[...K,row.slice(3)]);
 }
 dfs(0,[],[]);
 }
 if(C)live.push({...e,C,first,sh});tested++;
}
return {top,tested,live};
}

const O=coupling();
if(O.tested!==348||O.top!==160||O.live.length!==1||O.live[0].C!==32||String(O.live[0].x)!=="0,1,1,1,0,3,3,3"||O.live[0].sh["2,2,2,2,2,2"]!==32)throw Error(JSON.stringify(O));
console.log(JSON.stringify(O,null,2));