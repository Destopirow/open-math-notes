"use strict";
const W=[7,7,5,[3,3,3,[1,3,7,[1,1,2,["submit",0],["submit",7]],[2,1,8,["submit",1],["submit",8]]],[3,4,2,[1,4,7,["submit",14],["submit",15]],[4,1,7,["submit",2],[4,2,8,["submit",9],["submit",16]]]]],[24,3,7,[8,3,8,[8,1,3,["submit",3],["submit",10]],[16,1,3,["submit",4],["submit",11]]],[40,7,8,[32,3,9,[32,1,3,["submit",5],["submit",12]],[8,4,3,["submit",17],["submit",19]]],[64,3,3,[64,1,2,["submit",6],["submit",13]],[16,4,9,["submit",18],["submit",20]]]]]];
const chain="012345", names="689", neutral="7";
function lcs(q,s){const D=Array(s.length+1).fill(0);for(const x of q){let p=0;for(let i=1;i<=s.length;i++){let b=D[i];D[i]=x===s[i-1]?p+1:Math.max(D[i-1],D[i]);p=b;}}return D[s.length];}
function compile(I,J,a){let blocks=["",""],t=0;for(let i=0;i<6;i++)if(((I>>i)^(I>>(i+1)))&1)blocks[t++%2]+=chain[i];
 const marker=[...names].filter((_,j)=>J>>j&1).join(""),o=I&1;
 let q=blocks[o]+marker+blocks[1-o];if(q.length>a)throw Error('width');q+=neutral.repeat(a-q.length);
 const s=lcs(q,chain);return [q,s];}
const target=(i,j)=>chain.slice(0,i)+names[j]+chain.slice(i);
function y(q,t){return [...q].filter(x=>t.includes(x)).length;}
function pay(B,q){const w=q.length,bit=1<<(w-1);if(w<1||w>9)throw Error('width');return [Math.max(0,B[0]-1-Number(!!(B[1]&bit))),B[1]|bit];}
let actual=[];
for(let j=0;j<3;j++)for(let i=0;i<7;i++){
 const t=target(i,j);let S=W,B=[10,0];
 for(const [m,q,r] of [['Y','012345',6],['Y','6789',1],['L','012345',6]]){
  if((m==='Y'?y(q,t):lcs(q,t))!==r)throw Error('prefix');B=pay(B,q);
 }
 if(B.join()!=='6,40')throw Error('fee');
 while(S[0]!=='submit'){
  const [I,J,w,A,C]=S,[q,s]=compile(I,J,w),r=lcs(q,t);
  if(r!==s+Number(Boolean((I>>i&1)&&(J>>j&1))))throw Error('label');
  B=pay(B,q);if(!B[0])throw Error('no reward');
  S=r>s?A:C;
 }
 if(S[1]!==7*j+i)throw Error('incorrect');
 actual.push(B[0]);
}
const value=actual.reduce((a,b)=>a+b,0);if(value!==32)throw Error('total');
const U=Array.from({length:7},()=>Array(22).fill(0));
for(let b=1;b<=6;b++)for(let n=1;n<=21;n++){
 U[b][n]=Math.max(0,b+1-n);
 for(let a=1;a<n;a++)U[b][n]=Math.max(U[b][n],U[b-1][a]+U[b-1][n-a]);
}
if(U[6][21]!==value)throw Error('binary upper');
console.log(JSON.stringify({orders:actual.length,value,weight:2,raw:2*value,byTerminalBalance:actual.reduce((h,b)=>(h[b]=(h[b]??0)+1,h),{})}));