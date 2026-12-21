
const W=[];
const pop=n=>n.toString(2).replaceAll('0','').length,E='0123456789',h=(m,q)=>[...q].reduce((z,x)=>z+(m>>+x&1),0);
for(let S=0;S<1024;S++){let k=pop(S);if((k===5||k===6)&&!(S>>k&1)&&k-(S>>1&1)===5&&h(S,'0237')===3)W.push(S);}
let B=new Map,rows=[],pairs=[];for(let S of W){let z=h(S,'67899');if(!B.has(z))B.set(z,S);else {pairs.push([S,B.get(z),z]);rows.push([...E].map(d=>(S>>+d&1)-(B.get(z)>>+d&1)));}}
let n=0,p=[],ex=[];
for(let j=0;j<10;j++){let i=rows.findIndex((r,k)=>k>=n&&Math.abs(r[j])>1e-8);if(i<0)continue;[rows[n],rows[i]]=[rows[i],rows[n]];[pairs[n],pairs[i]]=[pairs[i],pairs[n]];ex.push(pairs[n]);let z=rows[n][j];rows[n]=rows[n].map(x=>x/z);for(i=0;i<rows.length;i++)if(i!==n){z=rows[i][j];rows[i]=rows[i].map((x,k)=>x-z*rows[n][k]);}p.push(j);n++;}
console.log(JSON.stringify({n:W.length,bins:[...B.keys()],piv:p,rref:rows.slice(0,n),supportPairs:ex.map(([x,y,z])=>[[...E].filter(d=>x>>+d&1).join(''),[...E].filter(d=>y>>+d&1).join(''),z])}));
