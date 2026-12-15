// Exhaustive subgroup and grade regression in Q8 ⋊ C3 (order 24).
const A=x=>{if(!x)throw Error("assert")};
const quat=(a,b)=>{
 const i=a%4,j=b%4;let s=(a>>2)^(b>>2),r;
 if(!i)r=j;else if(!j)r=i;else if(i===j){r=0;s^=1}
 else {r=6-i-j;if(!((i===1&&j===2)||(i===2&&j===3)||(i===3&&j===1)))s^=1}
 return r+4*s;
};
const act=(g,c)=>g%4===0?g:1+((g%4)-1+c)%3+4*(g>>2);
const mul=(a,b)=>quat(a%8,act(b%8,a>>3))+8*(((a>>3)+(b>>3))%3);
const inv=Array.from({length:24},(_,i)=>{for(let j=0;j<24;j++)if(!mul(i,j)&&!mul(j,i))return j;throw Error("inverse")});
const comm=(a,b)=>mul(mul(mul(a,b),inv[a]),inv[b]);
function close(L){
 const H=[0],seen=new Set(H);
 for(let i=0;i<H.length;i++)for(const a of L){const x=mul(H[i],a);if(!seen.has(x)){seen.add(x);H.push(x)}}
 return H.sort((a,b)=>a-b);
}
const key=H=>H.join(","), HS=[[0]],seen=new Set(["0"]);
for(let i=0;i<HS.length;i++)for(let g=0;g<24;g++)if(!HS[i].includes(g)){const H=close([...HS[i],g]),s=key(H);if(!seen.has(s)){seen.add(s);HS.push(H)}}
function phi(P){return close(P.flatMap(x=>[mul(x,x),...P.map(y=>comm(x,y))]))}
function t(C){return C.size>1?2:0}
let n=0,hidden=0;
for(const H of HS){
 const Q=H.filter(x=>x<8),C=new Set(H.map(x=>x>>3)), F=phi(Q),u=Math.log2(Q.length/F.length);
 let fixed=u;
 if(C.size===3){const g=H.find(x=>x>>3===1&&!mul(mul(x,x),x));A(g!==undefined);fixed=Math.log2(Q.filter(x=>F.includes(comm(g,x))).length/F.length);}
 if(H.length===6&&Q.length===2){A(u===1&&fixed===1&&Q.every(x=>phi([0,1,2,3,4,5,6,7]).includes(x)));hidden++;}
 for(const T of HS)if(T.every(x=>H.includes(x))){
  const Q1=T.filter(x=>x<8),C1=new Set(T.map(x=>x>>3)), image=Q1.length/Q1.filter(x=>F.includes(x)).length;
  const restricted=C1.size===3?fixed:u;
  A(restricted-fixed<=t(C)-t(C1));
  A(Math.log2(Q.length/F.length/image)<=Math.log2(Q.length/Q1.length));
  if(image===Q.length/F.length&&C1.size===C.size)A(T.length===H.length);
  n++;
 }
}
A(hidden>0);
console.log(HS.length+" subgroups, "+n+" nested-pair checks, "+hidden+" local Frattini center recoveries.");
