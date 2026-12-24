const fs=require('fs'),path=require('path');
function readData(){return [0,1,2,3].map(p=>{let m=JSON.parse(fs.readFileSync(path.join(__dirname,'P'+p+'-MANIFEST.json'),'utf8'));return JSON.parse(m.chunks.map(c=>fs.readFileSync(path.join(__dirname,c),'utf8')).join(''))})}
module.exports=readData;
