function independent(fixtures){
const F=[1];for(let i=1;i<=9;i++)F.push(i*F.at(-1));const sum=(m,k,v)=>m.set(k,(m.get(k)||0)+v),pop=x=>{let n=0;for(;x;x&=x-1)n++;return n},bins=(n,k)=>k>n?0:F[n]/F[k]/F[n-k];
function assign(k,n,forbid,words,cuts,ys){let D=new Map([[0,new Map([[0,1]])]]);for(let i=0;i<k;i++){let E=new Map;for(let [mask,h] of D)for(let d=0;d<n;d++)if(d!==forbid&&!(mask>>d&1)){let m=mask|1<<d;if(!E.has(m))E.set(m,new Map);let H=E.get(m),z=0;for(let j=0;j<words.length;j++)if(words[j][i]===d)z+=10**(2*j+(i>=cuts[j]?1:0));for(let [l,v] of h)sum(H,l+z,v)}D=E}let out=new Map;for(let [mask,h] of D){let z=ys?pop(mask&ys)*10**(2*words.length):0;for(let [l,v] of h)sum(out,l+z,v)}return out}
let oriented=[];
for(let f of fixtures){let N=f.N,v=f.v,q=[...f.q1].map(Number),r=[...f.q2].map(Number),J=assign(N,N,-1,[q,r],[f.cut,f.cut],0),H=Array(N+1).fill(0);
for(let [l,c] of J){let t=String(l).split("").reduce((s,x)=>s+Number(x),0);H[t]+=c}let R=Array(v+1).fill(0);
let A=new Map([[0,1]]);for(let e of f.E){let B=new Map(A);for(let [mask,c] of A)for(let u of e)if(!(mask>>u&1))sum(B,mask|1<<u,c);A=B}for(let [mask,c] of A)R[pop(mask)]+=c;
let fact=R.map((x,j)=>H.reduce((s,c,h)=>s+bins(h,j)*c,0)/F[N-j]);if(fact.some((x,i)=>x!==R[i])||H.some((x,i)=>String(x)!==f.hist[i])||R.some((x,i)=>String(x)!==f.rook[i])||J.size!==f.labels)throw Error("oriented");
let neigh=Array(v).fill(0);for(let [a,b] of f.E){neigh[a]|=1<<b;neigh[b]|=1<<a}
function match(mask){if(!mask)return [1];let a=mask&-mask,i=31-Math.clz32(a);let p=match(mask^a);for(let j=0;j<v;j++)if(neigh[i]&mask&1<<j){let q=match(mask^a^(1<<j));for(let z=0;z<q.length;z++)p[z+1]=(p[z+1]||0)+q[z]}return p}
let M=match((1<<v)-1),rec=[];for(let j=0;j<M.length;j++){let x=R[2*j];for(let h=0;h<j;h++)x-=(-1)**h*rec[h]*bins(v-2*h,2*j-2*h)*3**(2*j-2*h);rec.push((-1)**j*x)}
if(M.some((x,i)=>x!==rec[i]||String(x)!==f.M[i]))throw Error("M");let mult=[q,r].map(w=>Math.max(...Array.from({length:v},(_,i)=>w.filter(d=>d===i).length)));if(mult.some(x=>x>2))throw Error("multiplicity");oriented.push({N,labels:J.size,H,R,M,rec,mult})}
const words=["012345678","000111222","999899988"].map(w=>[...w].map(Number)),cuts=[4,5,4],Ymask=[1,3,5,7,9].reduce((s,x)=>s|1<<x,0);
const mixed=[];for(let k=0;k<=9;k++){let J=assign(k,10,k,words,cuts,Ymask),ct=[...J.values()].reduce((a,b)=>a+b,0),h=Object.fromEntries([...J].map(([l,c])=>[l,c*F[9-k]]));mixed.push({k,ct,labels:J.size,raw:ct*F[9-k],hist:h})}
return {oriented,mixed}
}
function verifyZero(fixtures,ind){
const F=[1n];for(let n=1;n<=18;n++)F.push(F.at(-1)*BigInt(n));
function rising(p,d){let z=1n;for(let i=1;i<=d;i++)z*=BigInt(p+i);return z}
let out=[];for(let i=0;i<fixtures.length;i++){let f=fixtures[i],m=f.m,R=ind.oriented[i].R.map(BigInt);while(R.length<m+1)R.push(0n);let Z=[];for(let p=0;p<=m;p++){let z=R.reduce((a,r,j)=>a+(-1n)**BigInt(j)*r*F[m+p-j],0n);if(String(z)!==f.Z[p]||z<=0n)throw Error("zero count");Z.push(z)}
let y=Z.map((z,p)=>z/F[p]),rec=[];
for(let d=m;d>=0;d--){let b=y.slice(0,d+1);while(b.length>1)b=b.slice(1).map((v,i)=>v-b[i]);if(b[0]%F[d])throw Error("triangular");let c=b[0]/F[d],j=m-d;rec[j]=c*(-1n)**BigInt(j);for(let p=0;p<=m;p++)y[p]-=c*rising(p,d)}
if(y.some(x=>x!==0n)||rec.some((x,j)=>x!==R[j]||String(x)!==f.R[j]))throw Error("recovery");out.push({m,Z:Z.map(String),R:rec.map(String),M:ind.oriented[i].M})}return out}

const fs=require("fs"),path=require("path"),read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8"));
const R=independent(read("ORIENTED-RESULTS.json"));const Z=verifyZero(read("ZERO-RESULTS.json"),R);console.log(JSON.stringify({independent:R,zero:Z},null,2));
