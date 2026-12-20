'use strict';
const F=[1,1,2,6,24,120,720,5040,40320,362880];
const G=[2,3,4,5],plain=[0,6,7,8,9],pop=m=>m.toString(2).replaceAll('0','').length;
let best=Infinity,win=null,count=0;
for(let M=0;M<16;M++){let T=G.filter((_,i)=>M>>i&1),a=3-T.length;if(a<0)continue;
 const B=T.concat(plain.slice(0,a)),mask=B.reduce((s,d)=>s|1<<d,0),A=[...Array(10).keys()].filter(x=>x!==1&&!B.includes(x)),all=[...Array(10).keys()];
 let fam=[];
 for(let z=0;z<1024;z++){const k=pop(z),j=pop(z&~mask);if(k>=2&&k<=5&&j&&!(z>>k&1))fam.push([z,F[k]*F[9-k]/F[j]]);}
 function selected(P,f){if(P.length===4){f(P);return}let seen0=false;for(let x of A)if(!P.includes(x)){if(x<2||x>5){if(seen0)continue;seen0=true;}selected([...P,x],f);}}
 function coeff(v,l,next,f){if(v.length===4){f(v,l);return}for(let h=next;h<=l;h++)coeff([...v,h],l-h,h+1,f);}
 coeff([],9,0,(v,left)=>selected([],A0=>{
  const hit=Array(10).fill(false),z=Array(10).fill(0);for(let i=0;i<4;i++){hit[v[i]]=true;z[A0[i]]=v[i];}
  const rest=all.filter(x=>!A0.includes(x));function go(i,l){if(i===rest.length){count++;let E=0;for(let [z0,w]of fam){let s=0;for(let m=z0;m;m&=m-1)s+=z[31-Math.clz32(m&-m)];if(hit[s]){E+=w;if(E>=best)return;}}if(E<best){best=E;win={B,A0,v,z:[...z]};}return;}for(let n=0;n<=l;n++){z[rest[i]]=n;go(i+1,l-n);}}
  go(0,left);
 }));
}
console.log(JSON.stringify({best,win,count}));
