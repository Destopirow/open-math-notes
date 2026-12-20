
'use strict';
function explicit(t,rootPaid=false){
 let b=rootPaid?9:10,p=rootPaid?512:0;
 function ask(m,q){let a=q.length;b=Math.max(0,b-1-(p>>a&1));p|=1<<a;
 if(m==='Y')return [...q].reduce((z,x)=>z+t.includes(x),0);
 if(m==='L'){let i=q.indexOf(t[0]);return i>=0&&q.indexOf(t[1],i+1)>=0?2:1;}
 throw Error('mode');}
 if(!rootPaid&&ask('Y','012345678')!==1)throw Error('parent');
 let r=ask('Y','56788999'),g;
 if(r===0)g='0234'[ask('Y','233444')];
 else if(r===1)g='567'[ask('Y','677')];
 else if(r===2)g='8';
 else {
 let x=r===3?'0134'[ask('Y','133444')]:r===4?'567'[ask('Y','677')]:r===5?'8':null;
 if(x===null)throw Error('type');
 g=ask('L','9'+x)===2?'9'+x:x+'9';
 }
 if(g!==t)throw Error("wrong generated explicit route on "+t);
 return [(t.length===1?40320:5040)*b,0,b];
}
const T=[...'02345678'];for(let d of '01345678')T.push('9'+d,d+'9');
let z=0,H={};for(let t of T){let [w,c,b]=explicit(t);z+=w;H[b]=(H[b]??0)+1;}
if(z!==2792160)throw Error('explicit score');
console.log(JSON.stringify({z,H,n:T.length,truth:'explicit six-label policy'}));
