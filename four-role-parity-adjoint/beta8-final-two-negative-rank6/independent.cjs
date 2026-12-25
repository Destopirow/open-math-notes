'use strict';
// Independently implemented; reuses the prior independent RREF/D-first ordinary kernel, not the new author code.
function negativeAudit(){
'use strict';
// Independent RREF/D-first/Q-first certificate. No author code or data input.

function audit(){
 const idx=Array.from({length:16},(_,i)=>i),S=[0,1,2,4,8,16,32,63],par=x=>{let p=0;while(x){x&=x-1;p^=1}return p},W=(a)=>{let b=a.slice();for(let k=1;k<b.length;k*=2)for(let j=0;j<b.length;j+=2*k)for(let i=j;i<j+k;i++){let v=b[i],u=b[i+k];b[i]=v+u;b[i+k]=v-u}return b},skey=a=>a.join("");
 // enumerate the unique RREF basis of each binary 2-plane, then take normal-form free coordinates.
 let raw=new Map(),np=0;
 for(let p=0;p<6;p++)for(let q=p+1;q<6;q++)for(let a=0;a<64;a++)if((a&((1<<(p+1))-1))===(1<<p)&&!(a>>q&1))for(let b=0;b<64;b++)if((b&((1<<(q+1))-1))===(1<<q)){
 np++;let free=Array.from({length:6},(_,j)=>j).filter(j=>j!==p&&j!==q);let project=x=>{if(x>>p&1)x^=a;if(x>>q&1)x^=b;return free.reduce((v,j,i)=>v|((x>>j&1)<<i),0)};let images=S.map(project);
 for(const off of idx){let B=idx.map(()=>0);for(const y of images)B[y^off]++;let h=skey(B);raw.set(h,(raw.get(h)||0)+1)}
 }
 if(np!==651)throw Error('plane '+np);
 // enumerate GL(4,2) using extensions of the entire span; canonicalize fixing zero
 let maps=[];function extend(span){if(span.length===16){maps.push(span);return}for(let x=1;x<16;x++)if(!span.includes(x))extend(span.concat(span.map(y=>y^x)))}extend([0]);if(maps.length!==20160)throw Error('GL');
 let lookup=new Map(),classes=new Map();
 for(const [h,count] of raw){if(!lookup.has(h)){let img=maps.map(f=>f.map(j=>h[j]).join(""));let rep=img.reduce((a,b)=>a<b?a:b);for(const v of img)lookup.set(v,rep)}let rep=lookup.get(h);classes.set(rep,(classes.get(rep)||0)+count)}
 // unsigned D first, then solve C at every frequency; split along a supplied arbitrary nonzero line.
 const signStates=[];for(const t of [1,-1])for(let q=-14;q<=14;q+=2)for(let p=-15;p<=15;p+=2)if((2+12*t)*p+(4+6*t)*q===6)signStates.push([p,q,t]);
 function weak(m,n,fn){let a=Array(n);function rec(i,left){if(i===0){a[0]=left;fn(a);return}for(let k=left;k>=0;k--){a[i]=k;rec(i-1,left-k)}}rec(n-1,m)}
 function split(B,l){let H=[],pivot=31-Math.clz32(l),lo=(1<<pivot)-1;for(let x=0;x<16;x++){let e=x>>pivot&1,y=e?x^l:x;let j=(y&lo)|((y>>(pivot+1))<<pivot);H[j+8*e]=B[x]}return H}
 const invertC=(d,b)=>b===4?1-d:b===-4?d-3:3-2*d;
 function solve(H){let b=W(H.slice(0,8).map((v,j)=>v+H[j+8])),bh=W(H.slice(0,8).map((v,j)=>v-H[j+8])),spec=W(H),out={coarse:0,dLifts:0,pairs:0,branchMatches:signStates.map(()=>0),qChecks:signStates.map(()=>0),records:[]};
 weak(14,8,d=>{
   let dw=W(d),cs=W(dw.map((v,j)=>j?invertC(v,b[j]):15));if(cs.some(v=>v<0||v%8))return;let c=cs.map(v=>v/8);out.coarse++;
   let low=Array(8);function lift(j){if(j<8){for(let x=0;x<=d[j];x++){low[j]=x;lift(j+1)}return}out.dLifts++;
      let dw1=W(low.map((v,i)=>2*v-d[i])),cd=W(dw1.map((v,i)=>invertC(v,bh[i])));if(cd.some((v,i)=>Math.abs(v)>8*c[i]||(8*c[i]+v)%16))return;out.pairs++;let C=c.map((v,i)=>(8*v+cd[i])/16).concat(c.map((v,i)=>(8*v-cd[i])/16)),D=low.slice().concat(low.map((v,i)=>d[i]-v));
      // validate original ordinary equations directly at all frequencies.
      let CH=W(C),DH=W(D);for(let k=0;k<16;k++)if((4+2*spec[k])*CH[k]+(8+spec[k])*DH[k]!== (k?12:524))throw Error('ordinary mismatch');
      for(let si=0;si<signStates.length;si++){let [P,Q,tau]=signStates[si],q=Array(16),suf=Array(17).fill(0);for(let k=15;k>=0;k--)suf[k]=suf[k+1]+D[k];
        // Enumerate negative charge for Q first; coefficient of pHat never vanishes. Compute p directly, retaining all singular directions.
        function neg(k,left){if(k===16){if(left)return;out.qChecks[si]++;let qh=W(q);for(let n=0;n<16;n++)if(H[n]){let ph=qh.map((x,i)=>{let u=tau*(spec[i]-2*(par(i&n)?-1:1));return (6-(4+u)*x)/(2+2*u)});if(ph[0]!==P||ph.some(x=>!Number.isInteger(x)||Math.abs(x)>15||x%2===0))continue;let P16=W(ph);if(P16.some((x,i)=>Math.abs(x)>16*C[i]||(16*C[i]+x)%32))continue;out.branchMatches[si]++;out.records.push({H:H.slice(),n,P,Q,tau,C:C.slice(),D:D.slice(),p:P16.map(v=>v/16),q:q.slice()})}return}
          for(let n=Math.min(left,D[k]);n>=Math.max(0,left-suf[k+1]);n--){q[k]=D[k]-2*n;neg(k+1,left-n)}}
        neg(0,(14-Q)/2)
      }
   }lift(0)
 });return out}
 // These nonzero lines are used only to reduce enumeration time; every line gives the same answer.
 return {planes:np,raw:raw.size,orbits:classes.size,states:signStates,classes:[...classes.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,count])=>({k,count,spec:W([...k].map(Number))})),solve,split};
}


