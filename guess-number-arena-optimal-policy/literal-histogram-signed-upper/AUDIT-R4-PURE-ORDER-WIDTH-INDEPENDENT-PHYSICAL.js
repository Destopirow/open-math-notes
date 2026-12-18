"use strict";
// Usage: node this.js TEAM-STRATEGY.js PURE-CERT.json. TEAM means frozen in-house material only.
const fs=require("node:fs"), src=fs.readFileSync(process.argv[2],"utf8"), cert=fs.readFileSync(process.argv[3],"utf8");
const out=new Function("require","process",src.slice(0,src.indexOf('function replay(open,tree'))+"\nreturn {old:old.tree,q7,newTree:best.tree,stat:best.stat}")(x=>{if(x!=="node:fs")throw Error(x);return {readFileSync:()=>cert}}, {argv:["","","pure"]});
let T=[];for(let k of [4,5]){function p(w,A){if(w.length===k){if(k-+w.includes('1')===4)T.push(w);return}for(let i=0;i<A.length;i++)p(w+A[i],A.slice(0,i)+A.slice(i+1))};p("","0123456789".replace(k,""))}
function replies(t,m,w,c){
 if(m===0)return [...w].reduce((z,x)=>z+ +t.includes(x),0);
 if(m===1){if(!(w.length===1?c===1:c>0&&c<w.length))throw Error("cut");return [...w].reduce((z,x,i)=>z+(x===t[i]?(i<c?10:1):0),0)}
 if(m===2){let v=0,h=1;for(let j=2;j<=w.length+1;j++){let q=0,r=0;for(let k=0;k+j<=w.length;k++){q+= +t.includes(w.slice(k,k+j));if(k+j<w.length)r+= +t.includes(w.slice(k,k+j+1));}v+=h*(q-r);h*=9}return v}
 if(m!==3)throw Error("mode");for(let n=Math.min(w.length,t.length);n>=1;n--)for(let B=1;B<(1<<t.length);B++){let s=[...t].filter((_,j)=>B>>j&1);if(s.length!==n)continue;let j=0;for(let x of w)if(x===s[j])j++;if(j===n)return n}return 0}
let res=[], paths=[];
for(let tree of [out.old,out.q7,out.newTree]){let sums=[0,0],max=0,zeros=0,wr=0,points=[];for(let t of T){let b=9,S=new Set([9]),n=tree,d=0;while(n&&n[0]!=="T"){const [q,H]=n,[m,w,c]=q,z=replies(t,m,w,c);if(!/^\d{1,9}$/.test(w)||!Object.hasOwn(H,z))throw Error(JSON.stringify([t,q,z]));b=Math.max(0,b-1-Number(S.has(w.length)));S.add(w.length);n=H[z];d++}if(!n){zeros++;while(b>0)b=Math.max(0,b-2);}let val=n?(n[1]===t?b:-1):0;if(val<0)wr++;points.push(val);sums[t.length-4]+=val*(t.length===4?120:24);max=Math.max(max,d+1);}res.push({sums,max,zeros,wr});paths.push(points)}
const map=new Map(T.map((t,i)=>[t,i]));if(!T.every((t,i)=>{const a=t.length===4?"5":"4";const x=[...t].map(d=>d==="2"?a:d===a?"2":d).join("");return paths[0][map.get(x)]===paths[1][i]}))throw Error("role bijection did not preserve score");
if (res.some(x=>x.zeros))throw Error("unexpected zero fallback; active reconstruction not part of this fixture");
const P=[];function go(w,s){if(!s)P.push(w);else [...s].forEach((a,i)=>go(w+a,s.slice(0,i)+s.slice(i+1)))}go("","0123");
const pure=JSON.parse(cert).map(X=>{let total=0,B={};for(let t of P){let {tree,b,M}=X;while(tree&&tree[0]!=="T"){let [q,H]=tree,[m,w,c]=q,x=replies(t,m,w,c);b=Math.max(0,b-1-((M>>w.length)&1));M|=1<<w.length;if(!Object.hasOwn(H,x))throw Error("pure reply");tree=H[x];}if(tree?.[1]!==t)throw Error("pure guess");B[b]=(B[b]??0)+1;total+=b;}return {b:X.b,total,B}});
console.log(JSON.stringify({res,T:T.length,stat:out.stat,pure}));