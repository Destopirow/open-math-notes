# Signed-slice synchronization from finite moments and bispectra

Given signed projections along known directions, each with its own unknown offset, determine whether the ambiguity is just one global translation. A repeated-moment pole test forces the offsets to be a linear functional even when total mass and other low moments vanish.

For at most s atoms, the independent audit gives an explicit finite directional grid with raw moments through order 2s−1 or genuine complex bispectral jets through degree 4s−3. For s≥2 neither data order can be reduced in the worst case even with all directions. This is not a bound on the fewest directions. For general noncompact signed objects, vanishing moments can leave true ambiguity even with all directions, and near-cancellation can prevent stable support recovery.

逐个方向不知道平移、甚至总质量为零时，有限阶观测也能判断偏移是否来自同一次整体平移。稀疏观测阶数的锐性不等于方向数最少，也不保证抗噪。

- [Proof and model boundaries](SIGNED-SLICE-SYNCHRONIZATION.md)
- [Independent sharp sparse-data bounds, sources, and audit](AUDIT-SIGNED-SLICE-SYNCHRONIZATION.md)

Exact replays: `node check-signed-slice-synchronization.js` and `node audit-signed-slice-synchronization-independent.js`. Earlier per-line triple-correlation reconstruction is credited. AI-assisted work with independent AI proof review.
