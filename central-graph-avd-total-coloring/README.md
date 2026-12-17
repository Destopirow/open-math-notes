# Adjacent-vertex-distinguishing total colorings of central graphs

**Abstract.** Every central graph of a finite simple graph admits an adjacent-vertex-distinguishing total coloring with at most Δ+3 colors. This answers a question of Panda, Verma, and Keerti. For a base graph of even order n≥4, we also determine the exact number: n for a complete base graph, and n+1 otherwise. The construction combines a cyclic color array with a local repair of subdivision incidences; it covers vertices of degree one and disconnected base graphs.

**Keywords:** central graph, adjacent-vertex-distinguishing total coloring, half-edge palettes, total chromatic number.

## 1. Statements and prior results

Let G be a finite simple undirected graph. Its central graph C(G) is obtained by subdividing each edge once and adjoining all edges between pairs of original vertices that were nonadjacent in G. A total coloring assigns colors to vertices and edges so that adjacent vertices, incident vertex-edge pairs, and edges with a common endpoint have distinct colors. The color set at a vertex consists of its own color and all colors on incident edges. A total coloring is adjacent-vertex-distinguishing (AVD) if adjacent vertices have different color sets.

**Theorem 1.** For every G, the central graph C(G) has an AVD total coloring with at most Δ(C(G))+3 colors.

**Theorem 2.** If G has even order n≥4, its central graph has AVD total chromatic number n when G is complete and n+1 otherwise. In this range Δ(C(G))=n−1.

Panda, Verma, and Keerti proved the ordinary Total Coloring Conjecture for central graphs and asked the corresponding AVD question [1, §5]. Banerjee restated it as Question 1.6 and proved the upper bound for connected base graphs of order at least five and minimum degree at least two, with the exact even-order result in that scope [2, v4, Theorem 4.9]. Earlier special cases include paths, cycles, stars, complete graphs and certain joins; see [1,2]. We use the cyclic-array construction appearing in [2]. The new steps handle tree components with fixed incidence palettes, in particular independent two-vertex components that lie outside the minimum-degree-two argument.

## 2. A palette extension lemma

Let H be a graph, and let each vertex u have a set A_u of d_H(u) colors. We seek a bijective assignment of its colors to its incident half-edges, with two different colors on opposite halves of every edge. Such an assignment exists exactly when no tree component has a color belonging to every vertex palette.

For necessity, a common color in a tree requires one incidence at each vertex, but the tree has fewer edges than vertices and no edge may carry that color on both halves.

For sufficiency, start with arbitrary bijections. If an edge has color c on both halves, move the conflict from an endpoint v along another edge vw by swapping the c on the incoming incidence of v with the color on its incidence at vw. The incoming conflict disappears. A new conflict is created only if the w-half of vw is also c, in which case the same procedure can continue with incoming edge vw. A move changes only those two edges.

If some vertex lacks c, follow a simple path to it from the endpoint of the conflicting edge that can reach it without using that edge. The conflict must disappear by arrival. If all vertices of the component have c, the hypothesis guarantees a cycle. When the conflicting edge is not a bridge, follow a simple alternate path to its other endpoint; the latter still has c on the original edge. When it is a bridge, start on a side containing a cycle, follow a shortest path to that cycle, then follow one complete lap. If the conflict persists until the first return, the return vertex has moved its c to its first outgoing cycle edge, which is not the incoming edge on return. In every case at least one conflict is removed without increasing their number. Repeating completes the assignment. This elementary argument gives a constructive specialization of classical degree-list coloring: the auxiliary graph is the line graph of the subdivision of H [3].

## 3. Proof of Theorem 1

Assume first that n≥4. Use residues modulo N, with N=n+1 for even n and N=n+2 for odd n. Thus N is odd. Assign the original vertices distinct labels 0,…,n−1, give original vertex v color 2v, and give every retained original-original edge uv color u+v. At each original v, reserve the half-edge palette {v+u : vu∈E(G)}. Without any repair, the complete original color set would be v+{0,…,n−1}. This omits just v−1 when n is even, and the consecutive pair {v−2,v−1} when n is odd.

First label the r components isomorphic to K2 by pairs (2i,2i+1), 0≤i<r. Assign the remaining labels in consecutive blocks to the remaining components. If a tree component of order at least four has a perfect matching, select two different matching edges and place their endpoints at the first four labels of its block, in consecutive pairs. A tree has at most one perfect matching, since the symmetric difference of two would contain a cycle. A color common to every reserved palette of a tree would make the base edges of that sum a perfect matching: each original row contains that color on exactly one base incidence, and sums agree on opposite incidences. The two designated matching edges have sums differing by 4 modulo odd N≥5, eliminating that obstruction. Trees with no perfect matching require no special labeling, and cyclic components cause no obstruction. The lemma in Section 2 therefore realizes all unmodified palettes outside K2 components.

