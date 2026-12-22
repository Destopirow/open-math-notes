"use strict";
const pc=x=>{x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24};
const dec=(l,h)=>{let o=[];for(let i=0;i<32;i++){if(l>>>i&1)o.push(i);if(h>>>i&1)o.push(32+i)}return o};
const cap=[0,1,0,1,2,1,2,3,2,3];
const pairs=[[1,2],[3,2],[3,4],[5,2],[5,4],[7,4],[7,6],[7,8],[9,8]];
const all=[];
for(const r of [2,4,6]){
 const st=[0,1,2,4,8,16,32,(1<<r)-1],lo=new Int32Array(64),hi=new Int32Array(64);
 for(let x=0;x<64;x++)for(let y of st){let z=x^y;if(z<32)lo[x]^=1<<z;else hi[x]^=1<<(z-32)}
 const group=[];
 function perms(A){if(A.length===6){group.push(Array.from({length:64},(_,u)=>A.reduce((s,v,t)=>s+((u>>t&1)<<v),0)));return;}
  for(let i=0;i<6;i++)if(!A.includes(i)&&(A.length<r)===(i<r))perms([...A,i]);}
 perms([]);
 const out=[];
 for(const [a,cap0] of pairs){
  const caps=[cap0,9-cap0],smallHalf=a<=5?0:1,n=smallHalf===0?a:11-a,m=11-n,k=caps[smallHalf];
  const stat=[0,0,0,0,0],egs=[],seen=new Set(),V=new Uint8Array(64);
  for(let z of st)V[z]=1;
  function sets(left,l,h,X,G){
   if(left){
    const used=new Set(X);for(let x=1;x<64;x++)if(!used.has(x)){
     for(const g of G)used.add(g[x]);
     for(const y of st)V[x^y]++;
     sets(left-1,l^lo[x],h^hi[x],[...X,x],G.filter(g=>g[x]===x));
     for(const y of st)V[x^y]--;
    }return;
   }
   const key=X.slice().sort((x,y)=>x-y).join();if(seen.has(key))return;seen.add(key);stat[0]++;
   const I=dec(l,h),s=I.length;if(Math.abs(s-m)>k)return;stat[1]++;
   const O=Array.from({length:64},(_,x)=>x).filter(x=>!(x<32?(l>>>x&1):(h>>>(x-32)&1)));
   const F=new Uint8Array(64);let Xl=0,Xh=0;for(let x of X){F[x]=1;if(x<32)Xl^=1<<x;else Xh^=1<<(x-32);}
   let base=0;for(let x=0;x<64;x++)base+=cap[V[x]+(V[x]%2)];
   for(let r=0;r<=k;r++){let p=m-s+r;if(p<0||r+p>k||r>s)continue;
    function full(inStart,inLeft,outStart,outLeft,ll,hh,al,ah,cost){
     if(inLeft){for(let j=inStart;j<=I.length-inLeft;j++){let v=I[j];full(j+1,inLeft-1,outStart,outLeft,ll^(v<32?1<<v:0),hh^(v<32?0:1<<(v-32)),al^lo[v],ah^hi[v],cost+cap[V[v]]-cap[V[v]+1]);}return;}
     if(outLeft){for(let j=outStart;j<=O.length-outLeft;j++){let v=O[j];full(inStart,0,j+1,outLeft-1,ll^(v<32?1<<v:0),hh^(v<32?0:1<<(v-32)),al^lo[v],ah^hi[v],cost+cap[V[v]+1]-cap[V[v]]);}return;}
     if(cost>k)return;stat[2]++;
     if(pc(al)+pc(ah)>caps[1-smallHalf])return;stat[3]++;
     const Y=dec(ll,hh),U=F.slice();for(const y of Y)for(const z of st)U[y^z]++;
     let C=0;for(let x=0;x<64;x++){C+=cap[U[x]];if(C>caps[1-smallHalf])return;}
     stat[4]++;if(egs.length<4)egs.push({X,Y,cost,C,smallHalf});
    }
    full(0,r,0,p,l,h,Xl,Xh,base);
   }
  }
  sets(n-1,lo[0],hi[0],[0],group);out.push({a,cap0,stat,egs});console.log(JSON.stringify({r,a,cap0,stat,egs}));
 }
 if(out.some(x=>x.stat[4]))throw Error("unexpected physical survivor");all.push({r,out});
}
