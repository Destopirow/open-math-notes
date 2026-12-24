function solve(local=false){
 let A="567",B="189",U=[];for(let a of A)for(let b of B)U.push(a+b);
 let bank=new Map,c=Array(6).fill(0);
 function rec(i,s){if(i===6){if(!s)return;if(local&&!(c[0]===c[1]&&c[1]===c[2])&&!(c[3]===c[4]&&c[4]===c[5]))return;
 let H=new Map;for(let a=0;a<3;a++)for(let b=0;b<3;b++){let y=c[a]+c[b+3];if(!H.has(y))H.set(y,0);H.set(y,H.get(y)|1<<(3*a+b))}let cells=[...H.values()].sort((a,b)=>a-b),k=cells.join(",");if(cells.length===1)return;let old=bank.get(k);if(!old||old.s>s)bank.set(k,{s,c:c.slice(),cells});return}
 for(let v=0;v<=9-s;v++){c[i]=v;rec(i+1,s+v)}}
 rec(0,0);bank=[...bank.values()];let pc=x=>{let z=0;while(x){x&=x-1;z++}return z},memo=new Map;
 function recDP(S,M){if(!(S&(S-1)))return {v:0};let key=S+"|"+M,old=memo.get(key);if(old)return old;let best={v:1e9};for(let A of bank){let C=A.cells.map(x=>x&S).filter(Boolean);if(C.length<2)continue;for(let w=A.s;w<=9;w++){let f=1+ +(M>>w&1),v=f*pc(S);if(v>=best.v)continue;let p=M|1<<w;for(let x of C){v+=recDP(x,p).v;if(v>=best.v)break}if(v<best.v)best={v,w,f,A,C}}}memo.set(key,best);return best}
 let M=(1<<9)|(1<<1)|(1<<2)|(1<<5),root=recDP(511,M);
 function tree(S,M){if(!(S&(S-1)))return {S,leaf:U[Math.log2(S)]};let a=recDP(S,M),q=a.A.c.map((x,i)=>(A+B)[i].repeat(x)).join("").padEnd(a.w,"4");return {S,q,w:a.w,f:a.f,v:a.v,children:a.C.map(s=>tree(s,M|1<<a.w))}}
 return {local,bank:bank.length,memo:memo.size,total:root.v,avg:root.v/9,tree:tree(511,M)}
}
console.log(JSON.stringify([solve(),solve(true)],null,2));