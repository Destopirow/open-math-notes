// Packaging only: execute the independent third-seat checker body and print its result.
const result=(()=>{
const a={"k":4,"f":4,"A0":[6,2,1,0,1,0,0,0,1,0,0,0,0,0,1,0],"A":[[6,2,1,0,1,0,0,0,1,0,0,0,0,0,1,0],[0,0,1,0,1,0,0,0,1,0,0,0,0,0,1,0],[2,0,1,0,1,0,0,0,-1,0,0,0,0,0,1,0],[0,2,1,0,1,0,0,0,-1,0,0,0,0,0,1,0]],"fine":[2,2,1,1,1,0,0,1,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],"P":[0,0,0,0,1,1,14,2,4,8],"S":[2,2,1,1,1,1,1,1,1,1],"V":[0,0,0,0,1,1,1,1,14,14,14,14,15,15,15,15,2,2,2,2,3,3,3,3,12,12,12,12,13,13,13,13,4,4,4,4,5,5,5,5,10,10,10,10,11,11,11,11,6,6,6,6,7,7,7,7,8,8,8,8,9,9,9,9],"U":[0,1,2,3],"sec":[0,4,16,20,32,36,48,52,56,60,40,44,24,28,8,12],"tran":0};
const Q=(()=>{const pass=(S,T,p,n)=>S+T>=p+n&&2*S+T>=2*p+n&&S+2*T>=p+2*n, cross=(p,n,q,m,r,s)=>pass(p*q+n*m,p*m+n*q,r,s);
const pA=8,nA=2, C=x=>x*(x-1)/2,auto=(p,n,a,b)=>pass(C(p)+C(n),p*n,a,b);
let n=0,rows=[];for(let e=0;e<=3;e++)for(let d=0;2*d<=7+e;d++){const p=7+e-2*d,q=e+d;if((p+q-11)%3)continue;
for(let v=0;v<=2;v++)for(let f=0;f+2*v<=5;f++)for(let g=0;2*g<=4+2*v+f;g++){const r=4+3*v+f-2*g,s=f+g,m=5-2*v-f;if((r+s-11)%3)continue;
if(!cross(p,q,r,s,54,8)||!cross(8,2,p,q,s,64-r-s)||!cross(8,2,r,s,q,64-p-q))continue;n++;let H=0;
for(let i=0;i<=63;i++)for(let j=0;j<=63-i;j++)if(auto(8,2,i,j)&&auto(p,q,j,63-i-j)&&auto(r,s,j,63-i-j))H++;
if(H)rows.push({low:[e,d],high:[v,f,g],L:[p,q,d,3-e],R:[r,s,g,m],H});}}return {n,rows};})();
const inlet=((a,L)=>{const ps=a.P.map((q,i)=>a.fine.flatMap((w,j)=>w===a.S[i]&&(j>>2)===q?[j]:[]));
const rel=new Set(Array.from({length:8},(_,u)=>L.reduce((m,h,i)=>m|((([...Array(3)].reduce((s,_,j)=>s^((u>>j&1)&(h>>j&1)),0)))<<i),0)));
const out=[];function go(A,S){const i=A.length;if(i===10){const ker=new Set;for(let k=0;k<1024;k++){let x=0,c=0;for(let j=0;j<10;j++)if(k>>j&1){c^=1;x^=A[j];}if(!c&&!x)ker.add(k);}if(ker.size===8&&[...rel].every(k=>ker.has(k)))out.push(A);return;}for(const p of ps[i])if(!S.has(p)){S.add(p);go([...A,p],S);S.delete(p);}}go([],new Set);
return {labels:L,rel:[...rel],matches:out, nonzero:a.fine.filter(Boolean).length};})(a,[2,3,4,5,6,6,7,7,7,7]);
const affine=((a)=>{const {A0,fine,sec}=a, V=a.V;const mod=x=>(x%3+3)%3, dot=(x,y)=>{let z=x&y,r=0;while(z){r^=1;z&=z-1;}return r};const four=(f,j)=>mod(f.reduce((s,x,i)=>s+(dot(i,j)?-x:x),0));
const Ah=A0.map((_,i)=>four(A0,i)), I=Ah.map((x,i)=>x&&i?i:0).filter(Boolean), maps=[];
function gen(B){if(B.length===16){if(B.every((j,i)=>A0[j]===A0[i]))maps.push(B);return}for(let x=1;x<16;x++)if(!B.includes(x))gen(B.concat(B.map(y=>x^y)));}gen([0]);
const H=[];for(let x=1;x<4;x++)for(let y=1;y<4;y++)if(x!==y)H.push([0,x,y,x^y]);const loc=sec.map((_,i)=>[0,1,2,3].map(e=>4*i+e));let liftCounts=[];
for(const g of maps){let n=0;for(const h of H)for(let k=0;k<256;k++){const u=Array.from({length:16},(_,j)=>{let z=0;for(let i=0;i<4;i++)if(j>>i&1)z^=(k>>(2*i))&3;return z;});if(loc.every((row,i)=>row.every((x,e)=>fine[x]===fine[loc[g[i]][h[e]^u[i]]])))n++;}liftCounts.push(n);}
const seen=new Set, spectrum={}, reps=[];for(let z=0;z<1<<I.length;z++){if(seen.has(z))continue;const X=Ah.map((_,i)=>i===0?1:!I.includes(i)?0:1+(z>>I.indexOf(i)&1));const x=X.map((_,i)=>four(X,i));const orbit=new Set;for(const g of maps)for(let t=0;t<16;t++){let y=g.map(i=>x[i^t]);let n=0;for(let j=0;j<I.length;j++)if(four(y,I[j])===2)n|=1<<j;orbit.add(n);}for(const n of orbit)seen.add(n);spectrum[orbit.size]=(spectrum[orbit.size]||0)+1;reps.push(z);}
return {I,maps:maps.length,liftCounts,spectrum,reps,seen:seen.size};})(a);
const coarse=((a)=>{const {A0,fine,sec}=a, V=a.V;const mod=x=>(x%3+3)%3, dot=(x,y)=>{let z=x&y,r=0;while(z){r^=1;z&=z-1;}return r};const four=(f,j)=>mod(f.reduce((s,x,i)=>s+(dot(i,j)?-x:x),0));
const Ah=A0.map((_,i)=>four(A0,i)), I=Ah.map((x,i)=>x&&i?i:0).filter(Boolean), maps=[];
function gen(B){if(B.length===16){if(B.every((j,i)=>A0[j]===A0[i]))maps.push(B);return}for(let x=1;x<16;x++)if(!B.includes(x))gen(B.concat(B.map(y=>x^y)));}gen([0]);
const H=[];for(let x=1;x<4;x++)for(let y=1;y<4;y++)if(x!==y)H.push([0,x,y,x^y]);const loc=sec.map((_,i)=>[0,1,2,3].map(e=>4*i+e));let liftCounts=[];
for(const g of maps){let n=0;for(const h of H)for(let k=0;k<256;k++){const u=Array.from({length:16},(_,j)=>{let z=0;for(let i=0;i<4;i++)if(j>>i&1)z^=(k>>(2*i))&3;return z;});if(loc.every((row,i)=>row.every((x,e)=>fine[x]===fine[loc[g[i]][h[e]^u[i]]])))n++;}liftCounts.push(n);}
const seen=new Set, spectrum={}, reps=[];for(let z=0;z<1<<I.length;z++){if(seen.has(z))continue;const X=Ah.map((_,i)=>i===0?1:!I.includes(i)?0:1+(z>>I.indexOf(i)&1));const x=X.map((_,i)=>four(X,i));const orbit=new Set;for(const g of maps)for(let t=0;t<16;t++){let y=g.map(i=>x[i^t]);let n=0;for(let j=0;j<I.length;j++)if(four(y,I[j])===2)n|=1<<j;orbit.add(n);}for(const n of orbit)seen.add(n);spectrum[orbit.size]=(spectrum[orbit.size]||0)+1;reps.push(z);}

const low=[[9,2,0,1],[6,5,2,0]], high=[[6,5,1,1],[9,5,0,0],[3,8,3,0],[9,2,0,1],[6,5,2,0],[9,2,1,0]];
const local=Array.from({length:3},()=>[]);for(let p=0;p<=4;p++)for(let n=0;n<=4-p;n++)for(let d=0;d<=n;d++)for(let m=0;m<=4-p-n;m++)local[mod(p-n)].push([p,n,d,m,2*p+n+3*d+3*m]);
function bank(sign, quotas){const M=new Map,r=[],w=[];for(const Q of quotas){const can=new Map;function check(i,q){if(i===16)return q.every(x=>!x);const key=i+'/'+q.join();if(can.has(key))return can.get(key);const ok=local[sign[i]].some(t=>q.every((x,j)=>x>=t[j])&&check(i+1,q.map((x,j)=>x-t[j])));can.set(key,ok);return ok;}
function go(i,q){if(i===16){const key=w.join();if(!M.has(key))M.set(key,{w:w.slice(),r:[]});M.get(key).r.push(r.slice());return;}for(const t of local[sign[i]]){if(!q.every((x,j)=>x>=t[j]))continue;const u=q.map((x,j)=>x-t[j]);if(!check(i+1,u))continue;r.push(t);w.push(t[4]);go(i+1,u);r.pop();w.pop();}}if(check(0,Q))go(0,Q);}return [...M.values()];}
const wout={};for(const z of reps){const X=Ah.map((_,i)=>i===0?1:!I.includes(i)?0:1+(z>>I.indexOf(i)&1));const Z=X.map((x,i)=>i?mod(x*Ah[i]):1);const B=bank(X.map((_,i)=>four(X,i)),low),D=bank(Z.map((_,i)=>four(Z,i)),high);let hits=[];for(const b of B){const q=A0.map((_,i)=>A0.reduce((s,x,j)=>s+x*b.w[i^j],0));for(const d of D){if(!q.every((x,i)=>x+2*d.w[i]>=16))continue;const p=A0.map((_,i)=>A0.reduce((s,x,j)=>s+x*d.w[i^j],0));if(!p.every((x,i)=>x+2*b.w[i]>=16))continue;hits.push({b,d,K:q.map((x,i)=>(x+2*d.w[i]-16)/3),J:p.map((x,i)=>(x+2*b.w[i]-16)/3)});}}
wout[z]={bw:B.length,dw:D.length,words:hits.length,reg:hits.reduce((s,{b,d})=>s+b.r.length*d.r.length,0),hits};}return wout;})(a);
const fine=((a,data)=>{const parity=(x)=>{let z=0;for(;x;x&=x-1)z^=1;return z;};
const Ah=Array.from({length:4},(_,u)=>Array.from({length:16},(_,i)=>a.fine.slice(4*i,4*i+4).reduce((s,v,e)=>s+(parity(e&u)?-v:v),0)));
const cache=new Map;
function perms([p,n,d,m]){const id=[p,n,d,m].join();if(cache.has(id))return cache.get(id);const x=[...Array(4-p-n-m).fill(0),...Array(n-d).fill(1),...Array(p).fill(2),...Array(m).fill(3),...Array(d).fill(4)],out=[];
function go(t,s){if(!t.length){out.push([1,2,3].map(u=>s.reduce((k,v,i)=>k+(parity(u&i)?-v:v),0)));return;}for(let i=0;i<t.length;i++)if(!i||t[i]!==t[i-1])go(t.slice(0,i).concat(t.slice(i+1)),[...s,t[i]]);}go(x,[]);cache.set(id,out);return out;}
function test(R,S,T){const rows=[];for(let u=1;u<4;u++)for(let j=0;j<16;j++)for(let side=0;side<2;side++){const limit=3*(side?T:S)[j];if(limit<0||limit%3)throw Error('bad residual');const co=Ah[u].flatMap((_,i)=>Ah[u][i^j]?[[16*side+i,Ah[u][i^j]]]:[]);co.push([16*(1-side)+j,2]);rows.push({u:u-1,limit,co});}
rows.sort((a,b)=>a.limit-b.limit||a.co.length-b.co.length);const D=R.map(perms);
for(let changes=true;changes;){changes=false;for(const {u,co,limit} of rows){
 const a=co.map(([j,q])=>Array.from(new Set(D[j].map(v=>v[u]*q))));let sets=[[0]], rev=[[0]];
 function add(x,y){const m=new Set;for(const l of x)for(const r of y)m.add(l+r);return [...m];}
 for(let i=0;i<a.length;i++){sets.push(add(sets[i],a[i]));rev.push(add(rev[i],a[a.length-1-i]));}
 const good=x=>x>=-limit&&x<=limit&&(x+limit)%6===0;
 if(!sets.at(-1).some(good))return 0;
 for(let i=0;i<a.length;i++){if(D[co[i][0]].length<2)continue;const [j,q]=co[i], l=sets[i], r=rev[a.length-1-i];const p=D[j].filter(v=>l.some(g=>r.some(h=>good(g+h+q*v[u]))));if(!p.length)return 0;if(p.length!==D[j].length){D[j]=p;changes=true;}}
 }}return 1;}
const out={};for(const [z,{hits}] of Object.entries(data)){if(!hits.length)continue;let n=0,unrej=0;for(const {b,d,K,J} of hits)for(const B of b.r)for(const D of d.r){n++;unrej+=test(B.concat(D),K,J);}out[z]={n,unrej};}return out;})(a,coarse);
return {inlet,Q,affine,coarse:Object.fromEntries(Object.entries(coarse).map(([k,{hits,...rest}])=>[k,rest])),fine};
})();
console.log(JSON.stringify(result,null,2));
