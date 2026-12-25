'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
function gcd(a,b){while(b){let r=a%b;a=b;b=r;}return a;}
function cf(a,b){let c=[];while(b){c.push(Math.floor(a/b));[a,b]=[b,a%b];}return c}
function frac(c){let a=1,b=0;for(let i=c.length-1;i>=0;i--)[a,b]=[c[i]*a+b,a];return [a,b]}
let n={fractions:0,convergents:0,grid:0,brackets:0,lower:0,cyclicTests:0,discretePhysical:0,maxPhysicalError:0};
for(let b=13;b<=151;b+=2)for(let a=1;a<b;a++){if(gcd(a,b)!==1)continue;let c=cf(a,b),pairs=c.map((_,i)=>frac(c.slice(0,i+1)));n.fractions++;
 for(let i=0;i+1<pairs.length;i++){let [p,q]=pairs[i],[P,Q]=pairs[i+1],e=Math.abs(a*q-b*p);assert(Math.abs(p*Q-P*q)===1&&e*Q<=b&&e*(q+Q)>=b,'cf');n.convergents++;
 let seen=new Set;for(let j=0;j<q;j++){seen.add(j*p%q);assert(j*e*Q<=b*q,'grid');n.grid++;}assert(seen.size===q,'perm');
 if(q<3||Q<=q)continue;let ds=[q*q,q*Q,Q*Q,Math.floor((q*q+q*Q)/2),Math.floor((q*Q+Q*Q)/2)];
 for(let d of ds){let A=pairs.reduce((z,[_,v])=>Math.min(z,1/v+v/d),Infinity),m=Math.min(1/q,Q/d);assert(A+1e-13>=m&&A<=2*m+1e-13,'bracket');assert(Math.min(1/q,b/(d*e))+1e-13>=m,'lower');n.brackets++;n.lower++;}
 }
}
// An exact circle earthmover test on signed integer arrays, centered by uniform marginal.
// For zero-total integer measure in equally spaced cells, the minimum cyclic flux L1
// is the median-centered cumulative integer flux. Check per-fiber (sum of fiber norms),
// not equality with the full joint W1.
function norm(v){let x=0,c=v.map(y=>x+=y);assert(x===0,'zero total');let s=c.slice().sort((a,b)=>a-b),m=s[Math.floor(s.length/2)];return c.reduce((z,x)=>z+Math.abs(x-m),0)}
for(let b of [17,23,31,47,59,71])for(let a=1;a<b;a+=3){if(gcd(a,b)!==1)continue;let pairs=cf(a,b).map((_,i,c)=>frac(c.slice(0,i+1)));for(let f=0;f<4;f++){let v=Array.from({length:b},(_,j)=>((j*j+7*j*f+3*a*j+f*a)%23)-11),sum=v.reduce((a,b)=>a+b,0),x=v.map(z=>b*z-sum),r=v.map((z,j)=>b*(z-v[(j-a+b)%b])),V=v.reduce((s,z)=>s+Math.abs(z),0);
 // norm(x)/b^2 and norm(r)/b^2 are exact W1 for centered and residual masses.
 for(let [_,q]of pairs){assert(2*q*norm(x)<=q*(q-1)*norm(r)+4*b*b*V,'orbit measure inequality');n.cyclicTests++;}
 }}
// Direct category likelihoods, checked by finite trigonometric quadrature
// with 101 points (degree k+2 <101), independently of Laurent code.
for(let alpha of [Math.SQRT2-1,(Math.sqrt(5)-1)/2,1/13,0.013579])for(let g of [0,1])for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=3;k<=40;k++){let tot=0;function pr(t){let x=1/3+Math.cos(2*Math.PI*t)/20,y=1/3+Math.sin(2*Math.PI*t)/20;return[x,y,1-x-y]}
 for(let z=0;z<101;z++){let t=z/101;tot+=pr(t)[i]*pr(t+g*alpha)[j]*Math.cos(2*Math.PI*k*t)/101}n.maxPhysicalError=Math.max(n.maxPhysicalError,Math.abs(tot));assert(Math.abs(tot)<1e-12,'pair Fourier');n.discretePhysical++}
console.log(JSON.stringify(n,null,2));