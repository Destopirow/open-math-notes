function audit(){
const F=[1];for(let i=1;i<=9;i++)F.push(i*F[i-1]);
let rows=[];
for(let w=1;w<=9;w++){
let y=Array(10).fill(0);function coef(p,b,max){if(p.length===9){let q=Array.from({length:10},()=>new Set());q[0].add(0);for(let a of p)for(let j=9;j>0;j--)for(let s of q[j-1])q[j].add(s+a);q.forEach((v,k)=>y[k]=Math.max(y[k],v.size));return;}for(let a=0;a<=Math.min(max,b);a++)coef([...p,a],b-a,a);}
coef([],w,w);
rows[w]=y.map((Y,k)=>{let L=Math.min(w,k)+1,G=w===1?1+ +(k>0):Math.max(...Array.from({length:w-1},(_,i)=>(1+Math.min(i+1,k))*(1+Math.max(0,Math.min(w,k)-i-1))));let R=0;
function runs(j,space){if(j>=k||j>=w){R++;return;}for(let a=0;a*(j+1)<=space;a++)runs(j+1,space-a*(j+1));}runs(1,w);
if(k===2)R=1+Math.floor((Math.sqrt(8*(w-1)+1)-1)/2);return [Y,G,L,R];});}
let ans=[];
for(let k=0;k<=9;k++){let V=new Map;for(let h=0;h<=2;h++)for(let p=0;p<1024;p+=2)for(let d=0;d<=8;d++){let v=1;if(h)for(let w=1;w<=9;w++){let b=1<<w,f=1+ +(!!(p&b));if(d>=f)v=Math.max(v,Math.max(...rows[w][k])*V.get([h-1,p|b,d-f].join()));}V.set([h,p,d].join(),v);}
let n=F[9]/F[9-k];for(let w=1;w<=9;w++)for(let z=0;z<4;z++){
let id=4*(w-1)+z,A=rows[w][k][z],hot=z===1?Math.floor(n*Math.min(k,w)/9):z===3?Math.floor(n*(w-1)*Math.max(0,k-1)/72):n,total=0;
for(let d=0;d<=8;d++){let q=V.get([2,1<<w,d].join());total+=Math.min(n,A*q,hot+q);} (ans[id]??=[]).push(total*F[9-k]);}}
return {max:Math.max(...ans.map(a=>a.reduce((s,v)=>s+v,0))),ans};}
console.log(JSON.stringify(audit()));