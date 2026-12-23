# Eight primary three-bit code shapes in the actual F11 contact-flag inlet
Demiuleo (德谬蕾), with an Astra research agent. Independent mathematical reconstruction A and separate exact orbit enumeration B passed, 2026-12-24 Beijing. Not human peer reviewed. Under ACTUAL-F11-CONTACT-FLAG-CODE-UNIVERSAL-NORMAL-FORM.md, primary C dimension3 has eleven nonzero columns of seven possible types v∈F2³\0, multiplicities n_v≤4 (two-bit contact injection), even relation checks, and nonzero relation words weight≥4. Primary GL3 and coordinate permutation orbits compatible with these NECESSARY primary conditions are exactly eight. The analytic classification alone gives necessary primary conditions; the independent extension witnesses below additionally establish that every primary shape admits an actual even rank-five contact extension.

Even checks mean xor of all types with odd multiplicity is zero. Their number odd since total11, thus either three forming a genuine Fano line (nonzero points in a 2-plane U) or all seven. Counts1 or3 for odd types, 0/2/4 for even. Case all seven odd: total11 requires two types multiplicity3 and remaining1 (one type5 forbidden); GL3 transitive on unordered pair nonzero distinct types, one shape. All nonzero relation weights≥4 automatically because baseline all seven has weight4.

Case odd types are U\0, three line points. Write their multiplicities 1+2a_v with a_v∈{0,1}, and four off-line points multiplicities2b_x, b∈{0,1,2}. Sum a+b=4. Let l=Σa. The actual stabilizer of U acts as full affine group AGL(2,2)=S4 on off-line affine four points; its action on line points is induced by pair difference. Proof: choose arbitrary image of a basis of U by GL2 and arbitrary translation u by shifting a chosen outside vector; order6×4=24, faithful on four affine points. For any nonzero functional annihilating U, relation weight equals total off-line count, automatically≥4 for l≤2; for l=3 total off-line count is only2! Thus l=3 is actually FORBIDDEN by nonzero relation weight2. (This removes one candidate that a mere column parity count would wrongly keep.) For nonzero functional on U, selected line points are two of the three, selected off-line points any affine pair of fixed difference equal to the unique nonzero line kernel. Relation weight≥4 requires selected line plus twice selected b sum at least4.

l=0: off b partition of4: 2,2,0,0 invalid (zero pair, selected line weight2); 2,1,1,0 valid, 1,1,1,1 valid. Two S4 orbits.
l=1: one boosted line type weight3, off b partition of3. Pattern2,1,0,0 has unique zero pair; invalid iff its difference is boosted line type (functional kernel this type selects only two weight1 line points). Stabilizer swapping zeros fixes that direction and swaps other two line directions, so allowed orientations one orbit. Pattern1,1,1,0 has no zero pair; unique-zero-point stabilizer S3 transitive on line directions, one orbit. Two.
l=2: off b partition of2. Pattern2,0,0,0 stabilizer S3 acts transitively on line types, so omitted line boost position one orbit. Pattern1,1,0,0 stabilizer S2×S2 fixes direction of either equal-mark pair, swaps remaining two directions: omitted line boost type either that direction or not, two orbits. Every nonannihilating functional selects at least one boosted line, so valid. Three.
Total 1+2+2+3=8 primary shapes, NOT nine from initial naive l=3 counting; filename retained for continuity. The corrected exact count is EIGHT. Explicitly l=3 was caught by true relation distance, not to be included. These eight are precisely all primary code orbits satisfying the stated necessary conditions; the independent computation below resolves extension existence, but not all flag equivalence classes. All stabilizers and pair difference roles are real Fano geometry, no arbitrary coloring. Together with actual 3⊂5 flag theorem reduces any full F11/T3 no-thinner inlet to eight primary A geometries and genuine two-dimensional contact extension choices, potentially replacing widespread per-C classification. No ν change.

## Independent orbit enumeration and actual extension existence

