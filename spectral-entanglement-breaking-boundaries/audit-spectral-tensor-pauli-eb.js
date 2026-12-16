// Node.js. Exact counting and inequality checks, with no packages.
const assert=require("node:assert/strict");
const q=390n,X=[100n,120n,140n],Y=[110n,132n,154n];
const Ps=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const sign=(p)=>p.reduce((s,z,i)=>s*p.slice(i+1).reduce((t,w)=>w<z?-t:t,1),1);
const A=[];
for(let b=0;b<8;b++)for(const p of Ps){
 const z=X.map((x,i)=>b>>i&1?Y[i]:x),sigma=[0,1,2].reduce((s,i)=>b>>i&1?-s:s,1)*sign(p);
 const probs=[q+z[0]+z[1]+z[2],...z.map((x,i)=>q+x-z[(i+1)%3]-z[(i+2)%3])];
 assert.ok(probs.every(v=>v>0n));assert.equal(probs.reduce((a,b)=>a+b,0n),4n*q);
 const loops=z.reduce((a,v,i)=>a*v**BigInt(2-p[i]),1n);
 const fullEB=z.reduce((a,b)=>a+b,0n)<=q;
 A.push({z,sigma,loops,fullEB});
}
for(let b=0;b<8;b++)for(let j=0;j<6;j++){
 const x=A[6*b+j],i=Ps[j].indexOf(2),y=A[6*(b^(1<<i))+j];
 assert.equal(x.loops,y.loops);assert.equal(x.sigma,-y.sigma);
}
const counts=[0n,0n],entBreaking=[0n,0n];
for(const a of A){const j=a.sigma>0?0:1;counts[j]+=a.loops;if(a.fullEB)entBreaking[j]+=a.loops;}
assert.equal(counts[0],counts[1]);assert.equal(entBreaking[1]-entBreaking[0],21296n);
let checked=0;
for(let n=1;n<=8;n++){
 const parts=A.map(a=>{
  const H=[1n,...Array(8).fill(0n)];
  for(const x of a.z){const z=x**BigInt(n);for(let k=1;k<=8;k++)H[k]+=z*H[k-1];}
  return {H,weight:BigInt(a.sigma)*a.loops**BigInt(n)};
 });
 for(let u=0;u<=8;u++)for(let v=u;v<=8;v++){
  assert.equal(parts.reduce((z,{H,weight})=>z+weight*H[u]*H[v],0n),0n);checked++;
 }
}
console.log("positive/negative total",counts.map(String).join("/"),"EB",entBreaking.map(String).join("/"),"tests",checked);
function exactChecks(N,D,T){
 const [a,b,c,h]=T, sq=x=>x*x;
 // Strict CP for special singular values of block [[a,h],[0,b]], third c.
 assert.ok(D>c && sq(a+b)+sq(h)<sq(D+c) && sq(a-b)+sq(h)<sq(D-c));
 assert.ok(D>c && sq(a+b)<sq(D+c) && sq(a-b)<sq(D-c));
 const pp={a:1n,b:1n,c:1n,h:0n,p:1n};
 function check(k,Tprev){
  const {a,b,c,h,p}=Tprev;
  const diag=a+b+c<=p, upper=c<=p && sq(a+b)+sq(h)<=sq(p-c);
  assert.equal(diag,k>=N);assert.equal(upper,k>=N+1);
 }
 check(0,pp);
 for(let k=1;k<=N+1;k++){
  pp.h=a*pp.h+h*pp.b;pp.a*=a;pp.b*=b;pp.c*=c;pp.p*=D;check(k,pp);
 }
}
exactChecks(1,100n,[29n,30n,31n,40n]);
for(let N=1;N<=12;N++){
 // Floating point proposes rational samples only; all acceptance is by exact inequalities.
 const den=10**12,t=3**(-1/N), h=(1-t)/(2*(N+1)), a=Math.floor(den*t)-10;
 exactChecks(N,BigInt(den),[a-1,a,a+1,Math.floor(h*den)].map(BigInt));
}
console.log("exact adjacent-index tests N=1,...,12 plus the simple N=1 sample.");
