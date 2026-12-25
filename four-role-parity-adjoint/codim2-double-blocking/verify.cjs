// node verify.cjs. No libraries or search cutoffs. The 176 input parents are the previously audited rank-eight atlas.
function rel(v){let piv=[],R=[];for(let j=0;j<v.length;j++){let z=256|v[j],m=1<<j;while(z){let t=31-Math.clz32(z);if(!piv[t]){piv[t]=[z,m];break}m^=piv[t][1];z^=piv[t][0]}if(!z)R.push(m)}return v.map((_,j)=>R.reduce((s,r,k)=>s+((r>>j&1)<<k),0))}
function canon(n){let N=n.length,col=n.map((c,i)=>i===0?100:c);for(let s=0;s<5;s++){let key=col.map((c,i)=>{let z=[];for(let j=0;j<N;j++){let a=col[j],b=col[i^j];if(a>b)[a,b]=[b,a];z.push(a*128+b)}return String(c).padStart(3,'0')+':'+z.sort((a,b)=>a-b).join(',')});let D=[...new Set(key)].sort(),nx=key.map(t=>D.indexOf(t));if(new Set(col).size===D.length){col=nx;break}col=nx}
 let best=null,maps=[];function rec(M){if(M.length===N){let s=M.map(i=>String.fromCharCode(65+n[i])).join('');if(best===null||s<best){best=s;maps=[]}if(s===best)maps.push(M);return}let max=-1;for(let j=1;j<N;j++)if(n[j]&&!M.includes(j))max=Math.max(max,col[j]);for(let j=1;j<N;j++)if(col[j]===max&&n[j]&&!M.includes(j))rec([...M,...M.map(x=>x^j)])}rec([0]);return {key:best,maps}}
function dot(k,x){let z=k&x;z^=z>>4;z^=z>>2;return (z^(z>>1))&1}
function fw(s){for(let j=1;j<s.length;j*=2)for(let x=0;x<s.length;x+=2*j)for(let y=0;y<j;y++){let a=s[x+y],b=s[x+y+j];s[x+y]=a+b;s[x+y+j]=a-b}}
function pointOrder(o){let p=o.v.map((x,i)=>[o.b[i],x]).sort((a,b)=>a[0]-b[0]);let orig=p[0][1],map=new Map([[0,0]]),span=[0];return p.map(([_,x])=>{x^=orig;if(!map.has(x)){let n=span.length;for(let i=0;i<n;i++){span.push(span[i]^x);map.set(span[i]^x,n+i)}}return map.get(x)})}
function marks(n,q){let S=canon(n).maps;let M=S[0],inv=[];M.forEach((x,i)=>inv[x]=i);let stab=S.map(m=>m.map(x=>inv[x])); // n already canonical; adjust canonical maps by postcomposition
 stab=S.map(f=>inv.map(i=>f[i])); // original label x -> f(M^-1(x))
 let ret=[],seen=new Set();function go(j,l,m){if(j===n.length){if(l)return;let k=m.join(',');if(!seen.has(k)){ret.push(m);for(let f of stab)seen.add(f.map(i=>m[i]).join(','))}return}for(let s=0;s<=Math.min(l,n[j]);s++)go(j+1,l-s,[...m,s])}go(0,q,[]);return ret}
function imask(n,m){let p=0,j=0;for(let k=0;k<n.length;k++){p|=((1<<m[k])-1)<<j;j+=n[k]}return p}function affirm(x){if(!x)throw Error('certificate failure')}
function rk(xs){let p=[];for(let x of xs){while(x){let k=31-Math.clz32(x);if(!p[k]){p[k]=x;break}x^=p[k]}}return p.filter(Boolean).length}
function cover(A){let R=new Map(),chk=new Map(),seen=new Set(),cnt=0;
 for(let [i,[n,v]] of A.geometries.entries()){affirm(n.length===32&&n.reduce((a,x)=>a+x,0)===13&&v.length===13&&new Set(v).size===13&&v.every(x=>Number.isInteger(x)&&x>=0&&x<128)&&rk(v.map(x=>x^v[0]))===7);let b=n.flatMap((s,i)=>Array(s).fill(i));
 for(let k=1;k<32;k++){let s=0,w=0;for(let j=0;j<13;j++)if(dot(k,b[j])){s^=v[j];w++}affirm(s===0&&w%2===0&&w>=4)}let key=canon(n).key;affirm(!R.has(key));R.set(key,i)}
 for(let v of A.parent13){affirm(v.length===13&&rk(v.map(x=>x^v[0]))===8);for(let a=1;a<256;a++){let t=v.map(x=>Math.min(x,x^a));if(new Set(t).size<13)continue;cnt++;let b=rel(t),n=Array(32).fill(0);b.forEach(x=>n[x]++);let tag=n.join(',');if(!chk.has(tag))chk.set(tag,R.get(canon(n).key));let idx=chk.get(tag);affirm(idx!==undefined);seen.add(idx)}}
 affirm(seen.size===R.size);return {sourceShapes:A.parent13.length,projections:cnt,rawLabels:chk.size,rank7Geometry:seen.size}}
