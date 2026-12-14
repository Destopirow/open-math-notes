"use strict";
const assert = require("node:assert/strict");

function templates(h, edges) {
  // All patterns from all root roles; vertices numbered 0,...,h-1.
  const patterns = [];
  for (let root = 0; root < h; ++root) {
    const rest = Array.from({length: h}, (_, i) => i).filter(i => i !== root);
    const inner = edges.filter(e => !e.includes(root)).map(e => e.map(v => rest.indexOf(v)));
    for (let a = 0; a < (1 << rest.length); ++a) {
      const colors = rest.map((_, i) => (a >> i) & 1);
      if (edges.some(e => e.includes(root) && !colors[rest.indexOf(e.find(v => v !== root))])) continue;
      patterns.push({inner, colors});
    }
  }
  function adj(x, y) {
    if (x === y) return x.loop;
    if (x.a && y.a) return true;
    if (!x.a && !y.a) return true;
    return Boolean(x.a ? (y.mask & (1 << x.bit)) : (x.mask & (1 << y.bit)));
  }
  function forbidden(nodes) {
    return patterns.some(({inner, colors}) => {
      const chosen = [];
      function maps(i) {
        if (i === colors.length) return true;
        for (const x of nodes) {
          if (x.a !== Boolean(colors[i])) continue;
          if (!inner.every(([v,w]) => {
            if (v === i && w < i) return adj(x, chosen[w]);
            if (w === i && v < i) return adj(x, chosen[v]);
            return true;
          })) continue;
          chosen[i] = x;
          if (maps(i + 1)) return true;
        }
        return false;
      }
      return maps(0);
    });
  }
  const found = [];
  for (let a = 0; a <= h - 2; ++a) {
    const nodes = Array.from({length: a}, (_, bit) => ({a:true, bit, loop:false}));
    function extend(mask) {
      if (forbidden(nodes)) return;
      if (mask === 1 << a) {
        if (nodes.length) found.push(nodes.slice());
        return;
      }
      extend(mask + 1);
      for (let j = 1; j <= h - 2; ++j) {
        nodes.push({a:false, mask, loop:false});
        extend(mask + 1);
      }
      nodes.length -= h - 2;
      nodes.push({a:false, mask, loop:true});
      extend(mask + 1);
      nodes.pop();
    }
    extend(0);
  }
  return found;
}

function cycle(n) {
  return Array.from({length:n}, (_, i) => [i,(i+1)%n]);
}
const data = [
  ["K2",2,[[0,1]],1],
  ["K3",3,cycle(3),11],
  ["C4",4,cycle(4),7],
  ["C5",5,cycle(5),14],
  ["K2 plus 1 isolate",3,[[0,1]],1],
  ["K2 plus 2 isolates",4,[[0,1]],1]
];
for (const [label,h,edges,expected] of data) {
  const found = templates(h,edges);
  assert.equal(found.length,expected,label);
  for (const T of found) {
    const A=T.filter(v=>v.a), neighbors=T.filter(v=>!v.a && v.mask);
    assert.ok(A.length <= 1);
    if (label.startsWith("K2")) assert.equal(A.length,0);
    if (label === "C4") assert.equal(neighbors.length,0);
    if (label === "C5") assert.ok(neighbors.length <= 1 && neighbors.every(v=>!v.loop));
  }
  console.log(label + ": " + found.length + " admissible templates");
}
