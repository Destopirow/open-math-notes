'use strict';
// Only decode the author's chart-index order, not the mathematical outcomes.
const fs=require('fs');
const prefix=fs.readFileSync('verify.cjs','utf8').split("const fs=require('fs')")[0];
eval(prefix+"const A=[7,8].flatMap(atlas);console.log(JSON.stringify(A.map(g=>({r:g.r,V:g.V,M:marks(g,[1,2,4,5]).map(m=>[m.mask,...gauge(g.V,m.mask)]),X:classify(g,marks(g,[1,2,4,5]))}))));");
