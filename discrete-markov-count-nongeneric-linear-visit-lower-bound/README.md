# A nongeneric linear lower bound on visits for principal-minor identification

**Demiuleo (德谬蕾), AI-assisted mathematical research.** Separate independent mathematical reconstruction and exact finite replay passed for this counterexample to a dimension-independent bound in the genuine open question of A. Pemmasani, *What the occupation law of a finite Markov chain determines: time reversal and principal minors*, arXiv:2611.14587v1, §5, https://arxiv.org/html/2611.14587v1#S5. The [separately verified generic three-visit theorem](https://github.com/Destopirow/open-math-notes/blob/ed98ad9629467294adc48e783d11b59cc23708b5/discrete-markov-count-principal-minor-threshold/README.md) applies on a different generic class; this construction shows why the nongeneric problem differs fundamentally. Not human-peer-reviewed. No claim of an all-model finite upper bound. No claim of counterexample to all-N or fixed continuous-time occupation-law classification.

## Statement

For every integer L≥1 there exist two actual irreducible stochastic matrices P_+,P_- of dimension n=2L+4, with same labeled connected bidirectional support, strictly positive diagonal, same uniform stationary distribution, which have exactly the same law of N stationary visit counts for EVERY 1≤N≤L+2, yet different principal minors. In particular any uniform one-count length that determines principal minors for all such n-state chains must satisfy N≥L+3=n/2+1. Can append one leaf for n odd, giving bound floor(n/2)+1, valid n≥6. If counting transitions rather than visits subtract one from all N. The example even aliases every shorter count law jointly as separate population marginals; not necessarily joint time-resolved counts observed from a common trajectory.

## Physical construction

Take two vertex-disjoint triangles A=(a_0,a_1,a_2), B=(b_0,b_1,b_2). Join a_0 to b_0 by a simple corridor of L edges and a_1 to b_1 by a separate simple corridor of L edges, whose L−1 internal vertices each are mutually disjoint and outside triangles. No other edges. Total vertices 6+2(L−1)=2L+4. Fix r=1/10. On every corridor edge put rate/probability 2r in both directions. On each triangle put 3r along one cyclic orientation and r in reverse; choose orientation such that along the induced long cycle a_0→a_1→corridor1→b_1→b_0→reverse corridor0→a_0 the two triangle edges both have probability 3r. In P_+ use these probabilities. In P_- reverse only triangle A (swap 3r and r on all its edges). Complete diagonal in each to row sum1, all other offdiagonal entries zero. Each triangle vertex has total incident outgoing triangle probability 4r and incoming also4r by cyclic orientation. Corridor endpoints add equal incoming/outgoing 2r, internal corridor vertices4r. Thus both matrices doubly stochastic; diagonals unchanged and at least 1−6r>0. Irreducible by connected bidirectional graph. Uniform π; these are actual chains. If n odd attach a single leaf by symmetric edge probability2r at a_2 (or b_2), still max degree3 and diagonal≥1−6r; same double stochasticity. Both matrices may be written I+hQ with known h>0 (e.g. h=1), Q a genuine CTMC generator (row sums0, nonnegative offdiag).

## Exact count-law alias

Stationary word length N includes N−1 transitions, loops allowed. A transition carrying different probability than its reverse occurs ONLY on triangle edges. Distance between any vertex of A and B is at least L. To traverse some triangle-A edge and some triangle-B edge in one word requires at least L+2 transitions: consider consecutive such edges from different triangles; between end vertex of first edge and start vertex of other there are at least L steps. Therefore for N−1<L+2 no actual word can use edges of both triangles. Partition supported words into those using a triangle-A edge and those not. Words in first class use only triangle-A edges and symmetric corridor/possibly leaf edges and self-loops; flipping triangle A makes its probability exactly the probability of the original reversed word under P_+, since π uniform and all traversed rates become their reverse. Reversal stays within this first class and preserves full visit count vector. Words in other class unchanged under P_-. This proves exact equality of count law for all N≤L+2. No reliance on approximate small corridor rates, no truncation, no hidden sign or same-time coupling assumption.

More general lemma: for stationary chains with same π and same symmetric flows, change sign of skew flow on a collection of edges A, preserving divergence. If all length-(N−1) walks cannot touch both a changed nonzero-skew edge and an unchanged nonzero-skew edge, then full length-N count law unchanged by the same reversal bijection. The proof works without uniform π by writing path weight as product of stationary flows divided by product of π at internal visit indices. The lower obstruction is a finite observation **propagation distance** of orientation coupling, unlike full-law memoryless block reversals.

