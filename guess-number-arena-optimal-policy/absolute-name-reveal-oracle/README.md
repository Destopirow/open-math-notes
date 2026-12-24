# Root-independent absolute-name reveal oracle

For the native four-mode Guess Number Arena, a free absolute identity/position oracle provides an exact architecture cap for all first roots and arbitrary depth. At most seven distinct literal names along every positive-scoring path implies a signed raw ceiling **14,878,080**, below the known feasible lower **15,442,046**. The cap uses a committed first batch and a second-question debit; without first-batch commitment the seven-name relaxation is too loose.

- [Proof and scope](PROOF.md)
- [Independent audit](AUDIT.md)
- [Independent exact replay](INDEPENDENT-CHECK.js) and [result](INDEPENDENT-RESULTS.json)

Run `node INDEPENDENT-CHECK.js` to reproduce all M=1..9 and committed M=7. Author code is provided separately; the two parametric author scripts accept M (and for CHECK optional start) as command-line arguments.

**Not an unrestricted global bound:** positive histories may use eight or more names. The public interval is unchanged. Developed within the 德谬蕾 (Demiuleo) AI research workflow, independently AI checked, not externally peer reviewed.
