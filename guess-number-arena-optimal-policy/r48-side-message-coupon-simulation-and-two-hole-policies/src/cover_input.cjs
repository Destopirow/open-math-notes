const E=require('../inputs/native.cjs'),C=require('../inputs/names.json'),P=require('../inputs/old.json'),fs=require('fs');
for(let t of C)console.log(t,E.weight(t),E.obs(...P.slice(0,2),t));
