function row(q,K,P,as=null){
let out=[],c=[],u=q.map((m,i)=>(i===0&&as)?as:Array.from({length:m+1},(_,x)=>-m+2*x));
let valid=(x,k)=>Math.abs(x)<=k&&(x-k)%2===0;
function go(i){
if(i===q.length){
 let a=c[0];for(let p=-P;p<=P;p+=2){
 let z=(p*p+4*p*a+a*a+c.slice(1).reduce((s,x)=>s+x*x,0)-37)/6;
 if(!valid(z,K[0]))continue;
 let h=[z];for(let v=1;v<q.length;v++){
 let t=(2*p+a)*c[v];for(let w=1;w<q.length;w++)if(w<(w^v)&&(w^v))t+=c[w]*c[w^v];t/=3;
 if(!valid(t,K[v]))break;h.push(t);
 }
 if(h.length===q.length)out.push([p,c.slice(),h]);
 }return;
}for(let a of u[i]){c[i]=a;go(i+1);}}
go(0);return out;
}
let R=row([3,6,8,11],[1,2,14,37],13,[3]);
let S=[...new Set(R.map(r=>r[0]))].sort((a,b)=>a-b);
if(S.join()!=="-13,-9,-7,-5,-3,-1,1")throw Error(JSON.stringify(S));
console.log(JSON.stringify({n:R.length,S}));