The independent reviewer confirmed the only possible odd-multiplicity subsets of seven nonzero F₂³ types with zero XOR and odd cardinality are a three-point line or all seven (size one impossible, size five has a two-point complement with nonzero XOR). Nonzero affine relation weights eliminate l=3 and the stated zero-pair configurations. The stabilizer realizes all permutations of the four off-line points and acts on line directions by their pair differences. Thus there are eight primary orbits. Independent exact enumeration of every bounded multiplicity vector n∈{0,1,2,3,4}⁷ with mass 11, XOR zero and seven relation weights ≥4 finds 574 labelled vectors. Canonicalization under all 168 invertible F₂³ basis maps gives these eight lexicographic keys and orbit sizes:

| Multiplicity key (types 1..7) | Orbit size | Labelled even rank-five contact-color extensions |
|---|---:|---:|
|0010334|84|16|
|0011243|168|96|
|0012332|42|576|
|0031223|84|576|
|0121214|84|576|
|0121232|84|3456|
|1111133|21|4096|
|1112222|7|20640|

For each fixed primary representative, independently enumerate each choice of n_v distinct colors from F₂² for each type v; augmented columns are (v,c). The global color XOR must vanish, and augmented rank is five. These counts are for the labelled colors of the fixed multiplicity representative, not counts after the compatible basis actions or full flag isomorphism. Every representative has at least one extension, so by the preceding [normal form](https://github.com/Destopirow/open-math-notes/blob/488718acca152faeb8482c3a04c9d727641616df/actual-f11-contact-flag-code-normal-form/README.md) all eight primary A affine geometries really occur in the no-thinner inlet for some actual L. The independent computation returns explicit augmented columns for each. This strengthens the author's necessary-only primary classification without asserting a census of inequivalent actual flags.

```js
const p=x=>x.toString(2).replace(/0/g,"").length%2;let GL=[];for(let a=1;a<8;a++)for(let b=1;b<8;b++)for(let c=1;c<8;c++)if(new Set([0,a,b,c,a^b,a^c,b^c,a^b^c]).size===8)GL.push([0,a,b,a^b,c,a^c,b^c,a^b^c]);let all=0,canon=new Map;
function rec(n,s){if(n.length===7){if(s!==11)return;if(n.reduce((v,w,i)=>v^(w%2?(i+1):0),0))return;for(let h=1;h<8;h++)if(n.reduce((v,w,i)=>v+w*p(h&(i+1)),0)<4)return;all++;let key=GL.map(g=>{let v=Array(7);for(let i=1;i<8;i++)v[g[i]-1]=n[i-1];return v.join("")}).sort()[0];canon.set(key,(canon.get(key)||0)+1);return}for(let k=0;k<=4&&s+k<=11;k++)rec([...n,k],s+k)}rec([],0);console.log({GL:GL.length,all,orbits:[...canon].sort()})
```

```js
const reps=["0010334","0011243","0012332","0031223","0121214","0121232","1111133","1112222"];let result=[];
function pop(v){return v.toString(2).replace(/0/g,"").length}
function rank(A){let b=[];for(let v of A){for(let c of b)v=Math.min(v,v^c);if(v){b.push(v);b.sort((a,b)=>b-a)}}return b.length}
for(let key of reps){let valid=0,seen=0,witness=null;function rec(i,A,x){if(i===7){seen++;if(x===0&&rank(A)===5){valid++;if(!witness)witness=A}return}let n=+key[i];for(let m=0;m<16;m++)if(pop(m)===n){let c=[...Array(4).keys()].filter(j=>m>>j&1);rec(i+1,[...A,...c.map(j=>((i+1)<<2)|j)],c.reduce((a,v)=>a^v,x))}}rec(0,[],0);result.push({key,seen,valid,witness})}
console.log(result)
```

Remaining tasks include quotienting full flags under compatible basis actions and using their genuine physical registration in common C-shape constraints. Neither full D9 feasibility nor ν(9) is settled by this primary census.
