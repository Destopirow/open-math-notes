# A physical three-column fractional witness: receiver 421

This is an inequality for one four-coin named receiver with missing width 4. It is **not a mixed executable strategy**. Three names have length 7 (weight 2); fourteen have length 9 (weight 1); total W=20. Names in the zero-based canonical order:

* 0 = 0123456
* 1 = 012345678
* 2 = 012345768
* 3 = 012345867
* 4 = 012345876
* 5 = 017345268
* 6 = 0173456
* 7 = 017345628
* 8 = 017345826
* 9 = 017345862
* 10 = 018345267
* 11 = 018345276
* 12 = 018345627
* 13 = 018345672
* 14 = 018345726
* 15 = 018345762
* 16 = 0193456

In a ten-character map the digit at index d is the image of donor digit d. All six donor designs below are complete embeddings of their listed donor worlds; the listed R15 family prices are prior caps. Set the primal coefficient of each row within its own menu to exactly 1/2 (stored as 524288/1048576).

|Menu|Donor|Map|Receiver name indices in support|W(I)=W(D)|Prior U|Saving|
|---|---:|---|---|---:|---:|---:|
|full|411|0123456789|0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16|14|26|30|
|full|1903|0173456289|5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15|12|22|26|
|full|472|0123456789|0, 1, 2, 3, 4, 10, 11, 12, 13, 14, 15, 16|14|25|31|
|fresh|1903|0123456789|0, 1, 2, 3, 4, 10, 11, 12, 13, 14, 15|12|22|14|
|fresh|411|0123456789|0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16|14|26|16|
|fresh|472|0173456289|5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16|14|25|17|

Each named receiver lies in exactly two of the three rows for its menu; no signed score is overcounted. Full-menu primal saving = (30+26+31)/2=87/2. Fresh primal = (14+16+17)/2=47/2. Rational dual totals equal the respective primal totals. Consequently the integer game ceilings are 4·20−ceil(87/2)=36 and 3·20−ceil(47/2)=36. The induced private dual prices and their complete column-dominance checks are in orbit row 421. Full/fresh have respectively 434 and 102 distinct positive supports; exhaustive disjoint integer optima are only 42/22 (least-unassigned-name oracle visited 11,186/715 nonempty cached masks). Best single supports save only 38/18. The menus are alternative upper certificates; do not add their savings. For actual role 546 the direct/fixed-single/fixed-pack/orbit-single/orbit-pack root ceilings are 42/42/42/42/36.
