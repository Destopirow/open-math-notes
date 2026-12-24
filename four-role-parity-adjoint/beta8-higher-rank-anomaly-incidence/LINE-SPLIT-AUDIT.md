# Independent AI audit: ordinary line-split gate

**Pass**, scoped to actual rank5 B6 mixed transverse two-plane h2, not the nine surviving directions or h1. No external peer review.

Convolution with J_E sums over E at the same layer, while the shifted J_F sums over F in opposite layer. Periodic equality at each fixed e,f permits separating the two terms by a single integer constant. For layer-preserving periods, sum over the four f's shows constant zero. If the period swaps layers, summing gives n_s−n_{s+1} divisible by 4. Any line in the kernel of the layer map is nonzero in either E or F, so both lane masses even. Together this proves their sum is divisible by 4. If the entire carrier U is layer-preserving, a rank2 projection forces the corresponding marginal constant on all four points, hence each layer mass divisible by 4. The only remaining possibility is both projections of rank1 and thus U=their direct-sum plane. This relies on the true integer marginal arrays, not signed registers.

Separate quotient derivation: push the actual ordinary equation along V with |V|=32 and h2. On the four labels A=4 delta_0, B=8 delta_v; choose v=1. Division by four gives

C_i+2D_i+4C_(i+v)+2D_(i+v)=32+3 delta_(i,0).

Subtract in pairs: C_1=C_0+1; C_2=C_3. From total C=15, C_2=C_3=7−C_0. Signed quotient pbar=−delta, qbar=2 delta from the established bank implies C_0 odd and all D_i even (D_0≥2). Add the two equations at 0,v: 5(2C_0+1)+4(D_0+D_1)=67 ⇒ D_0+D_1=(31−5C_0)/2. Feasible C_0 odd in 1,3,5,7; nonnegative even sum leaves only 3. Thus C=(3,4,4,4), D_0+D_1=8, and actual Z_0+Z_1=22, contradiction if both local masses divisible4. This independently proves the necessary population condition without relying on the 56 signed tuple bank cardinality.

Separate exhaustive tiny check: all 155 two-planes of F2^5 deduplicated by their four points; 120 cross layers, 26 lie within E+F with a full rank2 projection, 9 are split lines. Independently enumerating C,D counts with the required quotient parity and scalar equations gives 16 ordinary rows, all C=(3,4,4,4), D_0 in {2,4,6,8}, and every paired mass22. These ordinary rows are not a claim about the exact 56 signed registers; the necessity does not require their further constraints.

This marginal-period mod4 device is transferable to other layered convolution systems with true transverse factors. The remaining nine directions, h1, other B6/B8 templates, and the global ν(9) remain open.