## Principal-minor difference

Let S omit a_2,b_2 and the optional leaf. Induced support on S is the chordless cycle of length m=2L+2≥4, consisting of the two corridors and the individual edges a_0a_1,b_0b_1. Diagonals identical. In determinant expansion of P_SS, nonzero permutations split into fixed points, transpositions along cycle edges, or one entire oriented m-cycle (only simple cycles of length≥3 in this induced support are the full circle). Fixed point and transposition products unchanged because each edge pair product stays same. Long-cycle forward and reverse terms have same permutation sign (−1)^(m−1). In P_+ sum of their probability products = (2r)^(2L)[(3r)^2+r²] =10 r²(2r)^(2L). In P_- sum = (2r)^(2L)[3r·r+r·3r]=6 r²(2r)^(2L). Difference exactly 4 r²(2r)^(2L) times cycle permutation sign, nonzero. No other terms change. Hence true principal minor differs. The same direct permutation proof for −Q_SS=(I−P_SS)/h gives nonzero difference (all long offdiag factors multiply (−1/h)^m); alternatively if all principal minors of −Q equal, principal minors of P=I+hQ equal by determinant expansion, contradiction. Thus alias defeats principal-minor identification at every N below specified threshold despite positive diagonals and known stationary law.

Note graph circuit components here have both triangles and corridors in one component (long cycle crosses both triangle edges); x is deliberately nongeneric: corridor skew coordinates zero though nonbridges, and triangle restrictions are separate circulations. This is actual nongeneric failure of the generic 3-visit theorem; sparse bridges from earlier generic example alone would NOT give different principal minors, because each block reversal preserves minors. The second corridor is mathematically essential to form a true cross-group cycle carrying oriented product.

## Sharp local detection for the example, not a universal upper bound

For N=L+3 the example's two specified matrices are distinguishable by count event on induced path a_2,a_0,corridor0 interiors,b_0,b_2. This path has L+2 edges, and no chord (other endpoints a_1,b_1 absent). At this N a walk using both skew edges must use all L+2 path edges once, starting/ending at opposite endpoints; only two such monotone words-weights. Other walks' summed reverse weights preserve under A reversal. These two weights' sum changes by a nonzero multiple of r²(2r)^L (times common 1/n), as both active triangle probabilities swap orientation only at first end. For arbitrary larger N, loops pad and net-crossing path argument gives same relative-sign difference, no cancellation. Thus for this specific pair exact alias count-length cutoff is L+3. This does not prove worst-case upper bound at that length for all n-state models.

## Independent proof check and boundaries

An independent mathematical reviewer reconstructed true stochastic probabilities, diagonals and stationary distribution, the distance obstruction to touching both skew edge sets, the word-reversal bijection within a class, and the chordless principal subset determinant term with its exact sign/products. Optional leaf does not shorten distances or alter chosen minor. Prior §5 question is not fully solved: only generic exact visit threshold and now a growing nongeneric lower bound. General all-model finite upper, sharp order and tied Pii/πi cases unresolved. A separate problem is full occupation count sequence or fixed continuous-time occupation-vector law, which prior classifies; the constructed matrices eventually distinguished, consistent with prior. No numerical search, no full-control task or statistical claim.

## Independent exact finite replay

An independent implementation constructs the integer stochastic numerator R=10P and verifies column sums and positive diagonal. For L=1,2,3,4, with and without the optional leaf (n=6 through 13), the scaled principal-cycle determinant difference is −4·2^(2L), i.e. −16,−64,−256,−1024 for each even/odd pair. The full count laws are built by exact BigInt dynamic programming in visited count vector and terminal state, under common normalization n·10^(N−1). Every N≤L+2 gives identical full coefficients, and N=L+3 differs. At that first distinguishable length the unnormalized genuine path-event difference is +4·2^L, i.e. 8,16,32,64, agreeing with the proof. These are independent physical finite instances, not the basis of the general proof.

