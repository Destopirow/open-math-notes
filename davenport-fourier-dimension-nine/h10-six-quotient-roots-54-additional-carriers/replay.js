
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
 const lists=Z.map((x,i)=>local[x].filter(z=>z[4]>=f[i]));if(lists.some(x=>!x.length))return 0;
 const order=[...Z.keys()].sort((i,j)=>lists[i].length-lists[j].length);
 let first=false,fine=false, operations=0;
 const max=order.map((_,k)=>g.map((_,x)=>order.slice(k).reduce((s,j)=>s+A[x^j]*Math.max(...lists[j].map(v=>v[4])),0)));
 max.push(Array(16).fill(0)); 
 for(let T of hi){
 let cache=new Set();function feasible(k,q){if(k===16)return q.every(x=>x===0);if(q[0]+q[1]+q[3]>4*(16-k)||q[2]>q[1])return false;let key=k+":"+q.join();if(cache.has(key))return false;
 for(let opt of lists[order[k]])if(opt.slice(0,4).every((a,i)=>a<=q[i])&&feasible(k+1,q.map((a,i)=>a-opt[i])))return true;cache.add(key);return false;}
 if(!feasible(0,T))continue;first=true;
 function dfs(k,q,s){operations++;if(s.some((v,x)=>v+max[k][x]<g[x]))return;if(k===16){fine=true;return}let j=order[k];for(let opt of lists[j])if(!fine&&opt.slice(0,4).every((a,i)=>a<=q[i])){let qq=q.map((a,i)=>a-opt[i]);if(feasible(k+1,qq))dfs(k+1,qq,s.map((v,x)=>v+A[x^j]*opt[4]))}}
 dfs(0,T,Array(16).fill(0));if(fine)break;
 }return fine?2:first?1:0;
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

// Public packaging only: use the 55-index partial witness bank, not the private whole bank.
const fs = require("node:fs"), path = require("node:path");
const bundle = JSON.parse(fs.readFileSync(process.argv[2] || path.join(__dirname,"evidence.json"),"utf8"));
const keys = Object.keys(bundle.carriers).map(Number);
if(keys.length !== 55 || !keys.includes(5) || bundle.checked.reduce((n,x)=>n+x.proofs.length,0)!==22 || bundle.four.reduce((n,x)=>n+Object.keys(x.proofs).length,0)!==62) throw Error("incorrect public witness scope");
const bank = [];
for(const i of keys) bank[i]=bundle.carriers[i];
const read = (f) => {
 if(f==="D9-H10-R6-ANY-651-FOUR-QUOTIENT-MATCH-44-45-RESULTS.json") return bundle.checked;
 const id=Number(f.match(/CANDIDATE-(\d+)-INPUT/)?.[1]);
 const r=bundle.four.find(r=>r.id===id);
 if(r) return r;
 throw Error("unknown bundled input");
};
const targets={44:[4,4,1,0,1,0,0,0,1,0,0,0,0,0,1,0],45:[4,3,1,0,1,0,0,0,2,0,0,0,0,0,1,0]};
const Afine=bank.map(carrier);
function testRoot(A,useGL){
 let F=family(A,useGL), rows=[];
 for(let {X,Z,j} of F.p){
  // Dummy positive A/B make both exterior tests vacuous, so this checks only the physical high register.
  let high=search(Array(16).fill(16),Array(16).fill(30),Z)>0, B=allB(X), cnt=[0,0,0];
  if(high)for(let s of B)cnt[search(A,s.split(",").map(Number),Z)]++;
  rows.push({phase:j,low:B.size,high,both:high?B.size:0,cnt});
 }
 if(rows.some(x=>x.cnt[2]))throw Error("not closed: true coarse positive");
 return {all:F.all,linear:F.perms,reps:F.p.length,active:F.active,rows};
}
const old=[44,45].map(i=>{
 let counts=bank[i].p.map((u,j)=>u+bank[i].n[j]),k=counts.reduce((s,x)=>s+Math.max(0,x-1),0)-(counts.every(x=>x%2===0)?1:0),f=1<<(6-k);
 let A0=Array.from({length:1<<k},(_,j)=>Afine[i].slice(j*f,(j+1)*f).reduce((s,t)=>s+t,0));
 if(A0.join()!==targets[i].join())throw Error("native target");
 return {i,A0,fine:Afine[i],...testRoot(A0,i===44)};
});
const trace=read("D9-H10-R6-ANY-651-FOUR-QUOTIENT-MATCH-44-45-RESULTS.json").filter(r=>r.proofs.length).map(r=>[r.i,...r.proofs.map(w=>audit(Afine[r.i],w,targets[w.i])&&w.i)]);
const four=[87,92,101,178].map(id=>{let T=read("D9-H10-R6-LIBRARY-CANDIDATE-"+id+"-INPUT.json");
 let proof=Object.entries(T.proofs).map(([i,w])=>audit(Afine[i],{...w,B:proj(Afine[i],w.u,w.v)},T.A)&&Number(i));
 return {id,A0:T.A,proof,...testRoot(T.A,false)};
});
const union=[...new Set(four.flatMap(r=>r.proof))].sort((a,b)=>a-b);
console.log(JSON.stringify({old,trace,four,union},null,1));
