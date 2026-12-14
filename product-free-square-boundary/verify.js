"use strict";
const assert = require("node:assert/strict");
const N=24;

// Walk through subsets in increasing order of their largest element.
// 'bad' holds products of arity at least two; 'eligible' holds the
// factors that can be multiplied by the next, previously unseen element.
function census(mode) {
  const maxCounts=Array(N+1).fill(0);
  maxCounts[0]=1;
  function walk(next,bad,eligible) {
    for(let x=next;x<=N;x++) {
      if(bad & (1<<x)) continue;
      let extra=0;
      const cutoff=Math.floor(N/x);
      let factors=eligible & ((1<<(cutoff+1))-1);
      while(factors) {
        const bit=factors&-factors;
        const y=31-Math.clz32(bit);
        extra |= 1<<(x*y);
        factors ^= bit;
      }
      if(mode==="strong" && x*x<=N) extra |= 1<<(x*x);
      maxCounts[x]++;
      walk(x+1,bad|extra,eligible|(1<<x)|(mode==="distinct-arities"?extra:0));
    }
  }
  walk(2,0,0);
  // A set containing 1 is legal only as the singleton in either
  // distinct-factor convention.
  if(mode!=="strong") maxCounts[1]++;
  for(let n=1;n<=N;n++) maxCounts[n]+=maxCounts[n-1];
  return maxCounts;
}

const strong=census("strong"), distinct=census("distinct-arities");
const distinctPairs=census("distinct-pairs");
assert.deepEqual(strong,[1,1,2,4,6,12,22,44,88,136,252,504,896,1792,
  3392,6352,9720,19440,35664,71328,129952,247232,477664,955328,1700416]);
assert.deepEqual(distinct,[1,2,3,5,9,17,29,57,101,201,365,729,1233,2465,
  4593,8297,15921,31841,55953,111905,195713,362337,697361,1394721,2334113]);
assert.equal(distinctPairs[24],2344193);
assert.deepEqual(distinctPairs.slice(0,24),distinct.slice(0,24));
console.log("PASS: A326489 and A326117 agree for 0 <= N <= 24.");
console.log("At N=24, strong / all distinct arities / distinct pairs: "+
  [strong[24],distinct[24],distinctPairs[24]].join(" / "));
