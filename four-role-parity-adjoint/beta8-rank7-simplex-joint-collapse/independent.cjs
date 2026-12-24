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
 const signStates=[];for(const t of [1,-1])for(let q=-14;q<=14;q+=2)for(let p=-15;p<=15;p+=2)if((2+16*t)*p+(4+8*t)*q===6)signStates.push([p,q,t]);
 function weak(m,n,fn){let a=Array(n);function rec(i,left){if(i===0){a[0]=left;fn(a);return}for(let k=left;k>=0;k--){a[i]=k;rec(i-1,left-k)}}rec(n-1,m)}
 function split(B,l){let H=[],pivot=31-Math.clz32(l),lo=(1<<pivot)-1;for(let x=0;x<16;x++){let e=x>>pivot&1,y=e?x^l:x;let j=(y&lo)|((y>>(pivot+1))<<pivot);H[j+8*e]=B[x]}return H}
 const invertC=(d,b)=>b===4?1-d:b===-4?d-3:3-2*d;
 function solve(H){let b=W(H.slice(0,8).map((v,j)=>v+H[j+8])),bh=W(H.slice(0,8).map((v,j)=>v-H[j+8])),spec=W(H),out={coarse:0,dLifts:0,pairs:0,branchMatches:signStates.map(()=>0),qChecks:signStates.map(()=>0)};
 weak(14,8,d=>{
   let dw=W(d),cs=W(dw.map((v,j)=>j?invertC(v,b[j]):15));if(cs.some(v=>v<0||v%8))return;let c=cs.map(v=>v/8);out.coarse++;
   let low=Array(8);function lift(j){if(j<8){for(let x=0;x<=d[j];x++){low[j]=x;lift(j+1)}return}out.dLifts++;
      let dw1=W(low.map((v,i)=>2*v-d[i])),cd=W(dw1.map((v,i)=>invertC(v,bh[i])));if(cd.some((v,i)=>Math.abs(v)>8*c[i]||(8*c[i]+v)%16))return;out.pairs++;let C=c.map((v,i)=>(8*v+cd[i])/16).concat(c.map((v,i)=>(8*v-cd[i])/16)),D=low.slice().concat(low.map((v,i)=>d[i]-v));
      // validate original ordinary equations directly at all frequencies.
      let CH=W(C),DH=W(D);for(let k=0;k<16;k++)if((4+2*spec[k])*CH[k]+(8+spec[k])*DH[k]!== (k?12:524))throw Error('ordinary mismatch');
      for(let si=0;si<signStates.length;si++){let [P,Q,tau]=signStates[si],q=Array(16),suf=Array(17).fill(0);for(let k=15;k>=0;k--)suf[k]=suf[k+1]+D[k];
        // Enumerate negative charge for Q first; coefficient of pHat never vanishes. Compute p directly, retaining all singular directions.
        function neg(k,left){if(k===16){if(left)return;out.qChecks[si]++;let qh=W(q),ph=qh.map((x,i)=>i===0?P:(6-(4+tau*spec[i])*x)/(2+2*tau*spec[i]));if(ph.some(x=>!Number.isInteger(x)||Math.abs(x)>15||x%2===0))return;let P16=W(ph);if(P16.some((x,i)=>Math.abs(x)>16*C[i]||(16*C[i]+x)%32))return;out.branchMatches[si]++;return}
          for(let n=Math.min(left,D[k]);n>=Math.max(0,left-suf[k+1]);n--){q[k]=D[k]-2*n;neg(k+1,left-n)}}
        neg(0,(14-Q)/2)
      }
   }lift(0)
 });return out}
 // These nonzero lines are used only to reduce enumeration time; every line gives the same answer.
 return {planes:np,raw:raw.size,orbits:classes.size,states:signStates,classes:[...classes.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,count])=>({k,count,spec:W([...k].map(Number))})),solve,split};
}

const z=audit();const hints={"0000000200021111":4,"0000000200111102":15,"0000001100111111":14,"0000001101010112":15,"0000001101010130":14,"1000000100010113":7,"1000000100011022":14,"1000000100012111":13,"1000000101111110":8,"2000000000021111":8,"2000001101010110":1,"3000000100010111":1};const rows=z.classes.map(c=>({stencil:c.k,planeOffsets:c.count,line:hints[c.k],...z.solve(z.split([...c.k].map(Number),hints[c.k]))}));const result={planes:z.planes,raw:z.raw,orbits:z.orbits,states:z.states,rows,totalPairs:rows.reduce((a,c)=>a+c.pairs,0),totalCoarse:rows.reduce((a,c)=>a+c.coarse,0),totalDLifts:rows.reduce((a,c)=>a+c.dLifts,0),totalSignedMatches:rows.reduce((a,c)=>a+c.branchMatches.reduce((a,c)=>a+c,0),0)};if(result.totalPairs!==1574||result.totalSignedMatches!==0||result.orbits!==12||result.planes!==651)throw Error('certificate mismatch');console.log(JSON.stringify(result,null,2));
