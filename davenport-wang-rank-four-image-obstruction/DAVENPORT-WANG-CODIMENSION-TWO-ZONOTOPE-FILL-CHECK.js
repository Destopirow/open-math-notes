// Standalone finite certificate. node DAVENPORT-WANG-CODIMENSION-TWO-ZONOTOPE-FILL-CHECK.js
const A=[3,3,3,2,2,2,2], pairs=[];
const E=[1,0,0,0,0];
const Hs=[[0,1,2,0,-2],[0,1,0,-1,0],[0,-1,-1,-1,2]];
const dots=(v)=>[...v,v[1]+v[2]+v[3]+v[4],v[3]+v[4]];
function unscale(v) {
 let [x,a,b,c,e]=v, h5=e,h4=c/2,h3=(b-e)/2,h2=(a-e)/2,h1=(x-2*h2-4*h3-2*h4-5*e)/6;
 let h=[h1,h2,h3,h4,h5];return h.every(Number.isInteger)?h:null;
}
function scale([a,b,c,d,e]){return dots([6*a+2*b+4*c+2*d+5*e,2*b+e,2*c+e,2*d,e])}
function mnWidth(q, alpha) {return q.reduce((s,v,i)=>s+alpha[i]*Math.abs(v),0)-2*Math.max(...q.map(Math.abs))}
function enumWidth(cap,which){
 let out=[]; const rec=(v)=>{if(v.length===5){let y=dots(v),k=unscale(v),q=which?y.slice(1):y;
 if(k&&q.find(x=>x)>0&&mnWidth(q,which?A.slice(1):A)<cap)out.push(k);return;}
 let max=cap-1;
 for(let a=(which&&v.length===0?0:-max);a<=max;a++){if(v.length===3&&a%2)continue;rec([...v,a]);}
 };rec([]);return out.sort();
}
let all=enumWidth(12,false),res=enumWidth(6,true),expected=[E,...Hs].sort();
if(JSON.stringify(all)!==JSON.stringify(expected)||JSON.stringify(res)!==JSON.stringify([[1,1,1,1,-2]]))throw Error(JSON.stringify({all,res,expected}));
function planeE(h,k){return [1,2,3,4].every(i=>h[1]*k[i]===h[i]*k[1])}
for(let h of Hs)for(let u=0;u<7;u++){
 let B=A.map((a,i)=>a-2*(i===u)), H=scale(h), j=H.findIndex((a,i)=>i<5&&Math.abs(a)===2&&B[i]>=2);
 if(j<0)throw Error('j');
 let I=[0,1,2,3,4];if(B[3]===0)I[3]=6;if(B[4]===0)I[4]=6;I=I.filter(i=>i!==j);let K=[],count=0;
 function rec(n,z){
 if(n===I.length){
  let V=K.slice();if(B[3]===0)V[3]=V[6]-V[4];if(B[4]===0)V[4]=V[6]-V[3];V=dots(V.slice(0,5));let k=unscale(V);
  if(!k||planeE(h,k))return;
  let S=0;for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)S+=B[i]*B[j]*Math.abs(H[i]*V[j]-H[j]*V[i]);
  if(S<=75)throw Error(JSON.stringify({h,u,V,k,S}));count++;return;
 }
 let i=I[n], max=Math.floor((75+Math.abs(H[i])*B[i]*B[j])/(2*B[i]*B[j]));
 for(let a=-max;a<=max;a++){
  let t=z+B[i]*B[j]*Math.abs(H[j]*a-H[i]*K[j]);if(t>75)continue;
  K[i]=a;rec(n+1,t);
 }
 }
 for(let a of [0,1]){K[j]=a;rec(0,0)}pairs.push([h,u,count]);
}
console.log(JSON.stringify({all,res,pairs}));