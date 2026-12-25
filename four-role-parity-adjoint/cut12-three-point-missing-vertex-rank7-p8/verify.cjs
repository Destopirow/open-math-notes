// node verify.cjs (standard library only). No preloaded gate, old lookup table or instance solver.
const P=8,Q=4,C=3,D=11, SIZE=128, DEF=4;
const choose2=n=>n*(n-1)/2;
function census(){
  const opt={0:[],1:[],2:[],3:[],4:[]};
  for(let k=1;k<=DEF;k++)for(let x=0;x<=C;x++)for(let y=0;y<=Q;y++)
    for(let u=0;u<=P-x;u++){
      const v=(2+3*k-x-y-2*u)/2;
      if(!Number.isInteger(v)||v<0||x+v>C||y+v>Q||y+u>D)continue;
      opt[k].push([k,x,y,u,v]);
    }
  const stats={positiveTypes:Object.fromEntries([1,2,3,4].map(k=>[k,opt[k].length])),multisets:0,basic:0,switch:0},all=[];
  const rows=Object.values(opt).flat(); // all are positive k
  function take(start,left,chosen){
    if(left){for(let q=start;q<rows.length;q++){const k=rows[q][0];if(k<=left)take(q,left-k,[...chosen,rows[q]])}return}
    stats.multisets++;
    let rem=[P*C,Q*D,P*D,Q*C],g=0,cx=0,cy=0;
    for(const [k,x,y,u,v] of chosen){
      [x,y,u,v].forEach((t,i)=>rem[i]-=t);
      g+=u*v-x*y;cx+=u*v+(k%2)*x;cy+=u*v+(k%2)*y;
    }
    if(cx<P||cy<Q)return;
    const zeros=[(rem[0]-g)/2,(rem[1]-g)/2,g,rem[2],rem[3]];
    if(zeros.some(n=>n<0||!Number.isInteger(n))||zeros.reduce((s,n)=>s+n,chosen.length)!==SIZE)return;
    const h=chosen.map(z=>[1,...z.slice(1)]).concat(zeros.map((n,j)=>[n,...[[2,0,0,0],[0,2,0,0],[1,1,0,0],[0,0,1,0],[0,0,0,1]][j]]));
    let T=Array(8).fill(0), cap=[0,0];
    for(const [n,x,y,u,v] of h){
      [choose2(x),choose2(y),choose2(u),choose2(v),x*u,x*v,y*u,y*v].forEach((t,i)=>T[i]+=n*t);
      cap[0]+=n*Math.min(x,u);cap[1]+=n*Math.min(y,u);
    }
    if(T.some(z=>z%2))return;
    stats.basic++;
    const pass=h.every(([n,x,y,u,v])=>n===0||
      (x*u<=cap[0]-Math.min(x,u)&&y*u<=cap[1]-Math.min(y,u)));
    if(pass)stats.switch++;
    all.push({positive:chosen,zero:zeros,pass});
  }
  take(0,DEF,[]);return {stats,all}
}
function rank(rows){let piv=[];for(let z of rows){while(z){const i=31-Math.clz32(z);if(!piv[i]){piv[i]=z;break}z^=piv[i]}}return piv.filter(Boolean).length}
function chi(k,x){let p=0;for(let y=k&x;y;y&=y-1)p^=1;return 1-2*p}
function hat(k,rows){return rows.reduce((s,x)=>s+chi(k,x),0)}
// Redundant direct check of the block obstruction. Only frequencies trivial on the A affine differences.
function fail(a,b,h){for(let k=1;k<32;k++){
  const aa=hat(k,a),bb=hat(k,b),ee=hat(k,h);
  if(aa!==4)continue;
  const den=4*aa+bb,num=3*ee-6*(aa+bb);
  if(num%den)return true;
}return false}
function characters(){
  let I=[],II=[];
  for(const a of [[0,1,2,3],[0,1,2,4]]){
    let r=[0,0];
    for(let i=0;i<32;i++)for(let j=0;j<32;j++)for(let l=j+1;l<32;l++){
      if(i===j||i===l)continue;
      const b=[i,i,j,l];if(rank([...a,...b])!==5)continue;
      r[0]++;if(!fail(a,b,[i,i,i,i]))r[1]++;
    }I.push(r)
  }
  // Tetra plus two independent missing labels normalized to 8 and 16, any two distinct overlaps.
  const a=[0,1,2,4];
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    const s=a[i],t=a[j];II.push(fail(a,[s,t,8,16],[s,s,t,t]))
  }return {I_normalized_full_then_remaining:I,II_six_overlap_pairs_all_excluded:II};
}
function solve(){return {census:census(),characters:characters()}}
console.log(JSON.stringify(solve(),null,2));
