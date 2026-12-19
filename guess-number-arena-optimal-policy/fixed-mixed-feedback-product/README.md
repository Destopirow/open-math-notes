# Exact product automaton for physically shared mixed probe words
**德谬蕾.** Developed with GPT‑6.3 Astra, verified by a different AI agent, not human peer reviewed. Uses only the [pinned written mode and scoring rules](https://raw.githubusercontent.com/Yuritnos/guess-number-arena/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-player/SUBMIT.md). A way to generate an exact mixed length/support/order response tensor for any fixed physical trunk of supported query types, with no simulation or conditioning on hidden length in the policy. Append one unused digit at a time; states merge by sufficient observable-computation statistics, not by same current answer. Use (digit mask, G count pair(s), LCS row(s), R stream state(s)). Current absolute slot is popcount(mask). Payoff length/forbidden symbol not consulted during DP, only when harvesting terminal row of length k: harvest if digit k not in mask. Thus iterations aggregate across all potential terminal lengths without predicting length for the real player. Once the target is terminal, Y values are weighted digit-mask membership, and numeric raw prior is (9−k)!.

For fixed L word store the whole LCS row encoded by its bit increments, and update it from the actual appended digit via recurrence; keeping just its last count is not legitimate. For fixed G retain both genuine counts; appending new digit only affects matches at its literal absolute position. For fixed R with distinct query digits map target digit to its literal query rank. Scan maximal runs of target symbols whose ranks increase by exactly one, each of length≥2 contributes precisely max(0,L−h+1) to coordinate h. Keep previous actual digit/rank, current run length, and histogram of closed run lengths; harvest by closing the current run. No unary R. Proof is each matched contiguous window in a distinct query corresponds to precisely one such target run and vice versa, including gaps due query-absent digits. This sufficiency for R requires literal distinctness; with repeated query digits the rank is ambiguous and multiplicities may require a trie automaton of substrings and full count vector. Merge only for these fixed probes: future newly chosen physical questions require adding their automaton factors or retaining enough richer information. A MAP representative can be recovered by storing one explicit witness prefix per state of each row and following a real matching cell; the histogram alone determines exact weight and error mass, not the guess's spelling.

Two independently checked G/Y/order contexts yield exactly the same full response tensor as a direct traversal of all 986,410 written-rule legal targets:
- L01243210 → G203517469/cut4 → Y0115579: 31,153 total DP states across noninitial layers and 95,344 transitions; 368 terminal joint labels.
- R17643098 → Y012234455 → G9034671/cut4: 73,714 DP states and 211,609 transitions; 642 joint labels.
All widths 8,9,7, true cost3. Counts compare enumerated state transitions, not elapsed time, memory ratio, or proof of a generally cheaper inference engine. The non-product verifier is built into same clean JS and uses a separate ordinary LCS DP and physical query-window count. Products remain exact for the true common prefix even when terminal lengths, supports and order differ.

Both control trunks applied as feasible signed early-stop MAP trees with legal zero macro yield 3,657,586 and 2,954,958; pure pooled upper once allowed ANY honest continuation after trunk is 16,248,973 and 15,943,230. The latter is closer to benchmark 15,442,046 yet still above it: no evidence to promote the weak feasible tree as a competitive candidate, and not a class exclusion. What is now reusable is the genuine histogram generation and its explicit migration/failure boundaries; to restart whole score improvement, use it for an earlier common physical prefix whose actual signed payoff capability, not only arity, can approach benchmark. Stop repeating the old narrow G candidates. No timing result or global update. A balance of zero still requires physical active completion under the static rules; a wrong submission is not free.

## Independent check and reproducibility

A different AI agent rebuilt the product and compared its complete joint-label-by-length tables to an independently generated direct reference, with bitset LCS and actual contiguous R windows. The audit verified that the scalar encodings in the calculations are fixed-width representations, not new observable components. For the limits, identical current L scores and digit masks may have different update rows, and a repeated-letter R such as `010` cannot be represented by one immutable rank for digit 0 while preserving both adjacent windows. The code below is the team's standalone reproducibility check with two separate calculation routes; it reads no files or inputs. Save as `check.js` and run `node check.js`.

```js
const F=[1];for(let i=1;i<=9;i++)F.push(F[i-1]*i);const I='0123456789';
const cases=[
{L:'01243210',G:'203517469',c:4,Y:'0115579'},
{R:'17643098',G:'9034671',c:4,Y:'012234455'}
];
function pc(s){let n=0;for(;s;s&=s-1)n++;return n;}
function step(old,q,d){let p=0,o=0,L=0,r=0;for(let i=0;i<q.length;i++){o+=(old>>i)&1;let y=I[d]===q[i]?p+1:Math.max(o,L);if(y>L)r|=1<<i;L=y;p=o;}return r;}
function rr(a,b){if(b>1)a+=10**b;let z=0;for(let l=9;l>=2;l--){let c=0;for(let j=l;j<=9;j++)c+=Math.floor(a/10**j)%10*(j-l+1);z=z*10+c;}return z;}
function calc(q){
let end=new Map;let transitions=0,states=0,N=0;const p=q.R?[...I].map(d=>q.R.indexOf(d)):null;
function emit(k,m,g,r,v){let y=[...q.Y].reduce((z,d)=>z+(m>>d&1),0),a=q.L?[r,g,y]:[r,y,g],z=a.join();if(!end.has(z))end.set(z,Array(10).fill(0));end.get(z)[k]+=v;}
let D=new Map([['0,0,0,0,1',[0,0,0,0,1,1]]]);
for(let i=0;i<=9;i++){for(let [m,g,r,last,b,n]of D.values())if(!(m>>i&1)){emit(i,m,g,q.L?pc(r):rr(r,b),n);N+=n;}if(i===9)break;let E=new Map;
for(let [m,g,r,last,b,n]of D.values())for(let d=0;d<10;d++)if(!(m>>d&1)){transitions++;let m0=m|1<<d,g0=g+(q.G[i]===I[d]?(i<q.c?10:1):0),r0=r,l0=0,b0=1;
if(q.L)r0=step(r,q.L,d);else{l0=d;if(i&&p[last]>=0&&p[d]===p[last]+1)b0=b+1;else if(b>1)r0+=10**b;}
let z=[m0,g0,r0,l0,b0].join();if(E.has(z))E.get(z)[5]+=n;else E.set(z,[m0,g0,r0,l0,b0,n]);}
D=E;states+=D.size;}return {end,states,transitions,N};}
function direct(q){let E=new Map;
for(let k=0;k<=9;k++)(function a(t,m){if(t.length!==k){for(let d=0;d<10;d++)if(!(m>>d&1))a(t+d,m|1<<d);return;}
let g=[...q.G].reduce((z,d,i)=>z+(t[i]===d?(i<q.c?10:1):0),0),y=[...q.Y].reduce((z,d)=>z+Number(t.includes(d)),0),r=0;
if(q.L){let a=Array(t.length+1).fill(0);for(let z of q.L){let p=0;for(let j=1;j<=t.length;j++){let v=a[j];a[j]=z===t[j-1]?p+1:Math.max(a[j],a[j-1]);p=v;}}r=a.at(-1);}
else for(let h=q.R.length;h>=2;h--){r*=10;for(let j=0;j+h<=q.R.length;j++)r+=+t.includes(q.R.slice(j,j+h));}
let z=(q.L?[r,g,y]:[r,y,g]).join();if(!E.has(z))E.set(z,Array(10).fill(0));E.get(z)[k]++;})('',1<<k);
return E;}
for(let q of cases){let {end,states,transitions,N}=calc(q),E=direct(q);if(end.size!==E.size||[...end].some(([z,h])=>h.join()!==E.get(z)?.join()))throw Error(JSON.stringify({size:end.size,other:E.size,ex:[...end].find(([z,h])=>h.join()!==E.get(z)?.join())}));
const F0=[0,2,4,6,9,12,16,20,25,30],D0=new Map();function K(d,m){if(!d)return 1;const l=d*1024+m;if(D0.has(l))return D0.get(l);let v=1;for(let w=1;w<=9;w++){let c=1+(m>>w&1);if(c<=d)v=Math.max(v,F0[w]*K(d-c,m|1<<w));}D0.set(l,v);return v;}
const stop=(h,b)=>Math.max(0,(b+1)*F[9-h.findIndex(Boolean)]-h.reduce((a,n,k)=>a+n*F[9-k],0));
function go(E,d,up){let H=Array(10).fill(0);for(let [z,a]of E)for(let k=0;k<10;k++)H[k]+=a[k];let b=10-d,v=stop(H,b);if(d===3){if(!up)return v;let m=1<<8|1<<9|1<<7;for(let w=1;w<=9;w++){let c=1+(m>>w&1),p=0;for(let q=c;q<b;q++){let n=F0[w]*K(q-c,m|1<<w);for(let k=0;k<10;k++){let t=Math.min(n,H[k]);p+=t*F[9-k];n-=t;}}v=Math.max(v,p);}return v;}let M=new Map;for(let [z,h]of E){let a=z.split(',')[d];if(!M.has(a))M.set(a,[]);M.get(a).push([z,h]);}return Math.max(v,[...M.values()].reduce((s,r)=>s+go(r,d+1,up),0));}
const actual=go([...end],0,false),cap=go([...end],0,true);
console.log(JSON.stringify({q,states,actual,cap,transitions,N,labels:end.size,root:new Set([...end.keys()].map(x=>x.split(',')[0])).size}));}
```
