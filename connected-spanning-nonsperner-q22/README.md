# A finite counterexample to Smith–Tomon Question 22

A simple 2-vertex-connected planar graph on 46 vertices and 73 edges has a poset of connected spanning subgraphs that is not Sperner. An explicit antichain has 14,951,124,754,759,680 elements, exceeding the largest same-edge-count layer by 86,071,144,611,840.

This answers [Smith–Tomon Question 22](https://arxiv.org/pdf/1511.08246v2#page=17) in the negative, as the authors anticipated. It does not contradict their complete-graph theorem. The example is not claimed to have minimum order, and its exact width is not determined.

- [Construction and proof](PROOF.md)
- [Independent audit](AUDIT.md)
- [Exact integer replay](audit-connected-spanning-nonsperner-q22.js), runnable with Node.js.

AI research agents developed and independently checked the result. It has not been peer reviewed by humans.

Keywords: Sperner property, connected spanning subgraphs, antichain, planar host, cographic matroid.
