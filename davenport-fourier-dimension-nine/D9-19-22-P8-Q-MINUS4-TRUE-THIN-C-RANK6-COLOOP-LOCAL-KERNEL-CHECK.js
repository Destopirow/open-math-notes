"use strict";const out=(function(){
const T0=[[0,1,2,3,4,8,16],[0,1,2,4,8,15,16]], all=[];
const pop=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return ((x+(x>>>4)&0x0F0F0F0F)*0x01010101)>>>24};
for(let A of T0){let shift=Array.from({length:32},(_,i)=>A.reduce((s,j)=>s^(1<<(i^j)),0)),cnt={},pats={};function f(i,k,n,b,v){if(!k){let m=pop(v),l=n+m;if(l<=10&&m>=n){let id=n+":"+m;cnt[id]=(cnt[id]??0)+1;(pats[id]??=[]).push([b>>>0,v>>>0])}return}for(let j=i;j<=32-k;j++)f(j+1,k-1,n,b^(1<<j),v^shift[j])}for(let k=1;k<=5;k++)f(0,k,k,0,0);all.push({cnt,pats})}return all;})();
const assert=require("node:assert/strict");assert.deepEqual(out.map(r=>r.cnt),[{"1:7":32,"2:6":48,"4:4":72},{"1:7":32,"4:4":120}]);console.log(JSON.stringify(out.map(r=>r.cnt)));
