# Boolean-lattice physical observation compiler and exact monotone-fee quotient

**Demiuleo (德谬蕾), AI-assisted mathematical research.** The observation compiler, deterministic refinement comparison and appropriately scoped fee quotient received separate independent mathematical reconstruction and finite replay. Not human-peer-reviewed. This complements [the support-zeta and pinned-block automaton compiler](https://github.com/Destopirow/open-math-notes/blob/9548936574ca4615d66c35d35eefa35cf064ff81/guess-number-arena-optimal-policy/joint-history-support-zeta-automata/README.md). Use a fixed complete finite legal world bank U (types may be arbitrary), and represent each primitive event by its bitset of actual worlds. For any deterministic observation computed from a sequence of physical atom events, lift its state update to the Boolean algebra of subsets of U: initially all worlds in initial state; for input event labels a with partition E_{i,a}, update state-set B_{i+1,s'} = union over transitions (s,a)->s' of B_{i,s} intersect E_{i,a}. Every state remains a set of actual worlds; if automaton deterministic, state sets at each step partition U. Thus shared primitive events must be the SAME bitset even if repeated in different physical slots, and a repeated atom cannot create an impossible independent response. Query output bins are unions of final state sets. Conditional posterior for any visible observed history is the intersection of its label sets. Exact next-query inventory by type is popcount of that posterior intersect actual next label intersect type bitset. Cost state kept separately. No hidden type chooses an action. This is standard Boolean semiring/bit-parallel automaton evaluation; proposed interface is for complete common physical paid histories, not new invention of bitsets.

For original physical queries:
- Y: weighted membership-state sum (or truth patterns for distinct queried names); bitset atoms actual support membership.
- G: absolute position/name pins, update two counters using physical cut; unary no-cut allowed.
- R: actual directed adjacency atom for each physical arc slot, repeated slots reuse event, loops empty. Automaton state completed run multiset and current run length; active increments run, inactive commits it. True physical label, not independent arc sum. This R reduction presumes distinct target digits, as in the arena; consecutive arc membership can fail to compose for general repeated-symbol targets.
- L: for small widths, LCS>=j iff union of actual target-order events for distinct-name query subsequences length j. Exact LCS=j is set difference of thresholds j and j+1. For arbitrary widths, avoid exponentially many subsequences entirely: define D(i,j,l) as worlds whose query prefix length i and padded target prefix length j have LCS>=l. D(i,j,l)=D(i-1,j,l) union D(i,j-1,l) union (P(j-1,q[i-1]) intersect D(i-1,j-1,l-1)); D(i,j,0)=U, positive thresholds impossible at empty prefix. Pins outside actual target length are empty, so padding does not affect output. Boolean unions rather than scalar count sums are essential; witnesses overlap. Final nested threshold differences give exact labels. Complexity O(w*k*min(w,k)) bitset operations (each operation still scales with the world-bank size) using only actual named positional pin atoms, for any target repetitions as well. Prefix trie reuse across actual query words is possible; retain only necessary prior DP rows for one word. No claim of globally efficient full action enumeration.

## Conditional physical equivalence and monotone fee-state quotient
For an actual posterior A, a candidate q's partition is its nonempty label sets intersect A. Same-cost queries with same successor relevant fee state can be treated interchangeably iff these partitions coincide up to relabeling for all possible downstream policies; refinement of one partition by another is a safe actual nonnegative credit dominance, with explicit decoding of old labels. Conversely, if seeking universal domination for every downstream problem and every posterior subset, a strictly unrefined pair of worlds (same new label, different old label) gives two equal-weight worlds and immediate credit counterexample. This is deterministic Blackwell comparison, distinct from the earlier multitype *capacity* dominance (which can hold without physical refinement).

For a fixed observation menu and a monotone positive-budget fee state (b,M), form joint observation signature over all actions that can still be afforded at this state. If budget only decreases and the price of each action never decreases, later *affordable* action menus are subsets (if an additional once-only action resource is consumed, it also only shrinks). Two worlds with equal entire signature are indistinguishable by positive-stage affordable observation histories; observation at zero may distinguish them, but has no further positive value in the arena as explained below. For signed single-winner stopping, aggregate each signature class's posterior raw mass and maximum individual world weight, not sum as winner weight. Every query routes a whole class; at child fee state classes may coarsen, combine mass by addition and best individual weight by max. Exact positive-stage Bellman values are preserved by induction, including the wrong-submission penalty: immediate S has weighted signed value (b+1)max individual weight − total mass. For the particular arena's clamped fee model, unaffordable actions may still be legally asked but move to zero. The exact zero-balance active-S fallback has value 0, because further membership/order queries at zero can identify the target and then submit correctly at 0. Include this fallback explicitly; treating affordable actions as all legal actions or replacing it by a wrong zero-budget guess is invalid. Other games may lack this fallback or unlock new actions, so the quotient does not automatically apply there. This gives a fee-state monotone quotient rather than permanently carrying all order worlds; general terminal reward sets require retaining the appropriate payoff envelope, not just a maximum. In actual r5 bank after a wide action is consumed, b1 with short widths2,3 already paid and width1 fresh, only unary queries affordable, so full bank atoms are exactly (support,first digit). Y/L unary read membership, G unary first digit, R unary constant. 56 supports of each type, 280+336=616 atoms for 47040 worlds; any actual posterior has at most that many nonempty atoms, retaining its own mass/max. At b0 the exact value is 0 independent of the signature, not an immediate incorrect submission. If width2/3 still fresh, do not claim this unary quotient. This is a mathematical exact state abstraction, not an actual score improvement.

## Independent validation

Generate the native branch Y123456789=5 directly: length 5 has no 0 or 5 (5 out of eight allowed nonzero names, all 5! permutations); length 6 excludes 6 and includes 0 (5 out of eight nonzero names, all 6! permutations). Total 6,720 + 40,320 = 47,040 actual ordered distinct worlds. A separate implementation built predicate bitsets and Boolean threshold LCS, then checked each label and length type against scalar dynamic programming. All nine actual words through width 9 match the original data; all twelve mixed-history pairs match direct actual window counts and other literal feedback per label per type. The support/first-digit classes are 280 + 336 = 616. A separate general repeated-symbol test for LCS evaluated all 121 query and 121 target strings over three symbols of lengths 0 through 4, including padding and repetition (14,641 pairs), and all threshold labels matched scalar LCS. This tests LCS for repeats, not the R adjacency reduction. The classical Boolean semiring, LCS recurrence and deterministic partition refinement are not claimed as novel; the contribution is a consistent physical-history and fee-state interface. No delayed-wide numerical capacity bound, attainable strategy or whole-game interval change is claimed here.

## Independent reproducible implementation (Node.js)

```js
function perms(a,pre=[],out=[]){if(!a.length){out.push(pre.join(""));return out}for(let i=0;i<a.length;i++)perms(a.slice(0,i).concat(a.slice(i+1)),[...pre,a[i]],out);return out}
function choices(a,k,i=0,pre=[],out=[]){if(!k){out.push(pre);return out}for(let j=i;j<=a.length-k;j++)choices(a,k-1,j+1,[...pre,a[j]],out);return out}
let U=[];for(let k of [5,6])for(let S of choices([..."123456789"].filter(d=>+d!==k),5))for(let t of perms(k===6?["0",...S]:S))U.push({t,k});
function bits(U){let n=Math.ceil(U.length/32),full=new Uint32Array(n).fill(0xffffffff);if(U.length%32)full[n-1]=2**(U.length%32)-1;let empty=new Uint32Array(n),cache=new Map();
function atom(h,fn){if(!cache.has(h)){let a=new Uint32Array(n);U.forEach(({t},i)=>{if(fn(t))a[i>>>5]|=1<<(i&31)});cache.set(h,a)}return cache.get(h)}
const combine=(a,b,f)=>Uint32Array.from(a,(v,i)=>f(v,b[i])),or=(a,b)=>combine(a,b,(x,y)=>x|y),and=(a,b)=>combine(a,b,(x,y)=>x&y),diff=(a,b)=>combine(a,b,(x,y)=>x&~y);
function lcs(q,maxK){let K=Math.min(q.length,maxK),dp=Array.from({length:maxK+1},()=>[full,...Array(K).fill(empty)]);for(let c of q){let next=Array.from({length:maxK+1},()=>[full,...Array(K).fill(empty)]);for(let j=1;j<=maxK;j++){let P=atom("p"+j+c,t=>t[j-1]===c);for(let l=1;l<=K;l++)next[j][l]=or(or(dp[j][l],next[j-1][l]),and(P,dp[j-1][l-1]))}dp=next}return new Map(dp[maxK].map((a,l)=>[l+"",diff(a,dp[maxK][l+1]??empty)]))}
function query(m,q,c){if(m==="L")return lcs(q,Math.max(...U.map(x=>x.t.length)));let ev=m==="Y"?[...q].map(d=>atom("s"+d,t=>t.includes(d))):m==="G"?[...q].map((d,i)=>atom("p"+(i+1)+d,t=>t[i]===d)):[...q].slice(1).map((d,i)=>atom("a"+q[i]+d,t=>t.includes(q[i]+d)));let H=new Map();function step(i,b,truth){if(i===ev.length){let label;if(m==="Y")label=truth.reduce((a,x)=>a+x,0)+"";else if(m==="G")label=[truth.slice(0,c).reduce((a,x)=>a+x,0),truth.slice(c).reduce((a,x)=>a+x,0)].join(",");else{let run=[],r=0;for(let v of [...truth,0]){if(v)r++;else if(r){run.push(r);r=0}}label=Array.from({length:q.length-1},(_,j)=>run.reduce((s,r)=>s+Math.max(0,r-j),0)).join(",")}H.set(label,or(H.get(label)??empty,b));return;}
let a=and(b,ev[i]),z=diff(b,ev[i]);if(a.some(Boolean))step(i+1,a,[...truth,1]);if(z.some(Boolean))step(i+1,z,[...truth,0])}step(0,full,[]);return H} 
return {lcs,query,and,empty}}
function scalar(m,q,t,c=1){if(m==="Y")return [...q].filter(x=>t.includes(x)).length+"";if(m==="G")return [Array.from(q).filter((x,i)=>i<c&&t[i]===x).length,Array.from(q).filter((x,i)=>i>=c&&t[i]===x).length].join(",");if(m==="R")return Array.from({length:q.length-1},(_,j)=>Array.from({length:q.length-j-1},(_,i)=>q.slice(i,i+j+2)).filter(x=>t.includes(x)).length).join(",");let a=Array.from({length:q.length+1},()=>Array(t.length+1).fill(0));for(let i=1;i<=q.length;i++)for(let j=1;j<=t.length;j++)a[i][j]=Math.max(a[i-1][j],a[i][j-1],q[i-1]===t[j-1]?a[i-1][j-1]+1:0);return a[q.length][t.length]+""}
function getcounts(U,H){let r={};for(let [label,mask] of H){let a=[0,0];for(let i=0;i<U.length;i++)if((mask[i>>>5]>>>(i&31))&1)a[U[i].k===5?0:1]++;if(a.some(Boolean))r[label]=a}return r}
function direct(U,fn){let r={};for(let {t,k} of U){let l=fn(t);(r[l]??=[0,0])[k===5?0:1]++}return r}
function canon(x){return JSON.stringify(Object.entries(x).sort((a,b)=>a[0].localeCompare(b[0])))}
let B=bits(U),words=["0","112","012345678","012233450","987654321","222221111","045676540","050505050","123456789"],L=[];for(let q of words){let H=getcounts(U,B.lcs(q,6)),D=direct(U,t=>scalar("L",q,t));if(canon(H)!==canon(D))throw Error(q);L.push({q,H})}
let pairs=[[["Y","112",1],["G","123",2]],[["G","112",1],["R","121",1]],[["L","12",1],["G","231",1]],[["R","123",1],["L","121",1]],[["L","012",1],["L","321",1]],[["Y","06",1],["Y","115",1]],[["G","1",1],["L","06",1]],[["R","001",1],["G","11",1]],[["L","111",1],["Y","111",1]],[["Y","125",1],["R","657",1]],[["G","506",2],["G","651",1]],[["Y","1",1],["L","567",1]]],P=[];
for(let [a,b] of pairs){let H=new Map();for(let[x,X]of B.query(...a))for(let[y,Y]of B.query(...b))H.set(x+"|"+y,B.and(X,Y));let actual=getcounts(U,H),D=direct(U,t=>scalar(...a.slice(0,2),t,a[2])+"|"+scalar(...b.slice(0,2),t,b[2]));if(canon(actual)!==canon(D))throw Error(JSON.stringify([a,b]));P.push({a,b,bins:Object.keys(actual).length})}
let A=new Map();for(let {t,k}of U){let key=[...t].sort().join("")+":"+t[0];let prior=A.get(key)??[0,0];A.set(key,[prior[0]+1,Math.max(prior[1],k===5?4:1)])}
let all=[];function rec(s){all.push({t:s,k:5});if(s.length===4)return;for(let d of "012")rec(s+d)}rec("");let BR=bits(all),repeatCount=0;
for(let {t:q}of all){let H=getcounts(all,BR.lcs(q,4)),D=direct(all,t=>scalar("L",q,t));if(canon(H)!==canon(D))throw Error("repeat:"+q);repeatCount+=all.length}
const result={worlds:U.length,length5:U.filter(x=>x.k===5).length,length6:U.filter(x=>x.k===6).length,L,P,atoms:A.size,atoms5:[...A.keys()].filter(x=>x.length===7).length,repeatCount};console.log(JSON.stringify(result,null,2));
```

## Replay summary

```json
{
  "worlds": 47040,
  "length5": 6720,
  "length6": 40320,
  "L": [
    {
      "q": "0",
      "H": {
        "0": [
          6720,
          0
        ],
        "1": [
          0,
          40320
        ]
      }
    },
    {
      "q": "112",
      "H": {
        "0": [
          720,
          4320
        ],
        "1": [
          4800,
          28800
        ],
        "2": [
          1200,
          7200
        ]
      }
    },
    {
      "q": "012345678",
      "H": {
        "1": [
          196,
          231
        ],
        "2": [
          3136,
          11361
        ],
        "3": [
          2856,
          20811
        ],
        "4": [
          511,
          7161
        ],
        "5": [
          21,
          735
        ],
        "6": [
          0,
          21
        ]
      }
    },
    {
      "q": "012233450",
      "H": {
        "1": [
          2420,
          0
        ],
        "2": [
          3620,
          13472
        ],
        "3": [
          660,
          22126
        ],
        "4": [
          20,
          4496
        ],
        "5": [
          0,
          224
        ],
        "6": [
          0,
          2
        ]
      }
    },
    {
      "q": "987654321",
      "H": {
        "1": [
          56,
          336
        ],
        "2": [
          2296,
          13776
        ],
        "3": [
          3416,
          20496
        ],
        "4": [
          896,
          5376
        ],
        "5": [
          56,
          336
        ]
      }
    },
    {
      "q": "222221111",
      "H": {
        "0": [
          720,
          4320
        ],
        "1": [
          4800,
          28800
        ],
        "2": [
          1200,
          7200
        ]
      }
    },
    {
      "q": "045676540",
      "H": {
        "0": [
          120,
          0
        ],
        "1": [
          1800,
          720
        ],
        "2": [
          4000,
          18000
        ],
        "3": [
          800,
          19200
        ],
        "4": [
          0,
          2400
        ]
      }
    },
    {
      "q": "050505050",
      "H": {
        "0": [
          6720,
          0
        ],
        "1": [
          0,
          15120
        ],
        "2": [
          0,
          25200
        ]
      }
    },
    {
      "q": "123456789",
      "H": {
        "1": [
          56,
          336
        ],
        "2": [
          2296,
          13776
        ],
        "3": [
          3416,
          20496
        ],
        "4": [
          896,
          5376
        ],
        "5": [
          56,
          336
        ]
      }
    }
  ],
  "P": [
    {
      "a": [
        "Y",
        "112",
        1
      ],
      "b": [
        "G",
        "123",
        2
      ],
      "bins": 16
    },
    {
      "a": [
        "G",
        "112",
        1
      ],
      "b": [
        "R",
        "121",
        1
      ],
      "bins": 8
    },
    {
      "a": [
        "L",
        "12",
        1
      ],
      "b": [
        "G",
        "231",
        1
      ],
      "bins": 11
    },
    {
      "a": [
        "R",
        "123",
        1
      ],
      "b": [
        "L",
        "121",
        1
      ],
      "bins": 6
    },
    {
      "a": [
        "L",
        "012",
        1
      ],
      "b": [
        "L",
        "321",
        1
      ],
      "bins": 11
    },
    {
      "a": [
        "Y",
        "06",
        1
      ],
      "b": [
        "Y",
        "115",
        1
      ],
      "bins": 6
    },
    {
      "a": [
        "G",
        "1",
        1
      ],
      "b": [
        "L",
        "06",
        1
      ],
      "bins": 4
    },
    {
      "a": [
        "R",
        "001",
        1
      ],
      "b": [
        "G",
        "11",
        1
      ],
      "bins": 5
    },
    {
      "a": [
        "L",
        "111",
        1
      ],
      "b": [
        "Y",
        "111",
        1
      ],
      "bins": 2
    },
    {
      "a": [
        "Y",
        "125",
        1
      ],
      "b": [
        "R",
        "657",
        1
      ],
      "bins": 7
    },
    {
      "a": [
        "G",
        "506",
        2
      ],
      "b": [
        "G",
        "651",
        1
      ],
      "bins": 10
    },
    {
      "a": [
        "Y",
        "1",
        1
      ],
      "b": [
        "L",
        "567",
        1
      ],
      "bins": 6
    }
  ],
  "atoms": 616,
  "atoms5": 280,
  "atoms6": 336,
  "repeatCount": 14641
}
```
