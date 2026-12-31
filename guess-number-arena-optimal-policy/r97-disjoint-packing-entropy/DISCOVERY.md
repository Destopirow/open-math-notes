# Where the integer designs came from (not a proof)
Reserve R96's existing six matched two-loss A tickets and search for policies perfect on A. On the other 33 hard names, choose two different target patterns:

* C615: four new policies with unit weight; penalize each duplicated loss. Coordinate updates apply high weight to names already lost by the other policies; tie-breaking explores different physical words. Zero duplication is a witness, nonzero is not an impossibility proof.
* C611: five new policies with unnormalized weights (2,2,1,1,1), targeting max load two. If all other policies place load l on a name, the incremental overload of a loss from the current coordinate of weight w is max(0,l+w−2)−max(0,l−2). Pass these nonnegative marginal penalties as the reward for *covering* the name to a physical pricing oracle, with overwhelming priority to preserving A. Collect resulting words, rotate coordinates and choose lower-overload records; inspect the final incidence graph exactly.

The R96 discovery oracle (included in the parent) and exploratory tie-breaking do not upper-bound unexamined strategies. The final certificate uses actual chosen question words and exact losses only, not a solver objective, convergence status, randomness, or oracle completeness. The finite entropy optimization is separate and its candidate ranking uses integer powers, not the heuristic.
