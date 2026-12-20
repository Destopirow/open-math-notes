const D="03456789", memo=new Map,P=new Map;
function choices(A){let t=new Map;for(let i=0;i<8;i++){let x=A[i];if(!t.has(x))t.set(x,[]);if(t.get(x).length<2)t.get(x).push(D[i]);}return [...t.values()].flat().concat("1","2");}
function cut(A,e,a,b){let C=new Map;function add(i,j,x,y){let r=(x===a?2:0)+(y===b?1:0);if(!C.has(r))C.set(r,[Array(8).fill(0),0]);let c=C.get(r);if(i<0)c[1]=1;else c[0][i]|=1<<j;}
for(let i=0;i<8;i++){let d=D[i],m=A[i];if(m&1)add(i,0,d,"");if(m&2)add(i,1,d,"1");if(m&4)add(i,2,"1",d);}if(e)add(-1,0,"2","");return C;}
function mass(A,e){let x=8*e,n=e;for(let m of A){x+=(m&1?8:0)+(m&2?1:0)+(m&4?1:0);n+=(m?1:0);}return [x,e||A.some(m=>m&1)?8:n?1:0];}
function V(A,e,h){A=[...A].sort((a,b)=>a-b);let key=A.join("")+e+":"+h;if(memo.has(key))return memo.get(key);let [w,c]=mass(A,e),b=9-h;let v=Math.max(0,(b+1)*c-w),q=null;if(h<7&&w>c){let L=choices(A);for(let a of L)for(let f of L){let C=cut(A,e,a,f);if(C.size<2)continue;let z=0;for(let [B,f]of C.values())z+=V(B,f,h+1)[0];if(z>v){v=z;q=[a,f];}}}let x=[v,q];memo.set(key,x);return x;}
function compile(A,e,h){let I=[...A.keys()].sort((a,b)=>A[a]-A[b]||a-b);let [v,q]=V(A,e,h);
if(!q){let a=[];for(let i=0;i<8;i++){if(A[i]&1)a.push(D[i]);if(A[i]&2)a.push(D[i]+"1");if(A[i]&4)a.push("1"+D[i]);}if(e)a.push("2");a.sort((a,b)=>a.length-b.length||a.localeCompare(b));return v?{g:a[0]}:{z:true};}
q=q.map(d=>D.includes(d)?D[I[D.indexOf(d)]]:d);let C={};for(let [r,[B,f]] of cut(A,e,...q))C[r]=compile(B,f,h+1);return {w:q.join("").padEnd(2+h,"0"),C};}
const A=Array(8).fill(7), K=compile(A,1,0);let sc=0,stats=[0,0,0];for(let t of ["2",...[...D].flatMap(d=>[d,d+"1","1"+d])]){let n=K,b=9,h=0;while(n.w){if(n.w.length!==2+h)throw Error("fee");let r=(t[0]===n.w[0]?2:0)+(t[1]===n.w[1]?1:0);n=n.C[r];b--;h++;}
let w=t.length===1?8:1;if(n.z)stats[2]++;else if(n.g===t){sc+=b*w;stats[0]++;}else{stats[1]++;sc-=w;}}
if(sc!==V(A,1,0)[0])throw Error("bad replay");console.log(sc,stats,memo.size,K);
