"use strict";
const assert=require("node:assert/strict");
function* cp(s,n,a=[]){if(n===1){yield [...a,s];return;}for(let i=0;i<=s;i++)yield*cp(s-i,n-1,[...a,i]);}
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function run(F,k,sift){const N=F.length,V=[...Array(N).keys()],sz=128/N,W=(a,j)=>a.reduce((z,x,i)=>z+((pc(i&j)%2)?-x:x),0),conv=(a,b,t)=>a.reduce((z,x,i)=>z+x*b[i^t],0),out=[0,0,0,0],tail=[];
for(const U of cp(8,N)){const R=U.map((v,t)=>v+3*(t===0));if(sift&&V.slice(1).some(l=>(W(F,l)%3===0)!==(W(R,l)%3===0)))continue;
out[0]++;const M=V.map(t=>conv(F,R,t));for(const D of cp(3,N))for(let hit=Math.max(0,k-4);hit<=D[0];hit++){
// Exact physical E=D+(2k-2hit)delta0+2J, J mass 4-k+hit; V may carry its own units.
const base=V.map(t=>{const r=sz+D[t]+3*(k-hit)*(t===0)-M[t];return r+3*Math.max(0,Math.ceil(-r/3))});
const rem=11-base.reduce((a,b)=>a+b);if(rem<0||rem%3)continue;
for(const slack of cp(rem/3,N)){const Z=base.map((x,t)=>x+3*slack[t]),J=V.map(t=>(Z[t]-sz-D[t]-3*(k-hit)*(t===0)+M[t])/3),E=V.map(t=>D[t]+(2*k-2*hit)*(t===0)+2*J[t]);assert.equal(E.reduce((a,b)=>a+b),11);assert.equal(J.reduce((a,b)=>a+b),4-k+hit);out[1]++;
const X=V.map(t=>(conv(U,Z,t)+6*D[t]+F[t]+2*conv(U,D,t)+12*Z[t]-2*sz)/3);
if(X.some(x=>x<0||x%1))continue;out[2]++;
const K=V.map(t=>(conv(U,U,t)+conv(Z,Z,t)+conv(F,F,t)+conv(D,D,t)+37*(t===0)+24*U[t]+4*conv(Z,D,t)-4*sz-37*(t===0))/6);
if(K.some(x=>x<0||x%1))continue;out[3]++;tail.push({F,U,V:Z,D,hit,J,E,X,K});
}}}
return {out,tail};}
const reps8=[[0,1,2,4],[1,1,2,4],[1,2,3,4],[1,2,4,7]].map(B=>[...Array(8).keys()].map(t=>4*(t===0)+2*B.filter(x=>x===t).length));
const reps4=[[0,1,2],[1,1,2],[1,2,3]].map(B=>[...Array(4).keys()].map(t=>6*(t===0)+2*B.filter(x=>x===t).length));
let a=run([8,2,2,0],4,false),b=reps8.map(F=>run(F,4,true)),c=reps4.map(F=>run(F,6,true)),d=run([10,2],6,false);
assert.deepEqual(a.out,[165,189,0,0]);assert.deepEqual(b.map(x=>x.out),[[112,0,0,0],[80,2,0,0],[64,0,0,0],[736,0,0,0]]);
assert.deepEqual(c.map(x=>x.out),[[56,0,0,0],[16,1,0,0],[56,0,0,0]]);
assert.deepEqual(d,{out:[9,7,1,1],tail:[{F:[10,2],U:[3,5],V:[6,5],D:[3,0],hit:3,J:[0,1],E:[9,2],X:[11,3],K:[16,9]}]});
const anti=[];
for(const S of [[0],[0,1,2],[0,1,2,3,4],[0,1,2,4,8]]){let bins={};for(let signs=0;signs<2**S.length;signs++){let z=0;for(let u=0;u<32;u++){let w=S.reduce((t,v,i)=>t+((-1)**((pc(v&u)+(signs>>i&1))&1)),0);if(w%3)z++;}bins[z]=(bins[z]??0)+1;}anti.push(bins);}
assert.deepEqual(anti,[{32:2},{24:8},{16:16,28:16},{22:32}]);console.log(JSON.stringify({a,b,c,d,anti}));