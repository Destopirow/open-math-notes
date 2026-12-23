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
for(let k=0;k<1<<active.length;k++){const s=[1,0,0,0];active.forEach((i,j)=>s[i]=(k>>j&1)?2:1);if(seen.has(akey(s)))continue;for(let x=0;x<4;x++)seen.add(akey(s.map((v,i)=>mod(v*sg(x,i)))));let X=inv(s),Z=inv(s.map((x,i)=>i?mod(x*aw[i]):1));let lo=parentWords(X,0),hi=parentWords(Z,1),pairs=[];for(const B of lo)for(const D of hi)if(pass(A,B,D))pairs.push({B,D,s});rows.push({s,lo:lo.length,hi:hi.length,pairs})}return rows}function proj(a,axes){const n=4<<axes.length,A=Array(n).fill(0);a.fine.forEach((w,i)=>{let j=i>>4;for(const u of axes)j=2*j+(sg(u,i&15)<0);A[j]+=w});return A}
function child(a,P,axes,opt={}){const A=proj(a,axes),n=A.length,m=n/4,aw=w(A),fre=range(n).filter(i=>i%m&&aw[i]),fixed=fre.filter(i=>(i%m & ((i%m)-1))===0).filter((i,j,ar)=>!ar.slice(0,j).some(k=>k%m===i%m)),vary=fre.filter(i=>!fixed.includes(i));let out=[],checks=0;
for(let b=0;b<1<<vary.length;b++){const s=Array(n).fill(0);P.s.forEach((v,i)=>s[i*m]=v);fixed.forEach(i=>s[i]=1);vary.forEach((i,j)=>s[i]=b>>j&1?2:1);if(opt.only&&!opt.only.some(x=>x.every((v,i)=>v==s[i])))continue;
const X=inv(s),Z=inv(s.map((v,i)=>i?mod(v*aw[i]):1));
function words(r,p,T,lower){let tables=r.map((v,i)=>[...new Set(table(64/n)[v].map(o=>o.b))].filter(x=>!lower||x>=lower[i]));let out=[];function go(i,j,left,v){if(i===n){if(legal(T,r,v))out.push(v);return}if(j===m-1){if(tables[i].includes(left))go(i+1,0,p[(i+1)/m],v.concat(left));return;}for(const x of tables[i])if(x<=left)go(i+1,j+1,left-x,v.concat(x));}go(0,0,p[0],[]);return out}
for(const B of words(X,P.B,0)){const low=con(A,B).map(v=>Math.ceil((256/n-v)/2));for(const D of words(Z,P.D,1,low)){checks++;if(pass(A,B,D)){out.push({s,B,D});if(opt.first)return {out}}}}
}return {out,checks,n,fre,fixed,vary}}function final78(a,p,banks){let n=32,A=proj(a,[1,2,15]),aw=w(A),drop=(x,k)=>(x&((1<<k)-1))|((x>>(k+1))<<k),omit=[0,1,2],counts=[0,0,0,0]; // local axis 15,2,1 by bit; bank order already (1,2),(1,15),(2,15)
function cube(r,P,bank,role){let cover=[];for(let q=0;q<4;q++){let marg=bank.map(b=>b[role].slice(q*4,q*4+4)),out=[];for(let x=0;x<=Math.min(8,P[q]);x++){let y=Array(8).fill(null);y[0]=x;for(let s=0;s<8;s++)if(y[s]!==null)for(let k=0;k<3;k++)if(y[s^(1<<k)]===null)y[s^(1<<k)]=marg[k][drop(s,k)]-y[s];if(y.every((v,j)=>v>=0&&v<=8&&mod(-v)===r[q*8+j]&&omit.every(k=>v+y[j^(1<<k)]===marg[k][drop(j,k)])))out.push(y)}cover.push(out)}
let num=0;function recurse(q,v){if(q===4){if(legal(role==='B'?0:1,r,v))num++;return}for(const x of cover[q])recurse(q+1,v.concat(x))}recurse(0,[]);return num}
for(const a0 of banks[0].out)for(const b of banks[1].out)for(const c of banks[2].out){counts[0]++;let bank=[a0,b,c],s=range(n).map(i=>{let a=omit.filter(k=>!(i&(1<<k))).map(k=>bank[k].s[drop(i,k)]);return a.every(v=>v===a[0])?a[0]??0:-1});if(s.includes(-1))continue;counts[1]++;const active=range(n).filter(i=>(i&7)===7&&aw[i]);for(let m=0;m<1<<active.length;m++){active.forEach((i,j)=>s[i]=m>>j&1?2:1);counts[2]++;let X=inv(s),Z=inv(s.map((v,i)=>i?mod(v*aw[i]):1));counts[3]+=cube(X,p.B,bank,'B')*cube(Z,p.D,bank,'D')}}return counts}function regs(T,r,b){let out=[];function rec(i,q,V){if(i===r.length){if(q.every(a=>!a))out.push(V);return;}for(const o of table(4)[r[i]])if(o.b===b[i]&&o.v.every((a,k)=>a<=q[k]))rec(i+1,q.map((a,k)=>a-o.v[k]),V.concat([o.v]));}for(const Q of quota[T])rec(0,Q,[]);return out}
function perm(v){let out=[];function go(rest,w){if(!rest.length){out.push(w);return}for(let i=0;i<rest.length;i++)if(rest.indexOf(rest[i])===i)go(rest.slice(0,i).concat(rest.slice(i+1)),w.concat(rest[i]));}go(v,[]);return out}
function fine(a,L,H){let D=[...L,...H].map(([p,n,d,m],i)=>perm([...Array(4-p-n-m).fill(0),...Array(n-d).fill(1),...Array(p).fill(2),...Array(m).fill(3),...Array(d).fill(4)]).map(w=>range(128).map(j=>w.reduce((s,v,k)=>{let y=4*(i%16)+k,x=j&63;return s+v*((j>>6)===(i>>4)?a[x^y]:x===y?2:0)},0))));
let visited=0;function solve(D){visited++;let changed=true;while(changed){changed=false;let M=D.map(d=>range(128).map(x=>Math.max(...d.map(v=>v[x])))),S=range(128).map(x=>M.reduce((s,v)=>s+v[x],0));if(S.some(x=>x<4))return false;D=D.map((d,i)=>{let l=d.filter(v=>v.every((x,j)=>S[j]+x-M[i][j]>=4));changed ||= l.length<d.length;return l});if(D.some(d=>!d.length))return false}
let i=D.findIndex(d=>d.length>1);if(i===-1)return true;for(const v of D[i]){let E=D.slice();E[i]=[v];if(solve(E))return true}return false;}return {pass:solve(D),visited}}
function affineVerify(source,fine){let mask=[0,0,0],charge=[];for(let t=0;t<8;t++)for(let j=0;j<source.p[t]+source.n[t];j++){mask=mask.map((m,k)=>m|(((t>>k)&1)<<charge.length));charge.push(j<source.p[t]?1:2)}
if(charge.length!==10||mask.some(m=>m.toString(2).replace(/0/g,"").length%2))throw Error('relations');
const cand=charge.map(w=>fine.map((v,i)=>v===w?i:-1).filter(i=>i!==-1));let found=null;function rec(x,U){if(x.length===10){if(mask.every(m=>x.reduce((a,v,j)=>a^(m>>j&1?v:0),0)===0)){let s=new Set([0]);for(const v of x)s=new Set([...s,...[...s].map(u=>u^v^x[0])]);if(s.size===64)found=x;}return;}for(const i of cand[x.length])if(!found&&!(U&(1n<<BigInt(i))))rec(x.concat(i),U|(1n<<BigInt(i)));}rec([],0n);if(!found)throw Error('not aligned');return {mask,registered:found}}
const O=(()=>{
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

function coarse(A){const F=family(A,true);let out=[];for(const {X,Z,j} of F.p){let positives=[];for(let s of allB(X)){let D=search(A,s.split(',').map(Number),Z);if(D.length)positives.push([s,D]);}if(positives.length)out.push({X,Z,j,positives});}return {reps:F.p.length,p:F.all,linear:F.perms,out}};return {coarse,carrier};})();
const F=require(process.argv[2]||"./fixture.json");
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const eq=(a,b)=>{if(!same(a,b))throw Error(JSON.stringify({a,b}));};
const shift=(v,t)=>v.map((_,i)=>v[i^t]);
function colGL(A){const out=[];function g(M){if(M.length===16){out.push(M);return;}for(let x=1;x<16;x++)if(!M.includes(x)){let t=M.map(y=>y^x);if(t.every((v,j)=>A[v]===A[M.length+j]))g(M.concat(t))}}g([0]);return out}
function push(fine,m){return range(64/m).map(j=>fine.slice(m*j,m*(j+1)).reduce((s,v)=>s+v,0))}
function sweep(a){const bases=parent(a.A0).flatMap(v=>v.pairs),one=[],two=[],memo=new Map;
function query(p,ax){const A=proj(a,ax),k=akey(A)+'|'+akey(p.s)+'|'+akey(p.B)+'|'+akey(p.D);if(!memo.has(k))memo.set(k,child(a,p,ax,{first:true}).out.length>0);return memo.get(k)}
for(let i=0;i<bases.length;i++){const p=bases[i];if(!range(16).slice(1).every(k=>query(p,[k])))continue;one.push(i);let ok=true;for(let a=1;a<16&&ok;a++)for(let b=a+1;b<16&&ok;b++)if((a^b)>b&&!query(p,[a,b]))ok=false;if(ok)two.push(i)}
return {bases:bases.length,one,two,remain:two.map(i=>bases[i])};}
const out={k2:{},reg:{},a48:{}};
for(const i of [47,66,73,87,56,75,86,77,78]){
 if(process.env.BRANCH&&process.env.BRANCH!==String(i))continue;
 const a=F.k2[i];eq(push(a.fine,16),a.A0);const proof=affineVerify(a.source,a.fine),r=sweep(a);
 eq([r.bases,r.one.length,r.two.length],{47:[38,18,0],66:[38,0,0],73:[38,0,0],87:[38,0,0],56:[84,66,0],75:[84,20,0],86:[84,26,0],77:[408,234,0],78:[408,192,2]}[i]);
 if(i===78){const [u,v]=r.remain;eq(shift(u.B,3),v.B);eq(shift(u.D,3),v.D);eq(u.s.map((x,i)=>mod(x*sg(i,3))),v.s);const bs=[[1,2],[1,15],[2,15]].map(ax=>child(a,u,ax));eq(bs.map(e=>e.out.length),[3,2,2]);r.terminal=final78(a,u,bs);eq(r.terminal,[12,6,12,0]);}
 out.k2[i]={proof,r};console.log(JSON.stringify({branch:i,proof,r}));
}
for(const i of [144,49]){
 if(process.env.BRANCH&&process.env.BRANCH!==String(i))continue;
 const f=F.reg[i], c=O.coarse(f.A);eq([c.reps,c.p,c.out.length],[i===144?8:6,128,1]);const {X,Z,positives}=c.out[0];
 eq(positives.map(v=>v[1].length),[1]);const [b,ds]=positives[0],B=b.split(',').map(Number),D=ds[0].split(',').map(Number);
 const phases=new Set(colGL(f.A).flatMap(g=>range(16).map(t=>g.map(i=>X[i^t]).join(''))));eq(phases.size,16);
 const T=range(16).filter(t=>same(shift(X,t),f.X)&&same(shift(Z,t),f.Z)&&same(shift(B,t),f.B)&&same(shift(D,t),f.D));
 eq(T,[i===144?2:9]);eq(new Set(range(16).map(t=>shift(X,t).join(''))).size,16);
 const L=regs(0,f.X,f.B),H=regs(1,f.Z,f.D);eq([L.length,H.length],[1,1]);
 out.reg[i]={c,T,checks:f.carriers.map(k=>{eq(push(k.fine,4),f.A);const proof=affineVerify(k.source,k.fine),r=fine(k.fine,L[0],H[0]);eq(r.pass,false);return {id:k.id,proof,r}})};console.log(JSON.stringify({branch:i,...out.reg[i]}));
}
if(!process.env.BRANCH||process.env.BRANCH==='48'){
const a=O.carrier(F.source48),A=push(a,4);eq(A,[4,2,1,0,2,0,0,0,2,0,0,0,0,0,1,0]);const C=O.coarse(A);eq([C.reps,C.p,C.linear],[20,512,4]);
const lifts=colGL(A).map(M=>{let hits=0;for(let x=1;x<4;x++)for(let y=1;y<4;y++)if(x!==y){const h=[0,x,y,x^y];for(let k=0;k<256;k++){const p=[k&3,k>>2&3,k>>4&3,k>>6&3],s=q=>p.reduce((v,e,j)=>v^(q>>j&1?e:0),0);if(a.every((v,j)=>a[(M[j>>2]<<2)|(h[j&3]^s(j>>2))]===v))hits++;}}return hits;});
eq(lifts,[2,2,2,2]);
const final=C.out.flatMap(({X,Z,j,positives})=>positives.flatMap(([b,ds])=>ds.map(s=>{const L=regs(0,X,b.split(',').map(Number)),H=regs(1,Z,s.split(',').map(Number));return {j,L:L.length,H:H.length,leaf:L.flatMap(l=>H.map(h=>fine(a,l,h)))}})));
eq(final.map(x=>[x.L,x.H]),[[1,3],[2,1],[2,1],[3,5]]);if(final.some(x=>x.leaf.some(y=>y.pass)))throw Error("48 fine positive");out.a48={C,lifts,final};console.log(JSON.stringify({branch:48,...out.a48}));
}