'use strict';
// Exact PD Bernoulli factory. All algorithmic arithmetic is BigInt.
// fair() and pbit() must return independent bits as Numbers 0 or 1.
// Usage: pdFactory(2n, 5n, 2n, fair, pbit), for m=2 and k=5/2.

function fac(n) {
  let z = 1n;
  for (let j = 2n; j <= n; j++) z *= j;
  return z;
}
function bern(n, d, fair) {
  if (d <= 0n || n < 0n || n > d) throw new RangeError('invalid rational coin');
  if (n === 0n) return false;
  if (n === d) return true;
  while (true) {
    n *= 2n;
    const z = (n >= d) ? 1 : 0;
    if (z) n -= d;
    const u = fair();
    if (u !== z) return u < z;
    if (n === 0n) return false; // comparison after matching a terminating threshold
  }
}
function geom(fair) {
  let r = 0n;
  while (fair()) r++;
  return r;
}
function uintBelow(n, fair) {
  if (n < 1n) throw new RangeError('invalid uniform range');
  if (n === 1n) return 0n;
  let b = 0n;
  while ((1n << b) < n) b++;
  while (true) {
    let z = 0n;
    for (let j = 0n; j < b; j++) z = 2n * z + BigInt(fair());
    if (z < n) return z;
  }
}
function eQuarter(fair) {
  const j = geom(fair);
  return bern(1n << j, 2n * fac(j), fair);
}
function poisOne(fair) {
  while (true) {
    const j = geom(fair);
    if (bern(1n << j, 2n * fac(j), fair)) return j;
  }
}
// True iff no successful marked event of rational rate n/d is found.
function noMark(n, d, mark, fair) {
  if (n < 0n || d <= 0n) throw new RangeError('invalid rational rate');
  const whole = n / d, rest = n % d;
  for (let j = 0n; j < whole; j++) {
    for (let t = poisOne(fair); t > 0n; t--) if (mark()) return false;
  }
  if (rest) {
    for (let t = poisOne(fair); t > 0n; t--)
      if (bern(rest, d, fair) && mark()) return false;
  }
  return true;
}
// Construct a callable coin of probability (e - numerator/denominator)/4.
function gammaCoin(numerator, denominator, fair) {
  if (numerator <= 0n || denominator <= 0n) throw new RangeError('k must be positive');
  let L = 1n, S = 2n, F = 1n; // S/F=E_L(1), F=L!
  while (S * denominator < numerator * F) {
    const L1 = L + 1n;
    if (numerator * L1 * F >= denominator * (L1 * S + 2n))
      throw new RangeError('k must be less than e');
    L = L1;
    F *= L;
    S = S * L + 1n;
  }
  const A = S * denominator - numerator * F;
  const B = F * denominator;
  const T = F * (L + 1n);
  // Immediate success A/(4B); from what remains choose total tail mass 2/(4T).
  return () => {
    if (bern(A, 4n * B, fair)) return true;
    if (!bern(2n * B, T * (4n * B - A), fair)) return false;
    const r = geom(fair);
    let ratioDen = 1n;
    for (let i = 1n; i <= r; i++) ratioDen *= L + 1n + i;
    return bern(1n << r, ratioDen, fair);
  };
}
function pdFactory(m, kN, kD, fair, pbit) {
  if (typeof m !== 'bigint' || m < 0n) throw new RangeError('m must be a nonnegative BigInt');
  const gamma = gammaCoin(kN, kD, fair);
  const withP = gate => () => gate() && Boolean(pbit());
  const no = (n, d, mark) => noMark(n, d, mark, fair);
  if (m === 0n) {
    const qB = () => {
      if (pbit()) return false; // first require tails
      let j;
      while (true) {
        j = 2n + geom(fair);
        if (bern(3n * (j - 1n) * (1n << (j - 1n)), 4n * fac(j), fair)) break;
      }
      const l = 1n + uintBelow(j - 1n, fair);
      for (let i = 0n; i < l; i++) if (!pbit()) return true;
      return false;
    };
    return Number(no(1n, 1n, qB) && no(4n, 1n, withP(gamma)));
  }
  const e4 = () => eQuarter(fair);
  const b = (m - 1n) * (m - 1n);
  if (!no(b, 1n, () => true)) return 0;
  if (b && !no(2n * b, 1n, gammaCoin(2n, 1n, fair))) return 0;
  if (!no(4n * m, 1n, gamma)) return 0;
  if (!no(4n * (m - 1n), 1n, withP(e4))) return 0;
  if (!no(2n, 1n, () => e4() && pbit() && pbit())) return 0;
  if (!no(4n, 1n, withP(gamma))) return 0;
  const H = (2n*m > 3n) ? 2n*m : 3n;
  const xPower = j => {
    for (let l = 0n; l < j; l++) if (bern(1n, m, fair) && !pbit()) return false;
    return true;
  };
  let power = m*m*m, factorial = 6n;
  for (let j = 3n; j < H; j++) {
    if (!no(4n * power, factorial, () => e4() && xPower(j))) return 0;
    power *= m; factorial *= j + 1n;
  }
  return Number(no(8n * power, factorial, () => {
    const r = geom(fair);
    let num = 1n, den = 1n;
    for (let i = 1n; i <= r; i++) { num *= 2n * m; den *= H + i; }
    return bern(num, den, fair) && e4() && xPower(H + r);
  }));
}
if (typeof module !== 'undefined' && module.exports)
  module.exports = {pdFactory, bern, geom, uintBelow, eQuarter, poisOne, noMark, gammaCoin};
