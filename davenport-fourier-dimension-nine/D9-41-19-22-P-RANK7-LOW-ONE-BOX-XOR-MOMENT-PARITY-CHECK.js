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
let R=row([1,8,5,8],[7,32,1,32],19,[1]).filter(x=>x[2][2]===1);
let plus=R.filter(x=>(x[2][0]-7)%4===0);
let T=[...new Set(plus.map(([p,c,k])=>[p,k[0]].join()))].sort();
if(T.join(";")!==["-1,-5","-7,3","1,-5","1,3","3,-1"].sort().join(";"))throw Error(JSON.stringify(T));
console.log(JSON.stringify({n:R.length,T}));
