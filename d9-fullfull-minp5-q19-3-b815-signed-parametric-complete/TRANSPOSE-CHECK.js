// Generic parametric signed-perturbation spectral transposition on F2^8.
const parity=Array.from({length:256},(_,x)=>{let p=0;while(x){x&=x-1;p^=1}return p});
const charMask=Array.from({length:256},(_,k)=>Array.from({length:2},(_,v)=>{let m=new Uint32Array(8);for(let x=0;x<256;x++)if(parity[k&x]===v)m[x>>5]|=1<<(x&31);return m}));
function splitData(F,D){
let staticZ=[],variable=[],forbidden=new Uint8Array(256);
for(let x=0;x<256;x++)if(D.some(d=>F.includes(x^d)))forbidden[x]=1;
for(let k=0;k<256;k++){if(!k){staticZ.push(k);continue}let f=F.reduce((s,x)=>s+1-2*parity[k&x],0)%3,d=D.reduce((s,x)=>s+1-2*parity[k&x],0)%3;
if(d===0&&f===0)staticZ.push(k);else if(d&&f){variable.push({k,v:(f-d)%3===0?0:1})}}
return {staticZ,variable,forbidden}
}
// On each actual spectral restriction slice, count selected zero frequencies over all translations.
// static≥2 means neither empty nor singleton. Else use exact bitset truncated count automaton.
function slice01(data,map,dim){let n=1<<dim,z=Array.from({length:n},()=>0),V=Array.from({length:n},()=>[]),S=Array.from({length:n},()=>[]);for(let k of data.staticZ){z[map[k]]++;S[map[k]].push(k)}for(let e of data.variable)V[map[e.k]].push(e);let empty=new Uint32Array(8),single=new Uint32Array(8);for(let i=0;i<n;i++)if(z[i]<2){let e0=new Uint32Array(8).fill(z[i]?0:0xffffffff),e1=new Uint32Array(8).fill(z[i]?0xffffffff:0);for(let e of V[i]){let M=charMask[e.k][e.v];for(let j=0;j<8;j++){e1[j]=(e1[j]&~M[j])|(e0[j]&M[j]);e0[j]&=~M[j]}}for(let j=0;j<8;j++){empty[j]|=e0[j];single[j]|=e1[j]}}return {empty,single,S,V}}
function rankInsert(R,x){while(x){let j=31-Math.clz32(x);if(R[j])x^=R[j];else{R[j]=x;return 1}}return 0}
function rankGate(row,x,need){let R=new Uint8Array(8),r=0;for(let i=0;i<row.S.length;i++){let v=row.S[i].slice();for(let e of row.V[i])if(parity[e.k&x]===e.v)v.push(e.k);if(v.length===2||v.length===3){for(let j=1;j<v.length;j++)r+=rankInsert(R,v[0]^v[j])}if(v.length===4)r+=rankInsert(R,v.reduce((s,t)=>s^t,0));if(r>=need)return true}return false}
function openMask(data){let m=new Uint32Array(8);for(let x=0;x<256;x++)if(!data.forbidden[x])m[x>>5]|=1<<(x&31);return m}
function applyGate(data,open,map,dim,needRank){let row=slice01(data,map,dim),pass=[];for(let j=0;j<8;j++){let m=open[j]&(dim===3?row.single[j]:(row.empty[j]&row.single[j]));while(m){let b=m&-m,k=31-Math.clz32(b),x=32*j+k;pass.push([x,dim===3?0:1]);open[j]&=~b;m^=b}}
if(dim===4&&needRank){for(let j=0;j<8;j++){let m=open[j]&row.empty[j];while(m){let b=m&-m,k=31-Math.clz32(b),x=32*j+k;m^=b;if(rankGate(row,x,needRank)){open[j]&=~b;pass.push([x,2])}}}}return pass}