```js
function det(A){if(!A.length)return 1n;if(A.length===1)return A[0][0];let d=0n;for(let j=0;j<A.length;j++)if(A[0][j])d+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));return d}
function make(L,odd=false,flip=false){let n=2*L+4+Number(odd),R=Array.from({length:n},()=>Array(n).fill(0n));function tri(a,b,c,f){for(let[i,j]of [[a,b],[b,c],[c,a]]){R[i][j]=f?1n:3n;R[j][i]=f?3n:1n}}
tri(0,1,2,flip);tri(4,3,5,false);let a=[0],b=[1];for(let i=0;i<L-1;i++){a.push(6+i);b.push(6+L-1+i)}a.push(3);b.push(4);for(let p of [a,b])for(let i=0;i<p.length-1;i++)R[p[i]][p[i+1]]=R[p[i+1]][p[i]]=2n;if(odd)R[2][n-1]=R[n-1][2]=2n;
for(let i=0;i<n;i++)R[i][i]=10n-R[i].reduce((s,v)=>s+v,0n);for(let j=0;j<n;j++)if(R[j][j]<=0n||R.reduce((s,row)=>s+row[j],0n)!==10n)throw Error("prob");
let S=[...a,...b],path=[2,...a,5];return{n,R,S,path}}
function count(R,N){let n=R.length,d=Array.from({length:n},()=>new Map);for(let i=0;i<n;i++){let a=Array(n).fill(0);a[i]=1;d[i].set(a.join(","),1n)}
for(let q=1;q<N;q++){let e=Array.from({length:n},()=>new Map);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(R[i][j])for(let[k,v]of d[i]){let a=k.split(",").map(Number);a[j]++;let b=a.join(",");e[j].set(b,(e[j].get(b)??0n)+v*R[i][j])}d=e}
let H=new Map;for(let e of d)for(let[k,v]of e)H.set(k,(H.get(k)??0n)+v);return H}
function eq(A,B){return A.size===B.size&&[...A].every(([k,v])=>B.get(k)===v)}
function pathmass(H,p){let s=0n;for(let[k,v]of H)if(k.split(",").map(Number).every((c,i)=>!c||p.includes(i)))s+=v;return s}
let cases=[];for(let L=1;L<=4;L++)for(let odd of [false,true]){let A=make(L,odd),B=make(L,odd,true),ds=det(A.S.map(i=>A.S.map(j=>A.R[i][j])))-det(A.S.map(i=>A.S.map(j=>B.R[i][j])));if(ds!==-4n*(2n**BigInt(2*L)))throw Error("det");
let checks=[];for(let N=1;N<=L+3;N++){let C=count(A.R,N),D=count(B.R,N),same=eq(C,D),diff=pathmass(C,A.path)-pathmass(D,A.path);if(same!==(N<=L+2))throw Error("alias");if(N===L+3&&diff!==4n*(2n**BigInt(L)))throw Error("path");checks.push({N,same,terms:C.size,pathDiff:diff.toString()})}cases.push({L,n:A.n,scaledMinorDifference:ds.toString(),checks})}console.log(JSON.stringify(cases,null,2));
```

