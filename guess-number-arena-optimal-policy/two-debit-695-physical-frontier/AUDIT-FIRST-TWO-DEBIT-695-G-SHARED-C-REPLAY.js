// Local inputs: the four published TEAM MATHEMATICS blobs and the independent body from this audit.
const fs=require("node:fs"),[engine,...args]=process.argv.slice(2),[s0,s1,s2,independent]=args;
const raw=fs.readFileSync(engine,"utf8"),start=raw.indexOf("function makeEngine"),end=raw.lastIndexOf("for(let m of [3,4,5,6,7])");
const body=raw.slice(start,end).replace("makeEngine(getSkylines())","makeEngine(sky)");
if(start<0||end<start||!body.includes("function meet")||/\brequire\s*\(/.test(body))throw Error("clean engine slice");
const out=new Function("sky",body+"\n"+fs.readFileSync(independent,"utf8"))([s0,s1,s2].flatMap(p=>JSON.parse(fs.readFileSync(p,"utf8"))));
for(const [i,row] of out.entries())if(row.maxNow!==["21318993185230","21318397185244"][i]||row.by.length!==720)throw Error("scope");
console.log(JSON.stringify(out));