const z=audit(),hints={"0000000200021111":4,"0000000200111102":15,"0000001100111111":14,"0000001101010112":15,"0000001101010130":14,"1000000100010113":7,"1000000100011022":14,"1000000100012111":13,"1000000101111110":8,"2000000000021111":8,"2000001101010110":1,"3000000100010111":1};return {states:z.states,rows:z.classes.filter(c=>["0000001100111111","1000000101111110"].includes(c.k)).map(c=>({stencil:c.k,...z.solve(z.split([...c.k].map(Number),hints[c.k]))}))};
}

function audit4(recs){
const W=a=>{let b=a.slice();for(let k=1;k<b.length;k*=2)for(let j=0;j<b.length;j+=2*k)for(let i=j;i<j+k;i++){let x=b[i],y=b[i+k];b[i]=x+y;b[i+k]=x-y}return b};const sum=a=>a.reduce((s,x)=>s+x,0),chi=(x)=>{let p=0;while(x){x&=x-1;p^=1}return p?-1:1};
let regs=[];for(let v=0;v<2;v++)for(let a=0;a<2;a++)for(let c=1;c<15;c++){let C=[c,15-c],D=C.map(x=>22-2*x);if(D.some(x=>x<=0))continue;for(let p=-C[0];p<=C[0];p+=2)for(let q=-D[0];q<=D[0];q+=2){let P=[p,1-p],Q=[q,-8-q];if(Math.abs(P[1])>C[1]||Math.abs(Q[1])>D[1])continue;if([0,1].every(i=>2*(P[i^a]+2*Q[i^a]-3*((i^a)===0))-6*(2*P[i^v]+Q[i^v])===0))regs.push({v,a,C,D,P,Q})}}
let counts={records:recs.length,regs:regs.length,Csplits:0,Qvalid:0,Doptions:0,pass:0};
function distribute(cap,total,fn){let x=Array(cap.length),suf=[...cap,0];for(let j=cap.length-1;j>=0;j--)suf[j]+=suf[j+1];function f(j,left){if(j===cap.length){if(!left)fn(x);return}for(let v=Math.max(0,left-suf[j+1]);v<=Math.min(cap[j],left);v++){x[j]=v;f(j+1,left-v)}}f(0,total)}
for(const z of recs){let bh=W(z.H),sh=bh.map((x,j)=>x-2*chi(j&z.n)),Cp=z.C.map((x,j)=>(x+z.p[j])/2),Cm=z.C.map((x,j)=>(x-z.p[j])/2);for(const r of regs){let t=(r.a^r.v)?1:-1;
 distribute(Cp,(r.C[0]+r.P[0])/2,cp=>distribute(Cm,(r.C[0]-r.P[0])/2,cm=>{
 counts.Csplits++;let C0=cp.map((x,j)=>x+cm[j]),P0=cp.map((x,j)=>x-cm[j]),ph=W(P0.map((x,j)=>2*x-z.p[j]));let qh=ph.map((x,j)=>(6-(2+2*t*sh[j])*x)/(4+t*sh[j]));if(qh.some(x=>!Number.isInteger(x)))return;let q16=W(qh);if(q16.some((x,j)=>(x+16*z.q[j])%32))return;let Q0=q16.map((x,j)=>(x+16*z.q[j])/32);if(sum(Q0)!==r.Q[0]||Q0.some((x,j)=>Math.abs(x)+Math.abs(z.q[j]-x)>z.D[j]))return;counts.Qvalid++;
 let min=Q0.map(Math.abs),cap=min.map((x,j)=>(z.D[j]-Math.abs(z.q[j]-Q0[j])-x)/2),left=(r.D[0]-sum(min))/2;if(left<0||!Number.isInteger(left)||cap.some(x=>!Number.isInteger(x)||x<0))return;distribute(cap,left,rest=>{counts.Doptions++;let D0=rest.map((x,j)=>2*x+min[j]),w=W(C0.map((x,j)=>2*(2*x-z.C[j])+(2*D0[j]-z.D[j])));if(w.every((x,j)=>x*bh[j]===0))counts.pass++})
 }))
}}
return {counts,regs}
}

