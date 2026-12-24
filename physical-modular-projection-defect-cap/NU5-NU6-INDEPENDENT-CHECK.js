function recursiveSmallMaskCheck(){
const pc=Uint8Array.from({length:32},(_,x)=>{let n=0;for(;x;x&=x-1)n++;return n}),par=x=>pc[x]&1,sg=x=>1-2*par(x);
let allowed=Array.from({length:8},()=>new Set),allW=new Set;
for(let w=0;w<=7;w++)for(let p=-4;p<=4;p+=2)for(let q=-7;q<=7;q+=2)if(p*p+4*p*q+q*q===49-12*w){allW.add(w);let z=(7-q)/2;if(z%2===0)allowed[w].add(z)}
function combinations(A,k,cb){let v=[];function go(i){if(v.length===k){cb(v.slice());return}for(let j=i;j<=A.length-k+v.length;j++){v.push(A[j]);go(j+1);v.pop()}}go(0)}
let rankRows=[],allQ=0,allP=0,goodK=0,distinctK=0;const union=new Set();
for(let r=3;r<=5;r++){
let basis=Array.from({length:r},(_,i)=>1<<i),available=Array.from({length:(1<<r)-1},(_,i)=>i+1).filter(v=>!basis.includes(v)),nK=0,passedK=0,nQ=0,nP=0,shapeCounts={};
combinations(available,7-r,tail=>{
let K=basis.concat(tail),W=Array.from({length:1<<r},(_,k)=>K.reduce((s,x)=>s+par(x&k),0));nK++;if(W.some(x=>x===7))return;passedK++;
let Solutions=[];
function go(d,linear,groups){if(d===r){let Q=Array.from({length:7},(_,j)=>linear.filter((_,i)=>i!==0&&!(i&(i-1))).reduce((s,v,i)=>s|((v>>j&1)<<i),0));if(new Set(Q).size!==7)throw Error("distinct");Solutions.push(Q);return}
function split(j,y){if(j===groups.length){let nxt=linear.map(x=>x^y);if(nxt.some((x,i)=>!allowed[W[i+(1<<d)]].has(pc7(x))))return;let G=[];for(let g of groups){let a=g.filter(x=>y>>x&1),b=g.filter(x=>!(y>>x&1));if(a.length>1<<(r-d-1)||b.length>1<<(r-d-1))return;if(a.length)G.push(a);if(b.length)G.push(b)}go(d+1,linear.concat(nxt),G);return}
let v=0,g=groups[j];split(j+1,y);for(let a of g){v|=1<<a;split(j+1,y|v)}}
split(0,0)}
function pc7(x){let n=0;for(;x;x&=x-1)n++;return n}
go(0,[0],[Array.from({length:7},(_,i)=>i)]);
if(Solutions.length)distinctK++;
for(let Q of Solutions){nQ++;let f=Array.from({length:32},(_,k)=>Q.reduce((s,x)=>s+sg(x&k),0)),rhs=Array.from({length:32},(_,k)=>49-12*K.reduce((s,x)=>s+par(x&k),0)),Pavail=Array.from({length:32},(_,i)=>i).filter(x=>!Q.includes(x)),good=[];
combinations(Pavail,4,P=>{for(let k=1;k<32;k++){let p=P.reduce((s,x)=>s+sg(x&k),0),q=f[k];if(p*p+4*p*q+q*q!==rhs[k])return}good.push(P)});
if(good.length){goodK++;nP+=good.length;for(let P of good){if(r!==3||!P.includes(0)||P.reduce((s,x)=>s^x,0)!==0||Q.some(x=>!K.includes(x))||P.some(x=>x&&x<8))throw Error("unclassified shape");union.add(P.join(","))};shapeCounts[Q.slice().sort((a,b)=>a-b).join(",")]=good.length}
}
});
rankRows.push({r,nK,passedK,nQ,nP,shapeCounts});allQ+=nQ;allP+=nP
}
function walsh(A){let a=Int16Array.from(A);for(let h=1;h<a.length;h<<=1)for(let i=0;i<a.length;i+=2*h)for(let j=i;j<i+h;j++){let x=a[j],y=a[j+h];a[j]=x+y;a[j+h]=x-y}return a}
const ext=[];
for(let type=1;type<=2;type++){
let T=new Int16Array(32);if(type===1){T[0]=1;for(let x of [1,2,4,8,15])T[x]=T[x+16]=-1}else{for(let x of [0,8,16,24])T[x]=1;for(let x=1;x<8;x++)T[x]=-1}
if(walsh(T).some((v,k)=>(v%3===0)!==(k===0)))throw Error("T");
let F=[...Array(32).keys()].filter(x=>T[x]),O=[...Array(32).keys()].filter(x=>!T[x]);
for(let [b,i]of [[7,7],[10,9],[13,11]]){let tot=0,good=0,units=0,shapes={};
combinations(F,i,C=>combinations(O,b-i,D=>{let B=C.concat(D);tot++;let ds=new Uint8Array(32);for(let j=0;j<B.length;j++)for(let l=0;l<j;l++)ds[B[j]^B[l]]++;if(ds.includes(1))return;good++;
for(let bits=0;bits<1<<(b-1);bits++){let V=new Int16Array(32);B.forEach((x,j)=>V[x]=j&&(bits>>(j-1)&1)?-1:1);if(walsh(V).some(v=>v%3===0))continue;units++;let P=0,Q=0;for(let x=0;x<32;x++){for(let sign of [-1,1]){let w=((2*(T[x]+sign*V[x]))%3+3)%3;if(w===1)P++;if(w===2)Q++}}if(P+Q!==15)throw Error("mass");let m=Math.min(P,Q);shapes[m]=(shapes[m]||0)+1}}));
ext.push({type,b,i,tot,good,units,shapes})
}
}
return {allW:[...allW],allowed:allowed.map(s=>[...s]),rankRows,distinctK,allQ,allP,goodK,uniqueP:union.size,extensions:ext}}

if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(recursiveSmallMaskCheck(),null,2));
