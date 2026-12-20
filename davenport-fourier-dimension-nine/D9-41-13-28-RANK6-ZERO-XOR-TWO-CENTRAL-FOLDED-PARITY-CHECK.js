function row(q,K,p,a,j){
 let u=q.map((m,i)=>i===0?[a]:Array.from({length:m+1},(_,x)=>-m+2*x)),c=[],out=[];
 let pass=(x,k)=>Math.abs(x)<=k&&(x-k)%2===0;
 function go(i){
  if(i===8){
   let z=(p*p+4*p*a+a*a+c.slice(1).reduce((s,x)=>s+x*x,0)-37)/6;
   if(!pass(z,K[0]))return;
   let h=[z];for(let v=1;v<8;v++){
    let k=(2*p+a)*c[v];for(let w=1;w<8;w++)if(w<(w^v)&&(w^v))k+=c[w]*c[w^v];k/=3;
    if(!pass(k,K[v]))return;h.push(k);
   }
   out.push([c.slice(),h]);return;
  }
  for(let x of u[i]){c[i]=x;go(i+1);}
 }
 go(0);return out;
}
let q=[2,3,3,4,3,4,4,5],K=[14,0,0,8,0,8,8,16];
let pos=[];
for(let p=-13;p<=13;p+=2)if(row(q,K,p,2,-1).length)pos.push(p);
if(pos.join()!=="-3,-1,1")throw Error(JSON.stringify(pos));
console.log(JSON.stringify({pos}));