function geomAudit(){
const par=x=>{let p=0;while(x){x&=x-1;p^=1}return p};const wal=a=>a.map((_,h)=>a.reduce((s,x,i)=>s+(par(i&h)?-1:1)*x,0));
const maps=[];function extend(s){if(s.length===8){maps.push(s);return}for(let x=1;x<8;x++)if(!s.includes(x))extend(s.concat(s.map(y=>x^y)))}extend([0]);
const S={six:[0,1,2,4,8,15,16,16],four:[0,1,2,3,16,20,24,28]};
let classes={},coverage={},reps={};for(const [name,sites] of Object.entries(S)){classes[name]={};coverage[name]={};let cnt=0;
 for(let p=0;p<5;p++)for(let q=p+1;q<5;q++)for(let a=0;a<32;a++)if((a&((1<<(p+1))-1))===(1<<p)&&!(a>>q&1))for(let b=0;b<32;b++)if((b&((1<<(q+1))-1))===(1<<q)){cnt++;let free=Array.from({length:5},(_,j)=>j).filter(j=>j!==p&&j!==q);let proj=x=>{if(x>>p&1)x^=a;if(x>>q&1)x^=b;return free.reduce((v,j,i)=>v|((x>>j&1)<<i),0)};
 let B=Array(8).fill(0);for(const s of sites)B[proj(s)]++;let key=maps.map(f=>f.map(x=>B[x]).join("")).reduce((a,b)=>a<b?a:b);classes[name][key]=(classes[name][key]||0)+1;
 let cand=new Set;for(let l=1;l<32;l++)if(par(l&a)||par(l&b)){let G=Array(8).fill(0);for(const s of sites)G[proj(s)]+=par(s&l)?-1:1;for(const f of maps)if(f.map(x=>B[x]).join("")===key)cand.add(f.map(x=>G[x]).join(","))}
 const allowed={"20000222":["0,0,0,0,0,-2,-2,0"],"20021111":["0,0,0,-2,-1,-1,-1,1","2,0,0,-2,-1,-1,-1,-1"],"10011221":["1,0,0,-1,-1,-2,-2,1","1,0,0,-1,-1,-2,0,-1"]};
 if(allowed[key]){let g=allowed[key].find(x=>cand.has(x));if(!g)throw Error("uncovered actual plane");let tag=key+"/"+g;coverage[name][tag]=(coverage[name][tag]||0)+1;reps[tag]=wal(g.split(",").map((x,i)=>Number(x)-(i===0?2:0)))}
 }
 if(cnt!==155)throw Error("RREF census");
}
return {classes,coverage,reps,rooted:[...new Set(Object.values(classes).flatMap(Object.keys))].sort()}
}

