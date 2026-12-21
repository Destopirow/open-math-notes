
'use strict';
const E='0123456789',W=[];
function p(t,M){
 if((t.length===5||t.length===6)&&!(M>>t.length&1)&&t.length-(M>>1&1)===5)W.push(t);
 if(t.length===6)return;for(let d of E)if(!(M>>+d&1))p(t+d,M|1<<+d);
}
p('',0);
function raw(t,m,q,c=0){
 if(m==='Y')return [...q].reduce((z,x)=>z+t.includes(x),0);
 if(m==='G')return [...q].reduce((z,x,i)=>z+(t[i]===x?(i<c?10:1):0),0);
 let D=Array(t.length+1).fill(0);
 for(let x of q){let z=0;for(let i=1;i<D.length;i++){let p=D[i];D[i]=t[i-1]===x?z+1:Math.max(D[i],D[i-1]);z=p;}}
 return D.at(-1);
}

const P=new Map;
for(let t of W)if(t.length===6&&raw(t,'G','01234500',3)===0){
 let u=raw(t,'Y','0237');
 if(u!==2&&u!==3)continue;
 let q=u===2?'7899':'67899',v=raw(t,'Y',q),z=u+'/'+v;
 if(!P.has(z))P.set(z,t);
}
function replay(A,mode){
 let signed=[0,0],correct=0,zeros=0,wrong=0;
 for(let t of W){
  let b=10,p=0,S=null,u=null;
  function act(m,q,c){b=Math.max(0,b-1-(p>>q.length&1));p|=1<<q.length;return raw(t,m,q,c);}
  if(act('Y','023456789',0)!==5)throw Error('real root');
  if(act('G','01234500',3)===0){
   let r=act('Y',A,0);u=mode===1?5-r:mode===2?r/2:r;
   if(u===2||u===3){
    let qb=u===2?'7899':'67899',z=act('Y',qb,0),x=P.get(u+'/'+z);
    if(!x)throw Error('true B profile');
    if(act('G',x,3)===33)S=x;
   }
  }
  if(S===null){
   while(b)act('Y','0',0);let X=[];
   for(let d of E)if(act('Y',d,0)){let j=0;while(j<X.length&&act('L',X[j]+d,0)===2)j++;X.splice(j,0,d);}
   S=X.join('');if(S!==t)throw Error('active S zero');
  }
  if(S===t){if(b){correct++;signed[u-2]+=6*b;}else zeros++;}
  else wrong++;
 }
 return {A,signed,s:signed.reduce((a,b)=>a+b),correct,zeros,wrong};
}
const variants=[replay('0237',0),replay('45689',1),replay('00223377',2)].filter(Boolean);

if(variants.map(x=>x.s).join()!=='246,240,216'||variants.some(x=>x.correct!==9||x.wrong))throw Error('literal pricing split');
console.log(JSON.stringify({n:W.length,P:[...P],variants,clairvoyantRelaxation:Math.max(...variants.map(x=>x.signed[0]))+Math.max(...variants.map(x=>x.signed[1]))}));
