# Early isolation tax and sharp weighted arity relaxation: exact higher-credit repetition gaps

**Demiuleo (德谬蕾), AI-assisted mathematical research.** The early-isolation loss theorem, sharp phantom weighted arity and two genuinely reachable positive-balance local optima passed separate independent mathematical reconstruction and exact finite replay. Not human-peer-reviewed. This extends the [earlier b2 positive-balance example](https://github.com/Destopirow/open-math-notes/blob/ecffb299193a8067bf4280c52564ca9e8fc33e6a/guess-number-arena-optimal-policy/positive-balance-guarded-query-menu/README.md) without claiming a whole-game improvement.

## Exact loss decomposition with zero fallback
For finite posterior H of raw masses w_i, total M, largest individual W, balance b, ideal clairvoyant score bM. Active S best signed score (b+1)W-M, or safely abandon positive stage and eventually identify correctly at clamped zero. Immediate stop loss (b+1)(M-W); zero fallback loss bM. A physical action with effective balance decrease c=min(actual fee,b), real child sets C, incurs unavoidable loss c M + sum child losses relative to ideal remaining balances. This is exact telescoping because child masses sum M and fee actually paid before seeing reply; no extra signed debt is introduced. Any later correct positive score is bounded by remaining balance per world. These identities apply arbitrary adaptive depth and actual fee masks.

Suppose a fixed physical first action q leaves t=b-c>=1. On each actual label C with mass M_C, largest W_C, if it stops immediately, loss from t M_C equals (t+1)(M_C-W_C). Otherwise to gain new information it must pay a further effective decrease at least d_C (e.g. 1 for an available fresh width, 2 if only paid widths and t>=2; clamp at t), or abandon to zero. Even gifting perfect resolution after that fee costs d_C M_C. Thus **unavoidable early isolation tax**
D_C=min((t+1)(M_C-W_C), d_C M_C)
and full first-action score <= t M - sum_C D_C.
This is a joint per-real-label min, not taking different hidden-type actions. It includes early guesses and zero fallback. If d_C=1 and all equal weight w, singleton tax0 and every nonsingleton tax exactly its mass (since (t+1)(m-1)>=m for m>=2,t>=1). Thus if S_q singleton labels among N worlds, bound w[(t-1)N+S_q]. Equality attained if each nonsingleton can be perfectly resolved at one further effective fee (or t=1, drain to zero), and singleton immediate S. For unequal weights, a dominant winner can legitimately stop earlier and pay smaller tax; no universal forced-continue assumption.

## Sharp weighted arity relaxation (any deterministic diagnosis menu)
If only number r of possible first labels known, and common next-fee lower bound d<=t, the MINIMUM isolation tax over all unrestricted partitions into at most r nonempty cells is exactly
min(d (M-S_{r-1}), (t+1)(M-S_r)),
where S_j is sum of j largest individual weights, capped at n (S0=0). Proof: for each cell select its minimizing tax option, either continue (d times whole mass) or stop ((t+1) times mass excluding its best winner). If any continue cell, merge all continue cells and move all stop-cell losers to that combined continue cell; d<=t<t+1 so never increases loss. At most r-1 isolated winners remain, minimizing loss by choosing largest weights, giving first expression. If all stop, loss=(t+1)(M-sum cell maxima) minimized using r largest distinct winners. Both expressions attainable by isolating r-1 largest and putting all remainder in one cell (choose its relevant tax option). If r>=n tax0. This is a sharp *phantom arbitrary partition* bound, use only as relaxation of physical menus; actual per-label formula stronger. Generalizable to signed deterministic diagnosis with fixed fee, immediate error penalty, and a reject/zero option. No claim that this is an achievable physical root partition. Unlike bare leaf-count or entropy bounds, exact mass and strongest individual weight determine the mandatory fee-or-misguess loss. Do not subtract from other previously signed accounting: it is a replacement score upper.

## True high positive b6 local exact repetition separation
No redundant-fee diagnostic required before the native six-world state: actual full legal history Y0123=4 (fresh4), Y456789=0 (fresh6), G4443 cut3=(0,1) (paid4 fee2). True support0123, last3 forced, six targets permutations012 followed by3; b6 paid4,6, all equal raw120. At b6, immediate S score (7-6)*120=120. A physical repeated query R0101203 width7 fresh gives six distinct labels [1,2],empty,[1],[3],[1,1,1],[1,1], every target S at b5, total30*120=3600. No strategy can exceed this: every query costs at least1 and each real target score then at most5, immediate S far below. Thus unrestricted exact local value3600.

Previous independently audited max-arity proof for all injective physical modes/widths on this six-bank gives at most4 label cells, hence at most3 singletons. For a fresh injective first action the isolation tax yields score <= (6*(5-1)+3)*120=3240. Paid-width first action leaves t=4 and is no better (even perfect immediate resolution <=2880); immediate S also lower. This upper applies arbitrary future adaptive injective depth, including correct zero recovery. It is attainable by actual injective G01 width2 cut1: labels singleton 0123,0213,2103, and residual triple 1023,1203,2013. S singleton replies at b5; on residual issue injective R201 width3 fresh: labels empty,[1],[2], all distinct, S at b4. Actual 3*5+3*4=27 points in units120=3240. Therefore strict repeated advantage360 at b6 on the native prefix, not induced by draining to b2, with actual positive scores on all targets in both policies. Identical argument for actual b4 and b2 obtainable via additional redundant repeated Y0123 queries, but those are not needed for the b6 theorem. This remains a local reachable branch, not a whole-root strategy or bound. Full native prefix and prior physical modes validated independently in published b2 proof; the new tax and both explicit b6 trees are now independently checked.

## Larger independent actual ten-world b6 branch and exact gap720
Full legal bank self-generated. Shared first two support queries Y0123=4, Y456789=0, then **different** physical G0410 cut1=(0,0) (paid width4). Remaining b6, paid{4,6}, exactly ten targets
1023,1032,1203,1302,2031,2103,2301,3021,3102,3201.
All weight120. Fresh repeated R102031021 width9 yields aligned actual run-multiset labels
[2,2];[1,1,1];[2];[1,1];[3];[1,1,1,1];empty;[1,2];[2,3];[1].
All ten distinct, S each at b5, exact unrestricted optimum6000 (every query leaves at most5 positive balance; immediate S negative).

Complete fresh injective physical action menu on this true bank: enumerate each width1,2,3,5,7,8,9 using actual active names0..3 at most once and canonical first-use inactive names4..9 (same literal reply effect; at most6). All four modes; Y constant because exact support so omit from distinct useful partition bank (one constant partition already realized by other modes). All valid G cuts incl unary. Deduplicate only same width and exact unordered partition of these ten actual worlds, not merely counts; counts4/35/125/385/385/385/380=1699. Maximum true singleton labels4 across every such physical query. Tax gives upper (10*4+4)*120=5280 for any depth after a fresh injective first action. Paid width4/6 first action leaves at most4, upper4800 even perfect, and immediate S negative. Achieve5280:
G102 cut1 fresh width3. Four singleton labels (1,2):1023; (1,1):1032; (0,1):2031; (0,2):3021, active S b5. Label(1,0) contains1203,1302; fresh G02 cut1 returns (0,1)/(0,0), S b4. Label(0,0) contains2103,2301,3102,3201; fresh G21 cut1 returns (1,1)/(1,0)/(0,1)/(0,0), S b4. Four b5 and six b4, all correct. Thus true unrestricted versus all-injective arbitrary-depth exact gap720 on larger actual bank, no redundant paid prefix; not claimed maximum separation over all possible branches or a globally competitive root. This branch was found via symbolic enumeration of candidate G/R/L support-bank cells and repeated physical R arc-run partition matching, but proof requires only the displayed actual history, complete injective singleton menu, and two replayed trees. Do not infer uncomputed global optimality of that search. A separate independent implementation uses support subsets and factorial counts to reconstruct the actual entire legal bank (986,410 worlds), then ordered literal conditional permutations. It independently enumerates fresh injective ten-world physical query partitions by every mode and cut, using true window-count R instead of run notation and direct scalar LCS. The partition counts 4/35/125/385/385/385/380 match, and exact tail trees and positive scores all match. Reproducible code and output below. Six-bank injective analytic upper also inherits the previous stronger independent mode-arity proof.


## Independent replay source and output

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
let base=histY([["0123",4],["456789",0]]).flatMap(({a})=>[...perms(a)]).sort(),prefixCounts=[size(histY([])),size(histY([["0123",4]])),base.length];
let U=base.filter(t=>label("G","4443",t,3)==="0,1"),V=base.filter(t=>label("G","0410",t,1)==="0,0");if(U.length!==6||V.length!==10)throw Error("history");
let rows=[];for(let w of [1,2,3,5,7,8,9]){let H=new Set,maxS=0,count=0;for(let q of words("0123",w)){count++;for(let m of ["Y","G","R","L"])for(let c=1;c<=(m==="G"?Math.max(1,w-1):1);c++){let R=bins(V,m,q,c),part=R.map(([_,a])=>a.reduce((s,t)=>s+(1<<V.indexOf(t)),0)).sort((a,b)=>a-b).join(",");H.add(part);maxS=Math.max(maxS,R.filter(([_,a])=>a.length===1).length)}}rows.push({w,count,partitions:H.size,maxSingleton:maxS});}
function policy(U,first,nonSingleton){let H=bins(U,...first),F=H.map(([r,us])=>({r,us,children:us.length===1?null:bins(us,...nonSingleton[r])})),score=0;for(let v of F){if(v.children){if(v.children.some(([r,a])=>a.length!==1))throw Error("not isolated");score+=4*v.us.length*120}else score+=5*120;}return {first,F,score}}
let Gu=policy(U,["G","01",1],{"0,0":["R","201",1]}),Gv=policy(V,["G","102",1],{"1,0":["G","02",1],"0,0":["G","21",1]});let Ru=bins(U,"R","0101203",1),Rv=bins(V,"R","102031021",1);if(Gu.score!==3240||Gv.score!==5280||Ru.length!==6||Rv.length!==10||rows.reduce((s,r)=>s+r.partitions,0)!==1699||Math.max(...rows.map(r=>r.maxSingleton))!==4)throw Error("verify");
let result={prefixCounts,U,V,rows,Gu,Gv,Ru,Rv,repeatScores:[3600,6000]};console.log(JSON.stringify(result,null,2));
```

```json
{
  "prefixCounts": [
    986410,
    622704,
    24
  ],
  "U": [
    "0123",
    "0213",
    "1023",
    "1203",
    "2013",
    "2103"
  ],
  "V": [
    "1023",
    "1032",
    "1203",
    "1302",
    "2031",
    "2103",
    "2301",
    "3021",
    "3102",
    "3201"
  ],
  "rows": [
    {
      "w": 1,
      "count": 5,
      "partitions": 4,
      "maxSingleton": 0
    },
    {
      "w": 2,
      "count": 21,
      "partitions": 35,
      "maxSingleton": 2
    },
    {
      "w": 3,
      "count": 73,
      "partitions": 125,
      "maxSingleton": 4
    },
    {
      "w": 5,
      "count": 501,
      "partitions": 385,
      "maxSingleton": 4
    },
    {
      "w": 7,
      "count": 1960,
      "partitions": 385,
      "maxSingleton": 4
    },
    {
      "w": 8,
      "count": 3360,
      "partitions": 385,
      "maxSingleton": 4
    },
    {
      "w": 9,
      "count": 5040,
      "partitions": 380,
      "maxSingleton": 4
    }
  ],
  "Gu": {
    "first": [
      "G",
      "01",
      1
    ],
    "F": [
      {
        "r": "1,1",
        "us": [
          "0123"
        ],
        "children": null
      },
      {
        "r": "1,0",
        "us": [
          "0213"
        ],
        "children": null
      },
      {
        "r": "0,0",
        "us": [
          "1023",
          "1203",
          "2013"
        ],
        "children": [
          [
            "0,0",
            [
              "1023"
            ]
          ],
          [
            "1,0",
            [
              "1203"
            ]
          ],
          [
            "2,1",
            [
              "2013"
            ]
          ]
        ]
      },
      {
        "r": "0,1",
        "us": [
          "2103"
        ],
        "children": null
      }
    ],
    "score": 3240
  },
  "Gv": {
    "first": [
      "G",
      "102",
      1
    ],
    "F": [
      {
        "r": "1,2",
        "us": [
          "1023"
        ],
        "children": null
      },
      {
        "r": "1,1",
        "us": [
          "1032"
        ],
        "children": null
      },
      {
        "r": "1,0",
        "us": [
          "1203",
          "1302"
        ],
        "children": [
          [
            "0,1",
            [
              "1203"
            ]
          ],
          [
            "0,0",
            [
              "1302"
            ]
          ]
        ]
      },
      {
        "r": "0,1",
        "us": [
          "2031"
        ],
        "children": null
      },
      {
        "r": "0,0",
        "us": [
          "2103",
          "2301",
          "3102",
          "3201"
        ],
        "children": [
          [
            "1,1",
            [
              "2103"
            ]
          ],
          [
            "1,0",
            [
              "2301"
            ]
          ],
          [
            "0,1",
            [
              "3102"
            ]
          ],
          [
            "0,0",
            [
              "3201"
            ]
          ]
        ]
      },
      {
        "r": "0,2",
        "us": [
          "3021"
        ],
        "children": null
      }
    ],
    "score": 5280
  },
  "Ru": [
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
  "Rv": [
    [
      "4,2,0,0,0,0,0,0",
      [
        "1023"
      ]
    ],
    [
      "3,0,0,0,0,0,0,0",
      [
        "1032"
      ]
    ],
    [
      "2,1,0,0,0,0,0,0",
      [
        "1203"
      ]
    ],
    [
      "2,0,0,0,0,0,0,0",
      [
        "1302"
      ]
    ],
    [
      "3,2,1,0,0,0,0,0",
      [
        "2031"
      ]
    ],
    [
      "4,0,0,0,0,0,0,0",
      [
        "2103"
      ]
    ],
    [
      "0,0,0,0,0,0,0,0",
      [
        "2301"
      ]
    ],
    [
      "3,1,0,0,0,0,0,0",
      [
        "3021"
      ]
    ],
    [
      "5,3,1,0,0,0,0,0",
      [
        "3102"
      ]
    ],
    [
      "1,0,0,0,0,0,0,0",
      [
        "3201"
      ]
    ]
  ],
  "repeatScores": [
    3600,
    6000
  ]
}
```
