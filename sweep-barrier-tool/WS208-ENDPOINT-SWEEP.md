# Exact endpoint-box sweep for two certified one-defect words on [208]

Companion to [the sweep barrier tool](BARRIER-SWEEP-SAMPLER.md). Exact two endpoints only; not a new [208] zero-defect colouring, proof of its impossibility, or claim about peaks in the full five-colour reconfiguration graph. The globally certified interval remains 207≤WS(5)≤641.

## Inputs and exact statements

The actual 208-character SEED and FAR are embedded verbatim in verify-barrier-sweep-sampler.js, from the independently frozen verify-defect-box-transport208.js (credited earlier 61-move safe-box envelope). SEED is normal [207] followed by colour 3, with unique defect (12,196,208); FAR has unique defect (4,8,12). Energy counts weak monochromatic triples x<y,x+y, with 1-based positions. Old scratch variable indices were 0-based; all positions here are regenerated directly from those two strings and are 1-based.

In their binary endpoint box, hold equal positions fixed and at each differing position allow only SEED/FAR colors. Exact Hamming distance is 43. All 10,712 weak triples are scanned; for each possible common colour, its allowed choices yield one (switched, unswitched) motif iff supported. Exactly 45 motifs, involving 30 of the 43 differing positions. The other 13 differing (“quiet”) coordinates never appear in any motif, so their two options preserve the full defect function globally throughout this box.

A path of precisely 43 moves and peak 2 exists. First switch the 13 quiet coordinates
  78 79 82 83 86 111 137 138 149 150 153 165 171,
then switch active coordinates in this order
  204 196 192 156 166 12 96 155 32 36 76 80 195 84 90 92 93 172 191 207 194 39 140 16 139 77 104 118 152 199.
Switch means replace SEED color by the pinned FAR color, not a freely chosen recolouring. All 43 resulting states have one or two defects (24 one, 19 two); the only 2-defect poststates are steps 19–37 inclusive. Direct triple counting on every state agrees with interval-overlap reconstruction independently obtained from the 45 motifs, including t=0. The path moves every differing position exactly once, so is Hamming-shortest; indeed no path anywhere can use fewer than 43 single-site changes between these words. This replaces the 61-bound only for this identical endpoint pair.

At peak budget 1, the connected component in the 30 active coordinates starting at SEED has exactly these sets of changed positions:
  ∅;
  {166}; {204};
  {166,204}; {196,204};
  {166,196,204}; {192,196,204};
  {166,192,196,204}; {156,192,196,204};
  {156,166,192,196,204}.
It has 13 single-bit edges. The replay BFS tests all 30 neighbors of each state before declaring closure; FAR changes all 30 active coordinates and is outside. In full endpoint box the component is the product of those 10 vertices with the 13-cube, exactly 81,920 states. Thus minimum possible peak in this box is 2 even when reversing prior endpoint flips is allowed. No assertion about a budget-one path that temporarily uses a third color or changes originally equal coordinates; those moves leave the box. No calculation of the far endpoint component is needed.

## Reproducibility

Run node verify-barrier-sweep-sampler.js (stdlib only); 1.61 seconds for both paper components in hosted replay. The code has the literal original endpoints, regenerates all conjunction motifs with fixed versus varying positions, independently verifies every actual weak triple along the path, replays weighted interval accounting, and checks complete local peak-one BFS. Source invariants: 10712 weak triples, 45 motifs, 30 active, 13 quiet, source component 10 vertices and 13 edges, direct height sequence equality, final raw word exactly FAR. All summaries remain bounded to those statements. There is no heavy enumeration of 2^43 states. 
