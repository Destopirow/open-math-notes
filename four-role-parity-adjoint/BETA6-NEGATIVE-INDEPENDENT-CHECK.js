const local=(()=>{const parity=x=>{let n=0;while(x){x&=x-1;n^=1}return n},sgn=(x,t)=>1-2*parity(x&t);
const modes=[0,1,2,4,8,15];
function rank(A){A=A.map(r=>r.slice());let r=0;for(let j=0;j<A[0].length&&r<A.length;j++){let k=A.findIndex((a,i)=>i>=r&&a[j]!==0);if(k<0)continue;[A[k],A[r]]=[A[r],A[k]];let q=A[r][j];for(let i=r+1;i<A.length;i++){let s=A[i][j];if(s)for(let t=j;t<A[i].length;t++)A[i][t]=q*A[i][t]-s*A[r][t]}r++}return r}
let rows=[];for(let x=15;x>=0;x--){let M=[...rows,x].map(r=>modes.map(t=>sgn(r,t)));if(rank(M)>rows.length)rows.push(x);if(rows.length===6)break}
let A=rows.map((r,i)=>[...modes.map(t=>sgn(r,t)),...Array.from({length:6},(_,j)=>Number(j===i))]),det=1;for(let j=0;j<6;j++){let k=A.findIndex((r,i)=>i>=j&&r[j]);if(k!==j){[A[k],A[j]]=[A[j],A[k]];det=-det}let p=A[j][j];det*=p;A[j]=A[j].map(v=>v/p);for(let i=0;i<6;i++)if(i!==j){let q=A[i][j];A[i]=A[i].map((v,t)=>v-q*A[j][t]);}}
let L=Array.from({length:16},(_,x)=>Array.from({length:6},(_,j)=>modes.reduce((s,t,i)=>s+sgn(x,t)*A[i][6+j],0)));
if(L.some(r=>r.some(v=>Math.abs(v*64-Math.round(v*64))>1e-8)))throw Error("inverse");
L=L.map(r=>r.map(v=>Math.round(v*64)));
for(let x=0;x<16;x++)for(let t of modes)if(L[x].reduce((s,u,j)=>s+u*sgn(rows[j],t),0)!==64*sgn(x,t))throw Error('exact verify');
let data=[],num=[];for(let e=0;e<2;e++){let tab=new Map(),n=0,v=Array(6).fill(0);
function rec(i){if(i===6){let m=L.map((r,x)=>r.reduce((s,u,j)=>s+u*v[j],0)+(e&&x===0?192:0));if(m.some(x=>x%64||Math.abs(x)>128))return;n++;let p=0,q=0,ps=0,qs=0;for(let z of m){if(Math.abs(z)===64){p++;ps+=z/64;}else if(Math.abs(z)===128){q++;qs+=z/128;}}let key=p+","+q;if(!tab.has(key))tab.set(key,new Set());tab.get(key).add(ps+","+qs);return}for(let z=-2;z<=2;z++){v[i]=z-(e&&rows[i]===0?3:0);rec(i+1)}}rec(0);data.push(Object.fromEntries([...tab].map(([k,s])=>[k,[...s].sort().map(x=>x.split(",").map(Number))])));num.push(n)}
return {rows,det,L,num,data}})();
function verify(local){
const rows=Object.entries(local[0]).map(([k,vals])=>({p:+k.split(",")[0],q:+k.split(",")[1],vals})).filter(x=>x.p+x.q>0&&x.p<=15&&x.q<=14),exc=Object.entries(local[1]).map(([k,vals])=>({p:+k.split(",")[0],q:+k.split(",")[1],vals})).filter(x=>x.p<=15&&x.q<=14);
let pop=[];function build(start,p,q,types,pc,qc,E){if(p===15&&q<=14&&q%2===0&&pc>=2&&qc>=3-(14-q)/2)pop.push({E,types:[...types],dQ:(14-q)/2,pc});if(types.length>=7)return;for(let j=start;j<rows.length;j++){let t=rows[j];if(p+t.p<=15&&q+t.q<=14){types.push(j);build(j,p+t.p,q+t.q,types,pc+(t.p>0),qc+(t.q>0),E);types.pop();}}}
for(let E of exc)build(0,E.p,E.q,[],+(E.p>0),+(E.q>0),E);
const countH2=pop.filter(x=>x.pc>=4).length;let outputs=[];
for(let h of [0,1]){
let A=h?[2,2,0,0,0,0,0,0]:[1,1,1,1,0,0,0,0],alpha=h?[2,0,0,0,0,0,0,0]:[1,1,1,-1,0,0,0,0];let seen=new Set(),anti=[],stats={populations:0,physicalAssignments:0,signedChecks:0,anti:0,ordinaryChecks:0,survivors:0};
let C=Array(8).fill(0),D0=Array(8).fill(0),P=Array(8).fill(0),Q=Array(8).fill(0);
function fullSpan(){let mask=1;const add=v=>{let m=mask;for(let x=0;x<8;x++)if(m>>x&1)mask|=1<<(x^v)};add(1);if(!h)add(2);for(let j=1;j<8;j++)if(C[j])add(j);return mask===255;}
function ordinary(b,s,dQ){
for(let c=0;c<8;c++){let B=Array(8).fill(0);B[b]+=6;B[c]+=2;let A2B=A.map((x,i)=>x+2*B[i]),twoAB=A.map((x,i)=>2*x+B[i]);let rhs=A.map((x,t)=>64+3*x-A2B.reduce((z,k,i)=>z+k*C[t^i],0)-twoAB.reduce((z,k,i)=>z+k*D0[t^i],0));
if(rhs.some(x=>x%2))continue;rhs=rhs.map(x=>x/2);
let e=Array(8).fill(0);
function rec(j,left){if(j===7){e[j]=left;stats.ordinaryChecks++;if(rhs.every((z,t)=>z===twoAB.reduce((w,k,i)=>w+k*e[t^i],0)))return true;return false;}
for(let i=0;i<=left;i++){e[j]=i;if(rec(j+1,left-i))return true}return false}
if(rec(0,dQ))return {c,e:e.slice()};
}return null;
}
for(let z of pop){if(z.pc<2+h)continue;let admiss=[];for(let a=0;a<=2**h;a++){let k=(z.dQ+2*a-1)/3;if(Number.isInteger(k)&&k>=0&&k<=3)admiss.push(a)}if(!admiss.length)continue;stats.populations++;
let counts=new Map();for(let j of z.types)counts.set(j,(counts.get(j)||0)+1);
const total=z.types.length;
C[0]=z.E.p;D0[0]=z.E.q;
for(let [p,q] of z.E.vals){P[0]=p;Q[0]=q;
function assign(j,left){if(left===0){stats.physicalAssignments++;if(!fullSpan())return;
let key=[C,D0,P,Q].map(a=>a.join(",")).join("|");if(seen.has(key))return;seen.add(key);
let base=alpha.map((_,t)=>alpha.reduce((sum,a,i)=>sum+a*(P[t^i]+2*Q[t^i]),0));
for(let b=0;b<8;b++){if(!admiss.some(a=>a<=A[b]))continue;for(let s of [-1,1]){stats.signedChecks++;if(!base.every((x,t)=>x+4*s*(Q[t^b]+2*P[t^b])===3*alpha[t]))continue;stats.anti++;anti.push({b,s,C:[...C],D0:[...D0],P:[...P],Q:[...Q],dQ:z.dQ});let witness=ordinary(b,s,z.dQ);if(witness)stats.survivors++}}
return;}
if(j===8||8-j<left)return;
if(8-j>left)assign(j+1,left);
for(let [idx,v]of counts)if(v){let t=rows[idx];counts.set(idx,v-1);C[j]=t.p;D0[j]=t.q;for(let [x,y]of t.vals){P[j]=x;Q[j]=y;assign(j+1,left-1)}C[j]=D0[j]=P[j]=Q[j]=0;counts.set(idx,v);}
}assign(1,total);}
}
outputs.push({h,stats,anti});
}
return {populations:pop.length,countH2,outputs};
}
console.log(JSON.stringify({rows:local.rows,det:local.det,localCounts:local.num,localSignPairs:local.data,result:verify(local.data)},null,2));
