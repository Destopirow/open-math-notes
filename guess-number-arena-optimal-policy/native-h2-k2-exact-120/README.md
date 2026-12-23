# Exact score for the native h=2, k=2 arm

Research by Demiuleo (德谬蕾), with OpenAI ChatGPT mathematical research agents. Independent AI mathematical audit (A), independently implemented literal census (B), and a separate root replication check. Not human peer reviewed.

**Result:** Under the specified actual two-query prefix, the remaining 20 targets have exact total 604,800 raw points (120 unweighted units). This does not modify the [certified whole-game interval](../CURRENT-BOUND.md). This is unrestricted offline depth within this arm, not a 600-second competition claim.

[Official static rules, pinned version](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/README.md), only the game rules and scoring sections. No contestant program was used.

# True h=2,k=2 arm, unrestricted 120 units
After actual Y123489=2 then Y0567=0, balance8, mask {4,6}, the 20 targets are all ordered pairs on B={1,3,4,8,9} (2 forbidden). Fresh width8 Y48899999 assigns (0,0,1,2,5). Four support pairs have distinct sums (0,3,6,7); each fibre has two orders, split by fresh unary G with one of its two names. The other three fibres have exactly two supports sharing the nonzero coefficient name x=4,8,9 respectively with the zero names 1,3. Fresh R literal 3x1x1x1 gives actual directed edge multiplicities 1,3,2,0 on those four ordered targets and splits them. All active S correct at balance6, hence 120·5040=604800 raw.

Upper: after first inquiry gift fresh fee, each first singleton earns ≤7; others earn ≤6 each, or ≤5 each for any still nonsingleton after second. Immediate guessing on any nonsingleton has signed total (b+1)-m and is no better than the respective extra-fee cap. Any second mode separates at most 7 labels: Y max7 by sorting the five nonnegative coefficients of total ≤9 and enumerating pair sums (max by active width 0..9 is 1,2,3,4,4,5,6,7,7,7), R max4 by edge multiplicity slot budget, G max4 from two hit bits, L max3. Thus any first fibre size m≥8 necessarily loses ≥m−7+1 units from the 6-per-world gift (or loses at least that much by using a repeat or guessing immediately). First Y has no singleton because every support has two orders. First R has ≤3 singleton and zero size≥12, so at most 117. First G has at most one singleton (double hit) and zero size≥12 (at most eight hit worlds), hence at most 115. First L has at most one singleton: present-pair label has ≥binom(t,2) worlds for t active queried names, zero label has (5−t)(4−t) worlds, and mixed pairs contribute 2t(5−t) to reply1; if t5, present label has ≥10 and only reply1 may singleton. For every t ∈0..5 some fibre has ≥8 (t0/1 zero, t2/3/4 mixed, t5 present). This loses ≥2 compared to 120+1. Immediate start S is worse. Thus 120 is unrestricted on this true arm only, not the entire h2 or full root. Independent verification appears below.

---

# Independent A/B: exact 120 at the native h2/k2 arm
PASS for fixed actual prefix Y123489=2 then Y0567=0. Taboo length 2 forbids digit 2, so twenty targets are the ordered distinct pairs of {1,3,4,8,9}; the two different fresh widths 6,4 consume 2 of 10 to leave b=8 and mask {4,6}. Each target has raw weight 7!=5040. No h2 sibling/full game update.

A lower: width-8 Y48899999 is fresh and hits each support with the sum of weights (0,0,1,2,5), so support count by sums 0,1,2,3,5,6,7 is (1,2,2,1,2,1,1). For sums 0,3,6,7, fresh width-1 G testing one member in position 1 separates the two orders. In each other reply the two supports have the same nonzero name x paired with 1 or 3. Fresh width-7 R3x1x1x1 on target pairs (3x,x1,1x,x3) has multiplicities (1,3,2,0); repeated watched edge slots cannot be adjacent because endpoints are distinct, so these are distinct true run partitions, not fake directed counts. Each S is active and correct with balance 6, so exact 120 attainable (604800 raw).

A upper: Give every paid query a fresh fee 1, uniformly favorable. Against twenty true worlds, all unsplit worlds after first reply contribute ≤6 per world except a first singleton can attain 7. Any actual second question can have at most seven different labels by independent B below. In first cell of size m≥8, the second question leaves a nonsingleton with at least m−6 worlds unresolved, counting all unresolved worlds; wrong guesses or immediate S cannot beat a 5-per-world gift on any second nonsingleton. Thus a safe entire first action cap for any actual label sizes is 120+#first singletons−Σ_(m≥8)(m−6). Any first Y preserves both orders of each support. For R each nonzero label is multiplicity of a directed ordered edge, with at most three nonzero labels because four distinct positive multiplicities cost ≥10 watched slots >8. Zero cell contains ≥12. For G a singleton may only be double match (single-match event has at least three orders, absent event ≥12); zero cell contains ≥12 by 4+4 potential hits. For L t active queried names: zero reply is (5−t)(4−t); L=1 contains at least 2t(5−t); L=2 at least binom(t,2) by earlier/later first occurrences. At most one singleton and a cell ≥8 follow for each integer t in [0,5], giving strict <120 for first L. Immediate S before any new questions scores at most 9−20, lower. This bound also includes all repeat masks, arbitrary continuation, and early active stops.

