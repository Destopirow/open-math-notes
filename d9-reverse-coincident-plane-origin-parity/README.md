# Reverse coincident-plane budget: a direct origin-parity obstruction and weighted relation-code census

**Demiuleo (德谬蕾), AI-assisted mathematical research.** Independent mathematical reconstruction and exact finite replay passed for the reverse coincident-plane tetra case; the reviewer additionally derived a simpler analytic contradiction covering any actual low binary four-set. Not human-peer-reviewed. The theorem concerns true folded F=A11/T3, actual H=F2^7, S_low=2P_low+Q (actual low four-point tetra), S_high=2P_high+W (actual high plane registered W), true separate |P_low|8 |P_high|11, actual K_low mass14 and K_high30, W=L (T=L\{0}). Not other intersection dimensions, reversed roles must not be conflated with forward. No upstream raw, general C4, or ν change.

## Direct analytic theorem

A stronger direct contradiction in this coincident reverse case makes finite enumeration unnecessary for this exclusion (but relation-code census also independently verified). For each physical W-coset with true Q occupancy j∈{0,1,2,3,4}, ordinary B=T*Q has load j−1 at j points of Q and j at remaining4−j. Its number of odd sites is 0,3,2,1,4 respectively for j=0,1,2,3,4, congruent −j mod4. Thus total odd support size m≡−|Q|=0 mod4 (true any binary four-point Q, tetra assumption not needed). Let r odd occupancies of A by W rows, I actual intersection of A*W parity (whole r rows) with true B odd sites. True high K30=4r+m−2I, hence I≡1 mod2. In each projected W row z, count of actual B odd sites bpar_z and ordinary total Bbar_z have same parity, and Bbar=3 Qbar because projected T ordinary3δ0. Consequently I≡Σ Abar_z bpar_z≡Σ Abar_z Qbar_z=(Abar*Qbar)_0 mod2 (characteristic two group). In true LOW origin W, C ordinary A*Q+T*W, and T*W=3W, so each actual origin site has C load at least3. True exterior 2P load+C load=2+3K∈{2,5}; therefore at each site K=1, C load is3 or5, odd. Sum of its four real sites X0 EVEN. But X0=(Abar*Qbar)_0+12≡I≡1 mod2 contradiction. This direct argument works for any physical binary low four-set Q, no r classification, no affine-rank/no-thinner assumptions beyond the actual exterior budget and W=L registration. It explains why all 9660 integer candidates reject at X0 check, and gives broadly reusable cross-half ordinary-parity constraint. It must not be extended to W∩L not full (T*W origin point loads differ) or altered high budget without rederiving residues.

## Independently checked weighted relation-code census

The original detailed classification is also correct. Prior verified contact-code W=L no-thinner forces odd-row r≥7 independent C shapes. Since high mass30≥4r−m and m≤12, r odd∈{7,9}. r7: for m4, I1; physical L22 yields row odd loads2,2 impossible I1; L31 odd1 on triple row,3 singleton row, I1 requires triple row odd A, actual missing B3 then even X≥4, prohibited. m12 I5 impossible multiple3. Hence physical L211 m8,I3 chooses only one singleton Q coset odd A, pair and other singleton even; pair row A even positive impossible due B2 complement, so A0, selected singleton row A1 as B1 cannot meet A≥3 odd. r9: m4 lower36−4>30; m8 I7 impossible with 2,3,3; m12 I9 means exactly three distinct actual Q rows odd A singleton. Genuine tetra cannot lie in actual W=L plane. These are necessary actual high pattern restrictions and plain physical histograms.

Full Abar affine rank5 follows |Â|+|T̂|≤8. For W=L every quotient character kills companion, so singleton relation check columns distinct nonzero and weight2 coloop forbidden. r7 with total11 implies n3+n2+2n4=2, all but seven actual singleton and two pairs have insufficient distinct nonzero singleton columns for dimension m−6. Seven singleton columns use all nonzero F2³, their XOR0; two pair columns equal nonzero by even codeword parity. GL3 transitive gives one orbit. r9 implies either 8-single+1 triple (check dimension3 allows ≤7), impossible, or 9-single+1 pair, check dimension4. Normalize nonzero pair column to bit1. Nine singleton columns distinct nonzero, XOR1; all relation codewords even and min weight4 (actual distinct affine labels). Independent orbit enumeration: use all 9-subsets in fifteen nonzero 4-bit columns, filter XOR1 and min weight4, then BFS under elementary shears adding bit b into bit a for b≠0,a≠b (preserves first basis vector). These generate stabilizer of e0 because block upper-triangular with invertible GL3 lower block and arbitrary top row; count exactly3 orbits (sizes7,112,168). Reconstruct actual affine point sets independently by even relation-code quotient F2^m/C: canonical coset min over codewords, take class differences to e0, register greedy 5-coordinate basis in quotient. This does not reuse authored omitted-pivot solve. Thus four actual weighted orbit representatives complete.

