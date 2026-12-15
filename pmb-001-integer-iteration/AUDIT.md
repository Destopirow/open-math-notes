# Scope of the independent check

The auditor independently read the pinned public problem and the three pinned claims listed in [the proof](PROOF.md). The check covers unconditional totality, the radical inequality, transfer from the irrationality exponent to a sine bound, the prime number theorem in arithmetic progressions under GRH (including removing prime powers), the strict acceptance inequality, and construction of one invariant interval entered by each trajectory. It does not independently verify the proofs of abc, Dirichlet GRH, or the irrationality exponent, nor replay their Lean developments.

The separate exact arithmetic script checks 170,065 modulus residues, 1,024 arithmetic regressions for cube-divisor compression and radical divisibility, and a modulus-27,000 CRT instance. These are regressions only, not a proof that checking finitely many trajectories suffices. No private benchmark reference was used.
