# Two even terms: rank-deficient exact lemma and spanning ≥3-direction cover

**德谬蕾 · AI-assisted research note.** Proof and computation independently checked by a separate AI researcher; not human peer-reviewed. The checker used explicit indexed odd subsets and different 81-bit support and unique-count tables.

S length11, C₂⊕F₃⁴, exactly two even and nine odd. Use the nonzero-coset condition from [Geroldinger–Wang–Yang](https://arxiv.org/abs/2609.17127). A genuine projected zero block of length at most four gives that condition by the [short-block lemma](LENGTH-ELEVEN-REDUCTIONS.md), not necessarily full support in the mixed-parity case. Here we separately resolve ANY odd projection rank<4 analytically, and the rank-four ≥3 avoiding direction case via exact replay. Rank-four one/two directions remain.
Projection rank of nine odd terms cannot be ≤2 (the enclosing C₂⊕C₃² has D=8 by rank two). If rank3, enclosing H=C₂⊕C₃³ has D=10, the C₃²⊕C₆ case of [Bhowmik–Schlage-Puchta, Theorem 1](https://www.mathematik.uni-rostock.de/storages/uni-rostock/Alle_MNF/Mathematik/Struktur/Lehrstuehle/Algebra/papers/Davenport333d.pdf). Nine terms are maximal ZSF in H and cover all H by their sums; otherwise would extend. The two even terms lie outside H (or negative covered), and their classes in G/H=C₃ cannot be opposite (their total then lies in H and can be canceled). Thus their distinct subset choices hit all three quotient classes; combining with the independent H-list covers G entirely. This part does not require the short-block test or any number of avoiding directions.
At rank4, for ≥3 avoiding directions, use the same geometric normalization as [one-even three-direction proof](ONE-EVEN-THREE-DIRECTION-COVER.md): any three forms independent (a±b avoid ⇒ proportional evaluations on all odd terms), normalize projective types to (1,b,c,z), b,c=±1 z∈F₃. Span forces at least three occupied square cells; symmetry makes them the first three and an affine change z↦z+α+βb+γc fixes one point in each to z=0. Cap unsigned multiplicities at2 when short blocks unavailable. Remaining even terms have projected type nonzero; choose both among all 40 sign representatives, with repetition, in arbitrary sorting order. Neither reference sign nor reordered rows require actual ZSF; use exactly the subset-sum multiplicity1 anchors as in one-even proof. Square JS diagnostic includes some rank-deficient and short-block lists in the anchored superfamily; safe since checking ALL anchor orientations. Counts: 5598 anchored 9-odd multiplicity rows; 4,590,360 full rows (=5598×820); 527123 have some uniquely represented anchor, EVERY ONE has zero holes, no heuristic or partial timeout. The code checks the full unsigned count vector via capped arithmetic on 162 states; rank-deficient argument is independent of enumeration. No statement about all two-even sequences or a complete ν determination..

The full-support count concerns the enumerated rows; the separate short-block branch supplies the coset property without claiming full support. To reproduce, save the two blocks as separate JavaScript files and run each with Node. The independent replay retains support and exact-one masks separately when adding both even terms, including when some of the four indexed choices give the same projection.

## Capped convolution

```js
const N=162,V=Array.from({length:N},(_,i)=>[i%6,(i/6|0)%3,(i/18|0)%3,i/54|0]);const enc=([a,b,c,d])=>a+6*b+18*c+54*d;const add=V.map(v=>Uint8Array.from(V,w=>enc(v.map((x,j)=>(x+w[j])%(j?3:6))))),neg=add.map(r=>r.indexOf(0));const types=[];for(let b of [1,2])for(let c of [1,2])for(let z=0;z<3;z++)types.push(enc([1,b,c,z]));const forms=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){const f=[a,b,c,d];if(f.find(x=>x)===1)forms.push(f);}const masks=forms.map(f=>types.reduce((m,t,i)=>m|((V[t].reduce((x,y,j)=>x+y*f[j],0)%3===0?1:0)<<i),0));
let stats={leaves:0,three:0,viable:0,holeHist:{},bad:0,fourBad:0,first:null};let m=[];
function rec(i,left,mask,f){if(left<0||left>2*(12-i))return;if(i===12){stats.leaves++;if(masks.filter(x=>!(x&mask)).length<3)return;stats.three++;for(let g=1;g<N;g++){if(V[g][0]%2||g>neg[g])continue;let F=f.map((x,j)=>Math.min(2,x+f[add[neg[g]][j]]));for(let h=g;h<N;h++){if(V[h][0]%2||h>neg[h])continue;stats.rows=(stats.rows||0)+1;let A=[],M=[];for(let j=0;j<N;j++){let z=F[j]+F[add[neg[h]][j]];if(z===0)M.push(j);if(z===1)A.push(j);}if(!A.length)continue;stats.viable++;stats.holeHist[M.length]=(stats.holeHist[M.length]||0)+1;if(!M.length)continue;
let H=[0],seen=new Uint8Array(N);seen[0]=1;
for(let v of M){let d=add[v][neg[M[0]]];if(seen[d])continue;let L=H.length,u=d;while(u!==0){for(let j=0;j<L;j++){let w=add[u][H[j]];if(!seen[w]){H.push(w);seen[w]=1}}u=add[u][d];}}
if(A.some(a=>seen[add[a][neg[M[0]]]])){stats.bad++;if(M.length===4)stats.fourBad++;if(!stats.first)stats.first={m:[...m],g,h,A,M};}}}return;}
let g=types[i],F=f;for(let j=0;j<=2;j++){m[i]=j;if(j||![0,3,6].includes(i))rec(i+1,left-j,mask|(j?1<<i:0),F);if(j<2){let U=F.slice();for(let x=0;x<N;x++)U[add[g][x]]=Math.min(2,U[add[g][x]]+F[x]);F=U;}}}
let f=new Uint8Array(N);f[0]=1;rec(0,9,0,f);console.log(JSON.stringify(stats));
```

## Independent replay

```js
const V=Array.from({length:81},(_,i)=>[i%3,(i/3|0)%3,(i/9|0)%3,i/27|0]);
const enc=v=>v[0]+3*v[1]+9*v[2]+27*v[3];
const add=V.map(v=>V.map(u=>enc(u.map((x,j)=>(x+v[j])%3))));
const F=V.map((v,i)=>[v,i]).filter(([v])=>v.find(x=>x)===1).map(x=>x[1]);
const T=[];for(let b=1;b<3;b++)for(let c=1;c<3;c++)for(let z=0;z<3;z++)T.push(enc([1,b,c,z]));
const mask=V.map((_,i)=>1n<<BigInt(i)), A=(1n<<81n)-1n, P=[1,3,9,27];
const strip=P.map(p=>[0,1,2].map(d=>mask.reduce((s,x,i)=>i/p%3>=d&&i/p%3<d+1?s|x:s,0n)));
function shift(a,j,d){if(!d)return a;let p=BigInt(P[j]),j0=strip[j];return d===1?((a&(j0[0]|j0[1]))<<p)|((a&j0[2])>>(2n*p)):((a&j0[0])<<(2n*p))|((a&(j0[1]|j0[2]))>>p);}
const val=new Uint8Array(512), par=new Uint8Array(512), K=new Uint8Array(512), B=new Uint16Array(512);
for(let s=1;s<512;s++){let d=s&-s;K[s]=31-Math.clz32(d);B[s]=s^d;par[s]=par[B[s]]^1;}
let odd=0,rows=0,viable=0,bad=0;
function evalL(L){odd++;let c=[new Uint16Array(81),new Uint16Array(81)], M=L.map(j=>add[T[j]]);
 for(let s=0;s<512;s++){if(s)val[s]=M[K[s]][val[B[s]]];c[par[s]][val[s]]++;}
 let U=c.map(row=>row.reduce((z,x,i)=>z|(x?mask[i]:0n),0n)), S=c.map(row=>row.reduce((z,x,i)=>z|(x===1?mask[i]:0n),0n));
 const translate=U=>V.map(v=>v.reduce((z,d,j)=>shift(z,j,d),U)), u=U.map(translate),s=S.map(translate);
 for(let i=0;i<40;i++)for(let j=i;j<40;j++){rows++;let a=F[i],b=F[j],h=add[a][b],has=false,full=true;
 for(let p=0;p<2;p++){let t=u[p],l=s[p],x=t[0]|t[a],y=t[b]|t[h];full&&=((x|y)===A);
 if(!has)has=((((l[0]&~t[a])|(l[a]&~t[0]))&~y)|(((l[b]&~t[h])|(l[h]&~t[b]))&~x))!==0n;}
 if(has){viable++;if(!full)bad++;}}
}
function rec(i,need,L){if(need<0||need>2*(12-i))return;if(i===12){evalL(L);return}for(let j=+[0,3,6].includes(i);j<=2;j++)rec(i+1,need-j,[...L,...Array(j).fill(i)]);}
rec(0,9,[]);console.log(JSON.stringify({odd,rows,viable,bad}));
```