function audit3(rooted){
const W=a=>{let b=a.slice();for(let k=1;k<b.length;k*=2)for(let j=0;j<b.length;j+=2*k)for(let i=j;i<j+k;i++){let x=b[i],y=b[i+k];b[i]=x+y;b[i+k]=x-y}return b};const par=x=>{let p=0;while(x){x&=x-1;p^=1}return p};function weak(m,n,fn){let a=Array(n);function f(i,left){if(i===n-1){a[i]=left;fn(a);return}for(let x=0;x<=left;x++){a[i]=x;f(i+1,left-x)}}f(0,m)}
const idx=Array.from({length:8},(_,i)=>i),maps=[];function ext(s){if(s.length===8){maps.push(s);return}for(let a=1;a<8;a++)if(!s.includes(a))ext(s.concat(s.map(x=>x^a)))}ext([0]);let reps=new Set;weak(8,8,B=>{let bh=W(B);if(bh.slice(1).some(x=>![0,-4,4].includes(x)))return;let h=maps.map(f=>f.map(i=>B[i]).join("")).reduce((a,b)=>a<b?a:b);reps.add(h)});
let pop=[];for(let v=0;v<2;v++)for(let C0=1;C0<15;C0++)for(let D0=1;D0<14;D0++){let C=[C0,15-C0],D=[D0,14-D0];if([0,1].some(i=>4*(C[i]+2*D[i])+8*(2*C[i^v]+D[i^v])!==256+12*(i===0)))continue;for(let tau of [-1,1])for(let p0=-C[0];p0<=C[0];p0+=2)for(let p1=-C[1];p1<=C[1];p1+=2)for(let q0=-D[0];q0<=D[0];q0+=2)for(let q1=-D[1];q1<=D[1];q1+=2){let p=[p0,p1],q=[q0,q1];if([0,1].some(i=>2*(p[i]+2*q[i])+6*tau*(2*p[i^v]+q[i^v])!==6*(i===0)))continue;pop.push({v,C,D,p,q,tau})}}
let rows=[];function solve(B,v){let Bh=W(B),H=v?Array(8).fill(0).concat(B):B.concat(Array(8).fill(0)),spec=W(H);let st=pop.filter(a=>a.v===v),reg=new Map;for(const p of st){let key=p.C[0]+"|"+p.D[0];if(!reg.has(key))reg.set(key,[]);reg.get(key).push(p)}
let marks=idx.filter(j=>B[j]&&(!v||j===0)).map(j=>j+8*v);let tables=new Map;
for(const tau of [-1,1])for(const n of marks){let u=spec.map((x,j)=>tau*(x-2*(par(j&n)?-1:1)));tables.set(tau+"|"+n,u.map(b=>Array.from({length:29},(_,j)=>{let x=(6-(4+b)*(j-14))/(2+2*b);return Number.isInteger(x)&&Math.abs(x)<=15&&x%2?x:99})))}
let o={stencil:B.join(""),v,coarse:0,splitD:0,pairs:0,qCount:0,records:[]};let subtract=(d,b,r)=> (r-(8+b)*d)/(4+2*b);
weak(14,8,d=>{let dh=W(d),ch=dh.map((x,i)=>i?subtract(x,Bh[i],12):15);if(ch.some(x=>!Number.isInteger(x)))return;let cw=W(ch);if(cw.some(x=>x<0||x%8))return;let c=cw.map(x=>x/8);o.coarse++;let d0=Array(8).fill(0),d0s=new Set(st.map(s=>s.D[0]));
function lift(i,D0){if(i<8){for(let j=0;j<=d[i];j++){d0[i]=j;lift(i+1,D0+j)}return}
if(!d0s.has(D0))return;o.splitD++;let dd=W(d0.map((x,i)=>2*x-d[i]));let cc=dd.map((x,i)=>subtract(x,(v?-1:1)*Bh[i],12));if(cc.some(x=>!Number.isInteger(x)))return;let ccw=W(cc);if(ccw.some((x,i)=>Math.abs(x)>8*c[i]||(8*c[i]+x)%16))return;let c0=c.map((x,i)=>(8*x+ccw[i])/16),C0=c0.reduce((a,b)=>a+b,0),regs=reg.get(C0+"|"+D0);if(!regs)return;o.pairs++;let C=c0.concat(c0.map((x,i)=>c[i]-x)),D=d0.concat(d0.map((x,i)=>d[i]-x));let q=Array(16),suf=[...D,0];for(let k=15;k>=0;k--)suf[k]+=suf[k+1];
for(const r of regs){function neg(k,left){if(k===8){if(left)return;return neg2(8,(14-D0-r.q[1])/2)}let mx=suf[k+1]-suf[8];for(let n=Math.max(0,left-mx);n<=Math.min(D[k],left);n++){q[k]=D[k]-2*n;neg(k+1,left-n)}}
function neg2(k,left){if(k===16){if(left)return;o.qCount++;let qh=W(q);for(const n of marks){let tab=tables.get(r.tau+"|"+n),ph=qh.map((x,j)=>tab[j][x+14]);if(ph.includes(99))continue;let pw=W(ph);if(pw.some((x,i)=>Math.abs(x)>16*C[i]||(16*C[i]+x)%32))continue;let p=pw.map(x=>x/16);if(p.slice(0,8).reduce((a,b)=>a+b,0)!==r.p[0]||p.slice(8).reduce((a,b)=>a+b,0)!==r.p[1])continue;o.records.push({C:C.slice(),D:D.slice(),p,q:q.slice(),tau:r.tau,B:B.slice(),v,n})}return}
let mx=suf[k+1];for(let n=Math.max(0,left-mx);n<=Math.min(D[k],left);n++){q[k]=D[k]-2*n;neg2(k+1,left-n)}}neg(0,(D0-r.q[0])/2)}
}lift(0,0)});return o}
for(let v=0;v<2;v++)for(let h of (v?rooted:[...reps].sort()))rows.push(solve([...h].map(Number),v));return {reps:[...reps].sort(),pop,rows};
}

