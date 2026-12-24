// Independent actual affine stabilizers from augmented relation-color automorphism.
function checkStabs(data,pilot){let directions=[];for(let a=1;a<256;a++)for(let b=a+1;b<256;b++)if((a^b)>b)directions.push([a,b]);if(directions.length!==10795)throw Error("direction count");
let all=[];
for(let B of data.B){let F=B.F,ker=[],span=[0],x=new Uint16Array(1<<14);for(let s=1;s<x.length;s++){let t=s&-s;x[s]=x[s^t]^(256+F[31-Math.clz32(t)]);if(!x[s]&&!span.includes(s)){ker.push(s);span.push(...span.map(y=>y^s))}}if(ker.length!==5)throw Error("rank");let colors=F.map((_,i)=>ker.reduce((s,v,j)=>s+((v>>i&1)<<j),0)),colorSet=new Set(colors);if(colorSet.size!==14||colorSet.has(0))throw Error("colors");let base=[],S=[0];for(let a of colors)if(!S.includes(a)){base.push(a);S.push(...S.map(x=>x^a))}if(base.length!==5)throw Error("basis");
let maps=[];function rec(i,L,R){if(i===5){let h=c=>R[L.indexOf(c)],perm=colors.map(c=>F[colors.indexOf(h(c))]),a=perm[F.indexOf(0)],linear=Array.from({length:8},(_,i)=>perm[F.indexOf(1<<i)]^a),act=Array.from({length:256},(_,x)=>linear.reduce((s,y,j)=>s^(x>>j&1?y:0),0));if(F.some((x,j)=>(act[x]^a)!==perm[j]))throw Error("physical");maps.push(act);return}
for(let z of colors)if(!R.includes(z)){let L2=L.map(x=>x^base[i]),R2=R.map(x=>x^z);if(L2.every((x,j)=>colorSet.has(x)===colorSet.has(R2[j])))rec(i+1,L.concat(L2),R.concat(R2))}}rec(0,[0],[0]);
let seen=new Set,orbit=0,sum=0;function key(a,b){let s=[a,b,a^b].sort((a,b)=>a-b);return s[0]*256+s[1]}
for(let [a,b] of directions){let k=key(a,b);if(seen.has(k))continue;orbit++;let O=new Set(maps.map(t=>key(t[a],t[b])));sum+=O.size;for(let u of O){if(seen.has(u))throw Error("overlap");seen.add(u)}}
if(sum!==10795||maps.length!==pilot.stab.find(x=>x.i===B.i).n||orbit!==pilot.orbits.find(x=>x.i===B.i).n)throw Error("orbit mismatch");all.push({i:B.i,stab:maps.length,orbits:orbit,total:sum})}return all
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),path=require("path"),read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8"));console.log(JSON.stringify(checkStabs(read("B14-INPUTS.json"),read("AUTHOR-PILOT.json")),null,2))}
