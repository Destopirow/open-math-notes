"use strict";
function replay(r,tree,letterMode=false){
const digits="0123456789",F=[1];for(let i=1;i<=9;i++)F.push(F[i-1]*i);
let all=0,total=0,maxQ=0,rows={};
function phys(s,[m,w,c]){
 if(!Number.isInteger(m)||m<0||m>3||!/^[0-9]{1,9}$/.test(w)||m===1&&(w.length===1?c!==1:!Number.isInteger(c)||c<1||c>=w.length)||m!==1&&c!==0)throw Error("illegal physical query");
 if(m===0)return Array.from(w).reduce((a,d)=>a+Number(s.includes(d)),0);
 if(m===1){let l=0,h=0;for(let i=0;i<Math.min(s.length,w.length);i++)if(s[i]===w[i])i<c?l++:h++;return 10*l+h;}
 if(m===2){let counts=[];for(let k=2;k<=w.length+1;k++){let n=0;for(let j=0;j+k<=w.length;j++)n+=Number(s.includes(w.slice(j,j+k)));counts.push(n);}
  let z=0;for(let k=0;k+1<counts.length;k++)z+=(counts[k]-counts[k+1])*9**k;return z;}
 let D=new Uint8Array(s.length+1);
 for(let x of w){let N=new Uint8Array(s.length+1);for(let i=1;i<=s.length;i++)N[i]=x===s[i-1]?D[i-1]+1:Math.max(D[i],N[i-1]);D=N;}return D[s.length];
}
function one(s){
 let b=10,M=0,queries=0;
 function ask(q){let reply=phys(s,q),bit=1<<q[1].length;b=Math.max(0,b-1-Number(!!(M&bit)));M|=bit;queries++;return reply;}
 if(ask([0,"023456789",0])!==r)throw Error("root");
 let z=tree,g,enc;
 while(z!==null){
   if(letterMode&&typeof z==="string"){g=z;break;}
   if(!letterMode&&z[0]==="T"){g=z[1];break;}
   let q,ch;
   if(letterMode){let [m,w,c,t]=z;q=["YGRL".indexOf(m),w,c];ch=t;}else [q,ch]=z;
   const reply=ask(q);if(enc===undefined)enc=reply;
   if(!Object.hasOwn(ch,reply))throw Error("missing "+s+" "+reply);z=ch[reply];
 }
 if(z===null){
  while(b)ask([0,"0",0]);let support=[];for(let d of digits)if(ask([0,d,0]))support.push(d);
  let t=[];for(let d of support){let i=0;while(i<t.length&&ask([3,t[i]+d,0])===2)i++;t.splice(i,0,d);}g=t.join("");
  if(b||g!==s)throw Error("zero decoder");
 }
 if(typeof g!=="string"||g.length>9||!/^[0-9]*$/.test(g))throw Error("submission");
 const score=g===s?b:-1,n=s.length,k=enc??"stop",row=rows[k]??=[0,0,0,0];
 row[0]++;row[1]+=score*F[9-n];row[2]+=Number(score<0);row[3]+=Number(score===0);
 all++;total+=score*F[9-n];maxQ=Math.max(maxQ,queries);
}
for (const k of [r,r+1]){
 const pool=[...digits].filter(d=>Number(d)!==k);
 function make(t,left){
  if(t.length===k){if(k-Number(t.includes("1"))===r)one(t);return;}
  for(let i=0;i<left.length;i++)make(t+left[i],left.slice(0,i).concat(left.slice(i+1)));
 }
 make("",pool);
}
return {all,total,maxQ,rows};
}
const fs=require("node:fs");const r=Number(process.argv[2]),flag=r===3;
const s=fs.readFileSync(process.argv[3],"utf8").trim();const payload=JSON.parse(s.split(/\r?\n/).at(-1));
console.log(JSON.stringify(replay(r,payload,flag)));