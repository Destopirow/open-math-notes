const F=[1,1,2,6,24,120,720,5040,40320,362880],pc=Array.from({length:1024},(_,i)=>i.toString(2).replaceAll('0','').length);
const root="0213041", Q=["01234567","501234678","050505"], cut=3, masks=Array(10).fill(0);
for(let i=0;i<root.length;i++)masks[+root[i]]|=1<<i;
function step(S,d){let x=S| masks[d];return x&~(x-((S<<1)|1));}
const D=Array.from({length:10},()=>new Map),L=[];function add(i,m,S){let key=(m<<7)|S, v=D[i].get(key);if(!v){v={id:L.length,k:i,m,S,acc:!(m>>i&1),e:[]};D[i].set(key,v);L.push(v);}return v;}
add(0,0,0);for(let i=0;i<9;i++)for(let v of D[i].values())for(let d=0;d<10;d++)if(!(v.m>>d&1))v.e.push([d,add(i+1,v.m|1<<d,step(v.S,d))]);
const inc=(v,d,q,r)=> (d===+q[v.k]?1:0)+(d===+r[v.k]?16:0);
function addM(M,key,n){M.set(key,(M.get(key)||0)+n);}
function forward(q,r){
 let B=new Map([[0,new Map([[0,1]])]]),H=new Map,c=0;
 for(let v of L){let A=B.get(v.id);if(!A)continue;c+=A.size;
 if(v.acc)for(let [z,n]of A)addM(H,(10*pc[v.S]+v.k)*65536+z,n);
 for(let [d,u]of v.e){if(!B.has(u.id))B.set(u.id,new Map);let Z=B.get(u.id),del=inc(v,d,q,r)<<(v.k<cut?0:8);for(let [z,n]of A)addM(Z,z+del,n);}}
 return [H,c];}
function separator(q,r){
 let B=new Map([[0,new Map([[0,1]])]]),E=new Map,H=new Map,cLeft=0,cRight=0,J=0;
 for(let v of L){if(v.k>cut)break;let A=B.get(v.id);if(!A)continue;cLeft+=A.size;
 if(v.k===cut)continue;if(v.acc)for(let [z,n]of A)addM(H,(10*pc[v.S]+v.k)*65536+z,n);
 for(let[d,u]of v.e){if(!B.has(u.id))B.set(u.id,new Map);let Z=B.get(u.id),del=inc(v,d,q,r);for(let[z,n]of A)addM(Z,z+del,n);}}
 for(let i=L.length-1;i>=0&&L[i].k>=cut;i--){let v=L[i],Z=new Map;
 if(v.acc)Z.set((10*pc[v.S]+v.k)*256,1);
 for(let [d,u]of v.e){let del=inc(v,d,q,r);for(let [key,n]of E.get(u.id))addM(Z,key+del,n);}
 E.set(v.id,Z);cRight+=Z.size;}
 for(let v of D[cut].values())for(let [f,n]of B.get(v.id))for(let [g,m]of E.get(v.id)){addM(H,g*256+f,n*m);J++;}
 return [H,cLeft,cRight,J];}
let A=[];for(let j=1;j<Q.length;j++){let [f,u]=forward(Q[0],Q[j]),[g,v,w,z]=separator(Q[0],Q[j]);if(f.size!==g.size||[...f].some(([i,n])=>n!==g.get(i)))throw Error("hist");A.push(g);console.log({plan:j,forward:u,left:v,right:w,join:z,rows:g.size,worlds:[...g.values()].reduce((s,n)=>s+n,0)});}
let first=new Map,roots=new Map, tails=A.map(()=>new Map),S=(a,b)=>Math.max(0,(b+1)*a[1]-a[0]);
function x(M,i,n,w){let a=M.get(i)||[0,0];a[0]+=n*w;a[1]=Math.max(a[1],w);M.set(i,a);}
for(let j=0;j<A.length;j++)for(let [i,n]of A[j]){let kr=Math.floor(i/65536),z=i%65536,k=kr%10,r=Math.floor(kr/10),l=z&15,h=z>>8&15, l2=z>>4&15,h2=z>>12&15, w=F[9-k],a=r*256+16*l+h,b=a*256+16*l2+h2;if(!j){x(roots,r,n,w);x(first,a,n,w);}x(tails[j],b,n,w);}
const cont=tails.map((T,j)=>{let M=new Map;for(let [b,a]of T)addM(M,Math.floor(b/256),S(a,7));return M;});
const Plan=new Map;let no=0,yes=0,rows=[];for(let [r,a]of roots){let s=S(a,9),u=0,v=0;for(let [k,b]of first)if(Math.floor(k/256)===r){u+=S(b,8);v+=Math.max(S(b,8),...cont.map(M=>M.get(k)||0));}Plan.set(r,s>=v?null:new Map([...first].filter(([k,b])=>Math.floor(k/256)===r).map(([k,b])=>{let C=cont.map(M=>M.get(k)||0),g=C[0]>=C[1]?0:1;return[k%256,C[g]>S(b,8)?g+1:0];})));no+=Math.max(s,u);yes+=Math.max(s,v);rows.push([r,s,u,v]);}console.log({no,yes,rows});
let replay=new Map;function direct(t,m){let k=t.length;if(!(m>>k&1)){
let dp=Array(root.length+1).fill(0);for(let d of t){let p=0;for(let i=1;i<=root.length;i++){let b=dp[i];dp[i]=d===root[i-1]?p+1:Math.max(dp[i-1],dp[i]);p=b;}}
let r=dp.at(-1),q=Plan.get(r),fee=1,key=''+r;
function G(q){let a=0,b=0;for(let i=0;i<q.length;i++)if(t[i]===q[i]){if(i<cut)a++;else b++;}return 16*a+b;}
if(q){fee++;let z=G(Q[0]);key+=':'+z;let j=q.get(z);if(j){fee++;key+=':'+G(Q[j]);}}
let w=F[9-k],a=replay.get(key)||[0,0,'',10-fee];if(a[3]!==10-fee)throw Error('fee');a[0]+=w;if(w>a[1]){a[1]=w;a[2]=t;}replay.set(key,a);}
if(k<9)for(let d=0;d<10;d++)if(!(m>>d&1))direct(t+d,m|1<<d);
}direct('',0);let r=0,penalty=0,leaves=0;
for(let [W,c,t,b]of replay.values())if((b+1)*c>W){r+=(b+1)*c-W;penalty+=W-c;leaves++;}
if(r!==yes)throw Error('literal replay');console.log({replay:r,leaves,penalty});