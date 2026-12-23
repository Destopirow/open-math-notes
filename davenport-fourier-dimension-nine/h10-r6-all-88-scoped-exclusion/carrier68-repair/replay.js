const mod=x=>(x%3+3)%3, sg=(x,y)=>{let v=x&y,s=1;while(v){s=-s;v&=v-1}return s};
const quota=[[[9,2,0,1],[6,5,2,0]],[[6,5,1,1],[9,5,0,0],[3,8,3,0],[9,2,0,1],[6,5,2,0],[9,2,1,0]]];
const range=n=>Array.from({length:n},(_,i)=>i);
const w=a=>a.map((_,u)=>mod(a.reduce((s,x,i)=>s+sg(i,u)*x,0)));
const inv=a=>w(a).map(x=>mod(x*a.length));
const con=(a,b)=>b.map((_,i)=>a.reduce((s,x,j)=>s+x*b[i^j],0));
const pass=(a,b,d)=>con(a,b).every((x,i)=>x+2*d[i]>=256/a.length)&&con(a,d).every((x,i)=>x+2*b[i]>=256/a.length);
const akey=a=>a.join(',');
const local={};
function table(f){if(local[f])return local[f];let out=[[],[],[]];for(let p=0;p<=9;p++)for(let n=0;n<=8;n++)for(let d=0;d<=Math.min(n,3);d++)for(let m=0;m<=1;m++){let b=2*p+n+3*d+3*m;if(p+n+m<=f&&b<=23)out[mod(p-n)].push({v:[p,n,d,m],b})}return local[f]=out}
function legal(T,regs,vals){const l=table(64/regs.length);return quota[T].some(Q=>{let i=0,L=regs.map((x,i)=>l[x].filter(o=>o.b===vals[i])).sort((a,b)=>a.length-b.length),fail=new Set;function rec(j,q){if(j===L.length)return q.every(a=>!a);let key=j+'|'+akey(q);if(fail.has(key))return false;for(const o of L[j])if(o.v.every((a,k)=>a<=q[k])&&rec(j+1,q.map((a,k)=>a-o.v[k])))return true;fail.add(key);return false}return rec(0,Q)})}
function parentWords(reg,T){const l=table(16);let out=new Map;for(const Q of quota[T]){function r(i,q,b){if(i===4){if(q.every(a=>!a))out.set(akey(b),b);return}for(const o of l[reg[i]])if(o.v.every((a,k)=>a<=q[k]))r(i+1,q.map((a,k)=>a-o.v[k]),b.concat(o.b))}r(0,Q,[])}return [...out.values()]}
function parent(A){const aw=w(A),active=range(4).filter(i=>i&&aw[i]), seen=new Set, rows=[];
for(let k=0;k<1<<active.length;k++){const s=[1,0,0,0];active.forEach((i,j)=>s[i]=(k>>j&1)?2:1);if(seen.has(akey(s)))continue;for(let x=0;x<4;x++)seen.add(akey(s.map((v,i)=>mod(v*sg(x,i)))));let X=inv(s),Z=inv(s.map((x,i)=>i?mod(x*aw[i]):1));let lo=parentWords(X,0),hi=parentWords(Z,1),pairs=[];for(const B of lo)for(const D of hi)if(pass(A,B,D))pairs.push({B,D,s});rows.push({s,lo:lo.length,hi:hi.length,pairs})}return rows}function affineVerify(source,fine){let mask=[0,0,0],charge=[];for(let t=0;t<8;t++)for(let j=0;j<source.p[t]+source.n[t];j++){mask=mask.map((m,k)=>m|(((t>>k)&1)<<charge.length));charge.push(j<source.p[t]?1:2)}
if(charge.length!==10||mask.some(m=>m.toString(2).replace(/0/g,"").length%2))throw Error('relations');
const cand=charge.map(w=>fine.map((v,i)=>v===w?i:-1).filter(i=>i!==-1));let found=null;function rec(x,U){if(x.length===10){if(mask.every(m=>x.reduce((a,v,j)=>a^(m>>j&1?v:0),0)===0)){let s=new Set([0]);for(const v of x)s=new Set([...s,...[...s].map(u=>u^v^x[0])]);if(s.size===64)found=x;}return;}for(const i of cand[x.length])if(!found&&!(U&(1n<<BigInt(i))))rec(x.concat(i),U|(1n<<BigInt(i)));}rec([],0n);if(!found)throw Error('not aligned');return {mask,registered:found}}function aux(j){let phi=x=>x.map((_,i)=>j.J.pi[i]);let push=(v,src)=>{let x=Array(8).fill(0);for(let i=0;i<16;i++){let k=src.si[i];if(src.pi[k]!==i)throw Error("section");x[j.J.pi[k]]+=v[i]}return x};
function key(v){return [v.B,v.D].map(x=>akey(x)).join("|")};
return {push,key};}function terminal(K,P){const A=K.A,aw=w(A),g=range(8).map(k=>range(16).filter(i=>K.j[i]===k));if(g.some(x=>x.length!==2))throw Error("shape");
const modes=range(16).filter(i=>i&&aw[i]);let counts=[0,0,0,0,0,0];
function words(reg,pa,T,lower){const L=reg.map((r,i)=>[...new Set(table(4)[r].map(o=>o.b))].filter(x=>!lower||x>=lower[i])),out=[];
const list=g.map(([i,j],k)=>L[i].filter(x=>L[j].includes(pa[k]-x)).map(x=>[x,pa[k]-x]));
let v=Array(16);function run(k){if(k===8){if(legal(T,reg,v))out.push(v.slice());return;}const [i,j]=g[k];for(let [x,y] of list[k]){v[i]=x;v[j]=y;run(k+1)}}run(0);return out}
for(const {B,D} of P)for(let mask=0;mask<1<<modes.length;mask++){counts[0]++;const h=Array(16).fill(0);h[0]=1;modes.forEach((i,j)=>h[i]=mask>>j&1?2:1);const X=inv(h),Z=inv(h.map((x,i)=>i?mod(x*aw[i]):1));
if(!g.every(([i,j],k)=>mod(X[i]+X[j]+B[k])===0&&mod(Z[i]+Z[j]+D[k])===0))continue;counts[1]++;
for(const b of words(X,B,0)){counts[2]++;const lower=con(A,b).map(v=>Math.ceil((16-v)/2));const d=words(Z,D,1,lower);if(d.length)counts[3]++;counts[4]+=d.length;for(const a of d)if(pass(A,b,a))counts[5]++;}}
return {modes,g,counts};}
const C=(()=>{
const mod=x=>(x%3+3)%3, parity=x=>{let t=0;while(x){t^=1;x &=x-1} return t},dot=(x,y)=>parity(x&y),W=(X)=>X.map((_,j)=>mod(X.reduce((z,x,i)=>z+(dot(i,j)?-x:x),0)));
const lo=[[9,2,0,1],[6,5,2,0]],hi=[[6,5,1,1],[9,5,0,0],[3,8,3,0],[9,2,0,1],[6,5,2,0],[9,2,1,0]];
const local=[[],[],[]];for(let p=0;p<=4;p++)for(let n=0;p+n<=4;n++)for(let m=0;p+n+m<=4;m++)for(let d=0;d<=n;d++)local[mod(p-n)].push([p,n,d,m,2*p+n+3*d+3*m]);
function family(A,useGL){
let aw=W(A), act=aw.map((a,i)=>a&&i?i:0).filter(Boolean), perms=[];
function maps(M){
 if(M.length===16){if(M.every((x,i)=>A[x]===A[i]))perms.push(M);return}
 for(let x=1;x<16;x++)if(!M.includes(x)){let t=M.map(y=>y^x);if(t.every((v,j)=>A[v]===A[M.length+j]))maps(M.concat(t))}
} if(useGL)maps([0]);else perms.push(Array.from({length:16},(_,i)=>i));
let seen=new Set(), p=[];
for(let j=0;j<1<<act.length;j++){let s=Array(16).fill(0);s[0]=1;act.forEach((a,i)=>s[a]=j>>i&1?1:2);let X=W(s), k=X.join("");if(seen.has(k))continue; for(let P of perms)for(let t=0;t<16;t++)seen.add(P.map(i=>X[i^t]).join(""));
let Z=W(s.map((x,i)=>i?mod(x*aw[i]):1));p.push({X,Z,j})}
return {p,perms:perms.length,all:seen.size,active:act};
}
function allB(X){
 const S=new Set();for(let T of lo){
 const order=[...X.keys()].sort((i,j)=>local[X[i]].length-local[X[j]].length);
 const m=Array(16);
 function dfs(j,q){if(j===16){if(q.every(x=>!x))S.add(m.join(","));return}if(q[0]+q[1]+q[3]>4*(16-j)||q[2]>q[1])return;
 const ix=order[j];for(let opt of local[X[ix]]){if(opt.slice(0,4).every((a,i)=>a<=q[i])){m[ix]=opt[4];dfs(j+1,q.map((a,i)=>a-opt[i]))}}
 } dfs(0,T)
 } return S;
}
function search(A,B,Z){
 const f=B.map((_,x)=>Math.max(0,Math.ceil((16-A.reduce((s,a,j)=>s+a*B[x^j],0))/2))),g=B.map(b=>16-2*b);
 const lists=Z.map((x,i)=>local[x].filter(z=>z[4]>=f[i]));if(lists.some(x=>!x.length))return [];
 const order=[...Z.keys()].sort((i,j)=>lists[i].length-lists[j].length);
 let first=false,fine=false, operations=0, hits=new Set;
 const max=order.map((_,k)=>g.map((_,x)=>order.slice(k).reduce((s,j)=>s+A[x^j]*Math.max(...lists[j].map(v=>v[4])),0)));
 max.push(Array(16).fill(0)); 
 for(let T of hi){
 let cache=new Set();function feasible(k,q){if(k===16)return q.every(x=>x===0);if(q[0]+q[1]+q[3]>4*(16-k)||q[2]>q[1])return false;let key=k+":"+q.join();if(cache.has(key))return false;
 for(let opt of lists[order[k]])if(opt.slice(0,4).every((a,i)=>a<=q[i])&&feasible(k+1,q.map((a,i)=>a-opt[i])))return true;cache.add(key);return false;}
 if(!feasible(0,T))continue;first=true;
 let word=Array(16);function dfs(k,q,s){operations++;if(s.some((v,x)=>v+max[k][x]<g[x]))return;if(k===16){fine=true;hits.add(word.join(','));return}let j=order[k];for(let opt of lists[j])if(opt.slice(0,4).every((a,i)=>a<=q[i])){let qq=q.map((a,i)=>a-opt[i]);if(feasible(k+1,qq)){word[j]=opt[4];dfs(k+1,qq,s.map((v,x)=>v+A[x^j]*opt[4]));}}}
 dfs(0,T,Array(16).fill(0));
 }return [...hits];
}

const spanIs=(B,x)=>{const b={};for(let a of B){while(a){let j=31-Math.clz32(a);if(b[j])a^=b[j];else{b[j]=a;break}}}while(x){let j=31-Math.clz32(x);if(!b[j])return false;x^=b[j]}return true};
const vals=(basis,mask)=>basis.reduce((s,v,i)=>s^((mask>>i&1)?v:0),0);
function carrier(rec){
 let label=[],s=[],cp=[],k=0;
 for(let j=0;j<8;j++){let q=rec.p[j]+rec.n[j];for(let l=0;l<q;l++){label.push(j);s.push(1+(l>=rec.p[j]));cp.push(l===0?((1<<Math.max(0,q-1))-1)<<k:1<<(k+l-1));} k+=Math.max(0,q-1);}
 if(rec.p.every((v,j)=>(v+rec.n[j])%2===0))k--;
 cp=cp.map(x=>x&((1<<k)-1));
 let R=[1,2,4].map(u=>label.reduce((s,v,i)=>s|((Number(Boolean(u&v))<<i)),0));
 let F=[],Fq=[];for(let i=1;i<10;i++)if(!spanIs(R.concat(F),1+(1<<i))){F.push(1+(1<<i));Fq.push(cp[i]^cp[0]);}
 if(F.length!==6)throw Error("rank");
 let Q=Array.from({length:64},(_,z)=>vals(Fq,z)), U=[];
 for(let j=1;j<64;j++)if(Q[j]===0&&!spanIs(U,j))U.push(j);
 if(U.length!==6-k)throw Error("kernel dim");
 let fine=Array(64).fill(0);for(let i=0;i<10;i++){let z=Array.from({length:64},(_,j)=>j).find(j=>spanIs(R,vals(F,j)^(1^(1<<i))));z^=Q.indexOf(cp[0]);let e=Array.from({length:1<<U.length},(_,y)=>y).find(y=> vals(U,y)===(z^Q.indexOf(cp[i])));
 let physical=(cp[i]<<U.length)|e;if(e===undefined||fine[physical])throw Error("distinct/sites");fine[physical]=s[i];
 }return fine;
}
function proj(A,u,v){
 let B=[],R=[u,v];for(let x=1;x<64;x++)if(!spanIs(R.concat(B),x))B.push(x);if(B.length!==4)throw Error("dim");
 let C=Array.from({length:16},(_,i)=>[0,u,v,u^v].reduce((sum,k)=>sum+A[vals(B,i)^k],0));return C;
}
function audit(A,w,target){
 const {u,v,B,g}=w; if(!(u>0&&u<64&&v>0&&v<64&&u!==v))throw Error("ker");
 if(proj(A,u,v).join()!==B.join())throw Error("B-array");
 if(g.length!==16||new Set(g).size!==16||g.some(x=>!Number.isInteger(x)||x<0||x>=16))throw Error("permutation");
 for(let i=0;i<16;i++)for(let j=0;j<16;j++)if((g[i^j]^g[0])!==(g[i]^g[j]))throw Error("not affine");
 if(g.map(x=>B[x]).join()!==target.join())throw Error("colors"); return true;
}

const get=pi=>[...new Set(pi)].sort((a,b)=>a-b);const push=(x,pi)=>pi.reduce((s,y,i)=>(s[y]+=x[i],s),Array(get(pi).length).fill(0));
const generate=(A,phase)=>{const out=[];for(const {X,Z,j} of phase.p)for(const b of allB(X))for(const d of search(A,b.split(",").map(Number),Z))out.push({X,Z,B:b.split(",").map(Number),D:d.split(",").map(Number)});return out};
const op=(A)=>{const F=family(A,true),G=[];function rec(M){if(M.length===16){G.push(M);return;}for(let x=1;x<16;x++)if(!M.includes(x)){let t=M.map(y=>x^y);if(t.every((v,j)=>A[v]===A[M.length+j]))rec(M.concat(t));}}rec([0]);
let native=generate(A,F),out=new Map;for(let x of native)for(let g of G)for(let t=0;t<16;t++){let y=Object.fromEntries(Object.entries(x).map(([k,v])=>[k,g.map(i=>v[i^t])]));out.set(JSON.stringify(y),y);}return {native:native.length,out:[...out.values()],total:F.all,reps:F.p.length,G:G.length};};
;return {push,op};})();
const J=require(process.argv[2] || './fixture.json'), report={};
const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify({a,b}));};
report.alignment=affineVerify(J.source,J.A);
const K={pi:Array(64).fill(-1),sec:[]};for(let i=0;i<64;i++)if(K.pi[i]<0){K.sec.push(i);for(const b of [0,5,26,31])K.pi[i^b]=K.sec.length-1;}
for(const [p,kr] of [[J.Q.pi,[0,5,43,46]],[J.P.pi,[0,5,49,52]],[J.J.pi,[0,5,26,31,43,46,49,52]],[K.pi,[0,5,26,31]]]){
 eq(range(64).filter(i=>p[i]===0),kr);for(let i=0;i<64;i++)for(let j=0;j<64;j++)if(p[i^j]!== (p[i]^p[j]))throw Error("nonlinear registered quotient");}
