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

let q=[3,4,3,4,3,4,3,4],K=[22,8,0,8,0,8,0,8];
let hist={};
for(let a of [-1,1,3])for(let p=-13;p<=13;p+=2){
 let R=row(q,K,p,a,-1);if(!R.length)continue;
 if(Math.abs(p)>5)throw Error('large signed row');
 if(Math.abs(p)===5&&R.some(([c,h])=>[1,3,5,7].some(i=>Math.abs(c[i])!==2)))throw Error('unpaired peak');
 hist[a+":"+p]=R.length;
}
if(hist["-1:5"]!==8||hist["1:-5"]!==8)throw Error(JSON.stringify(hist));
console.log(JSON.stringify(hist));