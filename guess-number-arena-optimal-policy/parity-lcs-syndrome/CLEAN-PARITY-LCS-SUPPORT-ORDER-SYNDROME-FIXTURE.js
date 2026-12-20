
'use strict';
const B='0234',D=[...Array(10).keys()],F=[1];for(let j=1;j<=9;j++)F[j]=F[j-1]*j;
function L(t,q){let H=Array(t.length+1).fill(0);for(let x of q){let p=0;for(let i=1;i<=t.length;i++){let z=H[i];H[i]=t[i-1]===x?p+1:Math.max(H[i-1],H[i]);p=z;}}return H[t.length];}
function Y(t,q){return [...q].reduce((z,d)=>z+t.includes(d),0)}
const lq=B+B.slice(0,-1).split('').reverse().join(''),LY=[[0],[1],[2],[2,3],[3,4]];
function decode(u,y){let K=[];for(let j=u%2;j<=4;j+=2)if(LY[j].includes(y))K.push(j);
 if(K.length!==1)throw Error('parity');return [K[0],(u-K[0])/2];}
let V=[];
for(let r of [5,6,7]){
 let prior=0,occ=0,ext=0,short=0,n=0,heads={};
 let yq=B+'11'+String(r).repeat(2);
 for(let k of [r,r+1]){
 function gen(t,M){if(t.length===k){if(k-(M>>1&1)!==r)return;let a=Y(t,yq),y=L(t,lq),[b,h]=decode(a,y);
  if(b!==Y(t,B)||h!==Number(k===r+1)+Number(t.includes(String(r))))throw Error('true encoding');
  if(h<0||h>2||Number(h>0)!==Number(k===r+1)||Number(h===2)!==Number(t.includes(String(r))))throw Error('type');
  const w=F[9-k];prior+=w;n++;if(b>=3)occ+=w;if(b===4||b===0)ext+=w;if(k===r)short+=w;
  let R=heads[[a,y].join('/')]??={n:0,W:0,s:[]};R.n++;R.W+=w;if(!R.s.includes(M))R.s.push(M);
  return;}
  for(let d of D)if(d!==k&&!(M>>d&1))gen(t+d,M|1<<d);
 }
 gen('',0);}
 V.push({r,yq,lq,n,prior,occ,ext,short,labels:Object.fromEntries(Object.entries(heads).map(([z,x])=>[z,[x.n,x.W,x.s.length]]))});
}
console.log(JSON.stringify(V));
