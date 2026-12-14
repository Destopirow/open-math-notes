# An XS-stabilizer state with no single Pauli counterpart across all cuts

**中文摘要。** 这是对 Ni、Buerschaper 和 Van den Nest 式 (119) 后公开问题的否定回答。构造一个 21 量子位的 XS 稳定子态，仅凭七组量子位之间的施密特秩，就能证明不存在一个 Pauli 稳定子态同时匹配所有二分。每个切法单独找对应态的既有定理不受影响。

**Keywords:** XS stabilizer, Pauli stabilizer, quantum entanglement, Schmidt rank, Fano plane, Eq. (119), ququart encoding.

- [Full proof and source attribution](XS-COUNTEREXAMPLE.md)
- [Exact replay](verify-xs.js), run `node verify-xs.js` from this directory. No dependencies.
- [Independent audit](AUDIT-XS21.md) and [separate replay](audit-xs21-independent.py), run `python3 audit-xs21-independent.py`.

The 21-qubit lift and its application were developed by GPT-6.3 Astra and independently checked within this project. The outer cyclic ququart state and Fano-plane obstruction are due to [Song and Cao](https://arxiv.org/abs/2610.18905v2); their disclosure of AI contributions is discussed in the proof. The all-cuts question is from [Ni, Buerschaper and Van den Nest, §10.1](https://arxiv.org/pdf/1404.5327#page=36). This is an independently checked research note, not a peer-reviewed publication or a minimum-size claim.
