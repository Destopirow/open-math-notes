"use strict";
const N=9,tab=[];
for(let r=2;r<=4;r++){
 let row=[];for(let w=2;w<=9;w++){
  let max=0,ones=0,e=null,exact=0,nn=0;
  function f(q){
   if(q.length<w){for(let i=0;i<r;i++)f(q+i);return;}
   for(let c=1;c<w;c++){
    const H=new Map;
    for(let i=0;i<=N-r;i++){
     let a=0,b=0;for(let j=0;j<r;j++)if(q[i+j]===String(j))i+j<c?a++:b++;
     let u=a+":"+b;H.set(u,(H.get(u)||0)+1);
    }
    let h=H.size,o=[...H.values()].filter(x=>x===1).length;
    if(h===N-r+1)exact++;
    if(h>max||(h===max&&o>ones)){max=h;ones=o;e=[q,c,[...H]];}nn++;
   }
  }f("");
  row.push({w,max,ones,e,exact,nn});
 }
 tab.push({r,row});
}
console.log(JSON.stringify(tab));