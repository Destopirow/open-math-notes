
function makeC(cols,r){
let rows=Array.from({length:r},(_,j)=>cols.reduce((s,x,i)=>s|((x>>j&1)<<i),0));let R=[0];for(let x of rows)R=R.concat(R.map(y=>y^x));
if(new Set(R).size!==1<<r)throw Error('rank');
for(let x of R){let w=0;for(let y=x;y;y&=y-1)w++;if(w%2||(w&&w<4))throw Error('not true even distinct')}
let q=x=>Math.min(...R.map(y=>x^y));let V=Array.from({length:8},(_,i)=>q((1<<i)^1));let B=[],map=new Map([[0,0]]);for(let x of V)if(!map.has(x)){let bit=map.size;B.push(x);for(let [y,j]of [...map])map.set(q(y^x),j^bit)}let C=V.map(x=>map.get(x));if(new Set(C).size!==8||B.length!==7-r)throw Error('affine shape');
return {cols,R,C:C.slice().sort((a,b)=>a-b),rank:B.length,B}
}
function allShapes(){let out={5:[],6:[],7:[]};for(let a=0;a<=8;a++)for(let b=a;b<=8;b++)for(let c=b;c<=8;c++){let z=8-a-b-c;if(z<0||a+b<4||(a+b)%2||(a+c)%2||(b+c)%2)continue;let cols=[...Array(z).fill(0),...Array(a).fill(1),...Array(b).fill(2),...Array(c).fill(3)];out[5].push(makeC(cols,2))}
for(let w of [4,6,8])out[6].push(makeC([...Array(8-w).fill(0),...Array(w).fill(1)],1));out[7].push(makeC(Array(8).fill(0),0));return out
}
