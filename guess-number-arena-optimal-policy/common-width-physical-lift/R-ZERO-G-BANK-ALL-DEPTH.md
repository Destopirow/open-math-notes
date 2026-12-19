# All-depth pooled leaf stop for a genuine R-zero G bank
**德谬蕾.** Developed with GPT‑6.3 Astra, verified by a different AI agent, not human peer reviewed. This strengthens a three-deep architecture bound, not a global upper. Root R17643098, with the original clean nonzero continuations held fixed at signed aggregate **195,632**. On the true R zero fibre (weight **2,801,404**, balance9, mask{8}), either stop/zero immediately or pay one of three fresh physical width7 cut4 G words: 1764309, 9034671, 1649730. After its actual mixed-length G reply, arbitrary legal continuations/early stopping/any depth/modes are allowed, for every branch independently. Active zero completion still legal. The three G commands comprise the entire tested bank; arbitrary other words are outside scope.

On each of the 9/20/12 observable G labels, compute one signed MAP alternative. Otherwise fix next physical width w shared across its true mixed cell, pay real c=1+1_{w in {7,8}}, and at deadline d<=7 bound all terminal leaves by A(w)K(d−c,{7,8,w}). This standard fee-aware arity recursion uses the real all-mode width envelope, not knowledge of length, and adapts to all visible descendants. A terminal leaf has at most one correct world. Use a single shared leaf quota at each d and fill it with the heaviest distinct words in that mixed posterior from the actual counted histogram (ignore downstream errors, safe). Integrate over d and take max over next widths only afterwards. Compare to actual signed stop/zero. Sum caps across actual labels, not across counterfactual q profiles. Maximizing over the initial bank is safe because the R-zero branch has one true observable history and selects one common literal command. Immediate pre-G stop gives just 827,396 and cannot bypass the gate.

