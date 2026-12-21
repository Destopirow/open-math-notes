"use strict";const out=(function(){
const W=Array.from({length:32},(_,i)=>i),A=[0,1,2,4,8],S=[...A,16],bits=Array.from({length:16},(_,i)=>A.reduce((v,t)=>v^(1<<(i^t)),0));const wt=x=>{let n=0;for(x>>>=0;x;x=(x&(x-1))>>>0)n++;return n};
const seen=new Set(), reps=[], hist={};let min8=Infinity,min10=Infinity,low6=0;
function go(i,k,n,b,v){if(!k){let m=wt(v),l=n+m;if(l>10||m<n)return;let F=W.filter(x=>((x<16?b:v)>>>(x&15))&1),H=W.map(t=>S.filter(j=>F.includes(t^j)).length/2), size=H.filter(v=>v>0).length,key=n+":"+m;hist[key]=(hist[key]??0)+1;
if(l===6){low6++;if(Math.max(...H)<3)throw "weight 6 local peak";}
if(l===10)min10=Math.min(min10,size);if(l!==8)return;min8=Math.min(min8,size);
let z=b|(v<<16);if(seen.has(z))return;for(let t of W)seen.add(F.reduce((j,x)=>j|(1<<(t^x)),0));reps.push(F);return;}
for(let j=i;j<=16-k;j++)go(j+1,k-1,n,b^(1<<j),v^bits[j]);}
for(let n=1;n<=5;n++)go(0,n,n,0,0);

let Flist=reps.map(F=>W.map(t=>+F.includes(t))).concat(W.filter(t=>!S.includes(t)).map(x=>W.map(t=>+S.includes(t)+2*(t===x))));
let cnt=[0,0,0,0,0,0,0],sample=null;
for(let F of Flist){let shifts=W.map(t=>W.map(i=>F[i^t])), Hbig=W.map(t=>S.reduce((j,x)=>j+F[t^x],0)/2);for(let b=1;b<32;b++){let H=W.map(t=>+S.includes(t)+ +S.includes(t^b)),pair=W.filter(t=>t<(t^b));let y=H.slice();function go(j,n,R1){if(!n){cnt[0]++;let I=pair.filter(t=>y[t]===0&&y[t^b]===0);let base=Hbig.map((v,t)=>v+2*R1.filter(x=>x===t||x===(t^b)).length);if(base.some(v=>v>5))return;
function goU(j,n,Q){if(!n){cnt[1]++;let big=W.filter(t=>Q[t]>2);if(big.length>6)return;cnt[2]++;for(let h of W){if(big.some(t=>!S.includes(t^h)))continue;if(Q.some((v,t)=>v>5||(v>2&&!S.includes(t^h))))continue;cnt[3]++;for(let a of S){if(Q[a^h]>3)continue;cnt[4]++;sample??=[F,b,R1,Q.slice(),a,h];}}return;}
for(let k=j;k<=I.length-n;k++)for(let v of [I[k],I[k]^b]){if(W.some(t=>Q[t]+shifts[v][t]>5))continue;for(let t of W)Q[t]+=shifts[v][t];goU(k+1,n-1,Q);for(let t of W)Q[t]-=shifts[v][t];}}
goU(0,5,base);return;}for(let v=j;v<32;v++){let s=shifts[v];if(W.some(i=>y[i]+s[i]>2))continue;for(let i of W)y[i]+=s[i];if(pair.filter(t=>y[t]===0&&y[t^b]===0).length>=5)go(v,n-1,[...R1,v]);for(let i of W)y[i]-=s[i];}}go(0,3,[]);}}
return {cnt,sample};})();const assert=require("node:assert/strict");assert.deepEqual(out,{cnt:[35010,1638720,0,0,0,0,0],sample:null});console.log(JSON.stringify(out));
