function checkSparse(){
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]},add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),zero=Q(0),one=Q(1),str=a=>a[0]+"/"+a[1];
function vp(n,p){if(n===0n)return Infinity;let a=0;while(n%BigInt(p)===0n){a++;n/=BigInt(p)}return a}const val=(x,p)=>vp(x[0],p)-vp(x[1],p);
function cbin(x,n){let a=one;for(let j=0;j<n;j++)a=div(mul(a,sub(x,Q(j))),Q(j+1));return a}
let f=[one],C=[];for(let n=0;n<=30;n++){let c=f.reduce((s,x,j)=>add(s,div(x,Q(j+1))),zero);C.push(c);let g=Array(f.length+1).fill(zero);for(let j=0;j<f.length;j++){g[j]=sub(g[j],mul(f[j],Q(n)));g[j+1]=add(g[j+1],f[j])}f=g.map(x=>div(x,Q(n+1)))}
let ps=[2,3,5,7,11],checks=0;for(let p of ps)for(let n=0;n<C.length;n++){let a=val(C[n],p),b=-Math.floor(n/(p-1));if(a<b||n%(p-1)===0&&a!==b)throw Error("Gregory");checks++}
function indices(d,k){let out=[];function rec(a,l){if(a.length===d){out.push(a);return}for(let i=0;i<=l;i++)rec([...a,i],l-i)}rec([],k);return out.sort((a,b)=>a.reduce((x,y)=>x+y,0)-b.reduce((x,y)=>x+y,0)||a.join(",").localeCompare(b.join(",")))}
for(let d=1;d<=4;d++)for(let k=1;k<=12;k++)for(let p of ps){let e=Math.max(...indices(d,k).map(a=>-a.reduce((s,j)=>s+val(C[j],p),0)));if(e!==Math.floor(k/(p-1)))throw Error("product");checks++}
function solve(D,X,T){let A=D.map((a,i)=>[...X.map(x=>a.reduce((s,j,l)=>mul(s,cbin(x[l],j)),one)),T[i]]);for(let i=0;i<D.length;i++){let j=A.findIndex((r,k)=>k>=i&&r[i][0]);if(j<0)throw Error("singular");[A[i],A[j]]=[A[j],A[i]];let b=A[i][i];A[i]=A[i].map(x=>div(x,b));for(let j=0;j<A.length;j++)if(j!==i){let b=A[j][i];A[j]=A[j].map((x,k)=>sub(x,mul(b,A[i][k])))}}return A.map(r=>r.at(-1))}
function case2(arrangement){let D=indices(2,2).filter(a=>!arrangement||a.some(x=>!x)),S=arrangement?8:4;let X=D.map(a=>arrangement?(a.every(x=>!x)?[Q(4,17),zero]:a.map(x=>x?Q(x,17):zero)):a.map(x=>Q(x||4,17)));let T=D.map(a=>mul(Q(S),arrangement&&a.some(x=>x)?div(C[a.find(x=>x)],Q(2)):a.reduce((s,j)=>mul(s,C[j]),one)));let W=solve(D,X,T);if(W.some(x=>val(x,2)<0))throw Error("local solve");return {D,nodes:X.map(x=>x.map(str)),target:T.map(str),weights:W.map(str),period:S}}
return {C:C.map(str),checks,box:case2(false),axes:case2(true)}
}
console.log(JSON.stringify(checkSparse(),null,2));
