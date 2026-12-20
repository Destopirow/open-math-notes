function row(q,K,p,a,F){
 let u=q.map((m,i)=>i===0?[a]:F[i]??Array.from({length:m+1},(_,x)=>-m+2*x)),c=[],out=[];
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
let q=[1,4,3,4,3,4,5,4],K=[6,8,0,8,0,8,16,8];
for(let i of [2,4]) {
 const R=row(q,K,-3,1,{[i]:[3]});
 if(R.length!==16||R.some(([c])=>Math.abs(c[6])!==5)) throw Error(JSON.stringify(R));
}
let pos=[];
for(let p=-13;p<=13;p+=2)if(row(q,K,p,1,{6:[-5,5]}).length)pos.push(p);
if(pos.join()!=="-3,-1,1")throw Error(JSON.stringify(pos));
const R=row(q,K,-3,1,{2:[3],4:[3],6:[5]});
if(R.length!==8||R.some(([c,h])=>{
 if(c[1]!==c[7]||c[3]!==c[5]||Number(c[1]!==0)+Number(c[3]!==0)!==1)return true;
 return h[0]!==2*(Math.abs(c[1]+c[3])-1);
}))throw Error(JSON.stringify(R));
console.log(JSON.stringify({pos,R}));

let full=[];
for(let p=-13;p<=13;p+=2)for(let [c,h] of row(q,K,p,1,{}))
 full.push([p,h[0],Math.abs(c[6])]);
function vals(F,i){return [...new Set(full.filter(F).map(r=>r[i]))].sort((a,b)=>a-b).join();}
function need(F,i,x){if(vals(F,i)!==x)throw Error(vals(F,i));}
need(()=>true,0,"-5,-3,-1,1,3,5");
need(r=>r[0]===-5,1,"-2");need(r=>r[0]===-5,2,"1");
need(r=>r[0]===5,1,"6");need(r=>r[0]===5,2,"3");
for(let [k,b,p] of [[6,3,"5"],[2,3,"1"],[-2,1,"-5,-1"],[-6,1,"-1"],[2,1,"-1,3"]])need(r=>r[1]===k&&r[2]===b,0,p);
console.log(JSON.stringify({profile:"full true-character support",inct:full.length}));