for(const n of [J.Q,J.P])eq(n.pi.map((q,i)=>J.J.pi[i]),n.pi.map(q=>J.J.pi[n.si[q]]));
K.A=C.push(J.A,K.pi);K.j=K.sec.map(i=>J.J.pi[i]);eq(K.pi.map((q,i)=>J.J.pi[i]),K.pi.map(q=>K.j[q]));
const r=[C.op(C.push(J.A,J.Q.pi)),C.op(C.push(J.A,J.P.pi))];
report.coarse=r.map(v=>[v.native,v.out.length,v.total,v.reps,v.G]);
eq(report.coarse,[[61,976,128,8,2],[15,240,128,8,1]]);
const {push,key}=aux(J), maps=r.map((a,i)=>{const M=new Map,n=i===0?J.Q:J.P;for(const w of a.out){const p={B:push(w.B,n),D:push(w.D,n)},k=key(p);if(!M.has(k))M.set(k,{p,n:0});M.get(k).n++;}return M;});
report.parents=[...maps[0]].filter(([k])=>maps[1].has(k)).map(([k,v])=>[v.p,v.n,maps[1].get(k).n]);eq(report.parents.map(v=>v.slice(1)),Array.from({length:8},()=>[2,2]));
report.terminal=terminal(K,report.parents.map(v=>v[0]));eq(report.terminal.counts,[8192,2048,640,0,0,0]);
console.log(JSON.stringify(report));
