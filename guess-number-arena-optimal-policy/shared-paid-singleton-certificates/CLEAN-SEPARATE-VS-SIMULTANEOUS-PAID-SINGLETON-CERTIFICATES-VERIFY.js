function run(){
const cache=new Map;
function ps(n,cap=n){if(!n)return [[]];let o=[];for(let j=1;j<=Math.min(n,cap);j++)for(let p of ps(n-j,j))o.push([j,...p]);return o;}
function V(n,b,P){if(!b)return [0];let key=[n,b,P].join(),old=cache.get(key);if(old)return old;
let z=[Math.max(0,b+1-n),null];
for(let a of ps(n))if(a.length>1){
const m=a.reduce((x,y,i)=>x+i*y,0);
for(let w=m;w<=9;w++){const bb=Math.max(0,b-1-(P>>w&1)),t=a.reduce((x,y)=>x+V(y,bb,P|1<<w)[0],0);if(t>z[0])z=[t,{a,w,bb}];}
}
if(n>1)for(let w=1;w<=9;w++){const bb=Math.max(0,b-1-(P>>w&1)),t=V(n-1,bb,P|1<<w)[0]+V(1,bb,P|1<<w)[0];if(t>z[0])z=[t,{a:[n-1,1],w,bb}];}
cache.set(key,z);return z;
}
let table=[];
for(let n=5;n<=9;n++){let C=[..."023456789"].slice(0,n).join(""),Q=[..."0123456789"].filter(x=>!C.includes(x)).join(""),Y=C+(n===5?"1":""),post=[];
function gen(k,t,m){if(t.length===k){if(![...Q].some(x=>t.includes(x))&&[...Y].reduce((s,x)=>s+t.includes(x),0)===1)post.push(t);return;}for(let d=0;d<10;d++)if(d!==k&&!(m>>d&1))gen(k,t+d,m|1<<d);}
for(let k=0;k<=9;k++)gen(k,"",0);
if(post.join()!==[...C].join())throw Error("truth");
const P=(1<<Q.length)|(1<<Y.length), v=V(n,8,P);table.push({C,Q,Y,b:8,P,v,individual:7*n,gap:7*n-v[0]});}
return table;
}