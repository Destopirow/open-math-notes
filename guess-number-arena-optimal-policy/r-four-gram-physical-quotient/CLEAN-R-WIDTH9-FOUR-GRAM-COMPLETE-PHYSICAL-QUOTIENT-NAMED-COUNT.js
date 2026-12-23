function sig(q){
let r=1+Math.max(...q),W=[];for(let m=2;m<=4;m++)for(let i=0;i+m<=q.length;i++){let a=q.slice(i,i+m);if(new Set(a).size===m)W.push(a);}
let col=Array(r).fill(0);
while(1){let C=col.map((x,i)=>x+"|"+W.flatMap(a=>a.includes(i)?[a.map(y=>y===i?"X":col[y]).join(",")]:[]).sort().join(";"));
let L=[...new Set(C)].sort(),F=C.map(s=>L.indexOf(s));
if(new Set(F).size===new Set(col).size){col=F;break;}col=F;}
let bins=Array.from({length:Math.max(...col)+1},()=>[]);for(let i=0;i<r;i++)bins[col[i]].push(i);let best,aut=0,D=[];
function walk(k,off){if(k===bins.length){let key=r+":"+W.map(a=>a.map(x=>D[x]).join("")).sort().join(";");if(best===undefined||key<best){best=key;aut=1;}else if(key===best)aut++;return;}
const b=bins[k];function p(j,h){if(j===b.length){walk(k+1,off+j);return;}for(let i=0;i<b.length;i++)if(!(h>>i&1)){D[b[i]]=off+j;p(j+1,h|1<<i);}}p(0,0);}
walk(0,0);return [best,aut,r];}
const f=n=>n<2?1:n*f(n-1);
for(let w=1;w<=9;w++){
let M=new Map,count=0;function rec(q,r){if(q.length===w){let [k,a,j]=sig(q);if(M.has(k)&&M.get(k).join()!==[a,j].join())throw Error("aut");M.set(k,[a,j]);count++;return;}for(let x=0;x<=r;x++)rec(q.concat(x),Math.max(r,x+1));} rec([0],1);
const A=[1,2,4,10,30,109,446,2067,10466], B=[1,91,856,8866,86311,846241,8264686,80773996,789458881]; let named=[...M.values()].reduce((z,[a,r])=>z+(r===1?1:f(10)/f(10-r)/a),0);if(M.size!==A[w-1]||named!==B[w-1])throw Error('quotient count mismatch');console.log({w,patterns:count,orbitKeys:M.size,named,quotientFraction:named/10**w});}
