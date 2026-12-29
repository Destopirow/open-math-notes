# One RED join, one capacity, one real opening

For RED q=123456 and t=012345678, split 123 | 456. Both halves have run length 3 (code 5), and t contains 3→4, so the combined code is 5+5+[f(6)−2f(3)]=26. The actual histogram for lengths 6 through 2 is (1,2,3,4,5). Cutting without a boundary run would give the wrong answer. For an absent touching edge there is no correction. The implementation uses all 100 ordered digit boundary pairs; repeated digits remain legal.

On cell sizes (5,3,2), an m=7 subset can leave two singletons and take five names from the largest bin. At m=8 two singletons are impossible (2+5<8), but one is possible (1+5+3≥8). Arity alone misses the difference.

On the actual 55-name posterior take RED 583013462. cert/paid-optimal-plans.json gives complete feasible branches for this and all three other finalists. The evaluator checks spelling, physical price and signed outcome. Only 583013462 and 834625037 attain 99 among the canonical unordered paid partitions, allowing any future genuine read; no uniqueness claim for spellings.
