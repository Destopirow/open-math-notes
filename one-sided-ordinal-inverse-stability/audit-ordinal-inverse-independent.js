'use strict';
// Exact fixed-point distance to union of real cones, and independent graph BFS.
// Source coordinates are x/4. F8(x) is eight times the target coordinate F(x/4).
const need=(ok,why)=>{if(!ok)throw new Error(why)};
const E=(x,y,z)=>Math.abs(x-y)<=Math.min(Math.abs(x-z),Math.abs(y-z));
const ps=[[0,1,2],[1,0,2]];
function canBox(q,t){
  // q and t share an arbitrary exact integer unit. Sign reverses the right-short cones.
  for(const sign of [-1,1])for(const [i,j,k] of ps){
    const [l,m,r]=[i,j,k].map(i=>sign*q[i]);
    const v=Math.max(m-t,l-t);
    if(v>m+t || v>r+t)continue;
    if(Math.min(l+t,v)+(r+t)>=2*v)return true;
  }
  return false;
}
function distance4(q){
  q=q.map(x=>4*x); // answer in fourfold F8 units; same unit for cone-box coordinates
  let l=0,r=Math.abs(q[0]-q[1]); // collapsing the chosen pair is always feasible
  while(l<r){const m=Math.floor((l+r)/2);if(canBox(q,m))r=m;else l=m+1;}
  return l;
}
const mod=(x,m)=>((x%m)+m)%m;
const tri=x=>{const u=mod(x,32);return 2*x+(u<=16?u-8:24-u);};
const ramp=x=>2*x+2*Math.max(0,Math.min(x,4));
let cones=0, distanceChecks=0;
const continuous=[];
for(const F8 of [tri,ramp]){
  let maxNoise32=0,maxResidual8=0;
  for(let x=-24;x<=40;x++)for(let y=-24;y<=40;y++){
    maxResidual8=Math.max(maxResidual8,Math.abs(Math.abs(F8(x)-F8(y))-2*Math.abs(x-y)));
    for(let z=-24;z<=40;z++){
      if(!E(x,y,z))continue;
      const q=[F8(x),F8(y),F8(z)];
      const v=Math.max(0,Math.abs(q[0]-q[1])-Math.min(Math.abs(q[0]-q[2]),Math.abs(q[1]-q[2])));
      need(distance4(q)===v,'four cones vs distance expression');
      ++cones; maxNoise32=Math.max(maxNoise32,v);
    }
  }
  continuous.push([maxNoise32,maxResidual8]);
}
need(JSON.stringify(continuous)==='[[32,16],[8,8]]','continuous extrema');
// Compare ceil-graph distances against independent BFS, not ceil-derived ray spacing.
let bfsChecks=0,lineChecks=0,radial=0,rounding=0;
const normalizedResiduals=[];
for(const m of [2,3,5,8,13]){
  const M=9*m,D=[0],Q=[0];
  for(let h=0;h<Q.length;h++)for(let k=-m;k<=m;k++){
    const v=Q[h]+k;if(Math.abs(v)>M || D[v]!==undefined)continue;
    D[v]=D[Q[h]]+1; Q.push(v);
  }
  let maxResidualTimesM=0;
  for(let v=-M;v<=M;v++){
    need(D[v]===Math.ceil(Math.abs(v)/m),'BFS');bfsChecks++;
    maxResidualTimesM=Math.max(maxResidualTimesM,m*D[v]-Math.abs(v));
  }
  normalizedResiduals.push([maxResidualTimesM,m]);
  for(let a=-4;a<=4;a++)for(let b=a+1;b<=a+4*m;b++){
    const n=D[b-a],short=b-a-(n-1)*m,k0=Math.floor(n/2);
    const p=k=>a+m*k-(k>k0?m-short:0);
    need(p(0)===a&&p(n)===b,'prescribed endpoints');
    for(let i=-2;i<=n+2;i++)for(let j=i;j<=n+2;j++){
      need(D[p(j)-p(i)]===j-i,'BFS validating a ray segment');lineChecks++;
    }
  }
  for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++)for(let z=-5;z<=5;z++){
    if(E(x,y,z)){need(D[x-y]<=Math.min(D[x-z],D[y-z]),'exact weak inclusion');radial++;}
  }
}
// Independently search for the last lattice point strictly below b-eta in quarter units.
for(let H=1;H<=16;H++)for(let B=1;B<=24;B++)for(let eta4=0;eta4<4*H*B;eta4++){
 const t=4*H*B-eta4,step=4*H; let r=0;
 while(r+step<t)r+=step;
 need(r<t&&r>=t-step&&r===step*(Math.ceil(t/step)-1),'strict lattice rounding');rounding++;
}
console.log({continuous,cones,bfsChecks,lineChecks,radial,rounding,normalizedResiduals});
