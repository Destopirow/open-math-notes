
function realizeF(c){
let cols=[];for(let v=0;v<c.length;v++)for(let i=0;i<c[v];i++)cols.push(v);
let rows=Array.from({length:5},(_,j)=>cols.reduce((s,v,i)=>s|((v>>j&1)<<i),0)),R=[0];for(let r of rows)R=R.concat(R.map(x=>x^r));if(new Set(R).size!==32)throw Error('rank');
for(let r of R){let w=0;for(let x=r;x;x&=x-1)w++;if(w%2||(w&&w<4))throw Error('invalid relation')}
let q=x=>Math.min(...R.map(r=>x^r)),d=cols.map((_,i)=>q(1^(1<<i))),map=new Map([[0,0]]),basis=[];
for(let x of d)if(!map.has(x)){let bit=map.size;basis.push(x);for(let [v,i]of [...map])map.set(q(v^x),i^bit)}
let F=d.map(x=>map.get(x));if(new Set(F).size!==14||basis.length!==8)throw Error('affine shape');
let par=x=>{let p=0;while(x){x&=x-1;p^=1}return p},FH=Array.from({length:256},(_,k)=>F.reduce((s,x)=>s+1-2*par(k&x),0));let min=(14-Math.max(...FH.slice(1).map(Math.abs)))/2,expected=c[0]?1:c.some(x=>x>1)?2:3;
if(min!==expected)throw Error('thin cut '+min+':'+expected);
return {F:F.slice().sort((a,b)=>a-b),min}
}