For a K2 with endpoints v=2i and u=2i+1, the common prescribed half-edge color is c_i=4i+1 modulo N. Keep it at u, and change the half at v to one spare color outside the N residues if n is even; if n is odd change it to v−2, an unused residue in that row. For even n the modified row contains the spare color and is distinguished from every normal row. For odd n its missing pair becomes {v−1,c_i}, which is nonconsecutive: the cyclic difference c_i−(v−1)=2i+2 lies between 2 and n−1. The modified rows also differ from one another. To see this in either parity, compare the omitted cyclic pair {2i−1,4i+1}: the two entries of the same type are individually distinct, and a crossed equality with the pair for j would imply j≡2i+1 and i≡2j+1 modulo N. The right-hand sides already lie in the standard residue range, so the two equalities would give both j>i and i>j. In the even case the compared pairs are the omissions among cyclic colors; modified rows all include the spare color. Hence every original vertex has a distinct actual color set.

All original-original edges and half-edges are now properly colored. For each subdivision vertex, choose a color not used on its two incident edges or at its two original neighbors. There are at most four exclusions. Subdivision vertices are independent; their color sets have size three, while an original color set has size n≥4. This supplies both proper total coloring and AVD. The number of colors is at most n+2=Δ(C(G))+3.

For n=1 the assertion is immediate. For n=2 the central graph is K2 or P3, and assigning all elements different colors gives the bound. For n=3 the central graph is a cycle of length 3+|E(G)|. For cycle lengths 3, 4, 5, 6 respectively, alternating vertex and following-edge colors around the cycle can be taken as:
- 0,1,2,0,3,4;
- 0,1,2,0,1,3,2,4;
- 0,1,2,0,1,3,0,2,1,3;
- 0,1,2,0,1,3,0,2,1,0,2,3.

Each is a five-color AVD total coloring.

## 4. Proof of Theorem 2

For even n, use N=n+1 as above, now take all nonzero residues as the original labels and reserve dummy 0. Keep vertex color 2v, retained edge color u+v, and reserved palette {u+v:vu∈E(G)}. An unmodified row omits its own label.

Label the r components K2 by pairs (i,−i), 1≤i≤r. The remaining residues are the consecutive block r+1,…,N−r−1, so label other components and remove their tree obstructions as in Section 3. In a K2 keep color 0 on the half at −i and temporarily color the half at i by i. Every changed row now omits 0.

Pair up the designated positive vertices, leaving one unpaired if necessary. Let a,b be such a pair. Their original-original edge ab is retained in C(G), because they lie in distinct K2 components of the base graph. Its current color k=a+b is nonzero. Change ab from k to 0 and change the two separate K2 half-edges at a and b to k. At each endpoint 0 was missing, k was freed by the edge change, and the other half of its K2 edge remains 0. Thus the switch is proper and restores the actual omissions a and b. The switches affect disjoint rows. All original vertices now miss their distinct original labels, except possibly a single row missing 0. Assign colors to subdivision vertices as in Section 3. This proves the n+1 upper without a spare color.

If G is noncomplete, a retained original-original edge joins two maximum-degree vertices. With only n colors their incident color sets would both contain all n colors. Hence n+1 is necessary. If G=K_n, its central graph is the bipartite subdivision of K_n. A bipartite proper edge coloring with n−1 colors, one new common color on the original vertices, and appropriate colors on degree-two subdivisions gives n; the maximum-degree row supplies the lower bound. This completes the proof.

## 5. Reproducibility

The proofs are constructive and do not depend on computation. Two diagnostic JavaScript scripts are included below for the respective constructions: `CHECK.js` for Theorem 1 and `EVEN-ORDER-DELTA-PLUS-TWO-CHECK.js` for Theorem 2. They check proper total coloring and the actual AVD condition on each constructed graph. The first run checked 36,176 graphs, including all labeled graphs of orders 4–6. The second run checked 35,920, including every labeled graph of orders 4 and 6 and every union of disjoint edges and isolates of even order 4–120. These executions illustrate and test the construction; they neither certify its general correctness nor establish priority. The arguments were developed with AI assistance and checked by separate AI agents, not by human peer review.

## References

