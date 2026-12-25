const key=x=>JSON.stringify(x),C=[24,44,88,12],by=[[],[],[],[],[]];for(let x=0;x<=3;x++)for(let y=0;y<=4;y++)for(let u=0;u<=8;u++)for(let v=0;v<=3;v++){let k=(x+y+2*(u+v)-2)/3;if(Number.isInteger(k)&&k>=1&&k<=4&&x+u<=8&&y+v<=4&&x+v<=3&&y+u<=11)by[k].push([k,x,y,u,v])}
const layouts=[];function comp(left,a){if(!left)layouts.push(a);else for(let j=1;j<=left;j++)comp(left-j,[...a,j])}comp(4,[]);
const seen=new Set(),out=[];let ordered=0,zeroCandidates=0;
function visit(parts,p,rows){if(p<parts.length){for(let t of by[parts[p]])visit(parts,p+1,[...rows,t]);return;}ordered++;let k=rows.slice().sort((a,b)=>key(a).localeCompare(key(b))),K=key(k);if(seen.has(K))return;seen.add(K);let rem=C.map((v,i)=>v-k.reduce((s,r)=>s+r[i+1],0));if(rem.some(x=>x<0))return;
for(let xy=0;xy<=Math.min(rem[0],rem[1]);xy++){let n0=(rem[0]-xy)/2,n1=(rem[1]-xy)/2;if(n0%1||n1%1)continue;
let z=[n0,n1,xy,rem[2],rem[3]];if(z.reduce((a,b)=>a+b,k.length)!==128)continue;let h=k.map(([a,x,y,u,v])=>[1,a,x,y,u,v]).concat([[n0,0,2,0,0,0],[n1,0,0,2,0,0],[xy,0,1,1,0,0],[rem[2],0,0,0,1,0],[rem[3],0,0,0,0,1]]);
const sums=fn=>h.reduce((s,[n,k,x,y,u,v])=>s+n*fn(k,x,y,u,v),0);
if(sums((k,x,y,u,v)=>x*y)!==sums((k,x,y,u,v)=>u*v))continue;zeroCandidates++;if(sums((k,x,y,u,v)=>k%2*x+u*v)<8||sums((k,x,y,u,v)=>k%2*y+u*v)<4)continue;
let parity=[(k,x,y,u,v)=>x*(x-1)/2,(k,x,y,u,v)=>y*(y-1)/2,(k,x,y,u,v)=>u*(u-1)/2,(k,x,y,u,v)=>v*(v-1)/2,(k,x,y,u,v)=>x*u,(k,x,y,u,v)=>x*v,(k,x,y,u,v)=>y*u,(k,x,y,u,v)=>y*v];if(parity.some(f=>sums(f)%2))continue;
let actual=h.flatMap(([n,...r])=>Array.from({length:n},()=>r)),fail=[];for(let i=0;i<actual.length;i++)for(let c of [1,2]){let r=actual[i],need=r[c]*r[3],cap=actual.reduce((s,t,j)=>s+(i===j?0:Math.min(t[c],t[3])),0);if(need>cap)fail.push([r,c,need,cap])}
out.push({positive:k,zero:z,pass:fail.length===0,rejection:[...new Map(fail.map(r=>[key(r),r])).values()]});}}
for(let part of layouts)visit(part,0,[]);
function span(V){let s=new Set([0]);for(let x of V)for(let y of [...s])s.add(x^y);return s.size}
const ch=(a,b)=>{let n=a&b,sign=1;while(n){sign=-sign;n&=n-1}return sign};let quotient=[];
for(let d of [2,3]){let N=2**d,block=32/N,raw=0,lifted=0,pass=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++)for(let l=0;l<N;l++){if(span([i,j,l])!==N)continue;let ways=block*(block-Number(j===i))*(block-Number(l===i)-Number(l===j));if(!ways)continue;raw++;lifted+=ways/2;let bad=false;for(let t=1;t<N;t++){let bb=2*ch(t,i)+ch(t,j)+ch(t,l),ee=4*ch(t,i);if((3*ee-6*(4+bb))%(16+bb))bad=true}if(!bad)pass++}quotient.push({d,raw,lifted,pass})}
let caseII=[];for(let a=1;a<4;a++)for(let b=a+1;b<4;b++){if(span([a,b])!==4)continue;let bad=[];for(let t=1;t<4;t++){let bb=2+ch(t,a)+ch(t,b),ee=4;if((3*ee-6*(4+bb))%(16+bb))bad.push(t)}caseII.push([a,b,bad])}
console.log(JSON.stringify({types:by.slice(1).map(x=>x.length),ordered,unique:seen.size,zeroCandidates,rows:out,quotient,caseII},null,2));
