"use strict";
const W=[362880,40320,5040,720,120,24,6,2,1,1];
function G(q,c,t){let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i])i<c?a++:b++;return a+":"+b;}
function L(q,t){let a=new Uint8Array(q.length+1);for(let c of t){let p=0;for(let i=1;i<=q.length;i++){let x=a[i];a[i]=c===q[i-1]?p+1:Math.max(a[i],a[i-1]);p=x;}}return a.at(-1);}
function Y(q,t){let v=0;for(let d of q)v+=t.includes(d);return v;}
let groups=new Map,n=0;
function rec(t,M){let k=t.length;if(!(M>>k&1)){n++;let a=L("56789",t);if(!groups.has(a))groups.set(a,{T:[],W:0,w:0});
 let z=groups.get(a);z.W+=W[k];z.w=Math.max(z.w,W[k]);if(a===0)z.T.push(t);}
 if(k<9)for(let d=0;d<10;d++)if(!(M>>d&1))rec(t+d,M|1<<d);
}
rec("",0);
let U=groups.get(0).T,bonus=[0,0];
function stop(W,w,b){return Math.max(0,(b+1)*w-W);}
function stats(xs){let a=0,b=0;for(let t of xs){a+=W[t.length];b=Math.max(b,W[t.length]);}return [a,b];}
function split(xs,f){let H=new Map;for(let t of xs){let v=f(t);if(!H.has(v))H.set(v,[]);H.get(v).push(t);}return H;}
function one(xs,b,f){let r=0;for(let vs of split(xs,f).values())r+=stop(...stats(vs),b);return r;}
let Y0=[stop(...stats(U),9),null],G0=Y0.slice(),yN=0,gN=0,P=Array(5).fill(0);
function gen(i,d){if(i===5){for(let w=Math.max(1,d);w<=9;w++){let b=8-(w===5),q=P.map((a,i)=>String(i).repeat(a)).join("").padEnd(w,"5"),z=one(U,b,t=>Y(q,t));yN++;
 if(z>Y0[0])Y0=[z,[q,b]];}return;}for(let a=0;d+a<=9;a++){P[i]=a;gen(i+1,d+a);}}
gen(0,0);
for(let w=2;w<=9;w++){let k=Math.min(5,w),b=8-(w===5);
 function f(q){if(q.length<k){for(let d=0;d<=5;d++)f(q+d);return;}q=q.padEnd(w,"5");for(let c=1;c<w;c++){gN++;let z=one(U,b,t=>G(q,c,t));if(z>G0[0])G0=[z,[q,c,b]];}}
 f("");
}
function keeping(xs,j){
 let b=[9,8,6][j],ans=stop(...stats(xs),b);
 if(j===2)return Math.max(ans,one(xs,5,t=>Y("002344444",t)));
 let v=0;for(let [s,V]of split(xs,t=>G(j===0?"11":"22",1,t)))v+=s==="0:0"?keeping(V,j+1):stop(...stats(V),[8,6][j]);
 return Math.max(ans,v);
}
let tailOther=[...groups].filter(([a])=>a!==0).reduce((s,[r,o])=>s+stop(o.W,o.w,9),0);
console.log(JSON.stringify({n,h:U.length,mass:stats(U),stop:stop(...stats(U),9),Y0,G0,yN,gN,keeping:keeping(U,0),tailOther}));
