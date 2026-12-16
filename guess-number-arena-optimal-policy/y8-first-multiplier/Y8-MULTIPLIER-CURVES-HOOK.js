'use strict';
// The first file must be the team's pinned public mathematical verifier, not an entrant.
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict');
const [file,table]=process.argv.slice(2),source=fs.readFileSync(file,'utf8'),T=JSON.parse(fs.readFileSync(table,'utf8'));
const pinBytes=Buffer.from(source,'utf8');
A.equal(require('node:crypto').createHash('sha1').update('blob '+pinBytes.length+'\0').update(pinBytes).digest('hex'),'a116ad3681604c4b0077ad7cbc5e6accfdb08a10','Use only the pinned prior mathematical verifier.');
const marker='const bounds=[]';A.equal(source.split(marker).length,2);
const patch='const tails=[[Array.from';A.equal(source.split(patch).length,2);
const code=source.split(marker)[0].replace(patch,'R=R.map((x,j)=>Math.min(x,('+JSON.stringify(T)+')[k][a-1][j]));\n '+patch);
const ext=`
 const k=8,m=8,p=100000,M=1<<8,ns=[120960,161280];
 const out=[];
 for(let a=1;a<=9;a++){
   let d=1+(a===m),h=allHull(k,m,p,M|1<<a,d),seg=[];
   for(let i=1;i<h.length;i++){let [u,x]=h[i-1],[v,y]=h[i];if(y<=x)break;let w=B(v-u);seg.push([v-u,Number((y-x+w-1n)/w)]);}
   out.push({a,d,seg,sh:descriptors(k,a)});
 }
 ({k,m,p,M,ns,out});
`;
const result=vm.runInNewContext(code+ext,{});console.log(JSON.stringify(result));