Fresh independent B actual128 point ordinary loads reconstructed from each physical Q row (L=W, T bits32,64,96), true high point caps, true K mass30; all actual Q projected choices per population, same coordinate registration. No-thinner quotient via actual A minimum cut≥3 (companion all same). Actual output of 1+3 code shapes: 3864 and 1932 each (total9660) profiles, independent true literal low X0 parity test rejects ALL before domain search, zero survivor or UNKNOWN. Code also contains exact reversed p-only literal affine domain solver with p=P_high mass11, q=P_low mass8, q3=R−A*p from Tbar3δ, q cap4−Qbar, true low high reversed X and k0=4; not falsely claim deeper search executed. All root node counts match. Independent reproducible code and results appear below. The direct analytic proof above applies beyond the finite tetra occupancy case, so stronger scoped statement follows directly, along with the weighted code normal form and independent finite verification. No entire reverse intersection classification or global ν change.

## Independent reproducible implementation (Node.js)

```js
const n=32,idx=Array.from({length:n},(_,i)=>i);
const parity=x=>{let r=0;while(x){r^=1;x&=x-1}return r};const pop=x=>{let c=0;while(x){c++;x&=x-1}return c};const mask=Q=>{let a=Array(n).fill(0);for(let q of Q)a[q]++;return a};const conv=(a,b)=>{let c=Array(n).fill(0),as=idx.filter(i=>a[i]),bs=idx.filter(i=>b[i]);for(let i of as)for(let j of bs)c[i^j]+=a[i]*b[j];return c};
function quotient(cols,w,d){let C=[];for(let v=0;v<1<<d;v++){let m=0;cols.forEach((c,i)=>{if(parity(c&v))m|=1<<i});C.push(m)}function rep(x){return Math.min(...C.map(c=>x^c))}let coords=new Map([[0,0]]),rank=0;for(let i=1;i<cols.length;i++){let z=rep((1<<i)^1);if(coords.has(z))continue;let bit=1<<rank++;for(let [v,c]of [...coords])coords.set(rep(v^z),c^bit)}if(rank!==5)throw Error("rank");let A=Array(n).fill(0);for(let i=0;i<cols.length;i++){let x=coords.get(rep((1<<i)^1));if(A[x])throw Error("duplicate");A[x]=w[i]}return A}
function shape(mask0){return idx.slice(1,16).filter(x=>mask0&(1<<(x-1)))}
function trans(mask0,a,b){let v=0;for(let x of shape(mask0)){let y=x^(((x>>b)&1)<<a);v|=1<<(y-1)}return v}
function* shapes(){let c=[1,2,3,4,5,6,7,1,1],w=[1,1,1,1,1,1,1,2,2];yield {r:7,cols:c,A:quotient(c,w,3)};let valid=new Set();for(let m=0;m<1<<15;m++)if(pop(m)===9){let vs=shape(m);if(vs.reduce((s,v)=>s^v,0)!==1)continue;if(idx.slice(1,16).some(h=>[...vs,1].reduce((s,x)=>s+parity(h&x),0)<4))continue;valid.add(m)}let seen=new Set;
for(let m of valid){if(seen.has(m))continue;let work=[m];seen.add(m);for(let z of work)for(let a=0;a<4;a++)for(let b=1;b<4;b++)if(a!==b){let u=trans(z,a,b);if(!valid.has(u))throw Error("GL invalid");if(!seen.has(u)){seen.add(u);work.push(u)}}let c=[...shape(m),1],w=[...Array(9).fill(1),2];yield {r:9,cols:c,A:quotient(c,w,4),orbitSize:work.length}}}
function literal(A,roles){let B=Array(128).fill(0),Q=[];for(let P of roles){for(let i=0;i<P.length;i++){Q.push(P[i]);for(let t of [32,64,96])B[(P[i]+32*i)^t]++}}let R=Array(n).fill(0),K=0;for(let x=0;x<128;x++){let X=A[x%32]+B[x],k=X%2;K+=k;if(X>2+3*k)return null;R[x%32]+=(2+3*k-X)/2}if(K!==30)return null;return{Q,R}}
function* profiles(S){let A=S.A;if(idx.slice(1).some(h=>Math.min(A.reduce((s,v,z)=>s+(parity(h&z)?v:0),0),A.reduce((s,v,z)=>s+(!parity(h&z)?v:0),0))<3))return;
if(S.r===7){for(let u of idx)for(let x of idx)for(let y=x+1;y<n;y++){if(u===x||u===y)continue;let p=literal(A,[[u,u],[x],[y]]);if(p)yield p}}else for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){let p=literal(A,[[a],[b],[c],[d]]);if(p)yield p}}
function solve(A,{Q,R}){let Qm=mask(Q),X=conv(A,Qm);X[0]+=12;if(X[0]<12||X[0]>20||X[0]%2)return {nodes:1,p:false,kind:"origin"};
let ph=idx.map(i=>i===0?0:Math.min(4,...idx.filter(j=>A[j]).map(j=>Math.floor(R[i^j]/A[j])))),qh=idx.map(i=>Math.min(4-Qm[i],Math.floor(R[i]/3)));let evaluate=p=>{let q=conv(A,p).map((v,i)=>R[i]-v),Y=conv(A,q).map((v,i)=>2*v+18*p[i]+3*X[i]-24);return [p.reduce((a,b)=>a+b,0),...q,...Y]};let base=evaluate(mask([])),cols=idx.map(i=>evaluate(mask([i])).map((v,j)=>v-base[j]));
let rows=base.map((v,j)=>{let lo=j===0?11:j<=32?0:j===33?36:9*(X[j-33]%2),hi=j===0?11:j<=32?3*qh[j-1]:j===33?36:36-9*(X[j-33]%2),m=j===0?1:j<=32?3:18;return {c:cols.map(col=>col[j]),lo:lo-v,hi:hi-v,m}});
let nodes=0;function dfs(dom){nodes++;let changed=true;while(changed){changed=false;for(let {c,lo,hi,m} of rows){let bs=dom.map((d,i)=>{let a=c[i]*d[0],b=c[i]*d.at(-1);return [Math.min(a,b),Math.max(a,b)]}),mn=bs.reduce((s,b)=>s+b[0],0),mx=bs.reduce((s,b)=>s+b[1],0),ok=(a,b)=>lo+Math.ceil((Math.max(lo,a)-lo)/m)*m<=Math.min(hi,b);if(!ok(mn,mx))return false;
for(let i=0;i<n;i++)if(c[i]&&dom[i].length>1){let ds=dom[i].filter(v=>ok(mn-bs[i][0]+c[i]*v,mx-bs[i][1]+c[i]*v));if(!ds.length)return false;if(ds.length<dom[i].length){changed=true;dom[i]=ds;let a=c[i]*ds[0],b=c[i]*ds.at(-1),nb=[Math.min(a,b),Math.max(a,b)];mn+=nb[0]-bs[i][0];mx+=nb[1]-bs[i][1];bs[i]=nb}}}}
let i=idx.filter(j=>dom[j].length>1).sort((a,b)=>dom[a].length-dom[b].length)[0];if(i===undefined){let p=dom.map(d=>d[0]),v=evaluate(p);if(!rows.every((r,j)=>v[j]-base[j]>=r.lo&&v[j]-base[j]<=r.hi&&(v[j]-base[j]-r.lo)%r.m===0))throw Error("leaf");return p}for(let v of dom[i]){let ds=dom.slice();ds[i]=[v];let p=dfs(ds);if(p)return p}return false}
if(ph.some(v=>v<0)||qh.some(v=>v<0))return{nodes:1,p:false,kind:"negative"};let p=dfs(ph.map(v=>Array.from({length:v+1},(_,i)=>i)));return {nodes,p,kind:"domain"}}
let rows=[],survivors=[];for(let S of shapes()){let count=0,nodes=0,kinds={};for(let P of profiles(S)){count++;let a=solve(S.A,P);nodes+=a.nodes;kinds[a.kind]=(kinds[a.kind]??0)+1;if(a.p)survivors.push({S,P,a})}rows.push({r:S.r,cols:S.cols,orbitSize:S.orbitSize??null,count,nodes,kinds});}
let result={rows,totals:{count:rows.reduce((s,a)=>s+a.count,0),nodes:rows.reduce((s,a)=>s+a.nodes,0)},survivors};console.log(JSON.stringify(result,null,2));
```

## Full finite census result

```json
{
  "rows": [
    {
      "r": 7,
      "cols": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        1,
        1
      ],
      "orbitSize": null,
      "count": 3864,
      "nodes": 3864,
      "kinds": {
        "origin": 3864
      }
    },
    {
      "r": 9,
      "cols": [
        1,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        1
      ],
      "orbitSize": 7,
      "count": 1932,
      "nodes": 1932,
      "kinds": {
        "origin": 1932
      }
    },
    {
      "r": 9,
      "cols": [
        2,
        3,
        4,
        5,
        6,
        8,
        9,
        10,
        12,
        1
      ],
      "orbitSize": 112,
      "count": 1932,
      "nodes": 1932,
      "kinds": {
        "origin": 1932
      }
    },
    {
      "r": 9,
      "cols": [
        1,
        2,
        4,
        6,
        7,
        8,
        9,
        10,
        12,
        1
      ],
      "orbitSize": 168,
      "count": 1932,
      "nodes": 1932,
      "kinds": {
        "origin": 1932
      }
    }
  ],
  "totals": {
    "count": 9660,
    "nodes": 9660
  },
  "survivors": []
}
```
