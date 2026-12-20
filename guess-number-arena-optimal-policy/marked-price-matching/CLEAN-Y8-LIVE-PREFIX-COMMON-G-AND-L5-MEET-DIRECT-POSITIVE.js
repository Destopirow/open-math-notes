const R=Number(process.argv[2]??2);const root=[4,0,0,0,0,0,1,0,2,1],words=[['55',1],['442',1],['4422',1],['44222',1],['444555',3]];
function mat(q,a,k){
 let F=[1];for(let z=1;z<=9;z++)F.push(F[z-1]*z);
 const C=Array(1024).fill(0);
 for(let S=0;S<1024;S++){if(S>>k&1)continue;let d=0,f=0;for(let M=S;M;M&=M-1){d++;f+=root[31-Math.clz32(M&-M)];}if(d!==k||f!==R)continue;
 for(let A=S;;A=(A-1)&S){let n=0;for(let p=A;p;p&=p-1)n++;C[A]+=F[k-n];if(!A)break;}}
 let l=Math.min(q.length,k),x=Math.min(l,a),y=l-x,e=Array.from({length:x+1},()=>Array(y+1).fill(0));
 for(let S=0;S<1<<l;S++){let M=0,h=0,t=0,ok=true;for(let j=0;j<l;j++)if(S>>j&1){let b=1<<Number(q[j]);if(M&b){ok=false;break;}M|=b;if(j<a)h++;else t++;}if(ok)e[h][t]+=C[M];}
 let bin=(n,k)=>F[n]/(F[k]*F[n-k]),o={};
 for(let i=0;i<=x;i++)for(let j=0;j<=y;j++){let v=0;for(let u=i;u<=x;u++)for(let w=j;w<=y;w++)v+=(-1)**(u-i+w-j)*bin(u,i)*bin(w,j)*e[u][w];if(v)o[i+','+j]=v;}
 return o;
}
let scan=0,tot=0;const actual=words.map(()=>Array.from({length:10},()=>({})));
function gen(M,k,t){if(t.length===k){scan++;if(t.reduce((z,x)=>z+root[x],0)!==R)return;tot++;for(let j=0;j<words.length;j++){let [q,a]=words[j],z=[0,0];for(let i=0;i<q.length;i++)if(Number(q[i])===t[i])z[+(i>=a)]++;actual[j][k][z.join()]=(actual[j][k][z.join()]??0)+1;}return;}for(let z=0;z<10;z++)if(!(M>>z&1))gen(M|1<<z,k,[...t,z]);}
for(let k=0;k<10;k++)gen(1<<k,k,[]);
for(let j=0;j<words.length;j++)for(let k=0;k<10;k++){let E=mat(...words[j],k);if([...new Set(Object.keys(E).concat(Object.keys(actual[j][k])))].some(x=>E[x]!==actual[j][k][x]))throw Error('mismatch');}
console.log(JSON.stringify({R,scan,tot,words,shapes:actual.map(z=>z.map(x=>Object.keys(x).length))}));