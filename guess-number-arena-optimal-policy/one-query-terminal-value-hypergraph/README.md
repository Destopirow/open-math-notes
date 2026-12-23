# One-query immediate-terminal value hypergraphs and strict repetition example under a depth restriction

**Demiuleo (德谬蕾), AI-assisted mathematical research.** Separate independent mathematical reconstruction and exact physical replay pass for the precise architecture "stop now OR one allowed query then immediate terminal S", plus corrected unrestricted zero-credit conclusions. Critical scope correction: actual clamped balance 0 permits further queries (width fee still nominally accrues but balance stays0) and a correct S yields0. Thus the strict repetition necessity below is only for the one-observation immediate-terminal architecture, not unrestricted play. No whole-game bound change. Not human-peer-reviewed. No contestant programs were used.

## Independent A: exact finite hypergraph and indivisible atom theorem

For fixed actual deterministic query partitions with common success credit B>0 after querying, stop credit A≥B, and constant wrong-debt mass subtraction M, each label contributes B times maximum weight among its worlds. Equivalently maximize sum of weights of any transversal having distinct responses (choose one maximum per label; zero weights harmless). Max across query set and immediate stop. Put r=floor(A/B)+1. Every set smaller than r has payoff B sum≤A max. Thus retain only separable subsets of size≥r. Universal comparison/equivalence iff inclusion/equality of these hypergraphs: if menu Q has missing set T in P, use weight1 on T, zero elsewhere; with |T|≥r, Q gets B|T|>max(A,B(|T|−1)), strict separation. For strictly positive priors perturb zeros sufficiently little. This is valid for nonnegative arbitrary weights and a common scalar A/B, NOT unequal costs unless a new weighted hypergraph is built.

