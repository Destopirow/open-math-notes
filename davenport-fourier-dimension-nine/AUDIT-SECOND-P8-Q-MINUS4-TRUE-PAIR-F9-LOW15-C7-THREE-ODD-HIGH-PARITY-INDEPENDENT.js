// Standalone alternate finite census; no author source imported.
function build(){
const U=Array.from({length:16},(_,i)=>i), basal=[0,1,2,4,8], extras=U.filter(x=>!basal.includes(x)), masks={},pats=[];
let pop=x=>x.toString(2).replaceAll('0','').length;
function ht(H){let images=[],canon=65536,own=H.reduce((s,x)=>s|(1<<x),0);
for(let origin of H){
let dirs=H.map(x=>x^origin).filter(Boolean);
function trans(d,g){if(d===4){let I=Array(16);g.forEach((v,k)=>I[v^origin]=k);let a=H.reduce((s,x)=>s|1<<I[x],0);if(a<canon)canon=a;if(a===own)images.push(I);return;}for(let v of dirs)if(!g.includes(v))trans(d+1,g.concat(g.map(x=>x^v)));}
trans(0,[0]);
}return [canon,images];}
function one(H){let [key,auto]=ht(H);if(masks[key])return;masks[key]=true;
let W=H.slice().sort((x,y)=>x-y),perm=auto.map(T=>W.map(x=>W.indexOf(T[x])));
let a=[],p=[];
function fill(i,h,d,e){if(h>11||e>15||h+2*d>11)return;
if(i===W.length){if(h+2*d!==11||h<3||h>11)return;for(let u of perm){for(let j=0;j<W.length;j++){let v=5*a[u[j]]+p[u[j]]-5*a[j]-p[j];if(v<0)return;if(v>0)break;}} let A=U.map(()=>0),H=A.slice();W.forEach((x,j)=>{A[x]=a[j];H[x]=p[j]});pats.push({A,H,e,h});return;}
for(let k=0;k<=4;k++)for(let j=0;j+k<=4;j++)if(k+j>0){p[i]=k;a[i]=k+2*j;fill(i+1,h+k,d+j,e+(k%2?4-k:k));}}
fill(0,0,0,0);}
function go(i,H){one(H);if(H.length<8)for(let j=i;j<extras.length;j++)go(j+1,[...H,extras[j]]);}go(0,basal);return pats;}
function terminal(P){
const I=Array.from({length:16},(_,i)=>i),mod=x=>(x%3+3)%3,chi=I.map(u=>I.map(x=>(u&x).toString(2).replaceAll('0','').length%2?-1:1));
let Bs=[];function bt(i,n,b){if(i===16){if(!n)Bs.push(b.map((v,x)=>2*v+(x?0:3)));return;}for(let j=0;j<=Math.min(n,i?3:1);j++)bt(i+1,n-j,[...b,j]);}bt(0,2,[]);
let stats={};for(let {A,H,e,h} of P){
let Z=stats[h]??=[0,0,0,0,0];Z[0]++;
let supp=I.slice(1).filter(u=>mod(A.reduce((s,v,x)=>s+v*chi[u][x],0))),BUD=(15-e)/2,AC=I.map(x=>I.map(y=>A[x^y])),par=H.map(v=>v%2?4-v:v),spec=[];
function nrs(i,V){if(i===supp.length){let w=V.map(mod);if(w.reduce((s,v)=>s+mod(-v),0)<=10)spec.push(w);return;}for(let g of [1,-1])nrs(i+1,V.map((v,x)=>v+g*chi[supp[i]][x]));}
nrs(0,I.map(()=>2));
for(let B of Bs){let cap=AC.map((T,x)=>8+(3*par[x]-T.reduce((s,v,i)=>s+v*B[i],0))/2);
if(cap.some(v=>!Number.isInteger(v)))throw Error('noninteger physical cap');
for(let V of spec){let L=V.map((n,x)=>mod(B[x]-n)),m=L.reduce((a,b)=>a+b,0);if(m>8||(8-m)%3||L.some((n,x)=>n+B[x]>8))continue;
function fill(i,left){if(!left){let R=[],need=0;for(let x of I){let t=cap[x]-AC[x].reduce((s,w,y)=>s+w*L[y],0),j=Math.max(0,Math.ceil(-t/3));R.push(t+3*j);need+=j;}if(need>BUD)return;Z[1]++;
function test(i,n){if(!n){Z[2]++;if(R.reduce((a,b)=>a+b,0)!==24)throw Error('mass');const ok=R.filter(v=>v%2).length<=2;if(ok)Z[3]++;for(let x of I){let z=AC[x].reduce((s,w,y)=>s+w*R[y],0)+4*L[x]+2*B[x]-16;if(z<0||mod(z))return;}Z[4]++;if(ok)throw Error(JSON.stringify({A,B,H,L,R}));return;}
for(let j=i;j<16;j++){R[j]+=3;test(j,n-1);R[j]-=3;}}
test(0,BUD-need);return;}for(let j=i;j<16;j++)if(L[j]+B[j]<=5){L[j]+=3;fill(j,left-1);L[j]-=3;}}
fill(0,(8-m)/3);
}}
}return {B:Bs.length,stats};
}
console.log(JSON.stringify(terminal(build())));