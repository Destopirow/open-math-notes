'use strict';

const J=[0,1,2,3], chi=x=>1-2*((x^(x>>1))&1),X=J.map(a=>J.map(b=>chi(a&b)),),T={};
const wOK=w=>Number.isInteger(w)&&w>=0&&w<=36&&![0,1,2,32,35,36].includes(w);
for(let p=-8;p<=8;p+=2){let rec={};
for(let c=-9;c<=9;c+=2)for(let u=-8;u<=8;u+=2)for(let v=-8;v<=8;v+=2){
 let row=[6,c,u,v],z=(p*p+24*p+row.reduce((s,x)=>s+x*x,0)-37)/6;
 if(z%2||Math.abs(z)>6)continue;
 if(J.some(t=>{let q=row.reduce((s,x,i)=>s+x*chi(i&t),0);return !wOK((253-p*p-4*p*q-q*q)/12)}))continue;
 if(J.slice(1).some(t=>{let [i,j]=[1,2,3].filter(i=>i!==t),k=((2*p+6)*row[t]+row[i]*row[j])/3;return k%2||Math.abs(k)>(t===1?14:8)}))continue;
 (rec[[z,u,v].join(',')]??=[]).push(c);
}T[p]=rec;}
const allowed={4:[],6:[]};for(let p=-8;p<=0;p+=2)for(let z of [4,6])if(Object.keys(T[p]).some(key=>Number(key.split(',')[0])===z))allowed[z].push(p);
if(JSON.stringify(allowed)!=='{"4":[-2,0],"6":[-2]}')throw Error(JSON.stringify(allowed));console.log(JSON.stringify(allowed));
const typeCounts={A:0,B:0,C:0};
for(let [key,cs] of Object.entries(T[-2])){let [z,u,v]=key.split(',').map(Number);if(z!==6)continue;for(let c of cs){
let kind=Math.abs(c)===9&&u===0&&v===0?'A':Math.abs(c)===3&&Math.abs(u)===6&&Math.abs(v)===6&&c*u*v<0?'B':Math.abs(c)===1&&Math.min(Math.abs(u),Math.abs(v))===4&&Math.max(Math.abs(u),Math.abs(v))===8&&c*u*v<0?'C':null;
if(!kind)throw Error([c,u,v]);typeCounts[kind]++;
}}
if(JSON.stringify(typeCounts)!=='{"A":2,"B":4,"C":8}')throw Error(JSON.stringify(typeCounts));console.log(JSON.stringify(typeCounts));
const other={D:0,E:0};
for(let [key,cs] of Object.entries(T[-2])){let [z,u,v]=key.split(',').map(Number);if(z!==4)continue;for(let c of cs){
let kind=Math.abs(c)===7&&Math.min(Math.abs(u),Math.abs(v))===2&&Math.max(Math.abs(u),Math.abs(v))===4&&c*u*v<0?'D':Math.abs(c)===1&&Math.min(Math.abs(u),Math.abs(v))===2&&Math.max(Math.abs(u),Math.abs(v))===8&&c*u*v>0?'E':null;
if(!kind)throw Error([c,u,v]);other[kind]++;
}}
if(JSON.stringify(other)!=='{"D":8,"E":8}')throw Error(JSON.stringify(other));console.log(JSON.stringify(other));