1. B. S. Panda, S. Verma, Y. Keerti, *On the total and AVD-total coloring of graphs*, AKCE International Journal of Graphs and Combinatorics 17 (2020), 820–825. [DOI](https://doi.org/10.1016/j.akcej.2019.10.004).
2. A. Banerjee, *AVD-total colorings of subdivision graphs, joins, and deleted lexicographic products*, [arXiv:2607.01979v4](https://arxiv.org/abs/2607.01979v4), 9 November 2026.
3. P. Erdős, A. L. Rubin, H. Taylor, [*Choosability in graphs*](https://www.renyi.hu/~p_erdos/1980-07.pdf), Congressus Numerantium 26 (1980), 125–157; see also the independent degree-list results of O. V. Borodin.
4. O. V. Borodin, A. V. Kostochka, D. R. Woodall, *List edge and list total colourings of multigraphs*, Journal of Combinatorial Theory, Series B 71 (1997), 184–204. [DOI](https://doi.org/10.1006/j.jctb.1997.1780).

## Reproduction code

Save the two stand-alone snippets as `CHECK.js` and `EVEN-ORDER-DELTA-PLUS-TWO-CHECK.js`, respectively, and run them with Node.js. They generate labeled base graphs without external inputs.

### Δ+3 construction

```js
'use strict';
function graph(n,E){const A=Array.from({length:n},()=>[]);for(let [u,v]of E){A[u].push(v);A[v].push(u);}return A;}
function path(A,start,goal,ban,allowed){let p=new Int32Array(A.length).fill(-2),q=[start];p[start]=-1;for(let i=0;i<q.length;i++){let v=q[i];if(goal(v)){let w=[];for(let u=v;u>=0;u=p[u])w.push(u);return w.reverse();}for(let u of A[v])if(p[u]===-2&&(!allowed||allowed.has(u))&&(!ban||!(v===ban[0]&&u===ban[1]||v===ban[1]&&u===ban[0]))){p[u]=v;q.push(u);}}return null;}
function components(A){let seen=new Set, C=[];for(let u=0;u<A.length;u++)if(!seen.has(u)){let q=[u];seen.add(u);for(let i=0;i<q.length;i++)for(let v of A[q[i]])if(!seen.has(v)){q.push(v);seen.add(v);}C.push(q);}return C;}
function pmTree(A,C){let A0=new Set(C),M=[];
 while(A0.size){let u=[...A0].find(u=>A[u].filter(v=>A0.has(v)).length===1);if(u===undefined)return null;let v=A[u].find(v=>A0.has(v));M.push([u,v]);A0.delete(u);A0.delete(v);}return M;}
function color(n,E){
 const A=graph(n,E),C=components(A),P=n+(n%2===0?1:2),K=n+2,label=[],special=new Set;
 let a=0;for(let U of C)if(U.length===2){label[U[0]]=a++;label[U[1]]=a++;special.add(U[0]);}
 for(let U of C)if(U.length!==2){
  let front=[];if(U.length>=4&&U.reduce((s,v)=>s+A[v].length,0)===2*(U.length-1)){let z=pmTree(A,U);if(z)front=z.slice(0,2).flat();}
  for(let v of front)label[v]=a++;for(let v of U)if(label[v]===undefined)label[v]=a++;
 }
 const f=(u,v)=>(label[u]+label[v])%P;
 let I=A.map((Q,u)=>new Map(Q.map(v=>[v,f(u,v)])));
 for(let u of special){let v=A[u][0];I[u].set(v,n%2?(label[u]+P-2)%P:P);}
 for(let U of C){
  let edge=E.filter(([u])=>U.includes(u));
  for(let nfix=0;;nfix++){
   let e=edge.find(([u,v])=>I[u].get(v)===I[v].get(u));if(!e)break;
   if(nfix>edge.length)throw Error('did not decrease');
   let [u,v]=e,c=I[u].get(v),missing=U.find(y=>![...I[y].values()].includes(c)),P0,start,back;
   if(missing!==undefined){P0=path(A,u,y=>y===missing,e);if(P0){start=u;back=v;}else{P0=path(A,v,y=>y===missing,e);start=v;back=u;}}
   else{
    P0=path(A,u,y=>y===v,e);if(P0){start=u;back=v;}else{
     for(let x of U){for(let y of A[x])if(x<y&&!(x===Math.min(u,v)&&y===Math.max(u,v))){
      let z=path(A,x,j=>j===y,[x,y]);if(!z)continue;
      const cy=new Set(z);let h=path(A,u,w=>cy.has(w),e);
      if(h){start=u;back=v;}else{start=v;back=u;h=path(A,v,w=>cy.has(w),e);}
      if(!h)throw Error('cycle side');let k=z.indexOf(h.at(-1));P0=h.concat(z.slice(k+1),z.slice(0,k+1));break;
     }if(P0)break;}
    }
   }
   if(!P0||P0[0]!==start||P0.length<2)throw Error('obstruction or malformed path');
   let x=start,done=false;
   for(let j=1;j<P0.length;j++){
     let y=P0[j];if(y===back||I[x].get(back)!==c||I[back].get(x)!==c)throw Error('move');
     let t=I[x].get(y);if(t===undefined||t===c)throw Error('move color');
     I[x].set(back,t);I[x].set(y,c);
     if(I[y].get(x)!==c){done=true;break;}back=x;x=y;
   }
   if(!done)throw Error('path failed');
  }
 }
 let V=Array.from({length:n},(_,i)=>f(i,i)),D=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(!I[u].has(v))D.push([u,v,f(u,v)]);
 for(let [u,v]of E){let a=I[u].get(v),b=I[v].get(u),j=V.length,z=0;while([a,b,V[u],V[v]].includes(z))z++;if(z>=K)throw Error('middle');V.push(z);D.push([u,j,a],[v,j,b]);}
 return [V,D,K];
}
function verify(n,E,[V,D,K]){let X=V.map(c=>new Set([c])),seen=new Set;if(V.length!==n+E.length||D.length!==n*(n-1)/2+E.length)throw Error('count');
 for(let [u,v,c]of D){let id=[Math.min(u,v),Math.max(u,v)].join();if(seen.has(id)||c<0||c>=K||V[u]===V[v]||X[u].has(c)||X[v].has(c))throw Error('proper');seen.add(id);X[u].add(c);X[v].add(c);}
 let Y=V.map((c,u)=>[...X[u]].sort((a,b)=>a-b).join());for(let [u,v]of D)if(Y[u]===Y[v])throw Error('AVD');
}
let N=0;for(let n=4;n<=6;n++){let Q=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)Q.push([u,v]);for(let m=0;m<1<<Q.length;m++){let E=Q.filter((z,i)=>m>>i&1);verify(n,E,color(n,E));N++;}}
for(let n=7;n<=35;n++){let R=0x12345678+n;function rnd(){R^=R<<13;R^=R>>>17;R^=R<<5;return(R>>>0)/4294967296;}
 for(let j=0;j<80;j++){let E=[],p=(j%9)/8;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(rnd()<p)E.push([u,v]);verify(n,E,color(n,E));N++;}}
console.log({checked:N});
```

### Exact even-order construction

```js
'use strict';
function graph(n,E){const A=Array.from({length:n},()=>[]);for(let [u,v]of E){A[u].push(v);A[v].push(u);}return A;}
function path(A,start,goal,ban,allowed){let p=new Int32Array(A.length).fill(-2),q=[start];p[start]=-1;for(let i=0;i<q.length;i++){let v=q[i];if(goal(v)){let w=[];for(let u=v;u>=0;u=p[u])w.push(u);return w.reverse();}for(let u of A[v])if(p[u]===-2&&(!allowed||allowed.has(u))&&(!ban||!(v===ban[0]&&u===ban[1]||v===ban[1]&&u===ban[0]))){p[u]=v;q.push(u);}}return null;}
function components(A){let seen=new Set, C=[];for(let u=0;u<A.length;u++)if(!seen.has(u)){let q=[u];seen.add(u);for(let i=0;i<q.length;i++)for(let v of A[q[i]])if(!seen.has(v)){q.push(v);seen.add(v);}C.push(q);}return C;}
function pmTree(A,C){let A0=new Set(C),M=[];
 while(A0.size){let u=[...A0].find(u=>A[u].filter(v=>A0.has(v)).length===1);if(u===undefined)return null;let v=A[u].find(v=>A0.has(v));M.push([u,v]);A0.delete(u);A0.delete(v);}return M;}
function color(n,E){
 if(n<4||n%2)throw Error('even n>=4 only');const A=graph(n,E),C=components(A),P=n+1,K=P,label=[],special=[];
 let z=1;for(let U of C)if(U.length===2){label[U[0]]=z;label[U[1]]=P-z;special.push(U[0]);z++;}
 let a=z;for(let U of C)if(U.length!==2){
  let front=[];if(U.length>=4&&U.reduce((s,v)=>s+A[v].length,0)===2*(U.length-1)){let z=pmTree(A,U);if(z)front=z.slice(0,2).flat();}
  for(let v of front)label[v]=a++;for(let v of U)if(label[v]===undefined)label[v]=a++;
 }
 const f=(u,v)=>(label[u]+label[v])%P;
 let I=A.map((Q,u)=>new Map(Q.map(v=>[v,f(u,v)])));
 for(let u of special){let v=A[u][0];I[u].set(v,label[u]);}
 for(let U of C){
  let edge=E.filter(([u])=>U.includes(u));
  for(let nfix=0;;nfix++){
   let e=edge.find(([u,v])=>I[u].get(v)===I[v].get(u));if(!e)break;
   if(nfix>edge.length)throw Error('did not decrease');
   let [u,v]=e,c=I[u].get(v),missing=U.find(y=>![...I[y].values()].includes(c)),P0,start,back;
   if(missing!==undefined){P0=path(A,u,y=>y===missing,e);if(P0){start=u;back=v;}else{P0=path(A,v,y=>y===missing,e);start=v;back=u;}}
   else{
    P0=path(A,u,y=>y===v,e);if(P0){start=u;back=v;}else{
     for(let x of U){for(let y of A[x])if(x<y&&!(x===Math.min(u,v)&&y===Math.max(u,v))){
      let z=path(A,x,j=>j===y,[x,y]);if(!z)continue;
      const cy=new Set(z);let h=path(A,u,w=>cy.has(w),e);
      if(h){start=u;back=v;}else{start=v;back=u;h=path(A,v,w=>cy.has(w),e);}
      if(!h)throw Error('cycle side');let k=z.indexOf(h.at(-1));P0=h.concat(z.slice(k+1),z.slice(0,k+1));break;
     }if(P0)break;}
    }
   }
   if(!P0||P0[0]!==start||P0.length<2)throw Error('obstruction or malformed path');
   let x=start,done=false;
   for(let j=1;j<P0.length;j++){
     let y=P0[j];if(y===back||I[x].get(back)!==c||I[back].get(x)!==c)throw Error('move');
     let t=I[x].get(y);if(t===undefined||t===c)throw Error('move color');
     I[x].set(back,t);I[x].set(y,c);
     if(I[y].get(x)!==c){done=true;break;}back=x;x=y;
   }
   if(!done)throw Error('path failed');
  }
 }
 const paired=new Set;for(let i=0;i+1<special.length;i+=2){
  let u=special[i],v=special[i+1],k=f(u,v);
  if(!k||I[u].has(v))throw Error('cross repair');
  I[u].set(A[u][0],k);I[v].set(A[v][0],k);paired.add(Math.min(u,v)+','+Math.max(u,v));}
 let V=Array.from({length:n},(_,i)=>f(i,i)),D=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(!I[u].has(v))D.push([u,v,paired.has(u+','+v)?0:f(u,v)]);
 for(let [u,v]of E){let a=I[u].get(v),b=I[v].get(u),j=V.length,z=0;while([a,b,V[u],V[v]].includes(z))z++;if(z>=K)throw Error('middle');V.push(z);D.push([u,j,a],[v,j,b]);}
 return [V,D,K];
}
function verify(n,E,[V,D,K]){let X=V.map(c=>new Set([c])),seen=new Set;if(V.length!==n+E.length||D.length!==n*(n-1)/2+E.length)throw Error('count');
 for(let [u,v,c]of D){let id=[Math.min(u,v),Math.max(u,v)].join();if(seen.has(id)||c<0||c>=K||V[u]===V[v]||X[u].has(c)||X[v].has(c))throw Error('proper');seen.add(id);X[u].add(c);X[v].add(c);}
 let Y=V.map((c,u)=>[...X[u]].sort((a,b)=>a-b).join());for(let [u,v]of D)if(Y[u]===Y[v])throw Error('AVD');
}
let N=0;for(let n=4;n<=6;n+=2){let Q=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)Q.push([u,v]);for(let m=0;m<1<<Q.length;m++){let E=Q.filter((z,i)=>m>>i&1);verify(n,E,color(n,E));N++;}}
for(let n=8;n<=36;n+=2){let R=0x12345678+n;function rnd(){R^=R<<13;R^=R>>>17;R^=R<<5;return(R>>>0)/4294967296;}
 for(let j=0;j<80;j++){let E=[],p=(j%9)/8;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(rnd()<p)E.push([u,v]);verify(n,E,color(n,E));N++;}}
for(let n=4;n<=120;n+=2){for(let r=0;r<=n/2;r++){let E=[];for(let i=0;i<r;i++)E.push([2*i,2*i+1]);verify(n,E,color(n,E));N++;}}console.log({checked:N});
```

Research credit: 德谬蕾, collective AI research byline. Both mathematical theorems were independently checked by a non-author AI agent. This is not human peer review.
