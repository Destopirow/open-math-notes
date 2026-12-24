// Physical six-mode evaluation interpolation: rows 0,1,2,3,4,8.
let T=[[1,0,0,0,0,0],[0,1,0,0,0,0],[0,0,1,0,0,0],[0,0,0,1,0,0],[0,0,0,0,1,0],[0,0,-1,1,1,0],[0,-1,0,1,1,0],[-1,0,0,1,1,0],[0,0,0,0,0,1],[0,0,-1,1,0,1],[0,-1,0,1,0,1],[-1,0,0,1,0,1],[0,-1,-1,1,1,1],[-1,0,-1,1,1,1],[-1,-1,0,1,1,1],[-1,-1,-1,2,1,1]];
let par=x=>x.toString(2).replace(/0/g,"").length%2,rows=[0,1,2,3,4,8],modes=[0,1,2,4,8,15];
for(let x=0;x<16;x++)for(let t of modes){let z=T[x].reduce((s,v,i)=>s+v*(1-2*par(rows[i]&t)),0);if(z!==1-2*par(x&t))throw "interpolation";}
let o=[],counts=[];
for(let exc of [0,1]){let hist={},valid=0;function rec(v){if(v.length===6){let m=T.map((a,i)=>a.reduce((s,x,j)=>s+x*v[j],0)+(exc&&i===0?3:0));if(m.some(x=>Math.abs(x)>2||!Number.isInteger(x)))return;valid++;let k=m.filter(x=>Math.abs(x)===1).length+','+m.filter(x=>Math.abs(x)===2).length,p=m.reduce((s,x)=>s+(Math.abs(x)===1?x:0),0),q=m.reduce((s,x)=>s+(Math.abs(x)===2?x/2:0),0);if(!hist[k])hist[k]=new Set;hist[k].add(p+','+q);return}let off=exc&&v.length===0?3:0;for(let z=-2;z<=2;z++)rec(v.concat(z-off))}rec([]);o.push(Object.fromEntries(Object.entries(hist).map(([k,v])=>[k,[...v].map(x=>x.split(',').map(Number))])));counts.push(valid)}
let tab=Object.entries(o[0]).filter(([k,v])=>k!=="0,0").map(([k,v])=>({n:k.split(',').map(Number),vals:v})),exc=Object.entries(o[1]).map(([k,v])=>({n:k.split(',').map(Number),vals:v})),sol=[];
for(let E of exc){function dfs(i,a,b,L,h,g){if(a===15&&b<=14&&b%2===0){let q=(14-b)/2;if(h>=2&&g>=3-q)sol.push({E,L:L.slice(),q,h});}if(a>15||b>14||L.length>=7)return;for(let j=i;j<tab.length;j++){let S=tab[j],[x,y]=S.n;if(a+x>15||b+y>14)continue;dfs(j,a+x,b+y,L.concat(S),h+(x>0?1:0),g+(y>0?1:0))}}dfs(0,E.n[0],E.n[1],[],1,E.n[1]>0?1:0)}
let F=A=>Array.from({length:8},(_,t)=>A.reduce((s,x,i)=>s+x*(par(t&i)?-1:1),0)),all=[];
for(let inter of [0,1]){let A=inter?[2,2,0,0,0,0,0,0]:[1,1,1,1,0,0,0,0],TV=inter?[2,0,0,0,0,0,0,0]:[1,1,1,-1,0,0,0,0],AF=F(A),hist={placements:0,signed:0,valid:0,quotient:0},hits=[],P=Array(8).fill(0),Q=Array(8).fill(0),C=Array(8).fill(0),M=Array(8).fill(0);
for(let S of sol){if(S.h<2+inter)continue;let L=S.L,ar=[];for(let a=0;a<=1<<inter;a++){let k=(S.q+2*a-1)/3;if(Number.isInteger(k)&&k>=0&&k<=3)ar.push(a)}if(!ar.length)continue;C[0]=S.E.n[0];M[0]=S.E.n[1];
for(let [p,q] of S.E.vals){P[0]=p;Q[0]=q;
function dfs(i,mask){if(i===L.length){
 let span=new Set([0]);for(let x of (inter?[1]:[1,2]).concat(C.map((v,i)=>v?i:0)))if(!span.has(x))for(let y of [...span])span.add(x^y);
 if(span.size!==8)return;hist.placements++;
 for(let b=0;b<8;b++)for(let s of [-1,1]){
 if(!ar.some(a=>A[b]===0?a===0:a<=A[b]))continue;
 let ok=true;for(let t=0;t<8;t++){let z=4*s*(Q[t^b]+2*P[t^b]);for(let x=0;x<8;x++)z+=TV[x]*(P[t^x]+2*Q[t^x]);if(z!==3*TV[t]){ok=false;break}}
 hist.signed++;if(!ok)continue;hist.valid++;
 for(let Bp=0;Bp<8;Bp++){let BF=Array.from({length:8},(_,t)=>6*(1-2*par(b&t))+2*(1-2*par(Bp&t))),CF=F(C),spec=[],free=[],bad=false;
 for(let t=0;t<8;t++){let den=2*AF[t]+BF[t],rhs=(t?0:512)+3*AF[t]-(AF[t]+2*BF[t])*CF[t];if(!den){if(rhs){bad=true;break}free.push(t);spec[t]=0;}else{let z=rhs/den;if(!Number.isInteger(z)||z%2||Math.abs(z)>14){bad=true;break}spec[t]=z;}}
 if(bad)continue;let good=false;function check(i){if(i<free.length){for(let z=-14;z<=14;z+=2){spec[free[i]]=z;check(i+1);if(good)return}return}let D=F(spec).map(x=>x/8);if(D.every((x,i)=>Number.isInteger(x)&&x>=M[i]&&(x-M[i])%2===0))good=true}
 check(0);if(good){hist.quotient++;if(hits.length<10)hits.push({b,s,Bp,C:C.slice(),M:M.slice(),P:P.slice(),Q:Q.slice()});}
 }
 }return}
 for(let x=1;x<8;x++)if(!(mask>>x&1)){C[x]=L[i].n[0];M[x]=L[i].n[1];for(let [p,q] of L[i].vals){P[x]=p;Q[x]=q;dfs(i+1,mask|1<<x)}P[x]=Q[x]=C[x]=M[x]=0;}}
 dfs(0,1)}
C[0]=M[0]=P[0]=Q[0]=0;}all.push({inter,hist,hits});}
JSON.stringify({counts,local:o,all})