function roleBank(){let order=[1,10,4,7],out={};for(let tot of [19,22])for(let b of [1,4,7,10])for(let c of [1,4,7,10])for(let d of [1,4,7,10,13])if(1+b+c+d===tot&&order.indexOf(b)<=order.indexOf(c))(out[b]??=[]).push([c,d]);return out}
function residueCount(v,m){let a=new Int8Array(128);for(let i=0;i<13;i++)for(let j=0;j<i;j++)a[v[i]^v[j]]+=((m>>i^m>>j)&1)?-1:1;let t=[0,0,0];for(let x=1;x<128;x++)t[(a[x]%3+3)%3]++;return t}
function cap(p,n,x,y){let sp=(p*(p-1)+n*(n-1))/2,op=p*n;return x+2*y<=sp+2*op&&2*x+y<=2*sp+op}
function psi(k,x){return 1-2*dot(k,x)}
function checkChart(t,m,c,d,k,stats){let a=k&127,b=k>>7;affirm(a>=1&&a<b&&b<(a^b)&&b<128);let B=[];for(let x=1;x<128;x++)if(!dot(a,x)&&!dot(b,x)&&rk([...B,x])>B.length)B.push(x);affirm(B.length===5);
 let v=t.map(x=>B.reduce((z,k,i)=>z+(dot(x,k)<<i),0)),pos=[],neg=[];for(let i=0;i<13;i++)(m>>i&1?pos:neg).push(v[i]);
 let bh=Array.from({length:32},(_,k)=>v.reduce((z,x,i)=>z+psi(k,x)*((m>>i&1)?1:-1),0));affirm((bh[0]%3+3)%3===1);
 let S=[],free=[],base=[];for(let i=1;i<32;i++)if(bh[i]%3){S.push(i);if(rk([...base,i])>base.length)base.push(i);else free.push(i)}
 // Use coefficients -Chat to absorb the size-32 inverse factor; true Chat(0)=1.
 let bits=2**free.length,rf=free.map(k=>Array.from({length:32},(_,i)=>psi(k,i))),sign=k=>((bh[k]%3+3)%3===1?-1:1);
 let F=Int16Array.from({length:32},(_,i)=>S.reduce((z,k)=>z+psi(k,i),-1)),G=Int16Array.from({length:32},(_,i)=>S.reduce((z,k)=>z+sign(k)*psi(k,i),0));
 let CP=new Uint8Array(32),CN=new Uint8Array(32),DP=new Uint8Array(32),DN=new Uint8Array(32),X=new Int8Array(32),Y=new Int8Array(32);stats.charts++;stats.phases+=bits;
 function mx(list,E){let best=0;for(let a=0;a<32;a++){let v=0;for(let z of list)v+=E[z^a]>0;best=Math.max(best,v)}return best}
 for(let j=0;j<bits;j++){
 if(j){let i=31-Math.clz32(j&-j),sg=(j^(j>>1))>>i&1?-2:2;for(let x=0;x<32;x++){F[x]+=sg*rf[i][x];G[x]+=sg*sign(free[i])*rf[i][x]}}
 let pc=0,nc=0,pd=0,nd=0;for(let x=0;x<32;x++){let u=(F[x]%3+3)%3,v=(G[x]%3+3)%3;pc+=(CP[x]=Number(u===1));nc+=(CN[x]=Number(u===2));pd+=(DP[x]=Number(v===1));nd+=(DN[x]=Number(v===2))}
 if(pc+nc>13||pd+nd>14)continue;stats.bothSupportPass++;
 let g=(13+c-2*pc-nc)/3,h=(26-c-pc-2*nc)/3,z=(14+d-2*pd-nd)/3,w=(28-d-pd-2*nd)/3;affirm([g,h,z,w].every(Number.isInteger));if(Math.min(g,h,z,w)<0)continue;stats.bothColorPass++;
 let sx=0,sy=0;for(let x=0;x<32;x++){let f=DP[x]+2*DN[x],g=CP[x]+2*CN[x];for(let v of pos){f+=CP[x^v]+2*CN[x^v];g+=DP[x^v]+2*DN[x^v]}for(let v of neg){f+=2*CP[x^v]+CN[x^v];g+=2*DP[x^v]+DN[x^v]}affirm((8-f)%3===0&&(8-g)%3===0);
 X[x]=Math.max(0,(8-f)/3);Y[x]=Math.max(0,(8-g)/3);sx+=X[x];sy+=Y[x]}
 if(sx>g*neg.length+h*pos.length+w||sy>z*neg.length+w*pos.length+h){stats.mass++;stats.final.push({v,mask:m,c,d,gray:(j^(j>>1)),sx,capX:g*neg.length+h*pos.length+w,sy,capY:z*neg.length+w*pos.length+h,g,h,z,w});continue}
 affirm(sx>g*mx(neg,X)+h*mx(pos,X)+w||sy>z*mx(neg,Y)+w*mx(pos,Y)+h);stats.registered++}}
function solve(A,C){let census=cover(A),roles=roleBank(),manifest=new Map();for(let [idx,m,c,d,k] of C){let key=[idx,m,c,d].join('/');affirm(!manifest.has(key));manifest.set(key,k)}
 let out={};for(let q of [1,4,7,10]){let row={marks:0,oriented:0,correlationPass:0,charts:0,phases:0,bothSupportPass:0,bothColorPass:0,mass:0,registered:0,final:[]};
 for(let [idx,[n,t]] of A.geometries.entries()){for(let m of marks(n,q)){let mask=imask(n,m),[a,b,e]=residueCount(t,mask);row.marks++;
 for(let [c,d] of roles[q]){row.oriented++;if(!cap(c,13-c,b,e)||!cap(d,14-d,e,a))continue;row.correlationPass++;let key=[idx,mask,c,d].join('/'),k=manifest.get(key);affirm(k!==undefined);checkChart(t,mask,c,d,k,row);manifest.delete(key)}}}out[q]=row}affirm(manifest.size===0);return {census,roles,out}}

const fs=require('fs'),path=require('path');function read(f){return JSON.parse(fs.readFileSync(path.join(__dirname,f),'utf8'))}console.log(JSON.stringify(solve(read('atlas.json'),read('witnesses.json')),null,2));
