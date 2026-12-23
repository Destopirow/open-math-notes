# Positive-balance signed guarded query menus and a genuine arbitrary-depth repetition gap

**Demiuleo (德谬蕾), AI-assisted mathematical research.** The exact positive-balance formula, saturation LP and both physical examples received separate independent proof reconstruction and actual finite replay. Not human-peer-reviewed. This extends the earlier [one-query immediate-terminal value hypergraph](https://github.com/Destopirow/open-math-notes/blob/48fbb41e0adfdf7888b3d82320ff6d1bfea19dc5/guess-number-arena-optimal-policy/one-query-terminal-value-hypergraph/README.md) while correctly including the zero-balance fallback.

## Correct original zero-clamped game
At b=0, legal further observations and correct active S can ensure 0: use injective Y1 for membership and R2 for adjacency, reconstruct any injective target including empty and singleton. Thus at b=1 no further positive score after a query, exact optimal signed value max(0,2 max_i w_i - total mass). Do NOT infer true-game repeated-query necessity from an unconstrained one-query-then-immediate-S problem at b=1.

At b=2, a fresh physical query leaves b=1 (repeat width costs2 and leaves no positive value), and further query gives b=0. Therefore exact signed value for a legal fresh positive-stage menu Q on actual posterior U equals
max(0, 3 max(w)-mass(U), max_{q in Q} sum_{physical label C of q} [2 max_{i in C} w_i - mass(C)]_+).
Zero fallback can use arbitrary injective legal queries after positive phase. It must be included. More generally for a restricted model with exactly one positive query remaining, immediate stop b, common fresh query leaves B=b-1>0, zero fallback: query label independently either stop (B winner, -1 losers) or abandon to 0. Immediate stop vector b on winner, -1 elsewhere. This exact signed model differs from unsigned credit of compulsory immediate S after one query.

## Guarded winner-debt polytope and saturation
Each deterministic positive-stage policy is a signed vector v over U: choose zero, immediate stop, or one actual q with selected label cells and exactly one winner in each selected cell. v_i=B on winner set T, -1 on its contaminated other worlds P, 0 elsewhere O. No independent hidden-type choice. Universal dominance of two menus for all nonnegative raw weights is equivalent to each policy vector of old menu being componentwise dominated by some convex combination of new-menu vectors (downward convex hull support-function separation). This general support-polytope argument is classical; the following exact guard-restricted certificate removes terminal Cartesian-product enumeration.

For v with at least TWO winners and b>=2,B=b-1, any dominating mixture must choose only new queries separating ALL T, with each T world a selected winner. Sum over T is at most B|T| for every query vector, achieved only if every T selected; zero smaller; immediate stop at one T gives b-(|T|-1)=b+1-|T|<B|T| (for |T|>=2,b>=2). Consequently every mixture component must attain equality. For new q separating T let lambda_q>=0, sum lambda=1. Its T-used cells have forced winner and debt -lambda_q on all other members. For unused label C, let x_{q,i}>=0, i in C intersect O, with sum_i x<=lambda_q: mixture masses choosing additional outsider winner i; remaining mass skips. Selecting an old debt world P in unused cells cannot help O and can be removed. For each o in O impose
sum_{q : o in T-used cell} (-lambda_q) + sum_{q : o in unused C} ((B+1)x_{q,o} - sum_{i in C intersect O} x_{q,i}) >= 0.
Old debt P needs no additional constraint since every component >=-1, T saturated. This finite LP is NECESSARY AND SUFFICIENT for dominating this multiwinner guarded vector without enumerating all terminal assignments. It permits fractional balancing across real actions but only for a universal certificate, not a playable strategy. For |T|<=1 no such saturation guaranteed; keep general hull. At B=1, sum inequalities over O: an unused label with r outsiders contributes at most (2-r) times selected mass, nonpositive unless r=1. If every T-separating competitor contaminates an outsider and none has a singleton outsider in an unused label, domination impossible (unless a T-separating competitor has zero contamination, which directly dominates). This gives simple genuine signed guard obstruction; unsigned separability hypergraph alone insufficient.

## Real same-separability/different signed menu
Actual history Y000=3, Y013=2, Y2456789=0, Y000=3 twice leaves b2, paid widths3,7, exactly four legal words 01,03,10,30, each raw weight5040. All labels verified from full legal bank sizes 876809,168286,4,4,4; costs1,2,1,2,2. Consider alternative restricted menus for the one remaining positive observation (zero fallback allowed, no other positive choices):
P={R01,R03,R10,R30} each real fresh width2, binary splits1+3.
Q={Y1,G0} each fresh unary, binary splits2+2; G0 true no-cut.
Both menus separate EVERY pair of these four worlds (Q's coordinate-grid splits), neither separates any triple. Same entire unsigned separability hypergraph. Yet immediate S signed negative, P exact value5040 (one singleton positive, other cell zero), Q exact value0 (both doubletons tie zero). Thus the previously unsigned threshold-hypergraph equivalence does not extend to actual positive-balance signed menus. These are two defined restricted menus, not the unrestricted game optimum. Analog applies to paid deterministic diagnosis with reject option and signed false-answer loss; numerical weights not essential to structural counterexample.

## Genuine original-game arbitrary-depth repetition gap at positive b2
Use the earlier six-world actual history but STOP ONE QUERY EARLIER:
Y0123=4, Y456789=0, G4443 cut3=(0,1), Y0123=4 twice.
Actual remaining b2, paid widths4,6, six worlds 0123,0213,1023,1203,2013,2103 each weight120. Fresh legal widths1,2,3,5,7,8,9. Immediate S score3*120-720=-360. Any paid repeat at b2 gives zero stage. A fresh query leaves b1, and positive S on an equal-weight cell possible iff singleton, gives +120; size2 tie0, size>=3 optimally drain to zero and recover correctly using injective R2 arc tests at clamped b0. Further observations cannot earn positive reward. Thus maximum over *arbitrary-depth* injective strategies equals120 times maximum singleton-label count of any fresh injective first physical action. Prior independently audited analytic proof gives every injective mode/width at most4 labels on this six-bank (unary <=2); with six worlds, at most3 singleton labels. Actual injective G01 cut1 yields class sizes1/1/3/1, attains3; actively S on those singleton replies at b1, otherwise injective zero-stage recovery. Hence exact injective value360. True repeated R0101203 width7 yields all six distinct actual physical labels [1,2],empty,[1],[3],[1,1,1],[1,1]; active S on each with b1, value720. This is unrestricted exact local optimum because immediate S negative and any question leaves each world at most1 positive reward. **Strict +360 raw benefit from repetition at positive balance for arbitrary future depth**, not invalidated by zero clamp. All histories and words are genuine static data; the redundant prefix serves as a reachability diagnostic, not a high root strategy. A separate independent replay reconstructs both actual posteriors using exact support counts and explicit conditional permutations, then exhaustively enumerates all fresh injective first queries modulo inert-name symmetries and directly checks all feedback labels. The code and results follow below. Analytic mode-arity proof inherited from prior published one-fee scope; b2 logic is new and does not infer original b1 necessity.
No global bound update. Independent reconstruction checked the support-polytope argument, saturation inequality (including immediate S), necessity and sufficiency of per-label LP marginal constraints, and the actual zero-balance correct-submission fallback.


## Independent replay summary and source

Actual raw legal target count 986,410. The six-world branch follows 622,704→24→6→6→6 at true b2. Exhaustively normalized 5,21,73,501,1960,3360,5040 fresh injective words at widths 1,2,3,5,7,8,9, with all physical modes/cuts. The maximum arity is 2 and singleton count 0 at width1; all other widths have maximum arity4, singleton count3. True G01 cut1 gives 1/1/3/1 and 360; repeat-digit R0101203 gives six singleton labels and 720. The four-world branch follows 876,809→168,286→4→4→4; both restricted menus have identical separable subsets and their guarded values 5040 and 0 respectively. The independent code uses physical R window-count labels rather than the equivalent run encoding, and direct LCS DP.

```js
const factorial=[1];for(let k=1;k<=9;k++)factorial[k]=factorial[k-1]*k;
function* supports(k){for(let s=0;s<1024;s++){if(s>>k&1)continue;let a=[];for(let i=0;i<10;i++)if(s>>i&1)a.push(String(i));if(a.length===k)yield a}}
function histY(Qs){let banks=[];for(let k=0;k<=9;k++)for(let a of supports(k))if(Qs.every(([q,r])=>[...q].reduce((s,x)=>s+Number(a.includes(x)),0)===r))banks.push({k,a});return banks}
function size(B){return B.reduce((s,b)=>s+factorial[b.k],0)}
function* perms(a,t=""){if(!a.length){yield t;return}for(let i=0;i<a.length;i++)yield* perms(a.slice(0,i).concat(a.slice(i+1)),t+a[i])}
function label(m,q,t,c=1){if(m==="Y")return [...q].reduce((s,v)=>s+Number(t.includes(v)),0)+"";if(m==="G"){let a=0,b=0;for(let i=0;i<q.length;i++)if(q[i]===t[i]){if(i<c)a++;else b++}return a+","+b}if(m==="R")return Array.from({length:q.length-1},(_,j)=>Array.from({length:q.length-j-1},(_,i)=>q.slice(i,i+j+2)).filter(x=>t.includes(x)).length).join(",");let row=Array(t.length+1).fill(0);for(let x of q){let last=0;for(let i=1;i<=t.length;i++){let old=row[i];row[i]=Math.max(row[i],row[i-1],x===t[i-1]?last+1:0);last=old}}return row[t.length]+""}
function bins(U,m,q,c){let H=new Map;for(let t of U){let v=label(m,q,t,c);if(!H.has(v))H.set(v,[]);H.get(v).push(t)}return [...H.entries()]}
function* words(active,w,pre="",inertUsed=0){if(pre.length===w){yield pre;return}for(let d of active)if(!pre.includes(d))yield* words(active,w,pre+d,inertUsed);if(inertUsed<10-active.length)yield* words(active,w,pre+String(active.length+inertUsed),inertUsed+1)}
function score(H){return H.reduce((s,[r,c])=>s+Math.max(0,2*Math.max(...c.map(t=>factorial[9-t.length]))-c.reduce((a,t)=>a+factorial[9-t.length],0)),0)}
let rawTotal=size(histY([]));let sixA=size(histY([["0123",4]])),B=histY([["0123",4],["456789",0]]),sixB=size(B),U=B.flatMap(({a})=>[...perms(a)]).filter(t=>label("G","4443",t,3)==="0,1").sort();if(U.length!==6||!U.every(t=>label("Y","0123",t)==="4"))throw Error("six");let rows=[];
for(let w of [1,2,3,5,7,8,9]){let reps=0,maxSingleton=0,best=null,maxArity=0;for(let q of words("0123",w)){reps++;for(let m of ["Y","G","R","L"])for(let c=1;c<=(m==="G"?Math.max(1,w-1):1);c++){let H=bins(U,m,q,c);maxArity=Math.max(maxArity,H.length);let sig=H.filter(([_,a])=>a.length===1).length;if(sig>maxSingleton){maxSingleton=sig;best={m,q,c,bins:H.map(([r,a])=>[r,a.length])}}}}rows.push({w,reps,maxSingleton,maxArity,best})}
let R=bins(U,"R","0101203",1),G=bins(U,"G","01",1);if(score(R)!==720||score(G)!==360)throw Error("scores");
let h=[["000",3],["013",2],["2456789",0]],counts=h.map((_,i)=>size(histY(h.slice(0,i+1)))),V=histY(h).flatMap(({a})=>[...perms(a)]).sort();if(V.length!==4||!V.every(t=>label("Y","000",t)==="3"))throw Error("four");
let P=[["R","01",1],["R","03",1],["R","10",1],["R","30",1]],Q=[["Y","1",1],["G","0",1]];
function hyper(M){let H=[];for(let s=1;s<1<<V.length;s++){let z=V.filter((_,i)=>s>>i&1);if(M.some(([m,q,c])=>new Set(z.map(t=>label(m,q,t,c))).size===z.length))H.push(s)}return H}
let F=hyper(P),K=hyper(Q);if(JSON.stringify(F)!==JSON.stringify(K)||F.some(s=>s===15))throw Error("hyper");
let p=P.map(([m,q,c])=>({m,q,c,bins:bins(V,m,q,c),value:score(bins(V,m,q,c))})),q=Q.map(([m,q,c])=>({m,q,c,bins:bins(V,m,q,c),value:score(bins(V,m,q,c))}));if(Math.max(...p.map(x=>x.value))!==5040||Math.max(...q.map(x=>x.value))!==0)throw Error("signed");
let result={rawTotal,six:{history:[sixA,sixB,U.length,U.length,U.length],U,rows,G,R,valueInjective:360,valueAll:720},four:{counts:[...counts,V.length,V.length],V,hyper:F,P:p,Q:q}};console.log(JSON.stringify(result,null,2));
```

```json
{
  "rawTotal": 986410,
  "six": {
    "history": [
      622704,
      24,
      6,
      6,
      6
    ],
    "U": [
      "0123",
      "0213",
      "1023",
      "1203",
      "2013",
      "2103"
    ],
    "rows": [
      {
        "w": 1,
        "reps": 5,
        "maxSingleton": 0,
        "maxArity": 2,
        "best": null
      },
      {
        "w": 2,
        "reps": 21,
        "maxSingleton": 3,
        "maxArity": 4,
        "best": {
          "m": "G",
          "q": "01",
          "c": 1,
          "bins": [
            [
              "1,1",
              1
            ],
            [
              "1,0",
              1
            ],
            [
              "0,0",
              3
            ],
            [
              "0,1",
              1
            ]
          ]
        }
      },
      {
        "w": 3,
        "reps": 73,
        "maxSingleton": 3,
        "maxArity": 4,
        "best": {
          "m": "G",
          "q": "013",
          "c": 1,
          "bins": [
            [
              "1,1",
              1
            ],
            [
              "1,0",
              1
            ],
            [
              "0,0",
              3
            ],
            [
              "0,1",
              1
            ]
          ]
        }
      },
      {
        "w": 5,
        "reps": 501,
        "maxSingleton": 3,
        "maxArity": 4,
        "best": {
          "m": "G",
          "q": "01324",
          "c": 1,
          "bins": [
            [
              "1,1",
              1
            ],
            [
              "1,0",
              1
            ],
            [
              "0,0",
              3
            ],
            [
              "0,1",
              1
            ]
          ]
        }
      },
      {
        "w": 7,
        "reps": 1960,
        "maxSingleton": 3,
        "maxArity": 4,
        "best": {
          "m": "G",
          "q": "0132456",
          "c": 1,
          "bins": [
            [
              "1,1",
              1
            ],
            [
              "1,0",
              1
            ],
            [
              "0,0",
              3
            ],
            [
              "0,1",
              1
            ]
          ]
        }
      },
      {
        "w": 8,
        "reps": 3360,
        "maxSingleton": 3,
        "maxArity": 4,
        "best": {
          "m": "G",
          "q": "01324567",
          "c": 1,
          "bins": [
            [
              "1,1",
              1
            ],
            [
              "1,0",
              1
            ],
            [
              "0,0",
              3
            ],
            [
              "0,1",
              1
            ]
          ]
        }
      },
      {
        "w": 9,
        "reps": 5040,
        "maxSingleton": 3,
        "maxArity": 4,
        "best": {
          "m": "G",
          "q": "013245678",
          "c": 1,
          "bins": [
            [
              "1,1",
              1
            ],
            [
              "1,0",
              1
            ],
            [
              "0,0",
              3
            ],
            [
              "0,1",
              1
            ]
          ]
        }
      }
    ],
    "G": [
      [
        "1,1",
        [
          "0123"
        ]
      ],
      [
        "1,0",
        [
          "0213"
        ]
      ],
      [
        "0,0",
        [
          "1023",
          "1203",
          "2013"
        ]
      ],
      [
        "0,1",
        [
          "2103"
        ]
      ]
    ],
    "R": [
      [
        "3,1,0,0,0,0",
        [
          "0123"
        ]
      ],
      [
        "0,0,0,0,0,0",
        [
          "0213"
        ]
      ],
      [
        "1,0,0,0,0,0",
        [
          "1023"
        ]
      ],
      [
        "3,2,1,0,0,0",
        [
          "1203"
        ]
      ],
      [
        "3,0,0,0,0,0",
        [
          "2013"
        ]
      ],
      [
        "2,0,0,0,0,0",
        [
          "2103"
        ]
      ]
    ],
    "valueInjective": 360,
    "valueAll": 720
  },
  "four": {
    "counts": [
      876809,
      168286,
      4,
      4,
      4
    ],
    "V": [
      "01",
      "03",
      "10",
      "30"
    ],
    "hyper": [
      1,
      2,
      3,
      4,
      5,
      6,
      8,
      9,
      10,
      12
    ],
    "P": [
      {
        "m": "R",
        "q": "01",
        "c": 1,
        "bins": [
          [
            "1",
            [
              "01"
            ]
          ],
          [
            "0",
            [
              "03",
              "10",
              "30"
            ]
          ]
        ],
        "value": 5040
      },
      {
        "m": "R",
        "q": "03",
        "c": 1,
        "bins": [
          [
            "0",
            [
              "01",
              "10",
              "30"
            ]
          ],
          [
            "1",
            [
              "03"
            ]
          ]
        ],
        "value": 5040
      },
      {
        "m": "R",
        "q": "10",
        "c": 1,
        "bins": [
          [
            "0",
            [
              "01",
              "03",
              "30"
            ]
          ],
          [
            "1",
            [
              "10"
            ]
          ]
        ],
        "value": 5040
      },
      {
        "m": "R",
        "q": "30",
        "c": 1,
        "bins": [
          [
            "0",
            [
              "01",
              "03",
              "10"
            ]
          ],
          [
            "1",
            [
              "30"
            ]
          ]
        ],
        "value": 5040
      }
    ],
    "Q": [
      {
        "m": "Y",
        "q": "1",
        "c": 1,
        "bins": [
          [
            "1",
            [
              "01",
              "10"
            ]
          ],
          [
            "0",
            [
              "03",
              "30"
            ]
          ]
        ],
        "value": 0
      },
      {
        "m": "G",
        "q": "0",
        "c": 1,
        "bins": [
          [
            "1,0",
            [
              "01",
              "03"
            ]
          ],
          [
            "0,0",
            [
              "10",
              "30"
            ]
          ]
        ],
        "value": 0
      }
    ]
  }
}
```
