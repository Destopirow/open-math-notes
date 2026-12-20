"use strict";
function perm(q){return q.length===0?[""]:[...q].flatMap(a=>perm(q.replace(a,"")).map(b=>a+b));}
function all(q){return ["",...[...q].flatMap(a=>all(q.replace(a,"")).map(b=>a+b))];}
function L(q,t){let a=Array(q.length+1).fill(0);for(let c of t){let p=0;for(let i=1;i<=q.length;i++){let x=a[i];a[i]=c===q[i-1]?p+1:Math.max(a[i],a[i-1]);p=x;}}return a.at(-1);}
function rule(q){
 for(let i=0;i<q.length;i++)if(+q[i]!==i){if(+q[i]!==i+1||+q[i+1]!==i)return false;i++;}
 return true;
}
let counts=[];
for(let n=1;n<=7;n++){
 let A="0123456".slice(0,n),v=0,max=0;
 for(let B of perm(A)){
  let found=new Set,record=-1,dups=0;
  for(let j=0;j<n;j++)if(+B[j]>record){record=+B[j];dups+=2**(record-j);}
  for(let mask=0;mask<2**n;mask++)found.add([...A].filter(a=>mask>>+a&1).join("")+[...B].filter(a=>!(mask>>+a&1)).join(""));
  if(found.size!==2**n-dups||found.size>2**n-n||(found.size===2**n-n)!==rule(B))throw Error("count/rigid");
  if(found.size===2**n-n)v++;max=Math.max(max,found.size);
 }counts.push([n,max,v]);
}
let info=[];
for(let [q,r]of [["01230123","321032100"],["01230213","321031200"]]){
 let H=Array.from({length:5},()=>Array(5).fill(0));for(let s of all("0123")){
  let a=L(q,s),b=L(r,s);if(Math.max(a,b)!==s.length)throw Error('real reverse');H[s.length][a]++;
 }info.push({q,r,H});
}
console.log(JSON.stringify({counts,info}));
