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


const z=audit(),hints={"0000000200021111":4,"0000000200111102":15,"0000001100111111":14,"0000001101010112":15,"0000001101010130":14,"1000000100010113":7,"1000000100011022":14,"1000000100012111":13,"1000000101111110":8,"2000000000021111":8,"2000001101010110":1,"3000000100010111":1};return {states:z.states,rows:z.classes.map(c=>({stencil:c.k,...z.solve(z.split([...c.k].map(Number),hints[c.k]))}))};
}
function positiveAudit(){
const W=a=>{let b=a.slice();for(let k=1;k<b.length;k*=2)for(let j=0;j<b.length;j+=2*k)for(let i=j;i<j+k;i++){let v=b[i],u=b[i+k];b[i]=v+u;b[i+k]=v-u}return b};function weak(m,n,fn){let a=Array(n);function f(i,left){if(i===n-1){a[i]=left;fn(a);return}for(let x=0;x<=left;x++){a[i]=x;f(i+1,left-x)}}f(0,m)}const idx=Array.from({length:8},(_,i)=>i),maps=[];function ext(s){if(s.length===8){maps.push(s);return}for(let a=1;a<8;a++)if(!s.includes(a))ext(s.concat(s.map(x=>x^a)))}ext([0]);let reps=new Set;weak(8,8,B=>{let xor=0;for(let i=0;i<8;i++)if(B[i]%2)xor^=i;if(xor)return;let bh=W(B);if(bh.slice(1).some(x=>![0,-4,4].includes(x)))return;let h=maps.map(f=>f.map(i=>B[i]).join("")).reduce((a,b)=>a<b?a:b);reps.add(h)});
let pop=[];for(let v=0;v<2;v++)for(let C0=1;C0<15;C0++)for(let D0=1;D0<14;D0++){let C=[C0,15-C0],D=[D0,14-D0];if([0,1].some(i=>4*(C[i]+2*D[i])+8*(2*C[i^v]+D[i^v])!==256+12*(i===0)))continue;for(let tau of [-1,1])for(let p0=-C[0];p0<=C[0];p0+=2)for(let p1=-C[1];p1<=C[1];p1+=2)for(let q0=-D[0];q0<=D[0];q0+=2)for(let q1=-D[1];q1<=D[1];q1+=2){let p=[p0,p1],q=[q0,q1];if([0,1].some(i=>2*(p[i]+2*q[i])+8*tau*(2*p[i^v]+q[i^v])!==6*(i===0)))continue;pop.push({v,C,D,p,q,tau})}}
let rows=[];function solve(B,v,standard=false){let Bh=W(B),H=v?Array(8).fill(0).concat(B):B.concat(Array(8).fill(0)),spec=W(H);let st=pop.filter(a=>a.v===v),reg=new Map;for(const p of st){let key=p.C[0]+"|"+p.D[0];if(!reg.has(key))reg.set(key,[]);reg.get(key).push(p)}
let o={stencil:B.join(""),v,standard,coarse:0,splitD:0,pairs:0,qCount:0,records:[]};let subtract=(d,b,r)=> (r-(8+b)*d)/(4+2*b);
weak(14,8,d=>{let dh=W(d),ch=dh.map((x,i)=>i?subtract(x,Bh[i],12):15);if(ch.some(x=>!Number.isInteger(x)))return;let cw=W(ch);if(cw.some(x=>x<0||x%8))return;let c=cw.map(x=>x/8);o.coarse++;let d0=Array(8).fill(0);
function lift(i,D0){if(i<8){for(let j=0;j<=d[i];j++){d0[i]=j;lift(i+1,D0+j)}return}
if(!st.some(s=>s.D[0]===D0))return;o.splitD++;let dd=W(d0.map((x,i)=>2*x-d[i]));let cc=dd.map((x,i)=>subtract(x,(v?-1:1)*Bh[i],12));if(cc.some(x=>!Number.isInteger(x)))return;let ccw=W(cc);if(ccw.some((x,i)=>Math.abs(x)>8*c[i]||(8*c[i]+x)%16))return;let c0=c.map((x,i)=>(8*x+ccw[i])/16),C0=c0.reduce((a,b)=>a+b,0),regs=reg.get(C0+"|"+D0);if(!regs)return;o.pairs++;let C=c0.concat(c0.map((x,i)=>c[i]-x)),D=d0.concat(d0.map((x,i)=>d[i]-x));let q=Array(16),su=Array(18).fill(0);for(let k of [7,6,5,4,3,2,1,0])su[k]=su[k+1]+D[k];for(let k=15;k>=8;k--)su[k+1]=su[k+2]+D[k]; // use direct remaining instead to avoid index ambiguity
for(const r of regs){function neg(k,left){if(k===8){if(left)return;return neg2(8,(D.reduce((a,b)=>a+b,0)-D0-r.q[1])/2)}let mx=D.slice(k+1,8).reduce((a,b)=>a+b,0);for(let n=Math.max(0,left-mx);n<=Math.min(D[k],left);n++){q[k]=D[k]-2*n;neg(k+1,left-n)}}
function neg2(k,left){if(k===16){if(left)return;o.qCount++;let qh=W(q),ph=qh.map((x,i)=>(6-(4+r.tau*spec[i])*x)/(2+2*r.tau*spec[i]));if(ph.some(x=>!Number.isInteger(x)||Math.abs(x)>15||x%2===0))return;let pw=W(ph);if(pw.some((x,i)=>Math.abs(x)>16*C[i]||(16*C[i]+x)%32))return;let p=pw.map(x=>x/16);if(p.slice(0,8).reduce((a,b)=>a+b,0)!==r.p[0])return;o.records.push({C:C.slice(),D:D.slice(),p,q:q.slice(),tau:r.tau,B:B.slice(),v});return}let mx=D.slice(k+1).reduce((a,b)=>a+b,0);for(let n=Math.max(0,left-mx);n<=Math.min(D[k],left);n++){q[k]=D[k]-2*n;neg2(k+1,left-n)}}neg(0,(D0-r.q[0])/2)}
}lift(0,0)});return o}
for(let h of [...reps].sort())for(let v=0;v<=1;v++)rows.push(solve([...h].map(Number),v));let std=solve([2,2,2,0,2,0,0,0],1,true);return {reps:[...reps].sort(),pop,rows,std};
}
function refine(records){
let settings=[[4,1,0],[4,1,4]];for(let s of [-1,1])for(let k of [-4,0,4])settings.push([0,s,k]);let checked=0,per=[],match=0;
function sitePoss(r,i){const counts=[(r.C[i]+r.p[i])/2,(r.C[i]-r.p[i])/2,(r.D[i]+r.q[i])/2,(r.D[i]-r.q[i])/2];if(counts.some(x=>x<0||x%1))throw Error("bad counts");let out=[];for(let a=0;a<=counts[0];a++)for(let b=0;b<=counts[1];b++)for(let c=0;c<=counts[2];c++)for(let d=0;d<=counts[3];d++){let m=2*a-counts[0],n=2*b-counts[1],u=2*c-counts[2],v=2*d-counts[3];let C=m+n,D=u+v,p=m-n,q=u-v;out.push([C+2*D,2*C+D,p+2*q-3*(i===0),2*p+q])}return out}
for(const r of records){let poss=Array.from({length:16},(_,i)=>sitePoss(r,i)),local=[];for(const [a,s,k]of settings){checked++;let masks=0;for(let x of [0,2,4,6]){function tuples(i){let j=i^1,out=new Set;for(let u of poss[i])for(let v of poss[j]){let dem=3*k*(i===0)-a*u[0],dem2=3*k*(j===0)-a*v[0],sig=-2*s*u[2],sig2=-2*s*v[2];if(dem!==dem2||sig!==sig2)continue;out.add([dem,sig,2*(u[1]+v[1]),2*r.tau*(u[3]+v[3])].join("|"))}return out}let A=tuples(x),B=tuples(x+8);let yes=false;for(const t of A){let p=t.split("|");if(B.has([p[2],p[3],p[0],p[1]].join("|"))){yes=true;break}}if(yes)masks|=1<<(x/2)}if(masks===15)match++;local.push(masks)}per.push(local)}
return {settings,records:records.length,checked,match,firstFailureCount:per.reduce((o,a)=>{for(let m of a)o[m]=(o[m]??0)+1;return o},{}),per};
}
function outsideAudit(z){const W=a=>{let b=a.slice();for(let k=1;k<b.length;k*=2)for(let j=0;j<b.length;j+=2*k)for(let i=j;i<j+k;i++){let v=b[i],u=b[i+k];b[i]=v+u;b[i+k]=v-u}return b};const rec=z.rows.flatMap(r=>r.records);const key=(H,n)=>H.join("")+"|"+n;const mark=new Map(rec.map(r=>[key(r.H,r.n),[r.H,r.n]]));const maps=[];function extend(span){if(span.length===16){maps.push(span);return}for(let x=1;x<16;x++)if(!span.includes(x))extend(span.concat(span.map(y=>y^x)))}extend([0]);let union=new Set;for(const [H,n]of mark.values())for(const f of maps)union.add(key(f.map(i=>H[i]),f.indexOf(n)));let survive=[...mark.values()].map(([H,n])=>Array.from({length:16},(_,x)=>x).filter(x=>union.has(key(H.map((v,i)=>H[i^x]),n^x))).length);let tests=0,pass=0;for(const r of rec){let bh=W(r.H),d1=Array(16);function enumD(i){if(i<16){for(let j=0;j<=r.D[i];j++){d1[i]=j;enumD(i+1)}return}tests++;let wh=W(d1),ch=wh.map((x,i)=>((i?0:256)-(8+bh[i])*x)/(4+2*bh[i]));if(ch.some(x=>!Number.isInteger(x)))return;const c16=W(ch);if(c16.some((x,i)=>x<0||x%16||x>16*r.C[i]))return;pass++}enumD(0)}return {distinctMarks:mark.size,union:union.size,offsetCounts:survive,repeated:rec.filter(r=>r.H.some(x=>x>1)).length,Dsplit:tests,remaining:pass,sumQ:z.rows.reduce((a,r)=>a+r.qChecks.reduce((a,b)=>a+b,0),0)}}
const mode=process.argv[2]||"both";let result={};if(mode!=="positive"){const z=negativeAudit();result.negative={states:z.states,rows:z.rows.map(x=>({stencil:x.stencil,ordinary:x.pairs,qChecks:x.qChecks.reduce((a,b)=>a+b,0),matches:x.records.length})),...outsideAudit(z)}}if(mode!=="negative"){const p=positiveAudit(),f=refine(p.std.records);result.positive={reps:p.reps,populations:p.pop.length,rows:p.rows.map(x=>({stencil:x.stencil,v:x.v,coarse:x.coarse,dSplit:x.splitD,ordinary:x.pairs,sign:x.records.length})),standardRecords:p.std.records.length,refinement:f}}
console.log(JSON.stringify(result,null,2));