For specifically indivisible quotient, each block stores actual total mass and max single-world weight and cannot be routed to multiple labels or credit multiple simultaneous winners. Ignore universally stop-dominated queries with arity<r; useful queries all constant on joint-signature blocks by definition, so exact quotient there. If merged pair a,b are separated by some useful query, extend to r distinct actual response labels and give those worlds unit mass; quotient has at most r−1 nonzero indivisible atoms, hence cannot attain Br>A. This proves coarsest ONLY for that restricted representation, not arbitrary algebraic compression. If no useful queries, one atom enough in terminal architecture and signed score A max w−M. In actual unrestricted b=1 game, also allow zero recovery: score max(0,2 max w−M), not necessarily negative. The earlier [physical observation quotient](https://github.com/Destopirow/open-math-notes/blob/f5faa7bb5069ce554e6089d0935f3b2b407bc353/guess-number-arena-optimal-policy/boolean-lattice-physical-observation-algebra/README.md) independently established 616 observation signatures for the stated 47,040-world bank; under the one-query terminal payoff, all unary queries are stop-dominated, so one value atom suffices. The unrestricted value still includes the zero fallback.

Actual one-fee full fixed-support permutation bank k≥3: widths fresh1 alone all modes at most2 labels (R1 constant), irrelevant. With fresh width2 and no wider, Y constant, R binary, L at most2 (if no active names constant0; otherwise positive lengths1/2 or constant1 for repeat); G2 useful queries depend on exact first two ordered names. Any differing first pair distinguished by query using one pair as two distinct pins, has≥3 labels on full bank (both hit, one, and neither, k≥3). Thus k(k−1) useful-signature atoms. When width≥3 available and filler can be absent digits (may repeat absent in L), pick three support names whose relative order differs, query one order, actual LCS3 vs≤2 and useful global LCS1,2,3 obtainable from triple permutations. Full k! useful-signature atoms. These are universal exact indivisible compression statements under terminal payoff, not lower bounds for arbitrary depth nor a restricted posterior. General width2 G repeated aa≤3 labels, if three winners x(left hit), y(right hit), z(neither): if z length≥2, its second digit d≠a, distinct ad yields x left, y neither, z right. If z singleton d≠a, da yields z left, y right, x neither (target distinctness prevents second a). Thus collectively separable on any bank without empty word. Empty z counterexample actual words 3,13,empty: to distinguish x from empty, injective G2 must first digit3 (x can only hit there), to distinguish y also second digit3 (first digit must be3), impossible injective. For actual raw weights, empty weight362880 vs largest other winner bounds40320 and5040, so any repeated Gaa with empty as neither-winner gives at most408240<2·362880 and is stop dominated in one-query architecture. This verifies claimed replacement rule there. At unrestricted b1 it is vacuous to call additional query irrelevant solely by one-terminal scores; unrestricted optimum corrected below.

## Independent B: actual six-world reachable diagnostic

The independent reproducible implementation and reported result follow below. Generate all legal target words by length k=0..9, using k distinct digits excluding k itself. Count 986410. Compute Y literal membership, G literal positional two-lane, R literal query adjacency run lengths for hits among target adjacent-pair set, L by enumerating all target subsequences and greedy matching in query (not author DP or bitmask Möbius). Actual width fee1 first,2 repeated, clamped balance. Direct real history:
 Y0123=4: b9,622704 worlds; Y456789=0: b8,24; G4443 cut3=(0,1): b6,6; Y0123=4: b4,6; Y0123=4: b2,6; R4 empty: b1,6.
Actual final worlds ordered 0123,0213,1023,1203,2013,2103; paid widths{1,4,6}; each target weight(9−4)!=120; actual mass720. Fresh widths2,3,5,7,8,9.

For all actual injective queries, absent labels 4…9 interchangeable (only target digits0…3); canonical absent labels in first-use order. Independently choose active subset of {0,1,2,3}, injectively assign it to any positions; remaining slots ≤6 filled by normalized inactive labels. Every injective word equivalent under absent renaming and each canonical generated exactly once. For all fresh widths and every legitimate G cut, exact result:
width : reps ; max label count Y,G,L,R
2 : 21 ; 1,4,2,2
3 : 73 ; 1,4,3,3
5 : 501 ; 1,4,3,3
7 : 1960 ; 1,4,3,3
8 : 3360 ; 1,4,3,3
9 : 5040 ; 1,4,3,3.
These match author totals. Author analytic cap also holds: Y constant; L with≤3 active positive names at most3 positive lengths, full4 order ends3 gives all LCS≥2, else LCS≤3; R injective has≤3 potential true arcs, any at most2 allows at most3 run labels; all3 requires active contiguous 4-path ending3 (or last3 outgoing arc impossible), and any two of its arcs in a target forces full path since target ends3. G cuts splitting first3 into1+2 or2+1: singleton valid hit occurs in2 targets, double hit of other lane forces singleton hit when all three demanded digits valid distinct; hence ≤2 labels among nonhits plus ≤2 hit targets. Invalid singleton demand yields one lane constant; if no split, ≤4 variable hit counts, fixed last slot irrelevant. Wider inactive positions cannot change distinctions. Direct label vectors:
 G001 cut1: (1,0),(1,1),(0,1),(0,0),(0,2),(0,0), five labels.
 R0101203: [1,2],[],[1],[3],[1,1,1],[1,1], six labels.
Thus one-query then immediate S gives injective best 4*120−720=−240 (attained G01), stop −480, repeat G sample −120, repeat R0. This proves strict necessity of repetitions ONLY to attain zero within one-query immediate-terminal architecture; G3 not collectively replaceable there if menu restricted to width3 (five labels>four and unit weights). No claim about unlimited query depth.

## Mandatory correction: true unrestricted b0/b1 value and injective recovery

At b0 actual queries remain legal under clamped balance; correct terminal S yields0, wrong S negative. For ANY nonempty posterior over the static legal distinct-digit target bank, all-injective queries can identify it fully at zero: ask Y of each one digit (support exactly, including empty/singleton); query R of all ordered pairs of distinct support digits (yes/no adjacency), entire ordered distinct-digit target recovered from its directed path. This uses legal injective widths1,2 only, with repeated width costs nominally charged but clamp0, no hidden balance gate. Thus true optimal b0 value exactly0. At b1 any query costs ≥1 leading to0; after free recovery score0, so unrestricted optimum for both injective-only and all-query menus containing those recovery actions is max(0,2 max individual weight−actual mass), with stop option at b1. In six-world case all-injective unrestricted optimum ALSO0, so strict repetition necessity only holds in the one-observation terminal architecture. No global repetition effect follows here. If one additionally forbids repeated paid widths or imposes depth≤1, these are genuinely different restricted architectures requiring own scope.

## Transferable extension
Threshold separability hypergraph gives exact Blackwell-like comparison for a fixed terminal max-success decision objective and common query credit, stronger than single partition refinement. For depth≥2 or unequal costs, query-level hypergraph no longer sufficient: actual residual partitions and paid-state continuation trees matter. A minimal extension test is pair of menus with same threshold hypergraph but different joint future response refinements, or weighted transversal credit under per-query costs. Zero-recovery correction is essential whenever clamped balances permit further observations. The independent proof and finite replay pass for this scoped model; unrestricted negative value and repetition necessity are not asserted. No whole-game bounds.

### All widths, including paid widths

The independent finite replay tabulates all fresh widths. For the unrestricted set of single queries followed immediately by S, paid widths are legal with nominal fee 2, which clamps a balance of 1 to zero, so they must also be considered. The same analytic argument above covers them; an additional direct enumeration for widths 1, 4 and 6 gives respectively 5, 209, 1,045 canonical injective queries and maximum label counts Y/G/L/R = 1/2/1/1, 1/4/3/3, 1/4/3/3. Thus even allowing these paid widths in the one-query terminal architecture does not improve on the four-label cap. The code below enumerates all widths (including unary cut and paid widths), and produces those additional rows as well.

```js
const fact=[1];for(let i=1;i<=9;i++)fact.push(fact.at(-1)*i);
function reply(mode,q,t,cut=1){
 if(mode==="Y")return q.split("").filter(a=>t.indexOf(a)>=0).length;
 if(mode==="G"){let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i]){if(i<cut)a++;else b++}return [a,b].join(",")}
 if(mode==="R"){let arcs=new Set;for(let i=0;i<t.length-1;i++)arcs.add(t[i]+t[i+1]);let runs=[],run=0;for(let i=0;i<q.length;i++){if(i+1<q.length&&arcs.has(q[i]+q[i+1]))run++;else if(run){runs.push(run);run=0}}return runs.sort((a,b)=>a-b).join(",")}
 let best=0;for(let mask=0;mask<(1<<t.length);mask++){let i=0,c=0;for(let j=0;j<t.length;j++)if((mask>>j)&1){i=q.indexOf(t[j],i);if(i<0){c=-1;break}i++;c++}if(c>best)best=c}return best
}
let U=[];for(let k=0;k<=9;k++){let d=Array.from({length:10},(_,i)=>String(i)).filter(s=>+s!==k);function rec(q,rem){if(q.length===k){U.push(q);return}for(let j=0;j<rem.length;j++)rec(q+rem[j],rem.slice(0,j).concat(rem.slice(j+1)))}rec("",d)}
let total=U.length,paid=new Set,b=10,stages=[];
for(let [m,q,c,r] of [["Y","0123",1,4],["Y","456789",1,0],["G","4443",3,"0,1"],["Y","0123",1,4],["Y","0123",1,4],["R","4",1,""]]){b=Math.max(0,b-(paid.has(q.length)?2:1));paid.add(q.length);U=U.filter(t=>reply(m,q,t,c)===r);stages.push({m,q,c,r,b,count:U.length})}
U.sort();let rows=[];
for(let w=1;w<=9;w++){let count=0,max={Y:0,G:0,L:0,R:0},witness={};for(let s=0;s<16;s++){let active=[0,1,2,3].filter(i=>s>>i&1),k=active.length;if(k>w||w-k>6)continue;
 // choose active locations and their bijection; unused positions are uniquely standardized absent labels.
 function place(q,rem){if(q.length===w){if(rem.length)return;count++;let j=4,d=q.replace(/x/g,()=>String(j++));for(let m of ["Y","G","L","R"]){for(let c=1;c<=(m==="G"?Math.max(1,w-1):1);c++){let v=U.map(t=>reply(m,d,t,c)),n=new Set(v).size;if(n>max[m]){max[m]=n;witness[m]={q:d,c,v}}}}return}
 if(w-q.length>rem.length)place(q+"x",rem);for(let i=0;i<rem.length;i++)place(q+rem[i],rem.slice(0,i).concat(rem.slice(i+1)))}
 place("",active)
 }rows.push({w,count,max,witness})}
let result={total,stages,U,b,paid:[...paid].sort((a,b)=>a-b),mass:U.reduce((s,t)=>s+fact[9-t.length],0),rows,repeated:[["G","001",1],["R","0101203",1]].map(([m,q,c])=>({m,q,c,v:U.map(t=>reply(m,q,t,c))}))};console.log(JSON.stringify(result))
```

## Fresh-width replay summary and paid-width extension

```json
{
  "fresh": [
    {
      "w": 2,
      "count": 21,
      "max": {
        "Y": 1,
        "G": 4,
        "L": 2,
        "R": 2
      }
    },
    {
      "w": 3,
      "count": 73,
      "max": {
        "Y": 1,
        "G": 4,
        "L": 3,
        "R": 3
      }
    },
    {
      "w": 5,
      "count": 501,
      "max": {
        "Y": 1,
        "G": 4,
        "L": 3,
        "R": 3
      }
    },
    {
      "w": 7,
      "count": 1960,
      "max": {
        "Y": 1,
        "G": 4,
        "L": 3,
        "R": 3
      }
    },
    {
      "w": 8,
      "count": 3360,
      "max": {
        "Y": 1,
        "G": 4,
        "L": 3,
        "R": 3
      }
    },
    {
      "w": 9,
      "count": 5040,
      "max": {
        "Y": 1,
        "G": 4,
        "L": 3,
        "R": 3
      }
    }
  ],
  "paid": [
    {
      "w": 1,
      "count": 5,
      "max": {
        "Y": 1,
        "G": 2,
        "L": 1,
        "R": 1
      }
    },
    {
      "w": 4,
      "count": 209,
      "max": {
        "Y": 1,
        "G": 4,
        "L": 3,
        "R": 3
      }
    },
    {
      "w": 6,
      "count": 1045,
      "max": {
        "Y": 1,
        "G": 4,
        "L": 3,
        "R": 3
      }
    }
  ],
  "total": 986410,
  "stages": [
    {
      "m": "Y",
      "q": "0123",
      "c": 1,
      "r": 4,
      "b": 9,
      "count": 622704
    },
    {
      "m": "Y",
      "q": "456789",
      "c": 1,
      "r": 0,
      "b": 8,
      "count": 24
    },
    {
      "m": "G",
      "q": "4443",
      "c": 3,
      "r": "0,1",
      "b": 6,
      "count": 6
    },
    {
      "m": "Y",
      "q": "0123",
      "c": 1,
      "r": 4,
      "b": 4,
      "count": 6
    },
    {
      "m": "Y",
      "q": "0123",
      "c": 1,
      "r": 4,
      "b": 2,
      "count": 6
    },
    {
      "m": "R",
      "q": "4",
      "c": 1,
      "r": "",
      "b": 1,
      "count": 6
    }
  ],
  "worlds": [
    "0123",
    "0213",
    "1023",
    "1203",
    "2013",
    "2103"
  ],
  "queries": [
    {
      "m": "G",
      "q": "001",
      "c": 1,
      "v": [
        "1,0",
        "1,1",
        "0,1",
        "0,0",
        "0,2",
        "0,0"
      ]
    },
    {
      "m": "R",
      "q": "0101203",
      "c": 1,
      "v": [
        "1,2",
        "",
        "1",
        "3",
        "1,1,1",
        "1,1"
      ]
    }
  ]
}
```
