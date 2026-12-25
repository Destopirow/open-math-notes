'use strict';
const need=(x,m)=>{if(!x)throw Error(m)},gcd=(a,b)=>b?gcd(b,a%b):a;
const less=(a,b)=>a[0]*b[1]<b[0]*a[1],min=(a,b)=>less(a,b)?a:b,max=(a,b)=>less(a,b)?b:a,eq=(a,b)=>!less(a,b)&&!less(b,a),mul=(a,b)=>[a[0]*b,a[1]];
const dd=(k,a,N)=>{let x=(k*a)%N;return Math.min(x,N-x)};
function env(k,a,b,N,f,g,D){let x=[1,k],y=dd(k,a,N),z=dd(k,b,N);if(y)x=min(x,[f*N,D*y]);if(z)x=min(x,[g*N,D*z]);return x;}
let stats={fixtures:0,resonanceChecks:0,arcMax:0,redundancy:0,inactivity:0,strictGain:0,maxRatio:0,normChecks:0};
for(let N of [11,19,23,29,32,37])for(let a=1;a<N;a+=3)for(let b of [0,1,2,3,Math.floor(N/3),(2*a)%N])for(let f of [1,2])for(let g of [f,f*5,f*31]){
 let B=17,D=N*B,R=[0,1],Ra=[0,1],Rb=[0,1];for(let k=1;k<=N;k++){let e=env(k,a,b,N,f,g,D);R=max(R,e);Ra=max(Ra,env(k,a,0,N,f,g,D));Rb=max(Rb,env(k,0,b,N,f,g,D));need(!less(mul(env(3*k,a,b,N,f,g,D),3),e),'triple');stats.resonanceChecks++;}
 if(!less([2*g,D],Ra)){need(eq(R,Ra),'inactive');stats.inactivity++;}if(b===2*a%N){need(!less(mul(R,2),Ra)&&!less(Ra,R),'duplicate');stats.redundancy++;}
 if(less(R,min(Ra,Rb)))stats.strictGain++;
 // Saturating min-plus convolution: enumerate signed word cost using repeated relaxations by adding a shift only; then append nearest circle displacement.
 let s=Array(N).fill(1e9);s[0]=0;
 for(let it=0;it<N;it++){let v=s.slice();for(let x=0;x<N;x++)for(let [z,c]of [[a,f],[-a,f],[b,g],[-b,g]]){let y=(x+z+N)%N;v[y]=Math.min(v[y],s[x]+c);}s=v;}
 let w=Array.from({length:N},(_,x)=>Math.min(...s.map((c,y)=>c+B*Math.min(Math.abs(x-y),N-Math.abs(x-y)))));
 // evaluate the continuous word radius at every candidate lower-envelope crossing: half-tick physical shifts suffice because slopes ±1, integer costs.
 let W=0;for(let j=0;j<N;j++){let p=0;for(let h=0;h<=2*B;h++){let t=2*B*j+h;let d=Math.min(...s.map((c,y)=>2*c+Math.min(Math.abs(t-2*B*y),2*D-Math.abs(t-2*B*y))));p=Math.max(p,d);}need(p===w[j]+w[(j+1)%N]+B,'arc');W=Math.max(W,p);stats.arcMax++;}
 need(!less([W,D],R)&&!less(mul(R,300),[W,2*D]),'radius');stats.maxRatio=Math.max(stats.maxRatio,W*R[1]/(2*D*R[0]));stats.fixtures++;
}
// independently bracket cube root using fixed decimal prefix with certified cubing.
let D=10n**25n,lo=12599210498948731647672106n,hi=lo+1n;need(lo**3n<2n*D**3n&&hi**3n>2n*D**3n,'root bracket');
let abs=x=>x<0n?-x:x,near=(a,b)=>(2n*a+b)/(2n*b);
for(let k=1n;k<=15000n;k++){let p=near(k*lo,D),q=near(k*lo*lo,D*D);need(p===near(k*hi,D)&&q===near(k*hi*hi,D*D),'nearest');
 let x=q**3n+2n*p**3n+4n*k**3n-6n*q*p*k;need(x!==0n,'norm');
 let L1=abs(k*lo-p*D)-k,L2=abs(k*lo*lo-q*D*D)-k*(2n*lo+1n);let M=L1*D>L2?L1*D:L2;need(126n*k*M*M>D**4n,'joint bad approximation');stats.normChecks++;}
console.log(JSON.stringify(stats,null,2));