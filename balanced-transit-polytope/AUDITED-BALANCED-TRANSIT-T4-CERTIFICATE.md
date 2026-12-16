# Exact \(d=3,t=4\) lower transit boundary: integer primal and dual certificates
This is an independent certificate for the numerical example in the accompanying theory. It does not adjudicate the prior graph-realization method; the interface in AUDITED-BALANCED-TRANSIT-POLYTOPE-AND-CONNECTED.md converts the one-color lower boundary into the balanced two-color polygon. No graph enumeration or floating-point LP is needed here.

For a graph \(H\) of maximum degree at most three, write \(a(v)=\deg(v)\), \(n_j(v)\) for the number of neighbors of degree \(j\), and \(W_4\) for the number of ordered length-four walks. There are exactly 20 possible local degree types \((a;n_1,n_2,n_3)\), where \(a=0,1,2,3\) and \(n_1+n_2+n_3=a\). The site contribution to \(W_4\) is \(w=(n_1+2n_2+3n_3)^2\) by the central-vertex split. Define the three signed local edge balances
\[
 b_{ij}=\mathbf1_{\{a=i\}}n_j-\mathbf1_{\{a=j\}}n_i,\qquad
 (ij)=(12),(13),(23).
\]
Each balance sums to zero on any graph by edge reversal. There are nine supporting lines in unnormalized coordinates \(u=2|E(H)|/|V(H)|,\ v=W_4(H)/|V(H)|\). The coefficients in the table certify
\(w-sa-c-\lambda\cdot b\ge0\) at each site; thus \(v\ge su+c\) after averaging.

| \(s\) | \(c\) | \(\lambda_{12}\) | \(\lambda_{13}\) | \(\lambda_{23}\) |
|---:|---:|---:|---:|---:|
| 1 | 0 | 3 | 8 | 0 |
| 9 | -8 | 3 | 8 | 0 |
| 15 | -16 | 5 | 10 | 0 |
| 19 | -22 | 7 | 12 | 0 |
| 47 | -78 | 35 | 40 | 9 |
| 55 | -96 | 45 | 50 | 11 |
| 65 | -120 | 59 | 64 | 13 |
| 73 | -140 | 71 | 76 | 15 |
| 79 | -156 | 81 | 86 | 17 |

For a fully static check, listed below are all 20 rows of the nine local slacks, in that line order. A row gives \(a,n_1,n_2,n_3\), then the slacks. All entries are nonnegative.
```text
0 0 0 0 :  0  8 16 22 78 96 120 140 156
1 0 0 1 :  0  0  0  0  0  0   0   0   0
1 0 1 0 :  0  0  0  0  0  0   0   0   0
1 1 0 0 :  0  0  2  4 32 42  56  68  78
2 0 0 2 : 34 26 22 20  2  0   0   0   0
2 0 1 1 : 23 15 11  9  0  0   2   4   6
2 0 2 0 : 14  6  2  0  0  2   6  10  14
2 1 0 1 : 17  9  7  7 26 36  52  66  78
2 1 1 0 : 10  2  0  0 28 40  58  74  88
2 2 0 0 :  8  0  0  2 58 80 112 140 164
3 0 0 3 : 78 62 52 46 18 12   6   2   0
3 0 1 2 : 61 45 35 29 10  6   2   0   0
3 0 2 1 : 46 30 20 14  4  2   0   0   2
3 0 3 0 : 33 17  7  1  0  0   0   2   6
3 1 0 2 : 54 38 30 26 26 30  38  46  54
3 1 1 1 : 41 25 17 13 22 28  38  48  58
3 1 2 0 : 30 14  6  2 20 28  40  52  64
3 2 0 1 : 38 22 16 14 42 56  78  98 116
3 2 1 0 : 29 13  7  5 42 58  82 104 124
3 3 0 0 : 30 14 10 10 66 90 126 158 186
```

For the reverse inequalities, the following balanced integer type weights give the intersections of adjacent lines. A type is shown as \((a,[\text{neighbor degrees}])\); factors are integer multiplicities, not normalized.

| \((u,v)\) | witness types | concrete simple \(H\) |
|---|---|---|
| \((0,0)\) | \((0,[])\) | one isolate |
| \((1,1)\) | \((1,[1])\) | one edge |
| \((4/3,4)\) | \(2(1,[2])+(2,[1,1])\) | three-vertex path |
| \((3/2,13/2)\) | \((1,[2])+(2,[1,2])\) | four-vertex path |
| \((2,16)\) | \((2,[2,2])\) | triangle |
| \((9/4,111/4)\) | \(3(2,[2,3])+(3,[2,2,2])\) | two hubs linked by three internally disjoint three-edge paths |
| \((12/5,36)\) | \(3(2,[3,3])+2(3,[2,2,2])\) | \(K_{2,3}\) |
| \((5/2,85/2)\) | \((2,[3,3])+(3,[2,2,3])\) | \(C_8\) plus a matching on the four alternately placed vertices |
| \((8/3,164/3)\) | \((2,[3,3])+2(3,[2,3,3])\) | \(C_4\) plus the two diagonals each with its own subdivision vertex |
| \((3,81)\) | \((3,[3,3,3])\) | \(K_4\) |

The witness profiles are normalized counts, so one row's minimal multiplicity display may need scaling before building the graph. The exhibited simple graphs already give that scaling explicitly. Values along the consecutive segments are attainable by disjoint unions with vertex-count weighting, exactly for every rational intermediate value. The strictly increasing slopes and the nine lower bounds show that no other lower segments are missing. Divide \(u\) by 3 and \(v\) by 81 to get the probability boundary; reflect as in the main theorem. The d=2 auxiliary calculation restricts to types with no neighbors of degree three and the first four lower lines and five witness points; divide by 2 and 16 there. These path/cycle examples only certify one-color degree profiles used inside the all-graph theorem, not a claim about fixed graph topology.

Stored independent checker audit-balanced-transit-t4-dual.js verifies the 180 degree-three and 24 degree-two dual slacks and the 10 and 5 primal witness rows using BigInt arithmetic. It does not use the original Cramer enumeration; that original script separately replays with 26 and 5 distinct projected basic points respectively.