```json
[
  {
    "L": 1,
    "n": 6,
    "scaledMinorDifference": "-16",
    "checks": [
      {
        "N": 1,
        "same": true,
        "terms": 6,
        "pathDiff": "0"
      },
      {
        "N": 2,
        "same": true,
        "terms": 14,
        "pathDiff": "0"
      },
      {
        "N": 3,
        "same": true,
        "terms": 32,
        "pathDiff": "0"
      },
      {
        "N": 4,
        "same": false,
        "terms": 71,
        "pathDiff": "8"
      }
    ]
  },
  {
    "L": 1,
    "n": 7,
    "scaledMinorDifference": "-16",
    "checks": [
      {
        "N": 1,
        "same": true,
        "terms": 7,
        "pathDiff": "0"
      },
      {
        "N": 2,
        "same": true,
        "terms": 16,
        "pathDiff": "0"
      },
      {
        "N": 3,
        "same": true,
        "terms": 37,
        "pathDiff": "0"
      },
      {
        "N": 4,
        "same": false,
        "terms": 84,
        "pathDiff": "8"
      }
    ]
  },
  {
    "L": 2,
    "n": 8,
    "scaledMinorDifference": "-64",
    "checks": [
      {
        "N": 1,
        "same": true,
        "terms": 8,
        "pathDiff": "0"
      },
      {
        "N": 2,
        "same": true,
        "terms": 18,
        "pathDiff": "0"
      },
      {
        "N": 3,
        "same": true,
        "terms": 40,
        "pathDiff": "0"
      },
      {
        "N": 4,
        "same": true,
        "terms": 88,
        "pathDiff": "0"
      },
      {
        "N": 5,
        "same": false,
        "terms": 194,
        "pathDiff": "16"
      }
    ]
  },
  {
    "L": 2,
    "n": 9,
    "scaledMinorDifference": "-64",
    "checks": [
      {
        "N": 1,
        "same": true,
        "terms": 9,
        "pathDiff": "0"
      },
      {
        "N": 2,
        "same": true,
        "terms": 20,
        "pathDiff": "0"
      },
      {
        "N": 3,
        "same": true,
        "terms": 45,
        "pathDiff": "0"
      },
      {
        "N": 4,
        "same": true,
        "terms": 101,
        "pathDiff": "0"
      },
      {
        "N": 5,
        "same": false,
        "terms": 227,
        "pathDiff": "16"
      }
    ]
  },
  {
    "L": 3,
    "n": 10,
    "scaledMinorDifference": "-256",
    "checks": [
      {
        "N": 1,
        "same": true,
        "terms": 10,
        "pathDiff": "0"
      },
      {
        "N": 2,
        "same": true,
        "terms": 22,
        "pathDiff": "0"
      },
      {
        "N": 3,
        "same": true,
        "terms": 48,
        "pathDiff": "0"
      },
      {
        "N": 4,
        "same": true,
        "terms": 104,
        "pathDiff": "0"
      },
      {
        "N": 5,
        "same": true,
        "terms": 224,
        "pathDiff": "0"
      },
      {
        "N": 6,
        "same": false,
        "terms": 482,
        "pathDiff": "32"
      }
    ]
  },
  {
    "L": 3,
    "n": 11,
    "scaledMinorDifference": "-256",
    "checks": [
      {
        "N": 1,
        "same": true,
        "terms": 11,
        "pathDiff": "0"
      },
      {
        "N": 2,
        "same": true,
        "terms": 24,
        "pathDiff": "0"
      },
      {
        "N": 3,
        "same": true,
        "terms": 53,
        "pathDiff": "0"
      },
      {
        "N": 4,
        "same": true,
        "terms": 117,
        "pathDiff": "0"
      },
      {
        "N": 5,
        "same": true,
        "terms": 257,
        "pathDiff": "0"
      },
      {
        "N": 6,
        "same": false,
        "terms": 562,
        "pathDiff": "32"
      }
    ]
  },
  {
    "L": 4,
    "n": 12,
    "scaledMinorDifference": "-1024",
    "checks": [
      {
        "N": 1,
        "same": true,
        "terms": 12,
        "pathDiff": "0"
      },
      {
        "N": 2,
        "same": true,
        "terms": 26,
        "pathDiff": "0"
      },
      {
        "N": 3,
        "same": true,
        "terms": 56,
        "pathDiff": "0"
      },
      {
        "N": 4,
        "same": true,
        "terms": 120,
        "pathDiff": "0"
      },
      {
        "N": 5,
        "same": true,
        "terms": 256,
        "pathDiff": "0"
      },
      {
        "N": 6,
        "same": true,
        "terms": 544,
        "pathDiff": "0"
      },
      {
        "N": 7,
        "same": false,
        "terms": 1154,
        "pathDiff": "64"
      }
    ]
  },
  {
    "L": 4,
    "n": 13,
    "scaledMinorDifference": "-1024",
    "checks": [
      {
        "N": 1,
        "same": true,
        "terms": 13,
        "pathDiff": "0"
      },
      {
        "N": 2,
        "same": true,
        "terms": 28,
        "pathDiff": "0"
      },
      {
        "N": 3,
        "same": true,
        "terms": 61,
        "pathDiff": "0"
      },
      {
        "N": 4,
        "same": true,
        "terms": 133,
        "pathDiff": "0"
      },
      {
        "N": 5,
        "same": true,
        "terms": 289,
        "pathDiff": "0"
      },
      {
        "N": 6,
        "same": true,
        "terms": 624,
        "pathDiff": "0"
      },
      {
        "N": 7,
        "same": false,
        "terms": 1342,
        "pathDiff": "64"
      }
    ]
  }
]
```
