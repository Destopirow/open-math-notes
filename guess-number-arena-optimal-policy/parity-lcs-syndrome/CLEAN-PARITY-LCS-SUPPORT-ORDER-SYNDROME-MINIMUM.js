
function P(A){if(!A.length)return [''];return [...A].flatMap(a=>P(A.replace(a,'')).map(q=>a+q));}
const W=P('0123'),Z=[...Array(4).keys()].flatMap(i=>P('0123'.replace(i,'')));
function L(t,q){let H=Array(t.length+1).fill(0);for(let x of q){let p=0;for(let i=1;i<=t.length;i++){let z=H[i];H[i]=t[i-1]===x?p+1:Math.max(H[i-1],H[i]);p=z;}}return H[t.length];}
const A=[];for(let n=4;n<=7;n++){let c=0,w=[],both=0;
 function rec(q,m){if(q.length===n){if(m!==4)return;c++;if(W.every(t=>L(t,q)>=3)&&Z.every(t=>L(t,q)>=2)){both++;if(w.length<8)w.push(q);}return;}for(let i=0;i<Math.min(4,m+1);i++)rec(q+i,Math.max(m,i+1));}
 rec('',0);A.push([n,c,both,w]);}
console.log(JSON.stringify(A));
