const F=[1,1,2,6,24,120,720,5040,40320,362880];const Bs=['01589','02469'];const maps=Bs.map(()=>new Map), t=[];let n=0,W=0;function add(m){let k=t.length;if(!(m>>k&1)){let w=F[9-k];++n;W+=w;Bs.forEach((B,i)=>{let key='',gap=false;for(let d of t)if(B.includes(d)){if(gap&&key)key+='.';key+=d;gap=false}else gap=true;let x=maps[i].get(key)||[0,0,0];x[0]+=w;x[1]=Math.max(x[1],w);x[2]++;maps[i].set(key,x)})}if(k<9)for(let d=0;d<10;d++)if(d!==k&&!(m>>d&1)){t.push(d);add(m|1<<d);t.pop()}}add(0);for(let i=0;i<2;i++){let M=maps[i],B=Bs[i],D=new Map,P=new Map,rows=[];for(let[z,[w,c]]of M){let key=z.split('.').filter(u=>u.length>1).sort().join('.'),p=z.replaceAll('.','');if(!D.has(key))D.set(key,D.size);if(!P.has(p))P.set(p,P.size);rows.push([P.get(p),D.get(key),w,c]);}let R=[];
function lcs(q,p){let x=0;for(let d of q){let m=0;for(let j=0;j<p.length;j++)if(p[j]===d)m|=1<<j;let z=m|x;x=z&~(z-((x<<1)|1));}let n=0;while(x){n++;x&=x-1;}return n;}
function test(q){
let labels=[...P.keys()].map(p=>lcs(q,p)),n=D.size,tot=new Int32Array(n*6),peak=new Int32Array(n*6),W1=new Int32Array(6),C1=new Int32Array(6),tail=new Int32Array(6);
for(let[p,d,w,c]of rows){let r=labels[p],k=r*n+d;tot[k]+=w;peak[k]=Math.max(peak[k],c);W1[r]+=w;C1[r]=Math.max(C1[r],c);}
let b=q.length===9?7:8;
for(let r=0;r<=5;r++)for(let d=0;d<n;d++)tail[r]+=Math.max(0,b*peak[r*n+d]-tot[r*n+d]);
let v=9*(3628800-W);
for(let r=0;r<=5;r++)v+=Math.max(tail[r],(b+1)*C1[r]-W1[r]);
R.push([v,q]);}
function gen(q){if(q)test(q);if(q.length<5)for(let d of B)if(!q.includes(d))gen(q+d);}
gen("");R.sort((a,b)=>b[0]-a[0]);console.log(B,R.length,R.slice(0,5));}
