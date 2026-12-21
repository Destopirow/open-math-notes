"use strict";
const W=Array.from({length:64},(_,i)=>i), Cs=[[0,1,2,3,4,8,16,32],[0,1,2,4,8,15,16,32],[0,1,2,4,8,16,32,63]];
const SM=Cs.map(C=>{let seen=new Set(),reps=[];for(let a=1;a<64;a++)for(let b=a+1;b<64;b++)for(let c=b+1;c<64;c++){let F=[0,a,b,c],key=F.join(",");if(seen.has(key))continue;for(let t of F)seen.add(F.map(x=>x^t).sort((a,b)=>a-b).join(","));let Y=W.map(t=>C.filter(x=>F.includes(x^t)).length),A=W.filter(t=>Y[t]%2);if(A.length!==8||Y.some(v=>v>(v%2?5:2)))continue;let B=Y.map(x=>(3*(x%2)-x)/2);reps.push([F,Y,A,B]);}return reps;});
const kernel=(function(){
const T0=[[0,1,2,3,4,8,16],[0,1,2,4,8,15,16]], all=[];
const pop=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return ((x+(x>>>4)&0x0F0F0F0F)*0x01010101)>>>24};
for(let A of T0){let shift=Array.from({length:32},(_,i)=>A.reduce((s,j)=>s^(1<<(i^j)),0)),cnt={},pats={};function f(i,k,n,b,v){if(!k){let m=pop(v),l=n+m;if(l<=10&&m>=n){let id=n+":"+m;cnt[id]=(cnt[id]??0)+1;(pats[id]??=[]).push([b>>>0,v>>>0])}return}for(let j=i;j<=32-k;j++)f(j+1,k-1,n,b^(1<<j),v^shift[j])}for(let k=1;k<=5;k++)f(0,k,k,0,0);all.push({cnt,pats})}return all;})();
const BIG=kernel.map(r=>Object.values(r.pats).flat().map(([p,q])=>W.filter(x=>((x<32?p:q) >>>(x&31))&1)));
const terminal=(function(SM,BIG){
const T=Array.from({length:64},(_,i)=>i), cs=[[0,1,2,3,4,8,16,32],[0,1,2,4,8,15,16,32]],out=[];
for(let i=0;i<2;i++){let C=cs[i],res=[0,0,0,0,0,0],sample=null,seen=new Set(),big=[],smalls=SM[i];for(let P of BIG[i]){let key=P.join(",");if(seen.has(key))continue;for(let t of T)seen.add(P.map(x=>x^t).sort((a,b)=>a-b).join(","));big.push(P);}
for(let Sx of smalls){let [S,Y,A,B]=Sx,V=T.map(t=>1+B[t]);for(let P of big){let H=T.map(t=>C.filter(x=>P.includes(x^t)).length/2), choices=T.filter(u=>P.every(x=>V[x^u]>0)),Ssh=choices.map(u=>S.map(x=>x^u)),Psh=choices.map(u=>P.map(x=>x^u)),low=T.map(()=>0), high=H.slice();if(choices.length<6)continue;res[0]++;
const needed=()=>{let n=0,dec=false;for(let x of high){n+=Math.max(0,Math.ceil((x-1)/3));if(x>=2&&(x-2)%3===0)dec=true;}return [n,dec]};let U=[];
function go(k,remain){if(!remain){res[1]++;for(let u of T){let su=S.map(x=>x^u),pu=P.map(x=>x^u);if(su.some(x=>low[x]===V[x]))continue;for(let x of su)low[x]++;for(let x of pu)high[x]++;let [n,dec]=needed();if(n<=2){res[2]++;if(A.some(x=>Y[x]===1&&low[x]<=V[x]-2)){res[3]++;sample??=[i,S,P,U.slice(),u,1];}}if(n-Number(dec)<=1){res[4]++;sample??=[i,S,P,U.slice(),u,2];}
for(let x of su)low[x]--;for(let x of pu)high[x]--;}return}
for(let k0=k;k0<=choices.length-remain;k0++){if(Psh[k0].some(x=>low[x]===V[x]))continue;for(let x of Psh[k0])low[x]++;for(let x of Ssh[k0])high[x]++;let n=needed()[0];if(n<=2){U.push(choices[k0]);go(k0+1,remain-1);U.pop();}for(let x of Psh[k0])low[x]--;for(let x of Ssh[k0])high[x]--;}
}go(0,6);}}
out.push([res,sample]);}return out;})(SM,BIG);
const assert=require("node:assert/strict");assert.deepEqual(SM.map(v=>v.length),[18,15,0]);assert.deepEqual(terminal,[[[162,0,0,0,0,0],null],[[240,0,0,0,0,0],null]]);
console.log(JSON.stringify({small:SM.map(v=>v.length),terminal}));
