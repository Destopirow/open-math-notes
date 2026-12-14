"use strict";
const assert = require("node:assert/strict");

// Direct enumeration by increasing largest element; test the literal
// distinct-summand rule, independently of the boundary-weight formula.
function direct(N) {
  const minimum = Array(N + 1).fill(0n);
  let count = 0n, overlap = 0n;
  const chosen = [];
  function visit(next, odd) {
    ++count;
    if (chosen.length) {
      ++minimum[chosen[0]];
      if (odd && 3 * chosen[0] > N) ++overlap;
    }
    for (let z = next; z <= N; ++z) {
      let i = 0, j = chosen.length - 1, legal = true;
      while (i < j) {
        const s = chosen[i] + chosen[j];
        if (s === z) { legal = false; break; }
        if (s < z) ++i; else --j;
      }
      if (!legal) continue;
      chosen.push(z);
      visit(z + 1, odd && z % 2 === 1);
      chosen.pop();
    }
  }
  visit(1, true);
  return {count, minimum, overlap};
}

// Multiply Z_t by 2^t to keep every quantity an exact integer.
function scaledZ(t) {
  let total = 0n;
  for (let mask = 0; mask < 2 ** t; ++mask) {
    const low = [0], sums = new Set();
    for (let x = 1; x <= t; ++x) if (mask & (1 << (x - 1))) low.push(x);
    for (let i = 0; i < low.length; ++i) {
      for (let j = i + 1; j < low.length && low[i] + low[j] <= t; ++j) {
        sums.add(low[i] + low[j]);
      }
    }
    total += 1n << BigInt(t - sums.size);
  }
  return total;
}

let checked = 0;
const counts = [];
const z = Array.from({length: 11}, (_, i) => scaledZ(i));
for (let N = 0; N <= 30; ++N) {
  const {count, minimum, overlap} = direct(N);
  counts.push(String(count));
  const n = Math.floor(N / 2);
  for (let m = Math.floor(N / 3) + 1; m <= n; ++m) {
    const t = N - 2 * m;
    assert.equal(minimum[m] << BigInt(t), (1n << BigInt(m)) * z[t], "N=" + N + ", m=" + m);
    ++checked;
  }
  assert.equal(minimum.slice(n+1).reduce((a,b) => a+b, 0n), (1n << BigInt(N-n)) - 1n);
  let upperOdd = 0;
  for (let v = 1; v <= N; v += 2) if (3 * v > N) ++upperOdd;
  assert.equal(overlap, (1n << BigInt(upperOdd)) - 1n);
}
assert.equal(checked, 80);
// Cross-check the computed terms against OEIS A085489, n=0 through 30.
assert.deepEqual(counts, (
  "1 2 4 7 13 22 37 61 102 162 261 410 646 1001 1553 2370 " +
  "3645 5515 8303 12470 18713 27811 41244 60962 89733 131870 192522 " +
  "281125 408680 593880 855661"
).split(" "));
console.log("W(0),...,W(30): " + counts.join(", "));
console.log("PASS: " + checked + " exact minimum counts and all parity overlaps.");
