// Standalone physical checker for TEAM self-generated literal trees; no contestant inputs.
"use strict";
function replay(r,tree,letterMode=false,worlds=null){
const digits="0123456789",F=[1];for(let i=1;i<=9;i++)F.push(F[i-1]*i);
let all=0,total=0,maxQ=0,rows={};
function phys(s,[m,w,c]){
 if(!Number.isInteger(m)||m<0||m>3||!/^[0-9]{1,9}$/.test(w)||m===1&&(w.length===1?c!==1:!Number.isInteger(c)||c<1||c>=w.length)||m!==1&&c!==0)throw Error("illegal physical query");
 if(m===0)return Array.from(w).reduce((a,d)=>a+Number(s.includes(d)),0);
 if(m===1){let l=0,h=0;for(let i=0;i<Math.min(s.length,w.length);i++)if(s[i]===w[i])i<c?l++:h++;return 10*l+h;}
 if(m===2){let counts=[];for(let k=2;k<=w.length+1;k++){let n=0;for(let j=0;j+k<=w.length;j++)n+=Number(s.includes(w.slice(j,j+k)));counts.push(n);}
  let z=0;for(let k=0;k+1<counts.length;k++)z+=(counts[k]-counts[k+1])*9**k;return z;}
 let D=new Uint8Array(s.length+1);
 for(let x of w){let N=new Uint8Array(s.length+1);for(let i=1;i<=s.length;i++)N[i]=x===s[i-1]?D[i-1]+1:Math.max(D[i],N[i-1]);D=N;}return D[s.length];
}
function one(s){
 let b=10,M=0,queries=0,fees=[];
 function ask(q){let reply=phys(s,q),bit=1<<q[1].length;const fee=1+Number(!!(M&bit));fees.push(fee);b=Math.max(0,b-fee);M|=bit;queries++;return reply;}
 if(ask([0,"023456789",0])!==r)throw Error("root");
 let z=tree,g,enc;
 while(z!==null){
   if(letterMode&&typeof z==="string"){g=z;break;}
   if(!letterMode&&z[0]==="T"){g=z[1];break;}
   let q,ch;
   if(letterMode){let [m,w,c,t]=z;q=["YGRL".indexOf(m),w,c];ch=t;}else [q,ch]=z;
   const reply=ask(q);if(enc===undefined)enc=reply;
   if(!Object.hasOwn(ch,reply))throw Error("missing "+s+" "+reply);z=ch[reply];
 }
 if(z===null){
  while(b)ask([0,"0",0]);let support=[];for(let d of digits)if(ask([0,d,0]))support.push(d);
  let t=[];for(let d of support){let i=0;while(i<t.length&&ask([3,t[i]+d,0])===2)i++;t.splice(i,0,d);}g=t.join("");
  if(b||g!==s)throw Error("zero decoder");
 }
 if(typeof g!=="string"||g.length>9||!/^[0-9]*$/.test(g))throw Error("submission");
 const score=g===s?b:-1,n=s.length,k=enc??"stop",row=rows[k]??=[0,0,0,0];
 row[0]++;row[1]+=score*F[9-n];row[2]+=Number(score<0);row[3]+=Number(score===0);
 if(worlds)worlds.set(s,{score,k:n,enc,b,fees});all++;total+=score*F[9-n];maxQ=Math.max(maxQ,queries);
}
for (const k of [r,r+1]){
 const pool=[...digits].filter(d=>Number(d)!==k);
 function make(t,left){
  if(t.length===k){if(k-Number(t.includes("1"))===r)one(t);return;}
  for(let i=0;i<left.length;i++)make(t+left[i],left.slice(0,i).concat(left.slice(i+1)));
 }
 make("",pool);
}
return {all,total,maxQ,rows};
}
// Ordinary arithmetic checks rederive strict fixture and width requirements from scratch.
function small(){
const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify([a,b]));};
const letters=Array.from({length:10},(_,i)=>i),digits="0123456789";
function hint(s,m,w,c){
 if(m==="Y")return [...w].reduce((z,x)=>z+Number(s.includes(x)),0);
 if(m==="G"){let l=0,r=0;if(w.length===1)return Number(s.startsWith(w));for(let i=0;i<Math.min(s.length,w.length);i++)if(s[i]===w[i])i<c?l++:r++;return 10*l+r;}
 if(m==="R"){const h=[];for(let j=w.length;j>=2;j--){let n=0;for(let i=0;i+j<=w.length;i++)n+=Number(s.includes(w.slice(i,i+j)));h.push(n);}return h;}
 let d=new Uint8Array(s.length+1);for(let x of w){let a=0;for(let j=1;j<=s.length;j++){let p=d[j];d[j]=x===s[j-1]?a+1:Math.max(d[j],d[j-1]);a=p;}}return d[s.length];
}
const W=[];for(let s of ["012","021","102","120","201","210"])W.push(s);
let outcomes=[];
for(let a of [1,2]){
 let b=10,M=new Set,S=W.slice();
 for(let [m,w,c,z] of [["Y","012",0,3],["Y","3456789",0,0],["G","0333",1,10],...[5,6,8,9,a].map(w=>["Y","3".repeat(w),0,0])]){
   b=Math.max(0,b-1-Number(M.has(w.length)));M.add(w.length);S=S.filter(s=>hint(s,m,w,c)===z);
 }
 eq(S,["012","021"]);eq(b,2);eq([...M].sort((a,b)=>a-b),[a,3,4,5,6,7,8,9]);
 for(let m of "YGLR")for(let d of digits)eq(hint(S[0],m,d,0),hint(S[1],m,d,0));
 eq(S.map(t=>hint(t,"L","12",0)),[2,1]);
 outcomes.push(a===1?1440:720);
}
const width=[];
for(let r of [3,4,5,6]){
 const H=[];
 for(let m=0;m<1024;m++){
  let s=letters.filter(d=>m>>d&1),k=s.length;if(k-Number(s.includes(1))!==r||s.includes(k))continue;
  const bits=4*(m>>1&1)+2*(m&1)+Number(s.includes(r)||s.includes(r+1));H.push([s,bits]);
 }
 eq(new Set(H.map(x=>x[1])).size,8);
 let tries=0,success=0,A=new Int8Array(10);
 function gen(i,left){
  if(i===9){A[9]=left;tries++;const B=Array(8).fill(-1);
   for(let [S,key] of H){let x=S.reduce((z,d)=>z+A[d],0);if(B[x]<0)B[x]=key;else if(B[x]!==key)return;}success++;return;}
  for(let n=0;n<=left;n++){A[i]=n;gen(i+1,left-n);}
 }
 for(let w=1;w<=7;w++)gen(0,w);
 eq(success,0);width.push(tries);
}
return {outcomes,width};
}
function verifyAll(T){
 let weights=k=>k===5?24:6, old=new Map, blind=new Map,lift=new Map,newT=new Map;
 let A=replay(5,T.old,false,old),U=replay(5,T.U,false,blind),V=replay(5,T.V,false,lift),N=replay(5,T.winner,false,newT);
 let oldj=[];for(let t of [T.n,T.w,T.reverse,T.sc])oldj.push(replay(5,t));
 const actual=[A.total,oldj[0].total,oldj[1].total,U.total,oldj[2].total,V.total,oldj[3].total,N.total];
 if(String(actual)!=="851352,850380,851352,551316,548028,851352,867240,868032")throw Error("real plays");
 let gap={},by={};
 for(let [s,t] of blind){
  const k=t.k,z=k===5?"6":"5",u=[...s].map(d=>d==="2"?z:d===z?"2":d).join("");
  let a=old.get(u),v=lift.get(s),n=newT.get(s);
  if(a.score!==v.score)throw Error("pointwise neutral recompilation");
  let delta=a.score-t.score,d=gap[delta]??=[0,0];d[0]++;d[1]+=weights(k);
  by[t.enc]=(by[t.enc]??0)+weights(k)*(n.score-v.score);
 }
 if(gap[1][0]!==30323||gap[1][1]!==300036||gap[0][0]!==16717||Object.keys(gap).length!==2)throw Error("debt");
 if(String([by[7],by[6],by[5],by[4]])!=="3624,5862,5862,1332"||[0,1,2,3].some(z=>by[z]))throw Error("disjoint patches");
 return {actual,A,U,V,N,gap,by};
}
const fs=require("node:fs");
const result=process.argv[2]?verifyAll(JSON.parse(fs.readFileSync(process.argv[2],"utf8"))):null;
console.log(JSON.stringify({small:small(),result}));
