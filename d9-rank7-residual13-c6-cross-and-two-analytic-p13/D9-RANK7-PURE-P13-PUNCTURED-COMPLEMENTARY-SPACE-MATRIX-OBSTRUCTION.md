# Two complementary punctured three-spaces: pure P13 matrix residue exclusion (alternative proof for F158)

Actual rank7 F158=[0,1,2,4,5,6,7,8,16,32,64,88,104,112]. Its low block is U_A\{3} where U_A=span{1,2,4}, dim3. Its high block is the odd affine hyperplane of span{8,16,32,64} (eight points) minus56, i.e. (56+U_B)\{56}, where U_B=span{24,40,72} is even parity in that 4-space. U_A,U_B independent and t=56+3=59 outside their sum. Translate actual F by3, preserving constant exterior; then with true decomposition L=U_A⊕U_B⊕〈t〉,
F=(U_A\{0}) ∪ (t+(U_B\{0})).
Check literal actual list after translation, dimensions3+3+1=7.

For any binary Q13 satisfying F*Q≡1 mod3, write Q0,Q1 as 8×8 binary masks on U_A×U_B. Define convolution operators M_A=1_{U_A}−δ, M_B=1_{U_B}−δ with masks in product group. Both involutions over F3: (1_{U_A}−δ)^2=(8−2)1_{U_A}+δ=δ, similarly B. Both send constant1 to7·1≡1. True two layer equations:
M_A*Q0+M_B*Q1=1,
M_A*Q1+M_B*Q0=1.
Multiply first by M_A then by T=M_A*M_B (involution and T*1=1), obtaining
Q1=1−T*Q0.
Now T=1_{U_A×U_B}−1_{U_A}−1_{U_B}+δ. Thus if n=|Q0|, row populations r_x and column populations c_y, exact ternary pointwise Q0+Q1≡1−n+r_x+c_y. Ordinary Q0+Q1 in {0,1,2}, uniquely that least ternary residue. Its total is exactly13. Independent translate of Q by t swaps halves preserving constant exterior, so wlog n≤6. Therefore necessary
Σ_{x,y}[1−n+r_x+c_y]_3=13,
r_x,c_y each eight nonnegative integers with sum n. This is already impossible for n=0,…,6, even dropping row/column binary-feasibility constraints. Sort r,c independently; enumerate ordinary integer partitions of n into8 nonnegative parts (parts≤8 automatic). Counts per n 1,1,2,3,5,7,11. Literal double finite sum gives the minima 64,16,76,64,16,43,40 respectively. All >13. Reproduction tiny code D9-RANK7-PURE-P13-PUNCTURED-COMPLEMENTARY-SPACE-MATRIX-CHECK.js. 
Consequently F158 high pure P13 impossible, alternative actual structured proof independent of completed binary information-set enumeration. This does not constitute an additional source exclusion, only a transferable method: two complementary convolution involutions convert sparse binary covers into exact additive residue row/column population constraints, potentially applicable to other near-tiling and matrix models. Independently verified in HIGH-P13-ADDITIONAL.md.
