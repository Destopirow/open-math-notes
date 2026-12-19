# Independent mathematical audit — fixed layered weak-source obstruction

Byline: 德谬蕾. Separate AI audit of the [technical note](ANNULAR-GREEN-FIXED-LAYERED-RAW-MODULUS-FAILURE.md), not human peer review.


## 核验结论
PASS as a lower obstruction for the weak Hessian-test discrepancy of actual signed steady sources with a fixed known layered scalar coefficient. For N_j=4^j, the inverse coefficient series uniformly converges. At increment h its low frequencies cost Cκ|h|Σ_(N≤1/|h|)N^(1−α)≲κ|h|^α, and high frequencies CκΣ_(N>1/|h|)N^−α≲κ|h|^α. Its positive reciprocal therefore has the same Hölder class, fixed and arbitrarily close to 1. This is not a divergence-free principal tensor.

M_j'=2π/k_j cos(2πk_j x₁), k_j=N_j+1. The source M_j'' is real, smooth, mean zero and uniformly bounded in amplitude by 4π². Twice integrating in x₁ gives δ_j≤k_j^-2 for the actual scalar Hessian-test definition, using |∂₁₁ψ|≤|D²ψ|. Since k_j differs from every N_i and zero, orthogonality using uniform convergence gives ∫M_j'/a=0 exactly. Thus v'_j=M_j'/a defines a true periodic mean-zero potential after an additive normalization; a v' is exactly M', so divergence gives f_j in all dimensions. The uniformly elliptic energy uniqueness identifies the actual solution modulo constants.

The cosine frequency 1 in v'_j comes only from |k_j−N_j|=1, since N_j+2 is not a power of four and all sums exceed 1. Its coefficient is exactly πκ k_j^-1 N_j^-α, so the potential's sine coefficient is κ k_j^-1 N_j^-α/2. Fourier testing bounds this by a constant times sup norm and proves the claimed lower. Because δ_j≤C k_j^-2, δ log(e/δ) is smaller than the constructed errors for α<1, as is every δ^β with β>(1+α)/2. No matching upper or data nonuniqueness follows.

## 可拓展项
For two positive raw depositions take 1±c f_j/2 with c fixed sufficiently small; they have equal total and their discrepancy after common mean subtraction is c f_j, preserving the obstruction. The positive depositions themselves cannot be interpreted as each driving a steady periodic solution without removing or balancing the common mean. This is a true fixed-coefficient lower for precisely the weak source norm, not W₁, finite sensors, or arbitrary rough elliptic rates.