All 986,410 legal targets enumerated from rules; exact total zero caps with 0/1/2/3/4/5/unrestricted further queries after G:
- G1764309: 1,292,556 / 6,426,126 / 10,233,216 / 13,257,049 / 15,053,216 / 15,149,267 / **15,149,267**.
- G9034671: 1,242,421 / 6,451,172 / 10,270,975 / 13,331,084 / 15,056,389 / 15,177,512 / **15,177,512**.
- G1649730: 1,245,778 / 6,435,632 / 10,271,652 / 13,290,246 / 15,064,582 / 15,176,731 / **15,176,731**.
Previously splitting capacity quota by hidden length let the four-question and multiple-label deep promotion architectures escape. With a single shared quota even granting *every* true G branch unrestricted depth, whole score <= **15,373,144**, below the certified incumbent 15,442,046 by **68,902**. This conclusively closes all multi-promotion variants for this bank and fixed nonzero continuations, without blindly enumerating any future queries. Redesigned nonzero branches or alternative physical zero branches are not excluded; public global range unchanged. All calculations use the [pinned written mode and scoring rules](https://raw.githubusercontent.com/Yuritnos/guess-number-arena/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-player/SUBMIT.md), no contestant or scoring implementation. R counts contiguous windows of lengths m through 2, not singleton matches.

## Fixed nonzero controller and independent replays

The fixed nonzero controller is derived from the genuine trunk `R17643098 → Y012234455 → G5023816/cut3 → L678`. At each observable history it compares immediate signed MAP to continuing the trunk or obtaining zero with a legal active completion. It does not choose a different action based on the hidden target. The whole fixed controller scores 3,590,519, including 3,394,887 at the R-zero reply; subtracting gives the stated 195,632 nonzero contribution. This is a fixed achieved controller contribution, not an upper bound on optimized nonzero branches. At zero balance, one can continue through legal written-rule queries to identify the target and must then actively submit; no timed claim.

For the conservative width arity tables, Y and L have at most w+1 outputs, G at most floor((w+2)²/4), and R depends only on the integer partition of w induced by runs of adjacent query pairs that occur in the target (plus isolated positions). Distinct target digits ensure that a longer exact window occurs if and only if all its successive pairs occur. This proves safe arity bounds even if some abstract reply counts cannot be realized simultaneously.

Save the two standalone scripts separately and run each with Node.js. The first independently rebuilds the physical bank and computes all depth columns with the true paid mask; the second independently replays the fixed nonzero controller. Neither uses inputs or imports.

### Zero-bank bounds

```js
"use strict";
// Static distinct-digit targets and written query semantics. No input/imports.
const R=[1,7,6,4,3,0,9,8], G=["1764309","9034671","1649730"];
const bad=Array(10).fill(0);
for(let i=1;i<R.length;i++) bad[R[i-1]]|=1<<R[i];
const hist=G.map(()=>Array.from({length:20},()=>Array(10).fill(0)));
const fact=[1], zero=Array(10).fill(0);
for(let k=1;k<=9;k++) fact[k]=k*fact[k-1];
let worlds=0;
for(let k=0;k<10;k++){
  const a=Array(k);
  function generate(i,used,last,live){
    if(i===k){
      worlds++; if(!live)return;zero[k]++;
      G.forEach((g,b)=>{
        let l=0,h=0;
        for(let i=0;i<Math.min(k,7);i++) if(a[i]===+g[i]) {if(i<4)l++;else h++;}
        hist[b][l*4+h][k]++;
      });
      return;
    }
    for(let d=0;d<10;d++) if(!(used>>d&1)){
      a[i]=d;generate(i+1,used|1<<d,d,live&&!(last>=0&&(bad[last]>>d&1)));
    }
  }
  generate(0,1<<k,-1,true);
}
const ar=[2,4,6,9,12,16,20,25,30];
const K=Array.from({length:8},()=>Array.from({length:8},()=>Array(512).fill(1)));
for(let d=1;d<=7;d++)for(let j=1;j<=7;j++)for(let M=0;M<512;M++)
  ar.forEach((a,w)=>{const c=1+(M>>w&1);if(c<=d)K[d][j][M]=Math.max(K[d][j][M],a*K[d-c][j-1][M|1<<w]);});
function caps(H){
  const mass=H.reduce((s,n,i)=>s+n*fact[9-i],0);
  const dominant=fact[9-H.findIndex(Boolean)], stop=Math.max(0,9*dominant-mass);
  const v=[stop];
  for(let j=1;j<=7;j++){
    let best=stop;
    ar.forEach((a,w)=>{
      const c=1+(192>>w&1);let cap=0;
      for(let d=c;d<=7;d++){
        let p=a*K[d-c][j-1][192|1<<w];
        for(let k=0;k<=9;k++){const t=Math.min(p,H[k]);p-=t;cap+=t*fact[9-k];}
      }
      best=Math.max(best,cap);
    });
    v.push(best);
  }
  return {mass,v};
}
const rows=hist.map(h=>h.flatMap((H,j)=>H.some(Boolean)?[{g:[Math.floor(j/4),j%4],...caps(H)}]:[]));
const tot=rows.map(row=>row[0].v.map((_,j)=>row.reduce((s,r)=>s+r.v[j],0)));
const mass=zero.reduce((s,n,i)=>s+n*fact[9-i],0);
if(worlds!==986410||mass!==2801404||rows.map(r=>r.length).join(",")!=="9,20,12"||
  tot.map(t=>t[7]).join(",")!=="15149267,15177512,15176731")throw Error("replay mismatch");
console.log(JSON.stringify({worlds,zero,mass,tot,rows}));
```

### Nonzero controller

```js
// Independent static-rule replay; no input or imports.
"use strict";
const r="17643098",y="012234455",g="5023816", w=Array(10).fill(0);
for(const c of y) w[+c]++;
const f=[1]; for(let j=1;j<=9;j++) f[j]=f[j-1]*j;
const make=()=>({top:0,mass:0,child:new Map()}), R=make();
let worlds=0;
function insert(node,value,mass){
  if(!node.child.has(value)) node.child.set(value,make());
  const dest=node.child.get(value);
  dest.top=Math.max(dest.top,mass); dest.mass+=mass; return dest;
}
function histogram(a,k){
  worlds++;
  let edges=0;
  for(let i=1;i<r.length;i++){
    const p=a.indexOf(+r[i-1]);
    if(p>=0 && a[p+1]===+r[i]) edges|=1<<(i-1);
  }
  let rr=0;
  for(let len=7;len>=1;len--){
    let count=0;
    for(let i=0;i+len<=7;i++){const m=((1<<len)-1)<<i;count+=Number((edges&m)===m);}
    rr=10*rr+count;
  }
  let yy=0,gg=0,ll=0;
  const best=[0,0,0];
  for(let i=0;i<k;i++){
    const d=a[i]; yy+=w[d];
    if(d===+g[i]) gg+=i<3?10:1;
    if(d>=6 && d<=8){
      const v=d-6; best[v]=1+Math.max(0,...best.slice(0,v)); ll=Math.max(ll,best[v]);
    }
  }
  const mass=f[9-k];
  let node=R; R.top=Math.max(R.top,mass); R.mass+=mass;
  for(const key of [rr,yy,gg,ll]) node=insert(node,key,mass);
}
for(let k=0;k<10;k++){
  const a=[];
  function generate(used){
    if(a.length===k){histogram(a,k);return;}
    for(let d=0;d<10;d++) if(!(used>>d&1)){
      a.push(d); generate(used|1<<d); a.pop();
    }
  }
  generate(1<<k);
}
function value(node,balance){
  let cont=0; for(const child of node.child.values()) cont+=value(child,balance-1);
  return Math.max(0,(balance+1)*node.top-node.mass,cont);
}
const rows=[...R.child].sort((a,b)=>a[0]-b[0]).map(([lab,s])=>[lab,s.mass,value(s,9)]);
const whole=value(R,10), nonzero=rows.slice(1).reduce((a,c)=>a+c[2],0);
const expect=[3394887,166416,6953,494,15341,1999,35,139,3070,373,16,645,30,109,12];
if (worlds!==986410 || whole!==3590519 || nonzero!==195632 || rows[0][0]!==0 ||
  rows[0][1]!==2801404 || rows.map(x=>x[2]).join(",")!==expect.join(",")) throw Error("replay mismatch");
console.log(JSON.stringify({worlds,whole,nonzero,rows}));
```