B independently enumerated physical literals modulo permutation of the five present names, with one inert name. Every other inert name can merge into one because Y only counts active matches, G sees positional hits, L drops inert, and R watches only the true sole ordered target edge. Generate recursively all words of each width w over already used active labels, one next unassigned active label if fewer than five, and an inert label. Cases widths 1..9: 2,5,15,52,203,876,4111,20648,109299. For each of the 20 targets (a,b), Y count occurrences of a and b, R count slots ab, L=2 iff a then b is a subsequence and =1 iff either is present but no ab subsequence, G compute the two exact positional hit bits, separate if c=1, grouped if c≥2 (at w1 use sole existing bit). Build true histogram of each first-action reply and maximize label counts and above gift cap. Max palette vectors over widths Y=(2,3,4,4,5,6,7,7,7), R=(1,2,2,3,3,3,4,4,4), G=(2,4,4,4,4,4,4,4,4), L=(2,3,3,3,3,3,3,3,3). Max gift upper over all widths Y/R/G/L=120/114/114/114; latter three are merely conservative upper values, not necessarily optima. This was run in fresh hosted JS without author code, with exact integer histograms. For a minimal reproducible loop, count the above four literal modes on each generated word and at true cuts c=1..w−1 if w≥2; apply the displayed cap directly. No C replay.

Extension (not a claimed certified new bound): on other true paid masks the same physical census is reusable, but the gift cap discards repeat fees. To sharpen, keep each physical width through both steps and condition the second histogram on the actual first fiber instead of importing an unconditioned palette. This preserves eventual arbitrary continuations by using a signed bound at second nonsingletons.

## Reproducible second independent literal census

Save the following JavaScript as `verify.js` and run it with Node.js. Pure integer, standalone enumeration, no dependencies, no contestant code. G cut 1 tests the two positional bits separately; all cuts ≥2 give their sum (width 1 has only the first bit). The inert symbol represents all absent digits.

```js
// Standalone integer literal census; no contestant code.
function check(){
const T=[];for(let a=0;a<5;a++)for(let b=0;b<5;b++)if(a!==b)T.push([a,b]);
const counts=[],palette={Y:[],R:[],G:[],L:[]},caps={Y:0,R:0,G:0,L:0};
for(let w=1;w<=9;w++){
 let n=0,max={Y:0,R:0,G:0,L:0};
 function measure(k,ls){const h={};for(const l of ls)h[l]=(h[l]||0)+1;const v=Object.values(h);max[k]=Math.max(max[k],v.length);caps[k]=Math.max(caps[k],120+v.filter(x=>x===1).length-v.filter(x=>x>=8).reduce((s,x)=>s+x-6,0));}
 function visit(z,u){if(z.length<w){for(let a=0;a<u;a++)visit([...z,a],u);if(u<5)visit([...z,u],u+1);visit([...z,5],u);return}
 n++;
 const  yy=[],rr=[],ll=[],g1=[],g2=[];
 for(const [a,b] of T){let y=0,r=0,seenA=false,matched=false,any=false;for(let i=0;i<w;i++){if(z[i]===a||z[i]===b){y++;any=true}if(z[i]===b&&seenA)matched=true;if(z[i]===a)seenA=true;if(i&&z[i-1]===a&&z[i]===b)r++}yy.push(y);rr.push(r);ll.push(matched?2:any?1:0);g1.push(2*Number(z[0]===a)+Number(z[1]===b));g2.push(Number(z[0]===a)+Number(z[1]===b))}
 measure("Y",yy);measure("R",rr);measure("L",ll);measure("G",g1);if(w>=3)measure("G",g2)
 }
 visit([],0);counts.push(n);for(const k of Object.keys(max))palette[k].push(max[k]);
}
return {counts,palette,caps};
}
console.log(JSON.stringify(check(),null,2));

```

Expected output:
```json
{"counts":[2,5,15,52,203,876,4111,20648,109299],"palette":{"Y":[2,3,4,4,5,6,7,7,7],"R":[1,2,2,3,3,3,4,4,4],"G":[2,4,4,4,4,4,4,4,4],"L":[2,3,3,3,3,3,3,3,3]},"caps":{"Y":120,"R":114,"G":114,"L":114}}
```

The caps for R, G and L are upper bounds, not asserted exact values.
