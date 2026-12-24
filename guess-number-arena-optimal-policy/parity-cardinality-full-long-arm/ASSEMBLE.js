const fs=require('fs');
function assemble(dir=__dirname){const read=n=>fs.readFileSync(dir+'/'+n,'utf8'),tree=JSON.parse(read('SHORT-TREES.json'));for(let p=1;p<=4;p++){const man=JSON.parse(read('P'+p+'-MANIFEST.json')),r=JSON.parse(man.chunks.map(read).join(''));if(r.p!==p)throw Error('wrong part');for(const [type,b] of Object.entries(r.base))tree.baseline.ch[3].ch[type==='1'?8:0].ch[p]=b;for(const [l,m]of Object.entries(r.mixed))tree.mixed.ch[3].ch[l].ch[p]=m;}return tree;}
module.exports=assemble;if(require.main===module)console.log(JSON.stringify(assemble()));