function liftAudit(rows,geom){
const W=a=>{let b=a.slice();for(let k=1;k<b.length;k*=2)for(let j=0;j<b.length;j+=2*k)for(let i=j;i<j+k;i++){let x=b[i],y=b[i+k];b[i]=x+y;b[i+k]=x-y}return b};
const conv=(g,z)=>g.map((_,x)=>g.reduce((s,v,j)=>s+v*z[x^j],0));let settings=[[4,1,0],[4,1,4]];for(let s of [-1,1])for(let k of [-4,0,4])settings.push([0,s,k]);
let results={};
for(const [id,spec] of Object.entries(geom.reps)){let [key,gs]=id.split("/"),g=gs.split(",").map(Number),recs=rows.find(r=>r.v===1&&r.stencil===key).records;
let result={coarse:recs.length,smallSignedChoices:0,integralSignedOrientations:0,terminalMatches:0,ordinaryVectors:0};for(const r of recs){const cost=i=>r.C.slice(i,i+8).reduce((s,x,j)=>s*(x+1)*(r.D[i+j]+1),1);
const L=cost(0)<=cost(8)?0:8,R=8-L,pi=Array(8),qi=Array(8);
function slices(b,p,q,action){let C=Array(8),D=Array(8);function f(j){if(j===8){let T=C.map((x,i)=>x+2*D[i]),Z=C.map((x,i)=>2*x+D[i]);result.ordinaryVectors++;action(T,Z);return}
let i=b+j,cp=(r.p[i]+p[j])/2,cm=(r.p[i]-p[j])/2,dp=(r.q[i]+q[j])/2,dm=(r.q[i]-q[j])/2;for(let x=Math.abs(cp);x<=r.C[i]-Math.abs(cm);x+=2)for(let y=Math.abs(dp);y<=r.D[i]-Math.abs(dm);y+=2){C[j]=2*x-r.C[i];D[j]=2*y-r.D[i];f(j+1)}}f(0)}
function enumerate(j){if(j!==8){for(let p=-r.C[L+j];p<=r.C[L+j];p+=2)for(let q=-r.D[L+j];q<=r.D[L+j];q+=2){pi[j]=p;qi[j]=q;enumerate(j+1)}return}
result.smallSignedChoices++;let wh=W(pi.map((p,k)=>p+2*qi[k]-3*(L+k===0))),nh=W(pi.map((p,k)=>2*p+qi[k]));
for(let sign of [-1,1]){let e=sign*r.tau;let wj=nh.map((x,k)=>-e*spec[k]*x/2),nj=wh.map((x,k)=>-2*e*x/spec[k]);if(wj.some(x=>!Number.isInteger(x))||nj.some(x=>!Number.isInteger(x)))continue;let w=W(wj),n=W(nj);if(w.some(x=>x%8)||n.some(x=>x%8))continue;let mj=w.map((x,k)=>x/8+3*(R+k===0)),p=n.map((x,k)=>(2*x/8-mj[k])/3),q=n.map((x,k)=>(2*mj[k]-x/8)/3);if(p.some((x,k)=>!Number.isInteger(x)||Math.abs(x)>r.C[R+k]||(x+r.C[R+k])%2)||q.some((x,k)=>!Number.isInteger(x)||Math.abs(x)>r.D[R+k]||(x+r.D[R+k])%2))continue;result.integralSignedOrientations++;
for(const [a,s,k]of settings){if(s!==sign)continue;let left=new Set;const pack=(x,y)=>x.join(",")+"|"+y.join(",");slices(L,pi,qi,(T,Z)=>{let desired=T.map((x,j)=>3*k*(L+j===0)-a*x);left.add(pack(desired,conv(g,Z)))});slices(R,p,q,(T,Z)=>{let desired=T.map((x,j)=>3*k*(R+j===0)-a*x);if(left.has(pack(conv(g,Z),desired)))result.terminalMatches++})}
}
}enumerate(0)}
results[id]=result;
}
return results
}
const z=negativeAudit(),r4=audit4(z.rows.flatMap(r=>r.records)),g=geomAudit(),h=audit3(g.rooted),l=liftAudit(h.rows,g);const rows=h.rows.map(x=>({k:x.stencil,v:x.v,ordinary:x.pairs,matched:x.records.length,qCount:x.qCount,splitD:x.splitD}));const counts=h.rows.reduce((o,x)=>({coarse:o.coarse+x.coarse,splitD:o.splitD+x.splitD,pairs:o.pairs+x.pairs,charges:o.charges+x.qCount}),{coarse:0,splitD:0,pairs:0,charges:0});console.log(JSON.stringify({rank4:r4,geometries:g,rank3:{pop:h.pop.length,rows,counts},terminal:l},null,2));
