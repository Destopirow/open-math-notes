
function solveLowC6P(F,rec){
let C=rec.C,N=128,par=x=>{let p=0;while(x){x&=x-1;p^=1}return p},sign=(k,x)=>1-2*par(k&x);
let fhat=Array.from({length:N},(_,k)=>F.reduce((s,x)=>s+sign(k,x),0)),X=new Uint8Array(N);for(let f of F)for(let c of C)X[f^c]++;
let y=Array.from(X,x=>(1+x)%3),uh=(8-rec.floor)/2;if(y.reduce((s,x)=>s+x,0)+3*uh!==98)throw Error('mass');
let base=Array.from({length:N},(_,k)=>y.reduce((s,x,i)=>s+x*sign(k,i),0)),U=[],counts={residual:0,scalar:0,xor:0,exactNodes:0,exact:0},solutions=[];
let fm=Array.from({length:N},(_,p)=>F.map(f=>f^p)),Cset=new Set(C);
function exact(target){
let opts=Array.from({length:N},()=>[]),valid=[];
for(let p=0;p<N;p++)if(!Cset.has(p)&&fm[p].every(x=>target[x]>0)){valid.push(p);for(let x of fm[p])opts[x].push(p)}
let selected=new Uint8Array(N),P=[];
function dfs(){counts.exactNodes++;if(P.length===7){if(target.some(x=>x))throw Error('mass');counts.exact++;solutions.push({U:U.slice(),P:P.slice().sort((a,b)=>a-b)});return}
let best=null;for(let x=0;x<N;x++)if(target[x]){let a=opts[x].filter(p=>!selected[p]&&fm[p].every(z=>target[z]>0));if(a.length<target[x])return;if(!best||a.length<best.length){best=a;if(a.length===1)break}}
if(!best)return;
// enforce canonical order among choices covering selected point by forbidding earlier rejected choices locally; duplicate enumeration is harmless, but each P set can be realized by any order.
let banned=[];for(let p of best){selected[p]=1;P.push(p);for(let x of fm[p])target[x]--;dfs();for(let x of fm[p])target[x]++;P.pop();selected[p]=2;banned.push(p)}for(let p of banned)selected[p]=0
}
dfs()
}
function terminal(){
counts.residual++;let equations=[];
for(let k=1;k<N;k++){let v=base[k]+3*U.reduce((s,x)=>s+sign(k,x),0),f=fhat[k];if(!f){if(v)return;continue}let p=v/f;if(!Number.isInteger(p)||Math.abs(p)>7||!(p&1))return;let a=((p%4)+4)%4;if(a!==1&&a!==3)throw Error('odd');equations.push([k,a===1?1:0])}
counts.scalar++;
let B=new Int16Array(7);for(let [k,b]of equations){let v=k+(b<<7);for(let j=6;j>=0;j--)if(v>>j&1){if(B[j])v^=B[j];else{B[j]=v;v=0;break}}if(v===128)return}
counts.xor++;let target=y.slice();for(let x of U)target[x]+=3;exact(target)
}
function recU(start){if(U.length===uh){terminal();return}for(let x=start;x<N;x++){U.push(x);recU(x);U.pop()}}
recU(0);return {C,uh,counts,solutions}
}
