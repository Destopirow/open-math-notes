# Standalone reproduction

Requires a C++17 compiler (g++ by default; override CXX) and Node.js (author used 24.24). Only standard libraries, no external solver, network, contestant execution or package installation. From this packet's directory:

    node verify.cjs
    node toy.cjs
    node reproduce.cjs all
    node extras.cjs
    node shadow.cjs

The first command independently routes the complete original finite population and replays all stored trees; it also checks the ten copied predecessor blob IDs. The second is an independent small-game dynamic program exercising the horizon and defect inequalities. The third compiles fresh C++ binaries in an isolated temporary directory and runs the finite optimality and installation lanes. The last separately tests every first-action class attaining the two unrestricted optima, the winning literal spellings, the seventh-credit cross-check, and a *clean* optimally scoring witness in every error class. Optional individual reproduce.cjs lanes: base, envelopes, direct, budgets, spectrum, sites, fixture. Remove no pre-existing files; only this run's temporary build directory is cleaned up.

The core is specialized for these small cells: at most 47 names of weights 1 and 2 and fresh widths at most 5. Do not feed the 55-name sibling or an unpriced fresh width 6 into this executable. Large posteriors are used only for literal routing/replay. All digit words are strings, including those starting with zero.

**Reading the receipts.** inputs/39.txt and 41.txt contain target, mass and old color; both arrays are rebuilt from the literal parent path. In records/direct-*.tsv the first fields are color-selector (2=all), balance, first-move condition (−2=unrestricted, −1=mixed, ≥0=precisely that residual error), threshold, attained lower, proved upper, three solver counters, and the JSON plan. In fresh/horizons TSV the initial fields are balance, first-move condition, charged-first cap, threshold, lower, upper. A zero charged-first cap in the **fresh** lane deliberately excludes paid first moves; descendants always allow every genuinely payable choice. The funded lane then covers all eligible charged first moves and merges against that exact fresh price at each E. A failed threshold for a site may store a modest lower and an upper equal to the old chart's scored witness; the latter gives that site's exact value. Verify.cjs checks both. Integer scores do not depend on which tied witness or search order is chosen. Search-state counts are diagnostics.

Envelope columns GR are error mass, count of compressed red/green representatives, then max rank-table child prices at balances 2,3,4,5,6. LY are the independently derived LCS and yellow rank ceilings. A funded PRICE row reports error, best fresh value, best all-width value, largest coarse GR cap, successive filter counts and a new paid witness when one beats fresh. 39/41 respectively cover 56,995,930 and 100,042,308 GR compressed heads; these are **not** raw physical counts. The attainers lane counts physical spellings at their winning widths directly, across every mode/cut.

On 41, E=24 the stored six-credit fresh optimizer has a wrong terminal; use the stock-equivalent records/seventh-41.tsv witness replayed at six to see clean saturation. Its conditional seven-credit paid upper 193 follows from the six-credit paid E=24 upper max(138,143,128)=143 and the proven slope bound +50, not a guess. The free-label and old-requery results in direct TSV price the same labeled blocks at 6 and 4, respectively; no oracle scores were added to the global numerator.

plans/ contains two *different* complete roots. records/grafts.json and ancestors.json track signed differences per true sibling; installing the alternative would be worse. MANIFEST.json covers every packet entry except itself by both SHA-256 and Git blob ID. The author programs and receipts are not human peer review.
