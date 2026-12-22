// Self-authored direct nonnegative integer macros and small genuine stencil coproofs; no author source.
function rank5(){
const q=[0,1,2,3], cv=(a,b,x)=>a[0]*b[x]+a[1]*b[x^1]+a[2]*b[x^2]+a[3]*b[x^3], conv=(a,b)=>q.map(x=>cv(a,b,x));
function comp(n){let out=[];for(let a=0;a<=n;a++)for(let b=0;b<=n-a;b++)for(let c=0;c<=n-a-b;c++)out.push([a,b,c,n-a-b-c]);return out;}
let rawA=comp(11).filter(a=>a[0]%2&&!a.includes(1)&&a.filter(Boolean).length>=2), Ls=comp(6), Us=comp(13),out=[];
for(let b of [0,2]){let G=q.map(x=>+(x===0)+ +(x===b)),GG=conv(G,G),t=[0,0,0,0],hist={};
for(let A of rawA){let S=new Set(q.filter(x=>x&&(A[x]||x===b)));if(S.size<2)continue;
let AA=conv(A,A),AG=conv(A,G);
for(let L of Ls){let low0=conv(A,L).map((v,x)=>2*v+9*A[x]-64), GL=conv(G,L),LL=conv(L,L);
for(let U of Us){let E=[];let ok=true;
for(let x of q){let u=low0[x]+2*(U[x]+U[x^b]);if(u<0||u%3){ok=false;break;}E.push(u/3);}if(!ok)continue;if(E.reduce((a,b)=>a+b,0)!==9||E.some((v,x)=>(v-A[x])%2))throw Error('wrong low budget');t[0]++;
if(!q.every(x=>{let v=cv(L,U,x)+18*U[x]+AG[x]-64;return v>=0&&v%3===0;}))continue;t[1]++;
if(!q.every(x=>{let v=LL[x]+cv(U,U,x)+36*L[x]+AA[x]+GG[x]+(x?0:44)-128;return v>=0&&v%6===0;}))continue;t[2]++;
if(!q.every(x=>{let v=2*cv(A,U,x)+2*GL[x]+9*G[x]-64;return v>=0&&v%3===0;}))continue;t[3]++;
let z=A.map((v,x)=>[v,E[x]]).filter(x=>x[0]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let k=JSON.stringify(z);hist[k]=(hist[k]??0)+1;
if(!z.some(([v,e])=>(v===3&&e===1)||(v===4&&e===2)))throw Error('no physical obstruction');
}}}
out.push({b,t,hist});}return out;}
function rank6(){
let V=[0,1,2,4,8],S=Array.from({length:16},(_,i)=>V.reduce((a,x)=>a^(1<<(x^i)),0)),cnt={};
for(let i=1;i<16;i++)for(let j=i+1;j<16;j++){let v=(S[0]^S[i]^S[j]).toString(2).replaceAll('0','').length;cnt[v]=(cnt[v]??0)+1;}
let final=[];for(let b of [0,1])for(let l=0;l<=6;l++)for(let u=0;u<=13;u++){let GU=b?[13,13]:[2*u,2*(13-u)];if(GU[0]!==16-7*l||GU[1]!==10+7*l)continue;let x=l*u+(6-l)*(13-u)+18*u+(b?11:18)-128;final.push({b,l,u,x});}
return {trueFiveSimplexThreeTranslateHistogram:cnt,final};}
console.log(JSON.stringify({rank5:rank5(),rank6:rank6()}));